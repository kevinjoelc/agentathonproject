const mongoose = require('mongoose')

const auditLogSchema = new mongoose.Schema({
  workspace: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Workspace',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  action: {
    type: String,
    required: true,
    enum: [
      // Bill actions
      'bill_uploaded', 'bill_processed', 'bill_verified', 'bill_deleted', 'bill_exported',
      // User actions
      'user_login', 'user_logout', 'user_registered', 'user_updated',
      // Workspace actions
      'workspace_created', 'workspace_updated', 'workspace_deleted',
      'member_added', 'member_removed', 'member_role_updated',
      // AI actions
      'ai_processing_started', 'ai_processing_completed', 'ai_correction_applied',
      'confidence_threshold_updated', 'agent_configuration_changed',
      // System actions
      'settings_updated', 'integration_configured', 'export_generated',
      'anomaly_detected', 'prediction_generated', 'learning_pattern_updated'
    ]
  },
  entity: {
    type: {
      type: String,
      enum: ['bill', 'user', 'workspace', 'agent', 'system'],
      required: true
    },
    id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    }
  },
  details: {
    // Flexible object to store action-specific details
    before: mongoose.Schema.Types.Mixed,
    after: mongoose.Schema.Types.Mixed,
    metadata: mongoose.Schema.Types.Mixed,
    changes: [{
      field: String,
      oldValue: mongoose.Schema.Types.Mixed,
      newValue: mongoose.Schema.Types.Mixed
    }]
  },
  context: {
    ipAddress: String,
    userAgent: String,
    sessionId: String,
    requestId: String,
    source: {
      type: String,
      enum: ['web', 'api', 'system', 'agent'],
      default: 'web'
    }
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'low'
  },
  status: {
    type: String,
    enum: ['success', 'failure', 'warning'],
    default: 'success'
  },
  duration: {
    type: Number, // in milliseconds
    default: 0
  },
  tags: [String], // For categorization and filtering
  isSystemGenerated: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
})

// Indexes for efficient querying
auditLogSchema.index({ workspace: 1, createdAt: -1 })
auditLogSchema.index({ user: 1, createdAt: -1 })
auditLogSchema.index({ action: 1, createdAt: -1 })
auditLogSchema.index({ 'entity.type': 1, 'entity.id': 1 })
auditLogSchema.index({ severity: 1, createdAt: -1 })
auditLogSchema.index({ tags: 1 })
auditLogSchema.index({ createdAt: -1 }) // For general time-based queries

// Virtual for formatted timestamp
auditLogSchema.virtual('formattedTimestamp').get(function() {
  return this.createdAt.toISOString()
})

// Methods
auditLogSchema.methods.addTag = function(tag) {
  if (!this.tags.includes(tag)) {
    this.tags.push(tag)
  }
  return this
}

auditLogSchema.methods.getActionDescription = function() {
  const descriptions = {
    'bill_uploaded': 'Bill was uploaded to the system',
    'bill_processed': 'Bill was processed by AI agents',
    'bill_verified': 'Bill data was verified by user',
    'bill_deleted': 'Bill was deleted from the system',
    'bill_exported': 'Bill data was exported',
    'user_login': 'User logged into the system',
    'user_logout': 'User logged out of the system',
    'user_registered': 'New user registered',
    'user_updated': 'User profile was updated',
    'workspace_created': 'New workspace was created',
    'workspace_updated': 'Workspace settings were updated',
    'workspace_deleted': 'Workspace was deleted',
    'member_added': 'New member was added to workspace',
    'member_removed': 'Member was removed from workspace',
    'member_role_updated': 'Member role was updated',
    'ai_processing_started': 'AI processing pipeline started',
    'ai_processing_completed': 'AI processing pipeline completed',
    'ai_correction_applied': 'AI correction was applied',
    'confidence_threshold_updated': 'Confidence threshold was updated',
    'agent_configuration_changed': 'AI agent configuration was changed',
    'settings_updated': 'System settings were updated',
    'integration_configured': 'External integration was configured',
    'export_generated': 'Data export was generated',
    'anomaly_detected': 'System detected an anomaly',
    'prediction_generated': 'AI prediction was generated',
    'learning_pattern_updated': 'AI learning pattern was updated'
  }

  return descriptions[this.action] || 'Unknown action performed'
}

