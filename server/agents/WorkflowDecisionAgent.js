const { AIMetrics } = require('../models/Extended');
const Bill = require('../models/Bill');

class WorkflowDecisionAgent {
  constructor() {
    this.name = 'WORKFLOW_DECISION_AGENT';
    this.autoSaveThreshold = 0.85;
    this.reviewThreshold = 0.6;
    this.adaptiveHistory = [];
    this.performanceMetrics = {
      autoSaveSuccessRate: 0,
      reviewAcceptanceRate: 0,
      userEffortScore: 0
    };
    this.optimizationCycles = 0;
  }

  async process(billData, agentResults) {
    const decisions = [];
    
    // Load historical performance data
    await this.loadPerformanceHistory(billData.userId);
    
    // Collect comprehensive agent inputs
    const agentAnalysis = this.analyzeAgentResults(agentResults);
    
    // Calculate intelligent decision score with multiple factors
    const decisionScore = await this.calculateIntelligentDecisionScore(billData, agentAnalysis, billData.userId);
    
    // Determine optimal workflow path with reasoning
    const workflowDecision = await this.determineOptimalWorkflow(decisionScore, billData, agentAnalysis);
    
    // Apply autonomous threshold optimization
    await this.optimizeThresholds(billData.userId, decisionScore, workflowDecision);
    
    // Set bill status and flags with detailed reasoning
    billData.status = workflowDecision.status;
    billData.reviewFlags = workflowDecision.flags;
    billData.workflowReasoning = workflowDecision.reasoning;

    decisions.push({
      agent: this.name,
      decision: workflowDecision.decision,
      confidence: decisionScore.overall,
      status: workflowDecision.status,
      flags: workflowDecision.flags,
      reasoning: workflowDecision.reasoning,
      thresholds: {
        autoSave: this.autoSaveThreshold,
        review: this.reviewThreshold
      },
      optimizationCycle: this.optimizationCycles,
      timestamp: new Date()
    });

    return {
      decisions,
      workflowDecision,
      decisionScore,
      requiresReview: workflowDecision.status === 'review_required',
      optimizationApplied: this.optimizationCycles > 0
    };
  }

  async loadPerformanceHistory(userId) {
    try {
      // Load recent workflow outcomes
      const recentBills = await Bill.find({
        userId,
        status: { $in: ['auto_saved', 'verified', 'review_required'] },
        createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
      }).sort({ createdAt: -1 }).limit(100);

      // Calculate performance metrics
      this.calculatePerformanceMetrics(recentBills);
      
      // Load AI metrics for historical context
      const aiMetrics = await AIMetrics.findOne({ userId });
      if (aiMetrics && aiMetrics.workflowStats) {
        this.adaptiveHistory = aiMetrics.workflowStats.thresholdAdjustments || [];
      }
      
    } catch (error) {
      console.error('Error loading performance history:', error);
    }
  }

  calculatePerformanceMetrics(recentBills) {
    if (recentBills.length === 0) return;

    // Auto-save success rate (auto-saved bills that weren't later corrected)
    const autoSavedBills = recentBills.filter(b => b.status === 'auto_saved');
    const autoSavedWithoutCorrections = autoSavedBills.filter(b => !b.corrections || b.corrections.length === 0);
    this.performanceMetrics.autoSaveSuccessRate = autoSavedBills.length > 0 ? 
      autoSavedWithoutCorrections.length / autoSavedBills.length : 0;

    // Review acceptance rate (review_required bills that were verified)
    const reviewBills = recentBills.filter(b => b.status === 'review_required');
    const verifiedBills = recentBills.filter(b => b.status === 'verified');
    this.performanceMetrics.reviewAcceptanceRate = reviewBills.length > 0 ? 
      verifiedBills.length / reviewBills.length : 0;

    // User effort score (inverse of corrections per bill)
    const totalCorrections = recentBills.reduce((sum, bill) => sum + (bill.corrections?.length || 0), 0);
    const avgCorrections = totalCorrections / recentBills.length;
    this.performanceMetrics.userEffortScore = Math.max(0, 1 - (avgCorrections / 5)); // Normalize to 0-1
  }

