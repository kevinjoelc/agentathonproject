const mongoose = require('mongoose');

// Bill Context and Classification
const billContextSchema = new mongoose.Schema({
  billId: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Context-aware understanding
  billType: { 
    type: String, 
    enum: ['grocery', 'restaurant', 'pharmacy', 'hardware', 'retail', 'service', 'other'],
    default: 'other'
  },
  confidence: { type: Number, default: 0 },
  
  // Auto-categorization
  categories: [{
    itemName: String,
    category: String,
    subcategory: String,
    confidence: Number
  }],
  
  // Business intelligence
  insights: [{
    type: String,
    message: String,
    severity: { type: String, enum: ['info', 'warning', 'critical'] },
    timestamp: { type: Date, default: Date.now }
  }],
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Anomaly Detection
const anomalySchema = new mongoose.Schema({
  billId: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  anomalyType: {
    type: String,
    enum: ['unusual_amount', 'suspicious_quantity', 'price_deviation', 'pattern_break', 'fraud_indicator'],
    required: true
  },
  
  severity: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
  description: { type: String, required: true },
  
  // Anomaly details
  detectedValue: mongoose.Schema.Types.Mixed,
  expectedRange: {
    min: Number,
    max: Number
  },
  
  // Resolution
  status: { type: String, enum: ['detected', 'reviewed', 'resolved', 'false_positive'], default: 'detected' },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reviewedAt: Date,
  
  createdAt: { type: Date, default: Date.now }
});

// Predictions and Forecasting
const predictionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  predictionType: {
    type: String,
    enum: ['inventory_depletion', 'demand_forecast', 'seasonal_trend', 'spending_pattern'],
    required: true
  },
  
  // Prediction data
  itemName: String,
  category: String,
  
  predictions: [{
    period: String, // 'week', 'month', 'quarter'
    value: Number,
    confidence: Number,
    date: Date
  }],
  
  // Recommendations
  recommendations: [{
    type: String,
    message: String,
    priority: { type: String, enum: ['low', 'medium', 'high'] },
    actionRequired: Boolean
  }],
  
  accuracy: { type: Number, default: 0 }, // Historical accuracy
  lastUpdated: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

// AI Performance Metrics
const aiMetricsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Accuracy evolution
  accuracyHistory: [{
    date: Date,
    ocrAccuracy: Number,
    agentAccuracy: Number,
    overallAccuracy: Number,
    correctionsCount: Number
  }],
  
  // Agent performance
  agentMetrics: [{
    agentName: String,
    successRate: Number,
    avgConfidence: Number,
    decisionsCount: Number,
    lastUpdated: Date
  }],
  
  // Workflow optimization
  workflowStats: {
    autoSaveRate: Number,
    reviewRate: Number,
    thresholdAdjustments: [{
      date: Date,
      oldThreshold: Number,
      newThreshold: Number,
      reason: String
    }]
  },
  
  lastUpdated: { type: Date, default: Date.now }
});

// Audit Logs
const auditLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  billId: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill' },
  
  action: { type: String, required: true },
  entityType: { type: String, required: true },
  entityId: String,
  
  changes: [{
    field: String,
    oldValue: mongoose.Schema.Types.Mixed,
    newValue: mongoose.Schema.Types.Mixed
  }],
  
  metadata: {
    userAgent: String,
    ipAddress: String,
    source: String
  },
  
  timestamp: { type: Date, default: Date.now }
});

module.exports = {
  BillContext: mongoose.model('BillContext', billContextSchema),
  Anomaly: mongoose.model('Anomaly', anomalySchema),
  Prediction: mongoose.model('Prediction', predictionSchema),
  AIMetrics: mongoose.model('AIMetrics', aiMetricsSchema),
  AuditLog: mongoose.model('AuditLog', auditLogSchema)
};