// Static methods
auditLogSchema.statics.logAction = async function(data) {
  const logEntry = new this({
    workspace: data.workspace,
    user: data.user,
    action: data.action,
    entity: data.entity,
    details: data.details || {},
    context: data.context || {},
    severity: data.severity || 'low',
    status: data.status || 'success',
    duration: data.duration || 0,
    tags: data.tags || [],
    isSystemGenerated: data.isSystemGenerated || false
  })

  return await logEntry.save()
}

auditLogSchema.statics.getActivitySummary = async function(workspaceId, timeframe = '24h') {
  const timeMap = {
    '1h': 1,
    '24h': 24,
    '7d': 24 * 7,
    '30d': 24 * 30
  }

  const hours = timeMap[timeframe] || 24
  const startTime = new Date(Date.now() - hours * 60 * 60 * 1000)

  const pipeline = [
    {
      $match: {
        workspace: mongoose.Types.ObjectId(workspaceId),
        createdAt: { $gte: startTime }
      }
    },
    {
      $group: {
        _id: '$action',
        count: { $sum: 1 },
        lastOccurrence: { $max: '$createdAt' },
        avgDuration: { $avg: '$duration' }
      }
    },
    {
      $sort: { count: -1 }
    }
  ]

  return await this.aggregate(pipeline)
}

auditLogSchema.statics.getUserActivity = async function(userId, limit = 50) {
  return await this.find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('workspace', 'name')
    .populate('user', 'name email')
}

auditLogSchema.statics.getSecurityEvents = async function(workspaceId, timeframe = '7d') {
  const securityActions = [
    'user_login', 'user_logout', 'user_registered',
    'member_added', 'member_removed', 'member_role_updated',
    'settings_updated', 'integration_configured'
  ]

  const timeMap = {
    '1h': 1,
    '24h': 24,
    '7d': 24 * 7,
    '30d': 24 * 30
  }

  const hours = timeMap[timeframe] || 24 * 7
  const startTime = new Date(Date.now() - hours * 60 * 60 * 1000)

  return await this.find({
    workspace: workspaceId,
    action: { $in: securityActions },
    createdAt: { $gte: startTime }
  }).sort({ createdAt: -1 })
    .populate('user', 'name email')
}

auditLogSchema.statics.getPerformanceMetrics = async function(workspaceId, timeframe = '24h') {
  const timeMap = {
    '1h': 1,
    '24h': 24,
    '7d': 24 * 7,
    '30d': 24 * 30
  }

  const hours = timeMap[timeframe] || 24
  const startTime = new Date(Date.now() - hours * 60 * 60 * 1000)

  const pipeline = [
    {
      $match: {
        workspace: mongoose.Types.ObjectId(workspaceId),
        createdAt: { $gte: startTime },
        duration: { $gt: 0 }
      }
    },
    {
      $group: {
        _id: '$action',
        avgDuration: { $avg: '$duration' },
        maxDuration: { $max: '$duration' },
        minDuration: { $min: '$duration' },
        count: { $sum: 1 }
      }
    },
    {
      $sort: { avgDuration: -1 }
    }
  ]

  return await this.aggregate(pipeline)
}

// Pre-save middleware to add automatic tags
auditLogSchema.pre('save', function(next) {
  // Add automatic tags based on action
  if (this.action.startsWith('bill_')) {
    this.addTag('bill-management')
  }
  if (this.action.startsWith('user_')) {
    this.addTag('user-management')
  }
  if (this.action.startsWith('ai_')) {
    this.addTag('ai-processing')
  }
  if (this.action.includes('workspace')) {
    this.addTag('workspace-management')
  }

  // Add severity-based tags
  if (this.severity === 'high' || this.severity === 'critical') {
    this.addTag('high-priority')
  }

  next()
})

module.exports = mongoose.models.AuditLog || mongoose.model('AuditLog', auditLogSchema)