  analyzeAgentResults(agentResults) {
    const analysis = {
      confidenceAgent: null,
      errorAgent: null,
      learningAgent: null,
      anomalyAgent: null,
      contextAgent: null,
      overallRisk: 0,
      positiveIndicators: [],
      negativeIndicators: []
    };

    // Extract results from each agent
    agentResults.forEach(result => {
      if (result.agent === 'OCR_CONFIDENCE_AGENT') {
        analysis.confidenceAgent = result;
        if (result.overallConfidence > 0.8) {
          analysis.positiveIndicators.push('High OCR confidence');
        } else if (result.overallConfidence < 0.6) {
          analysis.negativeIndicators.push('Low OCR confidence');
        }
      }
      
      if (result.agent === 'ERROR_DETECTION_AGENT') {
        analysis.errorAgent = result;
        if (result.hasErrors) {
          analysis.overallRisk += 0.3;
          analysis.negativeIndicators.push(`${result.errors.length} errors detected`);
        } else {
          analysis.positiveIndicators.push('No errors detected');
        }
      }
      
      if (result.agent === 'LEARNING_AGENT') {
        analysis.learningAgent = result;
        if (result.appliedCorrections && result.appliedCorrections.length > 0) {
          analysis.positiveIndicators.push(`${result.appliedCorrections.length} learned corrections applied`);
        }
      }
      
      if (result.agent === 'ANOMALY_DETECTION_AGENT') {
        analysis.anomalyAgent = result;
        if (result.requiresReview) {
          analysis.overallRisk += 0.4;
          analysis.negativeIndicators.push('Anomalies detected');
        }
      }
      
      if (result.agent === 'CONTEXT_UNDERSTANDING_AGENT') {
        analysis.contextAgent = result;
        if (result.billType && result.billType.confidence > 0.8) {
          analysis.positiveIndicators.push('Strong context understanding');
        }
      }
    });

    return analysis;
  }

  async calculateIntelligentDecisionScore(billData, agentAnalysis, userId) {
    const score = {
      confidence: 0,
      errorPenalty: 0,
      learningBoost: 0,
      anomalyPenalty: 0,
      contextBoost: 0,
      historicalBoost: 0,
      overall: 0
    };

    // Base confidence score with intelligent weighting
    if (agentAnalysis.confidenceAgent) {
      score.confidence = agentAnalysis.confidenceAgent.overallConfidence || 0;
      
      // Apply confidence reliability based on historical accuracy
      const reliabilityFactor = await this.getConfidenceReliabilityFactor(userId);
      score.confidence *= reliabilityFactor;
    }

    // Intelligent error penalty with severity weighting
    if (agentAnalysis.errorAgent && agentAnalysis.errorAgent.hasErrors) {
      const errors = agentAnalysis.errorAgent.errors || [];
      const criticalErrors = errors.filter(e => e.severity === 'critical' || e.severity === 'high').length;
      const mediumErrors = errors.filter(e => e.severity === 'medium').length;
      
      score.errorPenalty = (criticalErrors * 0.4) + (mediumErrors * 0.2);
      
      // Reduce penalty if corrections are available
      if (agentAnalysis.errorAgent.corrections && agentAnalysis.errorAgent.corrections.length > 0) {
        score.errorPenalty *= 0.6; // 40% reduction if corrections are suggested
      }
    }

    // Learning boost with effectiveness weighting
    if (agentAnalysis.learningAgent) {
      const appliedCorrections = agentAnalysis.learningAgent.appliedCorrections?.length || 0;
      const learningEffectiveness = agentAnalysis.learningAgent.learningStats?.currentEffectiveness || 0;
      
      score.learningBoost = Math.min(0.15, appliedCorrections * 0.03) * (1 + learningEffectiveness);
    }

    // Anomaly penalty with risk assessment
    if (agentAnalysis.anomalyAgent) {
      const riskScore = agentAnalysis.anomalyAgent.riskScore || 0;
      score.anomalyPenalty = Math.min(0.3, riskScore * 0.02);
    }

    // Context understanding boost
    if (agentAnalysis.contextAgent && agentAnalysis.contextAgent.billType) {
      score.contextBoost = agentAnalysis.contextAgent.billType.confidence * 0.1;
    }

    // Historical performance boost
    score.historicalBoost = this.calculateHistoricalBoost();

    // Calculate overall score with intelligent weighting
    score.overall = Math.max(0, Math.min(1, 
      score.confidence + 
      score.learningBoost + 
      score.contextBoost + 
      score.historicalBoost - 
      score.errorPenalty - 
      score.anomalyPenalty
    ));

    return score;
  }

