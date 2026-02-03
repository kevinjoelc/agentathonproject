const mongoose = require('mongoose');

// Individual explanation schema
const explanationSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: [
      'confidence_analysis', 'error_detection', 'error_correction', 'learning_application', 
      'learning_status', 'workflow_decision', 'decision_scoring', 'duplicate_detection', 
      'duplicate_check', 'anomaly_detection', 'risk_assessment', 'spending_analysis', 
      'trend_analysis', 'inventory_prediction', 'demand_forecast', 'context_classification', 
      'item_categorization'
    ],
    required: true 
  },
  field: String,
  explanation: { type: String, required: true },
  reasoning: [String],
  confidence: { type: Number, min: 0, max: 1 },
  impact: { 
    type: String, 
    enum: ['critical', 'high_risk', 'urgent', 'moderate', 'minor', 'improvement', 'automation', 
           'manual_review', 'validation', 'warning', 'business_insight', 'trend_insight', 
           'planning', 'demand_planning', 'context_understanding', 'organization', 
           'accuracy_improvement', 'system_intelligence', 'decision_logic', 'duplicate_prevention']
  },
  
  // Type-specific fields
  errorType: String,
  severity: String,
  anomalyType: String,
  learningSource: String,
  decision: String,
  flags: [String]
});

// Main explanation log schema
const explanationLogSchema = new mongoose.Schema({
  billId: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Agent-wise explanations
  explanations: [{
    agentName: { type: String, required: true },
    explanations: [explanationSchema],
    timestamp: { type: Date, default: Date.now }
  }],
  
  // Summary metrics
  totalExplanations: { type: Number, default: 0 },
  averageConfidence: { type: Number, default: 0 },
  highImpactCount: { type: Number, default: 0 },
  needsAttention: { type: Boolean, default: false },
  
  // Metadata
  generatedAt: { type: Date, default: Date.now },
  version: { type: String, default: '1.0' }
});

// Explanation analytics schema
const explanationAnalyticsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Explanation frequency by type
  explanationTypes: [{
    type: String,
    frequency: Number,
    averageConfidence: Number,
    lastSeen: Date
  }],
  
  // Agent explanation performance
  agentPerformance: [{
    agentName: String,
    explanationsGenerated: Number,
    averageConfidence: Number,
    highImpactExplanations: Number,
    userFeedback: {
      helpful: Number,
      unclear: Number,
      accurate: Number
    }
  }],
  
  // User interaction patterns
  userInteraction: {
    explanationsViewed: { type: Number, default: 0 },
    explanationsExpanded: { type: Number, default: 0 },
    feedbackProvided: { type: Number, default: 0 },
    averageViewTime: { type: Number, default: 0 }
  },
  
  // Transparency metrics
  transparencyMetrics: {
    overallTransparencyScore: { type: Number, default: 0 },
    explanationCoverage: { type: Number, default: 0 }, // % of decisions explained
    userTrustScore: { type: Number, default: 0 },
    clarityScore: { type: Number, default: 0 }
  },
  
  lastUpdated: { type: Date, default: Date.now }
});

// User feedback on explanations
const explanationFeedbackSchema = new mongoose.Schema({
  explanationLogId: { type: mongoose.Schema.Types.ObjectId, ref: 'ExplanationLog', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Feedback details
  explanationType: String,
  agentName: String,
  
  // Ratings (1-5 scale)
  helpfulness: { type: Number, min: 1, max: 5 },
  clarity: { type: Number, min: 1, max: 5 },
  accuracy: { type: Number, min: 1, max: 5 },
  
  // Qualitative feedback
  feedback: String,
  suggestions: String,
  
  // Interaction data
  timeSpentReading: Number, // seconds
  expandedSections: [String],
  
  createdAt: { type: Date, default: Date.now }
});

// Explanation templates for consistency
const explanationTemplateSchema = new mongoose.Schema({
  templateId: { type: String, unique: true, required: true },
  agentName: String,
  explanationType: String,
  
  // Template structure
  template: {
    title: String,
    description: String,
    reasoningPattern: String,
    confidenceInterpretation: String,
    impactDescription: String
  },
  
  // Usage statistics
  usageCount: { type: Number, default: 0 },
  averageUserRating: { type: Number, default: 0 },
  
  // Template metadata
  version: { type: String, default: '1.0' },
  createdAt: { type: Date, default: Date.now },
  lastUpdated: { type: Date, default: Date.now }
});

// Indexes for performance
explanationLogSchema.index({ billId: 1 });
explanationLogSchema.index({ userId: 1, generatedAt: -1 });
explanationLogSchema.index({ 'explanations.agentName': 1 });

explanationAnalyticsSchema.index({ userId: 1 });
explanationFeedbackSchema.index({ explanationLogId: 1 });
explanationFeedbackSchema.index({ userId: 1, createdAt: -1 });

module.exports = {
  ExplanationLog: mongoose.model('ExplanationLog', explanationLogSchema),
  ExplanationAnalytics: mongoose.model('ExplanationAnalytics', explanationAnalyticsSchema),
  ExplanationFeedback: mongoose.model('ExplanationFeedback', explanationFeedbackSchema),
  ExplanationTemplate: mongoose.model('ExplanationTemplate', explanationTemplateSchema)
};