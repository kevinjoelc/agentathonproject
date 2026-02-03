const mongoose = require('mongoose');

const billItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  total: { type: Number, required: true },
  confidence: { type: Number, default: 0 },
  corrected: { type: Boolean, default: false }
});

const billSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  imagePath: { type: String, required: true },
  imageHash: { type: String, required: true },
  
  // Extracted data
  shopName: { type: String },
  billNumber: { type: String },
  date: { type: Date },
  items: [billItemSchema],
  subtotal: { type: Number },
  tax: { type: Number },
  discount: { type: Number },
  grandTotal: { type: Number, required: true },
  
  // AI processing
  ocrText: { type: String },
  ocrConfidence: { type: Number, default: 0 },
  confidenceScore: { type: Number, default: 0 },
  agentDecisions: [{
    agent: String,
    decision: String,
    confidence: Number,
    timestamp: { type: Date, default: Date.now }
  }],
  
  // Status and workflow
  status: { 
    type: String, 
    enum: ['processing', 'processed', 'review_required', 'auto_saved', 'verified', 'rejected', 'failed'],
    default: 'processing'
  },
  reviewFlags: [String],
  
  // Learning data
  corrections: [{
    field: String,
    originalValue: mongoose.Schema.Types.Mixed,
    correctedValue: mongoose.Schema.Types.Mixed,
    timestamp: { type: Date, default: Date.now }
  }],
  
  // Metadata
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  verifiedAt: { type: Date },
  isDuplicate: { type: Boolean, default: false },
  duplicateOf: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill' }
});

billSchema.index({ userId: 1, createdAt: -1 });
billSchema.index({ imageHash: 1 });
billSchema.index({ status: 1 });

module.exports = mongoose.model('Bill', billSchema);