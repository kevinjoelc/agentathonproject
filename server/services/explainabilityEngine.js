const { ExplanationLog } = require('../models/Explainability');

class ExplainabilityEngine {
  constructor() {
    this.name = 'EXPLAINABILITY_ENGINE';
    this.explanationGenerators = new Map();
    this.initializeGenerators();
  }

  initializeGenerators() {
    // Register explanation generators for each agent
    this.explanationGenerators.set('OCR_CONFIDENCE_AGENT', this.generateConfidenceExplanations.bind(this));
    this.explanationGenerators.set('ERROR_DETECTION_AGENT', this.generateErrorExplanations.bind(this));
    this.explanationGenerators.set('LEARNING_AGENT', this.generateLearningExplanations.bind(this));
    this.explanationGenerators.set('WORKFLOW_DECISION_AGENT', this.generateWorkflowExplanations.bind(this));
    this.explanationGenerators.set('DUPLICATE_DETECTION_AGENT', this.generateDuplicateExplanations.bind(this));
    this.explanationGenerators.set('ANOMALY_DETECTION_AGENT', this.generateAnomalyExplanations.bind(this));
    this.explanationGenerators.set('BUSINESS_INTELLIGENCE_AGENT', this.generateBusinessExplanations.bind(this));
    this.explanationGenerators.set('PREDICTIVE_FORECASTING_AGENT', this.generatePredictionExplanations.bind(this));
    this.explanationGenerators.set('CONTEXT_UNDERSTANDING_AGENT', this.generateContextExplanations.bind(this));
  }

  async explainAgentDecisions(billId, userId, agentResults, billData) {
    const explanations = [];

    try {
      for (const [agentName, result] of Object.entries(agentResults)) {
        if (this.explanationGenerators.has(agentName)) {
          const generator = this.explanationGenerators.get(agentName);
          const agentExplanations = await generator(result, billData, agentResults);
          
          explanations.push({
            agentName,
            explanations: agentExplanations,
            timestamp: new Date()
          });
        }
      }

      // Store explanations persistently
      await this.storeExplanations(billId, userId, explanations);

      return {
        totalExplanations: explanations.reduce((sum, agent) => sum + agent.explanations.length, 0),
        agentExplanations: explanations,
        summary: this.generateOverallSummary(explanations, billData)
      };

    } catch (error) {
      console.error('Error generating explanations:', error);
      return { error: error.message, explanations: [] };
    }
  }

  generateConfidenceExplanations(result, billData) {
    const explanations = [];

    if (result.decisions) {
      result.decisions.forEach(decision => {
        let explanation = '';
        let reasoning = [];

        if (decision.confidence > 0.9) {
          reasoning.push('Very high OCR clarity detected');
          reasoning.push('Text pattern matches known formats perfectly');
        } else if (decision.confidence > 0.7) {
          reasoning.push('Good OCR quality with minor uncertainties');
          reasoning.push('Pattern recognition successful');
        } else if (decision.confidence > 0.5) {
          reasoning.push('Moderate OCR quality detected');
          reasoning.push('Some character ambiguity present');
        } else {
          reasoning.push('Poor OCR quality detected');
          reasoning.push('Significant character recognition issues');
        }

        // Add field-specific reasoning
        if (decision.field === 'grandTotal') {
          if (billData.items && billData.items.length > 0) {
            const itemsSum = billData.items.reduce((sum, item) => sum + item.total, 0);
            const diff = Math.abs(billData.grandTotal - itemsSum);
            if (diff < 1) {
              reasoning.push('Total matches sum of individual items');
            } else {
              reasoning.push(`Total differs from items sum by $${diff.toFixed(2)}`);
            }
          }
        }

        if (decision.reasoning) {
          reasoning.push(decision.reasoning);
        }

        explanation = `${decision.field}: ${(decision.confidence * 100).toFixed(1)}% confidence - ${reasoning.join('; ')}`;

        explanations.push({
          type: 'confidence_analysis',
          field: decision.field,
          confidence: decision.confidence,
          explanation,
          reasoning: reasoning,
          decision: decision.decision,
          impact: decision.confidence > 0.8 ? 'high' : decision.confidence > 0.6 ? 'medium' : 'low'
        });
      });
    }

    return explanations;
  }

