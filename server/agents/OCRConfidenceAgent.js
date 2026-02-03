const { AIMetrics } = require('../models/Extended');
const Bill = require('../models/Bill');

class OCRConfidenceAgent {
  constructor() {
    this.name = 'OCR_CONFIDENCE_AGENT';
    this.confidenceThreshold = 0.8;
    this.learningMemory = new Map();
    this.patternRecognition = new Map();
  }

  async process(ocrData, billData) {
    const decisions = [];
    let overallConfidence = 0;
    let fieldCount = 0;

    try {
      // Load historical accuracy patterns
      await this.loadAccuracyPatterns(billData.userId);

      // Analyze each extracted field with enhanced intelligence
      const fields = ['shopName', 'billNumber', 'date', 'grandTotal'];
      
      for (const field of fields) {
        if (billData[field]) {
          const confidence = await this.calculateIntelligentConfidence(field, billData[field], ocrData, billData);
          billData[`${field}Confidence`] = confidence;
          overallConfidence += confidence;
          fieldCount++;

          decisions.push({
            agent: this.name,
            decision: confidence > this.confidenceThreshold ? 'AUTO_APPROVE' : 'REQUIRES_REVIEW',
            confidence,
            field,
            reasoning: this.generateConfidenceReasoning(field, confidence, billData),
            timestamp: new Date()
          });
        }
      }

      // Analyze items with pattern recognition
      if (billData.items && billData.items.length > 0) {
        billData.items.forEach((item, index) => {
          const itemConfidence = this.calculateIntelligentItemConfidence(item, ocrData, billData);
          item.confidence = itemConfidence;
          overallConfidence += itemConfidence;
          fieldCount++;

          decisions.push({
            agent: this.name,
            decision: itemConfidence > this.confidenceThreshold ? 'AUTO_APPROVE' : 'REQUIRES_REVIEW',
            confidence: itemConfidence,
            field: `item_${index}`,
            reasoning: this.generateItemConfidenceReasoning(item, itemConfidence),
            timestamp: new Date()
          });
        });
      }

      billData.confidenceScore = fieldCount > 0 ? overallConfidence / fieldCount : 0.5;

      // Adaptive threshold adjustment
      await this.adaptThreshold(billData.userId, billData.confidenceScore);

      return {
        decisions,
        overallConfidence: billData.confidenceScore,
        autoApprove: billData.confidenceScore > this.confidenceThreshold,
        reasoning: this.generateOverallReasoning(billData.confidenceScore, fieldCount)
      };
    } catch (error) {
      console.error('OCR Confidence Agent error:', error);
      // Return fallback response
      return {
        decisions: [{
          agent: this.name,
          decision: 'REQUIRES_REVIEW',
          confidence: 0.5,
          field: 'general',
          reasoning: 'Error in confidence analysis - defaulting to manual review',
          timestamp: new Date()
        }],
        overallConfidence: 0.5,
        autoApprove: false,
        reasoning: 'Error occurred during confidence analysis'
      };
    }
  }

  async loadAccuracyPatterns(userId) {
    try {
      const recentBills = await Bill.find({
        userId,
        'corrections.0': { $exists: true }
      }).limit(50).sort({ createdAt: -1 });

      // Build pattern recognition from corrections
      recentBills.forEach(bill => {
        bill.corrections.forEach(correction => {
          const pattern = this.extractAccuracyPattern(correction);
          if (pattern) {
            const key = `${correction.field}_${pattern.type}`;
            if (!this.patternRecognition.has(key)) {
              this.patternRecognition.set(key, { accuracy: 0, samples: 0 });
            }
            const existing = this.patternRecognition.get(key);
            existing.samples++;
            existing.accuracy = (existing.accuracy * (existing.samples - 1) + pattern.accuracy) / existing.samples;
          }
        });
      });
    } catch (error) {
      console.error('Error loading accuracy patterns:', error);
    }
  }

