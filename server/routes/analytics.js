const express = require('express');
const Bill = require('../models/Bill');
const Analytics = require('../models/Analytics');
const auth = require('../middleware/auth');

const router = express.Router();

// Get dashboard analytics
router.get('/dashboard', auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    // Basic stats
    const totalBills = await Bill.countDocuments({ userId });
    const recentBills = await Bill.countDocuments({ 
      userId, 
      createdAt: { $gte: thirtyDaysAgo } 
    });

    const statusCounts = await Bill.aggregate([
      { $match: { userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Revenue stats
    const revenueStats = await Bill.aggregate([
      { $match: { userId, status: { $ne: 'rejected' } } },
      { $group: { 
        _id: null, 
        totalRevenue: { $sum: '$grandTotal' },
        avgBillAmount: { $avg: '$grandTotal' }
      }}
    ]);

    // Accuracy metrics
    const accuracyStats = await Bill.aggregate([
      { $match: { userId } },
      { $group: {
        _id: null,
        avgConfidence: { $avg: '$confidenceScore' },
        autoSaved: { $sum: { $cond: [{ $eq: ['$status', 'auto_saved'] }, 1, 0] } },
        reviewRequired: { $sum: { $cond: [{ $eq: ['$status', 'review_required'] }, 1, 0] } }
      }}
    ]);

    res.json({
      overview: {
        totalBills,
        recentBills,
        totalRevenue: revenueStats[0]?.totalRevenue || 0,
        avgBillAmount: revenueStats[0]?.avgBillAmount || 0,
        avgConfidence: accuracyStats[0]?.avgConfidence || 0,
        autoSaveRate: totalBills > 0 ? (accuracyStats[0]?.autoSaved || 0) / totalBills : 0
      },
      statusBreakdown: statusCounts.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {})
    });

  } catch (error) {
    console.error('Dashboard analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

// Get sales trends
router.get('/sales', auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const { period = '30d' } = req.query;
    
    let daysBack = 30;
    if (period === '7d') daysBack = 7;
    if (period === '90d') daysBack = 90;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysBack);

    const dailySales = await Bill.aggregate([
      { 
        $match: { 
          userId, 
          createdAt: { $gte: startDate },
          status: { $ne: 'rejected' }
        } 
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          revenue: { $sum: '$grandTotal' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Top items
    const topItems = await Bill.aggregate([
      { $match: { userId, status: { $ne: 'rejected' } } },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.name',
          frequency: { $sum: '$items.quantity' },
          revenue: { $sum: '$items.total' }
        }
      },
      { $sort: { frequency: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      dailySales,
      topItems: topItems.map(item => ({
        name: item._id,
        frequency: item.frequency,
        revenue: item.revenue
      }))
    });

  } catch (error) {
    console.error('Sales analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch sales data' });
  }
});

// Get accuracy metrics
router.get('/accuracy', auth, async (req, res) => {
  try {
    const userId = req.user._id;

    // Confidence distribution
    const confidenceDistribution = await Bill.aggregate([
      { $match: { userId } },
      {
        $bucket: {
          groupBy: '$confidenceScore',
          boundaries: [0, 0.2, 0.4, 0.6, 0.8, 1.0],
          default: 'unknown',
          output: { count: { $sum: 1 } }
        }
      }
    ]);

    // Common corrections
    const commonCorrections = await Bill.aggregate([
      { $match: { userId, 'corrections.0': { $exists: true } } },
      { $unwind: '$corrections' },
      {
        $group: {
          _id: '$corrections.field',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Agent performance
    const agentStats = await Bill.aggregate([
      { $match: { userId } },
      { $unwind: '$agentDecisions' },
      {
        $group: {
          _id: '$agentDecisions.agent',
          decisions: { $sum: 1 },
          avgConfidence: { $avg: '$agentDecisions.confidence' }
        }
      }
    ]);

    res.json({
      confidenceDistribution,
      commonCorrections: commonCorrections.map(c => ({
        field: c._id,
        count: c.count
      })),
      agentStats: agentStats.map(a => ({
        agent: a._id,
        decisions: a.decisions,
        avgConfidence: a.avgConfidence
      }))
    });

  } catch (error) {
    console.error('Accuracy analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch accuracy data' });
  }
});

module.exports = router;