  generateErrorExplanations(result, billData) {
    const explanations = [];

    if (result.errors && result.errors.length > 0) {
      result.errors.forEach(error => {
        let explanation = '';
        let reasoning = [];

        switch (error.type) {
          case 'CALCULATION_ERROR':
            explanation = `Mathematical inconsistency detected in ${error.field}`;
            reasoning.push(`Expected: ${error.expected}, Found: ${error.actual}`);
            if (error.rootCause) {
              reasoning.push(`Root cause: ${error.rootCause.replace(/_/g, ' ').toLowerCase()}`);
            }
            break;

          case 'GRAND_TOTAL_ERROR':
            explanation = 'Grand total does not match calculated sum';
            reasoning.push(`Calculated total: $${error.expected.toFixed(2)}`);
            reasoning.push(`Bill shows: $${error.actual.toFixed(2)}`);
            if (error.rootCause) {
              reasoning.push(`Likely cause: ${error.rootCause.replace(/_/g, ' ').toLowerCase()}`);
            }
            break;

          case 'LOGICAL_ERROR':
            explanation = `Logical inconsistency in ${error.field}`;
            reasoning.push(error.message);
            if (error.rootCause) {
              reasoning.push(`Cause: ${error.rootCause.replace(/_/g, ' ').toLowerCase()}`);
            }
            break;

          case 'OCR_PATTERN_ERROR':
            explanation = 'OCR error detected based on learned patterns';
            reasoning.push(error.message);
            if (error.suggestedFix) {
              reasoning.push(`Suggested correction: ${error.suggestedFix}`);
            }
            break;
        }

        explanations.push({
          type: 'error_detection',
          field: error.field,
          errorType: error.type,
          severity: error.severity,
          explanation,
          reasoning: reasoning,
          confidence: error.confidence || 0.8,
          impact: error.severity === 'high' ? 'critical' : error.severity === 'medium' ? 'moderate' : 'minor'
        });
      });
    }

    if (result.corrections && result.corrections.length > 0) {
      result.corrections.forEach(correction => {
        explanations.push({
          type: 'error_correction',
          field: correction.field,
          explanation: `Auto-correction applied: ${correction.original} → ${correction.corrected}`,
          reasoning: [correction.reasoning || correction.reason || 'Intelligent correction based on error analysis'],
          confidence: correction.confidence,
          impact: 'improvement'
        });
      });
    }

    return explanations;
  }

  generateLearningExplanations(result, billData) {
    const explanations = [];

    if (result.appliedCorrections && result.appliedCorrections.length > 0) {
      result.appliedCorrections.forEach(correction => {
        let explanation = '';
        let reasoning = [];

        switch (correction.source) {
          case 'short_term_memory':
            explanation = `Recent learning pattern applied to ${correction.field}`;
            reasoning.push('Based on corrections from last 7 days');
            reasoning.push(`Changed "${correction.original}" to "${correction.corrected}"`);
            break;

          case 'long_term_memory':
            explanation = `Established learning pattern applied to ${correction.field}`;
            reasoning.push('Based on consistent historical corrections');
            reasoning.push(`Applied learned correction: ${correction.original} → ${correction.corrected}`);
            break;

          case 'handwriting_profile':
            explanation = `Handwriting-specific correction applied to ${correction.field}`;
            reasoning.push('Based on your personal handwriting patterns');
            reasoning.push(`Character correction: ${correction.original} → ${correction.corrected}`);
            break;
        }

        explanations.push({
          type: 'learning_application',
          field: correction.field,
          explanation,
          reasoning: reasoning,
          confidence: correction.confidence,
          learningSource: correction.source,
          impact: 'accuracy_improvement'
        });
      });
    }

    if (result.learningStats) {
      const stats = result.learningStats;
      explanations.push({
        type: 'learning_status',
        explanation: `Learning system active with ${stats.shortTermPatterns} recent patterns and ${stats.longTermPatterns} established patterns`,
        reasoning: [
          `Short-term memory: ${stats.shortTermPatterns} patterns`,
          `Long-term memory: ${stats.longTermPatterns} patterns`,
          `Handwriting profiles: ${stats.handwritingProfiles} profiles`
        ],
        confidence: 0.9,
        impact: 'system_intelligence'
      });
    }

    return explanations;
  }