  async calculateIntelligentConfidence(field, value, ocrText, billData) {
    let baseConfidence = this.calculateFieldConfidence(field, value, ocrText);
    
    // Apply pattern recognition boost/penalty
    const patternKey = `${field}_${this.getValuePattern(value)}`;
    if (this.patternRecognition.has(patternKey)) {
      const pattern = this.patternRecognition.get(patternKey);
      const patternBoost = (pattern.accuracy - 0.5) * 0.3; // -0.15 to +0.15
      baseConfidence += patternBoost;
    }

    // Context-aware confidence adjustment
    const contextBoost = this.calculateContextualConfidence(field, value, billData);
    baseConfidence += contextBoost;

    // Historical accuracy adjustment
    const historicalBoost = await this.getHistoricalAccuracyBoost(field, billData.userId);
    baseConfidence += historicalBoost;

    return Math.max(0.1, Math.min(0.98, baseConfidence));
  }

  calculateIntelligentItemConfidence(item, ocrText, billData) {
    let confidence = 0.5;
    
    // Mathematical consistency check
    const calculatedTotal = item.quantity * item.price;
    const totalDiff = Math.abs(calculatedTotal - item.total);
    if (totalDiff < 0.01) {
      confidence += 0.3;
    } else if (totalDiff < 0.1) {
      confidence += 0.15;
    } else {
      confidence -= 0.2;
    }

    // OCR text presence and clarity
    const itemNameInOCR = this.findBestMatch(item.name, ocrText);
    confidence += itemNameInOCR.confidence * 0.25;

    // Price reasonableness check
    const priceReasonableness = this.assessPriceReasonableness(item, billData);
    confidence += priceReasonableness * 0.2;

    // Quantity reasonableness
    const quantityReasonableness = this.assessQuantityReasonableness(item.quantity);
    confidence += quantityReasonableness * 0.15;

    return Math.max(0.1, Math.min(0.95, confidence));
  }

  calculateContextualConfidence(field, value, billData) {
    let boost = 0;

    switch (field) {
      case 'grandTotal':
        // Check if total aligns with items
        if (billData.items && billData.items.length > 0) {
          const itemsTotal = billData.items.reduce((sum, item) => sum + item.total, 0);
          const diff = Math.abs(value - itemsTotal) / value;
          if (diff < 0.05) boost += 0.2;
          else if (diff > 0.3) boost -= 0.3;
        }
        break;
      
      case 'date':
        // Recent dates are more likely to be accurate
        const dateObj = new Date(value);
        const daysDiff = Math.abs(Date.now() - dateObj.getTime()) / (1000 * 60 * 60 * 24);
        if (daysDiff <= 30) boost += 0.1;
        else if (daysDiff > 365) boost -= 0.2;
        break;

      case 'shopName':
        // Consistent shop names get higher confidence
        if (value && value.length > 3 && value.length < 30) boost += 0.1;
        break;
    }

    return boost;
  }

  async getHistoricalAccuracyBoost(field, userId) {
    try {
      const metrics = await AIMetrics.findOne({ userId });
      if (metrics && metrics.agentMetrics) {
        const agentMetric = metrics.agentMetrics.find(m => m.agentName === this.name);
        if (agentMetric && agentMetric.successRate > 0.8) {
          return 0.05; // Small boost for historically accurate agent
        }
      }
    } catch (error) {
      console.error('Error getting historical accuracy:', error);
    }
    return 0;
  }

  findBestMatch(itemName, ocrText) {
    const words = itemName.toLowerCase().split(' ');
    let bestMatch = { confidence: 0, matches: 0 };
    
    words.forEach(word => {
      if (word.length > 2 && ocrText.toLowerCase().includes(word)) {
        bestMatch.matches++;
        bestMatch.confidence += word.length / itemName.length;
      }
    });

    return bestMatch;
  }

  assessPriceReasonableness(item, billData) {
    const price = item.price;
    
    // Basic reasonableness checks
    if (price <= 0) return -0.5;
    if (price > 1000) return -0.3; // Very expensive items are suspicious
    if (price < 0.01) return -0.2; // Very cheap items might be OCR errors
    
    // Context-based reasonableness
    if (billData.items && billData.items.length > 1) {
      const otherPrices = billData.items.filter(i => i !== item).map(i => i.price);
      const avgPrice = otherPrices.reduce((sum, p) => sum + p, 0) / otherPrices.length;
      
      if (price > avgPrice * 10) return -0.2; // Outlier detection
      if (price < avgPrice / 10) return -0.1;
    }
    
    return 0.1; // Default reasonable boost
  }

