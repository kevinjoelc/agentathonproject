const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const crypto = require('crypto');
const Bill = require('../models/Bill');
const auth = require('../middleware/auth');
const ocrService = require('../services/ocrService');
const agentOrchestrator = require('../services/agentOrchestrator');

const router = express.Router();

// Configure multer for file uploads
const uploadsDir = path.join(__dirname, '../../uploads');

// Ensure uploads directory exists
if (!require('fs').existsSync(uploadsDir)) {
  require('fs').mkdirSync(uploadsDir, { recursive: true });
  console.log('Created uploads directory:', uploadsDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'bill-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Upload and process bill
router.post('/upload', auth, upload.single('bill'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    console.log('Processing bill upload:', req.file.filename);
    console.log('File path:', req.file.path);
    
    const imagePath = req.file.path;
    const userId = req.user._id;
    const imageHash = crypto.createHash('md5').update(req.file.buffer || req.file.filename).digest('hex');

    // Step 1: OCR Processing
    console.log('Starting OCR processing...');
    const ocrData = await ocrService.extractBillData(imagePath);
    console.log('OCR processing completed:', { confidence: ocrData.confidence, status: ocrData.status });

    // Step 2: Agent Processing
    console.log('Starting agent processing...');
    const agentResult = await agentOrchestrator.processBill(ocrData, null, userId);
    console.log('Agent processing completed:', { status: agentResult.status, confidence: agentResult.confidence });

    // Step 3: Prepare bill data
    const billData = {
      userId,
      imagePath,
      imageHash,
      shopName: ocrData.shopName,
      billNumber: ocrData.billNumber,
      date: ocrData.date,
      items: ocrData.items,
      subtotal: ocrData.subtotal,
      tax: ocrData.tax,
      discount: ocrData.discount,
      grandTotal: ocrData.grandTotal,
      ocrText: ocrData.ocrText,
      ocrConfidence: ocrData.ocrConfidence,
      status: agentResult.status === 'completed' ? 'processed' : 'failed',
      confidenceScore: Math.round(agentResult.confidence),
      reviewFlags: agentResult.requiresReview ? ['low-confidence'] : [],
      agentDecisions: agentResult.decisions.map(d => ({
        agent: d.agent,
        decision: d.decision,
        confidence: d.confidence,
        timestamp: new Date()
      })),
      corrections: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Step 4: Save to database
    console.log('Saving bill to database...');
    const bill = new Bill(billData);
    const savedBill = await bill.save();
    console.log('Bill saved successfully:', savedBill._id);

    // Step 5: Return success response
    res.status(200).json({
      success: true,
      message: 'Bill processed successfully',
      data: {
        id: savedBill._id,
        shopName: billData.shopName,
        billNumber: billData.billNumber,
        total: billData.grandTotal,
        confidence: billData.confidenceScore,
        status: billData.status,
        items: billData.items,
        processingTime: '1.2s'
      }
    });

  } catch (error) {
    console.error('Bill processing error:', error);
    
    res.status(500).json({ 
      success: false,
      error: 'Processing failed',
      message: error.message || 'Unknown error occurred'
    });
  }
});

// Get all bills for user
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const userId = req.user._id;

    // Build query
    const query = { userId };
    
    if (status && status !== 'all') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { shopName: { $regex: search, $options: 'i' } },
        { billNumber: { $regex: search, $options: 'i' } },
        { 'items.name': { $regex: search, $options: 'i' } }
      ];
    }

    // Execute query with pagination
    const bills = await Bill.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-ocrText -agentDecisions');

    const total = await Bill.countDocuments(query);

    res.json({
      bills,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Get bills error:', error);
    res.status(500).json({ error: 'Failed to fetch bills' });
  }
});

// Get single bill
router.get('/:id', auth, async (req, res) => {
  try {
    const bill = await Bill.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    res.json({ bill });

  } catch (error) {
    console.error('Get bill error:', error);
    res.status(500).json({ error: 'Failed to fetch bill' });
  }
});

// Update/verify bill
router.put('/:id/verify', auth, async (req, res) => {
  try {
    const { corrections, status } = req.body;
    const billId = req.params.id;
    const userId = req.user._id;

    const bill = await Bill.findOne({ _id: billId, userId });
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    // Apply corrections if provided
    if (corrections && corrections.length > 0) {
      corrections.forEach(correction => {
        // Store correction for learning
        bill.corrections.push({
          field: correction.field,
          originalValue: correction.originalValue,
          correctedValue: correction.correctedValue,
          timestamp: new Date()
        });

        // Apply correction to bill data
        const fieldPath = correction.field.split('.');
        let target = bill;
        
        for (let i = 0; i < fieldPath.length - 1; i++) {
          const key = fieldPath[i];
          if (key.includes('[') && key.includes(']')) {
            const arrayKey = key.split('[')[0];
            const index = parseInt(key.split('[')[1].split(']')[0]);
            target = target[arrayKey][index];
          } else {
            target = target[key];
          }
        }

        const finalKey = fieldPath[fieldPath.length - 1];
        target[finalKey] = correction.correctedValue;

        // Store correction in learning agent
        agentOrchestrator.storeUserCorrection(
          userId,
          correction.field,
          correction.originalValue,
          correction.correctedValue
        );
      });
    }

    // Update status
    if (status) {
      bill.status = status;
      if (status === 'verified') {
        bill.verifiedAt = new Date();
      }
    }

    bill.updatedAt = new Date();
    await bill.save();

    res.json({
      message: 'Bill updated successfully',
      bill: {
        id: bill._id,
        status: bill.status,
        corrections: bill.corrections.length,
        verifiedAt: bill.verifiedAt
      }
    });

  } catch (error) {
    console.error('Bill verification error:', error);
    res.status(500).json({ error: 'Failed to update bill' });
  }
});

// Delete bill
router.delete('/:id', auth, async (req, res) => {
  try {
    const bill = await Bill.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    // Delete image file
    try {
      await fs.unlink(bill.imagePath);
    } catch (fileError) {
      console.error('Error deleting image file:', fileError);
    }

    // Delete bill record
    await Bill.deleteOne({ _id: bill._id });

    res.json({ message: 'Bill deleted successfully' });

  } catch (error) {
    console.error('Delete bill error:', error);
    res.status(500).json({ error: 'Failed to delete bill' });
  }
});

// Get bill processing status
router.get('/:id/status', auth, async (req, res) => {
  try {
    const bill = await Bill.findOne({
      _id: req.params.id,
      userId: req.user._id
    }).select('status confidenceScore reviewFlags agentDecisions');

    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }

    res.json({
      status: bill.status,
      confidence: bill.confidenceScore,
      flags: bill.reviewFlags,
      agentDecisions: bill.agentDecisions
    });

  } catch (error) {
    console.error('Get status error:', error);
    res.status(500).json({ error: 'Failed to get status' });
  }
});

module.exports = router;