  generateWorkflowExplanations(result, billData) {
    const explanations = [];

    if (result.workflowDecision) {
      const decision = result.workflowDecision;
      let explanation = '';
      let reasoning = [];

      switch (decision.decision) {
        case 'AUTO_SAVE':
          explanation = `Bill automatically saved with ${(decision.confidence * 100).toFixed(1)}% confidence`;
          reasoning.push(`Confidence score (${(decision.confidence * 100).toFixed(1)}%) exceeds auto-save threshold`);
          reasoning.push('No critical flags detected');
          if (decision.reasoning) {
            reasoning.push(...decision.reasoning);
          }
          break;

        case 'AUTO_SAVE_WITH_OVERRIDE':
          explanation = 'Bill auto-saved despite minor flags due to high confidence';
          reasoning.push(`High confidence (${(decision.confidence * 100).toFixed(1)}%) overrides minor concerns`);
          reasoning.push(`Flags present: ${decision.flags.join(', ')}`);
          break;

        case 'REQUIRE_REVIEW':
          explanation = 'Manual review required due to confidence or complexity factors';
          if (decision.confidence < 0.6) {
            reasoning.push(`Low confidence score: ${(decision.confidence * 100).toFixed(1)}%`);
          }
          if (decision.flags && decision.flags.length > 0) {
            reasoning.push(`Review flags: ${decision.flags.join(', ')}`);
          }
          break;
      }

      explanations.push({
        type: 'workflow_decision',
        decision: decision.decision,
        explanation,
        reasoning: reasoning,
        confidence: decision.confidence,
        flags: decision.flags || [],
        impact: decision.decision.includes('AUTO_SAVE') ? 'automation' : 'manual_review'
      });
    }

    if (result.decisionScore) {
      const score = result.decisionScore;
      explanations.push({
        type: 'decision_scoring',
        explanation: `Overall decision score: ${(score.overall * 100).toFixed(1)}%`,
        reasoning: [
          `Base confidence: ${(score.confidence * 100).toFixed(1)}%`,
          `Error penalty: -${(score.errorPenalty * 100).toFixed(1)}%`,
          `Learning boost: +${(score.learningBoost * 100).toFixed(1)}%`,
          `Historical adjustment: ${score.historicalBoost >= 0 ? '+' : ''}${(score.historicalBoost * 100).toFixed(1)}%`
        ],
        confidence: 0.95,
        impact: 'decision_logic'
      });
    }

    return explanations;
  }

  generateDuplicateExplanations(result, billData) {
    const explanations = [];

    if (result.isDuplicate) {
      explanations.push({
        type: 'duplicate_detection',
        explanation: `Duplicate bill detected - ${result.duplicateType} match found`,
        reasoning: [
          result.duplicateType === 'EXACT' ? 'Identical image fingerprint detected' : 'High similarity to existing bill',
          `Original bill date: ${result.originalBill?.createdAt ? new Date(result.originalBill.createdAt).toLocaleDateString() : 'Unknown'}`,
          result.similarity ? `Similarity score: ${(result.similarity * 100).toFixed(1)}%` : 'Exact match'
        ],
        confidence: result.duplicateType === 'EXACT' ? 1.0 : result.similarity || 0.9,
        impact: 'duplicate_prevention'
      });
    } else {
      explanations.push({
        type: 'duplicate_check',
        explanation: 'No duplicate bills detected',
        reasoning: [
          `Checked against ${result.checkedBills || 0} recent bills`,
          'Image fingerprint is unique',
          'OCR content shows no significant similarity'
        ],
        confidence: 0.9,
        impact: 'validation'
      });
    }

    return explanations;
  }