  async determineOptimalWorkflow(decisionScore, billData, agentAnalysis) {
    const flags = [];
    const reasoning = [];
    let decision = 'REQUIRE_REVIEW';
    let status = 'review_required';

    // Intelligent flag generation
    this.generateIntelligentFlags(billData, agentAnalysis, flags, reasoning);

    // Advanced decision logic with multiple pathways
    if (decisionScore.overall >= this.autoSaveThreshold && flags.length === 0) {
      decision = 'AUTO_SAVE';
      status = 'auto_saved';
      reasoning.unshift('High confidence with no blocking flags');
      
    } else if (decisionScore.overall >= this.autoSaveThreshold && this.canOverrideFlags(flags)) {
      decision = 'AUTO_SAVE_WITH_OVERRIDE';
      status = 'auto_saved';
      reasoning.unshift('High confidence overrides minor flags');
      
    } else if (decisionScore.overall >= this.reviewThreshold) {
      decision = 'REQUIRE_REVIEW';
      status = 'review_required';
      reasoning.unshift('Moderate confidence requires human verification');
      
    } else {
      decision = 'REQUIRE_REVIEW';
      status = 'review_required';
      flags.push('LOW_CONFIDENCE');
      reasoning.unshift('Low confidence requires comprehensive review');
    }

    // Add performance-based reasoning
    if (this.performanceMetrics.autoSaveSuccessRate > 0.9) {
      reasoning.push('Historical auto-save performance is excellent');
    } else if (this.performanceMetrics.autoSaveSuccessRate < 0.7) {
      reasoning.push('Historical auto-save performance suggests caution');
    }

    return {
      decision,
      status,
      flags,
      reasoning,
      confidence: decisionScore.overall,
      overrideApplied: decision.includes('OVERRIDE')
    };
  }

  generateIntelligentFlags(billData, agentAnalysis, flags, reasoning) {
    // Critical amount flag
    if (billData.grandTotal > 10000) {
      flags.push('CRITICAL_AMOUNT');
      reasoning.push(`Extremely high amount: $${billData.grandTotal}`);
    } else if (billData.grandTotal > 1000) {
      flags.push('HIGH_AMOUNT');
      reasoning.push(`High amount requires verification: $${billData.grandTotal}`);
    }

    // Item complexity flag
    if (billData.items && billData.items.length > 20) {
      flags.push('COMPLEX_BILL');
      reasoning.push(`Complex bill with ${billData.items.length} items`);
    }

    // Error-based flags
    if (agentAnalysis.errorAgent && agentAnalysis.errorAgent.hasErrors) {
      const criticalErrors = agentAnalysis.errorAgent.errors.filter(e => e.severity === 'critical').length;
      if (criticalErrors > 0) {
        flags.push('CRITICAL_ERRORS');
        reasoning.push(`${criticalErrors} critical errors detected`);
      }
    }

    // Anomaly-based flags
    if (agentAnalysis.anomalyAgent && agentAnalysis.anomalyAgent.riskScore > 10) {
      flags.push('HIGH_RISK_ANOMALY');
      reasoning.push('High-risk anomalies detected');
    }

    // Context-based flags
    if (agentAnalysis.contextAgent && agentAnalysis.contextAgent.billType) {
      if (agentAnalysis.contextAgent.billType.confidence < 0.5) {
        flags.push('UNCERTAIN_CONTEXT');
        reasoning.push('Bill type classification uncertain');
      }
    }

    // Time-based flags
    const hour = new Date().getHours();
    if (hour < 6 || hour > 22) {
      flags.push('OFF_HOURS_PROCESSING');
      reasoning.push('Processing during off-hours');
    }
  }

  canOverrideFlags(flags) {
    // Define which flags can be overridden by high confidence
    const overridableFlags = ['HIGH_AMOUNT', 'MANY_ITEMS', 'OFF_HOURS_PROCESSING', 'UNCERTAIN_CONTEXT'];
    const criticalFlags = ['CRITICAL_AMOUNT', 'CRITICAL_ERRORS', 'HIGH_RISK_ANOMALY'];
    
    const hasCriticalFlags = flags.some(flag => criticalFlags.includes(flag));
    const hasOnlyOverridableFlags = flags.every(flag => overridableFlags.includes(flag));
    
    return !hasCriticalFlags && hasOnlyOverridableFlags;
  }

