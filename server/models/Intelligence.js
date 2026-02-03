const mongoose = require('mongoose');

// Intelligence Learning Memory
const learningMemorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Short-term memory (session-based patterns)
  shortTermPatterns: [{
    patternKey: String,
    pattern: {
      type: String,
      field: String,
      from: String,
      to: String,
      context: mongoose.Schema.Types.Mixed
    },
    frequency: { type: Number, default: 1 },
    confidence: { type: Number, default: 0.5 },
    examples: [{
      original: mongoose.Schema.Types.Mixed,
      corrected: mongoose.Schema.Types.Mixed,
      context: String,
      timestamp: Date
    }],
    lastSeen: { type: Date, default: Date.now }
  }],
  
  // Long-term memory (persistent patterns)
  longTermPatterns: [{
    patternKey: String,
    pattern: {
      type: String,
      field: String,
      from: String,
      to: String,
      context: mongoose.Schema.Types.Mixed
    },
    frequency: { type: Number, default: 1 },
    confidence: { type: Number, default: 0.5 },
    examples: [{
      original: mongoose.Schema.Types.Mixed,
      corrected: mongoose.Schema.Types.Mixed,
      context: String,
      billDate: Date
    }],
    established: { type: Date, default: Date.now }
  }],
  
  // Handwriting profiles
  handwritingProfile: {
    commonMistakes: [{
      mistakeType: String,
      frequency: Number
    }],
    characterConfusion: [{
      confusion: String, // "a->o"
      frequency: Number
    }],
    numberPatterns: [{
      pattern: String, // "5->8"
      frequency: Number
    }],
    writingStyle: {
      avgWordLength: Number,
      numberFrequency: Number,
      specialCharUsage: Number
    }
  },
  
  lastUpdated: { type: Date, default: Date.now }
});

// Agent Intelligence Metrics
const agentIntelligenceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Per-agent intelligence tracking
  agentMetrics: [{
    agentName: String,
    intelligenceScore: { type: Number, default: 0 },
    reasoningDepth: { type: Number, default: 0 },
    decisionAccuracy: { type: Number, default: 0 },
    learningRate: { type: Number, default: 0 },
    adaptationSpeed: { type: Number, default: 0 },
    executionTime: { type: Number, default: 0 },
    lastUpdated: Date
  }],
  
  // Overall system intelligence
  systemIntelligence: {
    overallScore: { type: Number, default: 0 },
    reasoningComplexity: { type: Number, default: 0 },
    learningEffectiveness: { type: Number, default: 0 },
    adaptiveCapability: { type: Number, default: 0 },
    autonomyLevel: { type: Number, default: 0 }
  },
  
  // Intelligence evolution history
  evolutionHistory: [{
    date: Date,
    overallScore: Number,
    agentScores: [{
      agent: String,
      score: Number
    }],
    milestone: String
  }],
  
  lastUpdated: { type: Date, default: Date.now }
});

// Workflow Optimization History
const workflowOptimizationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Threshold optimization history
  thresholdHistory: [{
    date: Date,
    autoSaveThreshold: Number,
    reviewThreshold: Number,
    reason: String,
    performanceMetrics: {
      autoSaveSuccessRate: Number,
      reviewAcceptanceRate: Number,
      userEffortScore: Number
    },
    outcome: {
      improved: Boolean,
      performanceChange: Number
    }
  }],
  
  // Decision pattern analysis
  decisionPatterns: [{
    pattern: String,
    frequency: Number,
    successRate: Number,
    avgUserSatisfaction: Number
  }],
  
  // Autonomous optimization cycles
  optimizationCycles: [{
    cycle: Number,
    date: Date,
    changes: [{
      parameter: String,
      oldValue: Number,
      newValue: Number,
      impact: Number
    }],
    effectiveness: Number
  }],
  
  lastOptimization: { type: Date, default: Date.now }
});

// Error Pattern Intelligence
const errorPatternSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Intelligent error classification
  errorPatterns: [{
    errorType: String,
    field: String,
    pattern: {
      original: mongoose.Schema.Types.Mixed,
      expected: mongoose.Schema.Types.Mixed,
      rootCause: String
    },
    frequency: { type: Number, default: 1 },
    confidence: { type: Number, default: 0.5 },
    resolution: {
      method: String,
      success: Boolean,
      userAcceptance: Number
    },
    lastSeen: Date
  }],
  
  // Root cause analysis
  rootCauseAnalysis: [{
    cause: String,
    frequency: Number,
    impact: Number,
    solutions: [{
      solution: String,
      effectiveness: Number,
      implemented: Boolean
    }]
  }],
  
  // Error prediction models
  predictionModels: [{
    modelType: String,
    accuracy: Number,
    parameters: mongoose.Schema.Types.Mixed,
    lastTrained: Date
  }],
  
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = {
  LearningMemory: mongoose.model('LearningMemory', learningMemorySchema),
  AgentIntelligence: mongoose.model('AgentIntelligence', agentIntelligenceSchema),
  WorkflowOptimization: mongoose.model('WorkflowOptimization', workflowOptimizationSchema),
  ErrorPattern: mongoose.model('ErrorPattern', errorPatternSchema)
};