  generateAnomalyExplanations(result, billData) {
    const explanations = [];

    if (result.anomalies && result.anomalies.length > 0) {
      result.anomalies.forEach(anomaly => {
        let explanation = '';
        let reasoning = [];

        switch (anomaly.anomalyType) {
          case 'unusual_amount':
            explanation = `Unusually high bill amount detected: $${anomaly.detectedValue}`;
            reasoning.push(`Amount is ${((anomaly.detectedValue / anomaly.expectedRange.max - 1) * 100).toFixed(0)}% above normal range`);
            reasoning.push(`Expected range: $0 - $${anomaly.expectedRange.max.toFixed(2)}`);
            break;

          case 'suspicious_quantity':
            explanation = `Suspicious quantity detected: ${anomaly.detectedValue} items`;
            reasoning.push(`Quantity exceeds normal range of 1-${anomaly.expectedRange.max}`);
            reasoning.push('May indicate OCR error or unusual purchase');
            break;

          case 'price_deviation':
            explanation = `Price deviation detected for item`;
            reasoning.push(`Price $${anomaly.detectedValue} deviates from historical average`);
            reasoning.push(`Expected range: $0 - $${anomaly.expectedRange.max.toFixed(2)}`);
            break;

          case 'pattern_break':
            explanation = 'Unusual pattern detected in bill data';
            reasoning.push(anomaly.description);
            break;

          case 'fraud_indicator':
            explanation = 'Potential fraud indicator detected';
            reasoning.push(anomaly.description);
            reasoning.push('Requires manual verification');
            break;
        }

        explanations.push({
          type: 'anomaly_detection',
          anomalyType: anomaly.anomalyType,
          severity: anomaly.severity,
          explanation,
          reasoning: reasoning,
          confidence: 0.8,
          impact: anomaly.severity === 'critical' ? 'critical' : 'warning'
        });
      });
    }

    if (result.riskScore) {
      explanations.push({
        type: 'risk_assessment',
        explanation: `Overall risk score: ${result.riskScore}/100`,
        reasoning: [
          result.riskScore > 15 ? 'High risk detected' : result.riskScore > 5 ? 'Moderate risk detected' : 'Low risk detected',
          `Based on ${result.anomalies?.length || 0} anomalies detected`,
          'Risk score calculated from anomaly severity and frequency'
        ],
        confidence: 0.85,
        impact: result.riskScore > 15 ? 'high_risk' : 'risk_assessment'
      });
    }

    return explanations;
  }

  generateBusinessExplanations(result, billData) {
    const explanations = [];

    if (result.insights && result.insights.spending) {
      const spending = result.insights.spending;
      explanations.push({
        type: 'spending_analysis',
        explanation: `Spending analysis: $${spending.totalSpent?.toFixed(2)} across ${spending.billCount} bills`,
        reasoning: [
          `Average bill amount: $${spending.avgBillAmount?.toFixed(2)}`,
          `Daily average: $${spending.dailyAverage?.toFixed(2)}`,
          spending.spendingVelocity > 1.1 ? 'Spending increased compared to previous period' : 
          spending.spendingVelocity < 0.9 ? 'Spending decreased compared to previous period' : 'Spending stable'
        ],
        confidence: 0.9,
        impact: 'business_insight'
      });
    }

    if (result.insights && result.insights.trends) {
      const trends = result.insights.trends;
      explanations.push({
        type: 'trend_analysis',
        explanation: `Spending trend: ${trends.weeklyTrend?.direction || 'stable'}`,
        reasoning: [
          `Weekly trend: ${trends.weeklyTrend?.direction} by ${trends.weeklyTrend?.percentage?.toFixed(1)}%`,
          `Top trending items: ${trends.trendingItems?.slice(0, 3).map(item => item.item).join(', ') || 'None'}`,
          'Based on recent purchase patterns and frequency analysis'
        ],
        confidence: 0.8,
        impact: 'trend_insight'
      });
    }

    return explanations;
  }