  async optimizeThresholds(userId, decisionScore, workflowDecision) {
    // Autonomous threshold optimization based on performance
    const shouldOptimize = this.optimizationCycles % 10 === 0; // Optimize every 10 cycles
    
    if (!shouldOptimize) {
      this.optimizationCycles++;
      return;
    }

    const oldAutoSave = this.autoSaveThreshold;
    const oldReview = this.reviewThreshold;
    
    // Optimize based on performance metrics
    if (this.performanceMetrics.autoSaveSuccessRate > 0.95 && this.performanceMetrics.userEffortScore > 0.8) {
      // Performance is excellent, can be more aggressive
      this.autoSaveThreshold = Math.max(0.75, this.autoSaveThreshold - 0.02);
      this.reviewThreshold = Math.max(0.5, this.reviewThreshold - 0.02);
      
    } else if (this.performanceMetrics.autoSaveSuccessRate < 0.8 || this.performanceMetrics.userEffortScore < 0.6) {
      // Performance is poor, be more conservative
      this.autoSaveThreshold = Math.min(0.95, this.autoSaveThreshold + 0.03);
      this.reviewThreshold = Math.min(0.8, this.reviewThreshold + 0.02);
    }

    // Log threshold changes
    if (oldAutoSave !== this.autoSaveThreshold || oldReview !== this.reviewThreshold) {
      await this.logThresholdAdjustment(userId, {
        oldAutoSave,
        newAutoSave: this.autoSaveThreshold,
        oldReview,
        newReview: this.reviewThreshold,
        reason: this.generateOptimizationReason(),
        performanceMetrics: { ...this.performanceMetrics }
      });
    }

    this.optimizationCycles++;
  }

  async getConfidenceReliabilityFactor(userId) {
    try {
      const aiMetrics = await AIMetrics.findOne({ userId });
      if (aiMetrics && aiMetrics.agentMetrics) {
        const confidenceAgentMetric = aiMetrics.agentMetrics.find(m => m.agentName === 'OCR_CONFIDENCE_AGENT');
        if (confidenceAgentMetric) {
          // Return reliability factor between 0.8 and 1.2
          return 0.8 + (confidenceAgentMetric.successRate * 0.4);
        }
      }
    } catch (error) {
      console.error('Error getting confidence reliability factor:', error);
    }
    return 1.0; // Default reliability
  }

  calculateHistoricalBoost() {
    // Boost based on recent performance trends
    if (this.performanceMetrics.autoSaveSuccessRate > 0.9 && this.performanceMetrics.userEffortScore > 0.8) {
      return 0.05; // Small boost for excellent performance
    } else if (this.performanceMetrics.autoSaveSuccessRate < 0.7) {
      return -0.05; // Small penalty for poor performance
    }
    return 0;
  }

  generateOptimizationReason() {
    const reasons = [];
    
    if (this.performanceMetrics.autoSaveSuccessRate > 0.95) {
      reasons.push('Excellent auto-save success rate');
    } else if (this.performanceMetrics.autoSaveSuccessRate < 0.8) {
      reasons.push('Poor auto-save success rate');
    }
    
    if (this.performanceMetrics.userEffortScore > 0.8) {
      reasons.push('Low user correction effort');
    } else if (this.performanceMetrics.userEffortScore < 0.6) {
      reasons.push('High user correction effort');
    }
    
    return reasons.join('; ') || 'Routine optimization cycle';
  }

  async logThresholdAdjustment(userId, adjustment) {
    try {
      await AIMetrics.findOneAndUpdate(
        { userId },
        {
          $push: {
            'workflowStats.thresholdAdjustments': {
              date: new Date(),
              ...adjustment
            }
          },
          $set: {
            'workflowStats.autoSaveRate': this.performanceMetrics.autoSaveSuccessRate,
            'workflowStats.reviewRate': this.performanceMetrics.reviewAcceptanceRate,
            'workflowStats.currentThresholds': {
              autoSave: this.autoSaveThreshold,
              review: this.reviewThreshold
            }
          }
        },
        { upsert: true }
      );
    } catch (error) {
      console.error('Error logging threshold adjustment:', error);
    }
  }

  // Method to update thresholds based on user feedback (preserved for compatibility)
  updateThresholds(userFeedback) {
    if (userFeedback.autoSaveAcceptanceRate < 0.8) {
      this.autoSaveThreshold = Math.min(0.95, this.autoSaveThreshold + 0.05);
    } else if (userFeedback.autoSaveAcceptanceRate > 0.95) {
      this.autoSaveThreshold = Math.max(0.7, this.autoSaveThreshold - 0.02);
    }

    if (userFeedback.reviewAcceptanceRate < 0.9) {
      this.reviewThreshold = Math.min(0.8, this.reviewThreshold + 0.05);
    }
  }

  getWorkflowStats() {
    return {
      autoSaveThreshold: this.autoSaveThreshold,
      reviewThreshold: this.reviewThreshold,
      name: this.name,
      performanceMetrics: { ...this.performanceMetrics },
      optimizationCycles: this.optimizationCycles,
      adaptiveHistory: this.adaptiveHistory.length
    };
  }
}

module.exports = WorkflowDecisionAgent;