  assessQuantityReasonableness(quantity) {
    if (quantity <= 0) return -0.5;
    if (quantity > 100) return -0.3; // Very high quantities are suspicious
    if (quantity === Math.floor(quantity)) return 0.1; // Whole numbers are more likely
    return 0;
  }

  async adaptThreshold(userId, actualConfidence) {
    // Simple adaptive threshold logic
    if (actualConfidence > 0.9 && this.confidenceThreshold < 0.85) {
      this.confidenceThreshold += 0.01;
    } else if (actualConfidence < 0.6 && this.confidenceThreshold > 0.7) {
      this.confidenceThreshold -= 0.01;
    }
  }

  generateConfidenceReasoning(field, confidence, billData) {
    const reasons = [];
    
    if (confidence > 0.9) {
      reasons.push('High OCR clarity and pattern match');
    } else if (confidence > 0.7) {
      reasons.push('Good confidence with minor uncertainties');
    } else {
      reasons.push('Low confidence due to OCR ambiguity');
    }

    if (field === 'grandTotal' && billData.items) {
      const itemsTotal = billData.items.reduce((sum, item) => sum + item.total, 0);
      const diff = Math.abs(billData.grandTotal - itemsTotal) / billData.grandTotal;
      if (diff < 0.05) {
        reasons.push('Total matches item sum');
      } else {
        reasons.push('Total-items mismatch detected');
      }
    }

    return reasons.join('; ');
  }

  generateItemConfidenceReasoning(item, confidence) {
    const reasons = [];
    
    const calculatedTotal = item.quantity * item.price;
    if (Math.abs(calculatedTotal - item.total) < 0.01) {
      reasons.push('Math checks out');
    } else {
      reasons.push('Calculation mismatch');
    }

    if (confidence > 0.8) {
      reasons.push('Strong item recognition');
    } else {
      reasons.push('Uncertain item details');
    }

    return reasons.join('; ');
  }

  generateOverallReasoning(confidence, fieldCount) {
    if (confidence > 0.85) {
      return `High confidence across ${fieldCount} fields - suitable for auto-processing`;
    } else if (confidence > 0.6) {
      return `Moderate confidence - some fields may need review`;
    } else {
      return `Low confidence - manual review recommended`;
    }
  }

  extractAccuracyPattern(correction) {
    // Extract patterns from user corrections for learning
    return {
      type: 'correction',
      accuracy: correction.correctedValue === correction.originalValue ? 0 : 1
    };
  }

  getValuePattern(value) {
    if (typeof value === 'number') {
      if (value % 1 === 0) return 'integer';
      return 'decimal';
    }
    if (typeof value === 'string') {
      if (/^\d+$/.test(value)) return 'numeric_string';
      if (/^[A-Za-z\s]+$/.test(value)) return 'text';
      return 'mixed';
    }
    return 'unknown';
  }

  // Existing methods preserved for backward compatibility
  calculateFieldConfidence(field, value, ocrText) {
    const valueStr = String(value).toLowerCase();
    const ocrLower = ocrText.toLowerCase();
    
    if (ocrLower.includes(valueStr)) {
      return Math.min(0.95, 0.7 + (valueStr.length / 20));
    }

    switch (field) {
      case 'date':
        return this.isValidDate(value) ? 0.8 : 0.3;
      case 'grandTotal':
        return this.isValidAmount(value) ? 0.85 : 0.4;
      case 'billNumber':
        return valueStr.length > 3 ? 0.75 : 0.5;
      default:
        return 0.6;
    }
  }

  isValidDate(dateStr) {
    const date = new Date(dateStr);
    return date instanceof Date && !isNaN(date);
  }

  isValidAmount(amount) {
    return typeof amount === 'number' && amount > 0 && amount < 100000;
  }
}

module.exports = OCRConfidenceAgent;