  generatePredictionExplanations(result, billData) {
    const explanations = [];

    if (result.predictions && result.predictions.inventory) {
      result.predictions.inventory.slice(0, 3).forEach(prediction => {
        explanations.push({
          type: 'inventory_prediction',
          explanation: `${prediction.itemName} predicted to run out in ${prediction.predictedDepletionDays} days`,
          reasoning: [
            `Based on consumption rate of ${prediction.avgConsumptionRate?.toFixed(1)} days between purchases`,
            `Last purchased: ${prediction.lastPurchaseDate ? new Date(prediction.lastPurchaseDate).toLocaleDateString() : 'Unknown'}`,
            `Prediction confidence: ${(prediction.confidence * 100).toFixed(1)}%`
          ],
          confidence: prediction.confidence,
          impact: prediction.predictedDepletionDays <= 3 ? 'urgent' : 'planning'
        });
      });
    }

    if (result.predictions && result.predictions.demand) {
      result.predictions.demand.slice(0, 2).forEach(forecast => {
        explanations.push({
          type: 'demand_forecast',
          explanation: `${forecast.itemName} demand forecast: ${forecast.predictedDemand} units next month`,
          reasoning: [
            `Current average demand: ${forecast.currentAvgDemand} units`,
            `Trend: ${forecast.trend}`,
            `Based on ${forecast.forecasts?.length || 0} months of data`
          ],
          confidence: forecast.forecasts?.[0]?.confidence || 0.7,
          impact: 'demand_planning'
        });
      });
    }

    return explanations;
  }

  generateContextExplanations(result, billData) {
    const explanations = [];

    if (result.billType) {
      explanations.push({
        type: 'context_classification',
        explanation: `Bill classified as ${result.billType.type} with ${(result.billType.confidence * 100).toFixed(1)}% confidence`,
        reasoning: [
          `Classification based on shop name and item patterns`,
          `Confidence score: ${(result.billType.confidence * 100).toFixed(1)}%`,
          result.billType.confidence > 0.8 ? 'High confidence classification' : 'Moderate confidence classification'
        ],
        confidence: result.billType.confidence,
        impact: 'context_understanding'
      });
    }

    if (result.categorizedItems && result.categorizedItems.length > 0) {
      const categories = result.categorizedItems.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
      }, {});

      explanations.push({
        type: 'item_categorization',
        explanation: `Items categorized: ${Object.keys(categories).join(', ')}`,
        reasoning: [
          `${result.categorizedItems.length} items automatically categorized`,
          ...Object.entries(categories).map(([cat, count]) => `${count} ${cat} items`),
          'Categories based on item name pattern recognition'
        ],
        confidence: 0.8,
        impact: 'organization'
      });
    }

    return explanations;
  }

  generateOverallSummary(explanations, billData) {
    const totalExplanations = explanations.reduce((sum, agent) => sum + agent.explanations.length, 0);
    const highImpactCount = explanations.reduce((sum, agent) => 
      sum + agent.explanations.filter(exp => ['critical', 'high_risk', 'urgent'].includes(exp.impact)).length, 0);
    
    const avgConfidence = explanations.reduce((sum, agent) => {
      const agentAvg = agent.explanations.reduce((s, exp) => s + (exp.confidence || 0), 0) / agent.explanations.length;
      return sum + (agentAvg || 0);
    }, 0) / explanations.length;

    return {
      totalExplanations,
      highImpactCount,
      averageConfidence: avgConfidence,
      summary: `Generated ${totalExplanations} explanations across ${explanations.length} AI agents with ${(avgConfidence * 100).toFixed(1)}% average confidence`,
      needsAttention: highImpactCount > 0
    };
  }

  async storeExplanations(billId, userId, explanations) {
    try {
      const explanationLog = new ExplanationLog({
        billId,
        userId,
        explanations,
        generatedAt: new Date(),
        totalExplanations: explanations.reduce((sum, agent) => sum + agent.explanations.length, 0)
      });

      await explanationLog.save();
      return explanationLog._id;
    } catch (error) {
      console.error('Error storing explanations:', error);
      return null;
    }
  }

  async getExplanationsForBill(billId) {
    try {
      return await ExplanationLog.findOne({ billId }).sort({ generatedAt: -1 });
    } catch (error) {
      console.error('Error retrieving explanations:', error);
      return null;
    }
  }
}

module.exports = new ExplainabilityEngine();