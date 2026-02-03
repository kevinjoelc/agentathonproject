const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Accuracy metrics
  totalBills: { type: Number, default: 0 },
  autoSavedBills: { type: Number, default: 0 },
  reviewRequiredBills: { type: Number, default: 0 },
  averageConfidence: { type: Number, default: 0 },
  
  // Sales insights
  totalRevenue: { type: Number, default: 0 },
  averageBillAmount: { type: Number, default: 0 },
  topItems: [{
    name: String,
    frequency: Number,
    totalRevenue: Number
  }],
  
  // Learning patterns
  commonCorrections: [{
    field: String,
    pattern: String,
    frequency: Number
  }],
  
  // Time-based data
  dailyStats: [{
    date: Date,
    billCount: Number,
    revenue: Number,
    accuracy: Number
  }],
  
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Analytics', analyticsSchema);