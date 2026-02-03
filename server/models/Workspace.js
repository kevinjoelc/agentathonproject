const mongoose = require('mongoose')

const workspaceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    maxlength: 500
  },
  businessType: {
    type: String,
    enum: ['retail', 'restaurant', 'service', 'manufacturing', 'healthcare', 'education', 'other'],
    default: 'other'
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: {
      type: String,
      enum: ['owner', 'admin', 'editor', 'viewer'],
      default: 'viewer'
    },
    permissions: [{
      type: String,
      enum: ['view_bills', 'create_bills', 'edit_bills', 'delete_bills', 'view_analytics', 'manage_members', 'export_data']
    }],
    joinedAt: {
      type: Date,
      default: Date.now
    }
  }],
  settings: {
    currency: {
      type: String,
      default: 'USD'
    },
    timezone: {
      type: String,
      default: 'UTC'
    },
    autoProcessing: {
      type: Boolean,
      default: true
    },
    confidenceThreshold: {
      type: Number,
      default: 0.8,
      min: 0,
      max: 1
    },
    categories: [{
      name: String,
      color: String,
      description: String
    }],
    integrations: {
      accounting: {
        enabled: Boolean,
        provider: String,
        config: mongoose.Schema.Types.Mixed
      },
      storage: {
        enabled: Boolean,
        provider: String,
        config: mongoose.Schema.Types.Mixed
      }
    }
  },
  statistics: {
    totalBills: {
      type: Number,
      default: 0
    },
    totalAmount: {
      type: Number,
      default: 0
    },
    averageAccuracy: {
      type: Number,
      default: 0
    },
    lastActivity: {
      type: Date,
      default: Date.now
    }
  },
  subscription: {
    plan: {
      type: String,
      enum: ['free', 'basic', 'pro', 'enterprise'],
      default: 'free'
    },
    limits: {
      billsPerMonth: {
        type: Number,
        default: 100
      },
      storageGB: {
        type: Number,
        default: 1
      },
      members: {
        type: Number,
        default: 3
      }
    },
    usage: {
      billsThisMonth: {
        type: Number,
        default: 0
      },
      storageUsed: {
        type: Number,
        default: 0
      }
    }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
})

// Indexes
workspaceSchema.index({ owner: 1 })
workspaceSchema.index({ 'members.user': 1 })
workspaceSchema.index({ businessType: 1 })
workspaceSchema.index({ isActive: 1 })

// Virtual for member count
workspaceSchema.virtual('memberCount').get(function() {
  return this.members.length
})

// Methods
workspaceSchema.methods.addMember = function(userId, role = 'viewer', permissions = ['view_bills']) {
  const existingMember = this.members.find(member => member.user.toString() === userId.toString())
  if (existingMember) {
    throw new Error('User is already a member of this workspace')
  }

  this.members.push({
    user: userId,
    role,
    permissions
  })

  return this.save()
}

workspaceSchema.methods.removeMember = function(userId) {
  this.members = this.members.filter(member => member.user.toString() !== userId.toString())
  return this.save()
}

workspaceSchema.methods.updateMemberRole = function(userId, role, permissions) {
  const member = this.members.find(member => member.user.toString() === userId.toString())
  if (!member) {
    throw new Error('User is not a member of this workspace')
  }

  member.role = role
  if (permissions) {
    member.permissions = permissions
  }

  return this.save()
}

workspaceSchema.methods.hasPermission = function(userId, permission) {
  const member = this.members.find(member => member.user.toString() === userId.toString())
  if (!member) return false

  // Owner has all permissions
  if (member.role === 'owner') return true

  return member.permissions.includes(permission)
}

workspaceSchema.methods.updateStatistics = function(billData) {
  this.statistics.totalBills += 1
  this.statistics.totalAmount += billData.total || 0
  this.statistics.lastActivity = new Date()

  // Update usage
  this.subscription.usage.billsThisMonth += 1

  return this.save()
}

workspaceSchema.methods.checkLimits = function() {
  const limits = this.subscription.limits
  const usage = this.subscription.usage

  return {
    bills: {
      used: usage.billsThisMonth,
      limit: limits.billsPerMonth,
      exceeded: usage.billsThisMonth >= limits.billsPerMonth
    },
    storage: {
      used: usage.storageUsed,
      limit: limits.storageGB,
      exceeded: usage.storageUsed >= limits.storageGB
    },
    members: {
      used: this.members.length,
      limit: limits.members,
      exceeded: this.members.length >= limits.members
    }
  }
}

// Static methods
workspaceSchema.statics.findByUser = function(userId) {
  return this.find({
    $or: [
      { owner: userId },
      { 'members.user': userId }
    ],
    isActive: true
  }).populate('owner', 'name email').populate('members.user', 'name email')
}

workspaceSchema.statics.findWithPermission = function(userId, permission) {
  return this.find({
    $or: [
      { owner: userId },
      { 
        'members': {
          $elemMatch: {
            user: userId,
            permissions: permission
          }
        }
      }
    ],
    isActive: true
  })
}

module.exports = mongoose.models.Workspace || mongoose.model('Workspace', workspaceSchema)