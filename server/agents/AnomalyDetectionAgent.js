const { Anomaly } = require('../models/Extended');
const Bill = require('../models/Bill');

class AnomalyDetectionAgent {
  constructor() {
    this.name = 'ANOMALY_DETECTION_AGENT';
    this.thresholds = {
      unusualAmount: { multiplier: 3, minSamples: 5 },
      suspiciousQuantity: { max: 100, unusual: 20 },
      priceDeviation: { multiplier: 2.5 },
      frequencyAnomaly: { minDays: 7, maxPerDay: 10 }
    };
  }

  async process(billData, userId) {
    const decisions = [];
    const anomalies = [];
    
    // Load user's historical data for comparison
    const historicalData = await this.loadHistoricalData(userId);
    
    // Detect various types of anomalies
    const amountAnomalies = await this.detectAmountAnomalies(billData, historicalData);
    const quantityAnomalies = this.detectQuantityAnomalies(billData);
    const priceAnomalies = await this.detectPriceAnomalies(billData, historicalData);
    const patternAnomalies = await this.detectPatternAnomalies(billData, historicalData);
    const fraudIndicators = this.detectFraudIndicators(billData);
    
    anomalies.push(...amountAnomalies, ...quantityAnomalies, ...priceAnomalies, ...patternAnomalies, ...fraudIndicators);
    
    // Store detected anomalies
    for (const anomaly of anomalies) {
      await this.storeAnomaly(billData._id, userId, anomaly);
    }
    
    // Generate decision
    const highSeverityCount = anomalies.filter(a => a.severity === 'high' || a.severity === 'critical').length;
    
    decisions.push({
      agent: this.name,
      decision: anomalies.length > 0 ? 'ANOMALIES_DETECTED' : 'NO_ANOMALIES',
      confidence: anomalies.length > 0 ? 0.9 : 0.8,
      anomaliesFound: anomalies.length,
      highSeverityCount,
      timestamp: new Date()
    });

    return {
      decisions,
      anomalies,
      riskScore: this.calculateRiskScore(anomalies),
      requiresReview: highSeverityCount > 0
    };
  }

  async loadHistoricalData(userId) {
    try {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const bills = await Bill.find({
        userId,
        createdAt: { $gte: thirtyDaysAgo },
        status: { $ne: 'rejected' }
      }).select('grandTotal items createdAt shopName');
      
      return {
        bills,
        avgAmount: bills.reduce((sum, b) => sum + b.grandTotal, 0) / bills.length || 0,
        amounts: bills.map(b => b.grandTotal),
        itemPrices: this.extractItemPrices(bills),
        shopFrequency: this.calculateShopFrequency(bills)
      };
    } catch (error) {
      console.error('Error loading historical data:', error);
      return { bills: [], avgAmount: 0, amounts: [], itemPrices: {}, shopFrequency: {} };
    }
  }

  extractItemPrices(bills) {
    const prices = {};
    bills.forEach(bill => {
      if (bill.items) {
        bill.items.forEach(item => {
          const itemName = item.name.toLowerCase().trim();
          if (!prices[itemName]) prices[itemName] = [];
          prices[itemName].push(item.price);
        });
      }
    });
    return prices;
  }

  calculateShopFrequency(bills) {
    const frequency = {};
    bills.forEach(bill => {
      if (bill.shopName) {
        const shop = bill.shopName.toLowerCase().trim();
        frequency[shop] = (frequency[shop] || 0) + 1;
      }
    });
    return frequency;
  }

  async detectAmountAnomalies(billData, historicalData) {
    const anomalies = [];
    
    if (historicalData.amounts.length >= this.thresholds.unusualAmount.minSamples) {
      const mean = historicalData.avgAmount;
      const stdDev = this.calculateStandardDeviation(historicalData.amounts);
      const threshold = mean + (stdDev * this.thresholds.unusualAmount.multiplier);
      
      if (billData.grandTotal > threshold) {
        anomalies.push({
          anomalyType: 'unusual_amount',
          severity: billData.grandTotal > threshold * 1.5 ? 'critical' : 'high',
          description: `Bill amount $${billData.grandTotal} significantly exceeds typical spending`,
          detectedValue: billData.grandTotal,
          expectedRange: { min: 0, max: threshold }
        });
      }
    }
    
    return anomalies;
  }

  detectQuantityAnomalies(billData) {
    const anomalies = [];
    
    if (billData.items) {
      billData.items.forEach((item, index) => {
        if (item.quantity > this.thresholds.suspiciousQuantity.max) {
          anomalies.push({
            anomalyType: 'suspicious_quantity',
            severity: 'critical',
            description: `Extremely high quantity (${item.quantity}) for item: ${item.name}`,
            detectedValue: item.quantity,
            expectedRange: { min: 1, max: this.thresholds.suspiciousQuantity.max }
          });
        } else if (item.quantity > this.thresholds.suspiciousQuantity.unusual) {
          anomalies.push({
            anomalyType: 'suspicious_quantity',
            severity: 'medium',
            description: `Unusually high quantity (${item.quantity}) for item: ${item.name}`,
            detectedValue: item.quantity,
            expectedRange: { min: 1, max: this.thresholds.suspiciousQuantity.unusual }
          });
        }
      });
    }
    
    return anomalies;
  }

  async detectPriceAnomalies(billData, historicalData) {
    const anomalies = [];
    
    if (billData.items && Object.keys(historicalData.itemPrices).length > 0) {
      billData.items.forEach(item => {
        const itemName = item.name.toLowerCase().trim();
        const historicalPrices = historicalData.itemPrices[itemName];
        
        if (historicalPrices && historicalPrices.length >= 3) {
          const avgPrice = historicalPrices.reduce((sum, p) => sum + p, 0) / historicalPrices.length;
          const stdDev = this.calculateStandardDeviation(historicalPrices);
          const threshold = avgPrice + (stdDev * this.thresholds.priceDeviation.multiplier);
          
          if (item.price > threshold) {
            anomalies.push({
              anomalyType: 'price_deviation',
              severity: item.price > threshold * 1.5 ? 'high' : 'medium',
              description: `Price $${item.price} for ${item.name} deviates from historical average $${avgPrice.toFixed(2)}`,
              detectedValue: item.price,
              expectedRange: { min: 0, max: threshold }
            });
          }
        }
      });
    }
    
    return anomalies;
  }

  async detectPatternAnomalies(billData, historicalData) {
    const anomalies = [];
    
    // Check for unusual shopping patterns
    if (billData.shopName && historicalData.shopFrequency) {
      const shop = billData.shopName.toLowerCase().trim();
      const frequency = historicalData.shopFrequency[shop] || 0;
      
      if (frequency === 0 && historicalData.bills.length > 10) {
        anomalies.push({
          anomalyType: 'pattern_break',
          severity: 'low',
          description: `First time shopping at ${billData.shopName}`,
          detectedValue: shop,
          expectedRange: null
        });
      }
    }
    
    // Check for time-based anomalies
    const hour = new Date(billData.createdAt || Date.now()).getHours();
    if (hour < 6 || hour > 23) {
      anomalies.push({
        anomalyType: 'pattern_break',
        severity: 'medium',
        description: `Unusual shopping time: ${hour}:00`,
        detectedValue: hour,
        expectedRange: { min: 6, max: 23 }
      });
    }
    
    return anomalies;
  }

  detectFraudIndicators(billData) {
    const anomalies = [];
    
    // Check for round numbers (potential fraud indicator)
    if (billData.grandTotal % 10 === 0 && billData.grandTotal > 100) {
      anomalies.push({
        anomalyType: 'fraud_indicator',
        severity: 'low',
        description: `Suspiciously round total amount: $${billData.grandTotal}`,
        detectedValue: billData.grandTotal,
        expectedRange: null
      });
    }
    
    // Check for missing tax on large amounts
    if (billData.grandTotal > 50 && !billData.tax && billData.items && billData.items.length > 1) {
      anomalies.push({
        anomalyType: 'fraud_indicator',
        severity: 'medium',
        description: 'Large bill without tax information',
        detectedValue: 'no_tax',
        expectedRange: null
      });
    }
    
    // Check for identical item prices (suspicious)
    if (billData.items && billData.items.length > 3) {
      const prices = billData.items.map(item => item.price);
      const uniquePrices = [...new Set(prices)];
      
      if (uniquePrices.length === 1) {
        anomalies.push({
          anomalyType: 'fraud_indicator',
          severity: 'medium',
          description: 'All items have identical prices',
          detectedValue: uniquePrices[0],
          expectedRange: null
        });
      }
    }
    
    return anomalies;
  }

  calculateStandardDeviation(values) {
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
    const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
    const avgSquaredDiff = squaredDiffs.reduce((sum, val) => sum + val, 0) / values.length;
    return Math.sqrt(avgSquaredDiff);
  }

  calculateRiskScore(anomalies) {
    const severityWeights = { low: 1, medium: 3, high: 7, critical: 15 };
    return anomalies.reduce((score, anomaly) => {
      return score + (severityWeights[anomaly.severity] || 1);
    }, 0);
  }

  async storeAnomaly(billId, userId, anomalyData) {
    try {
      const anomaly = new Anomaly({
        billId,
        userId,
        ...anomalyData
      });
      
      return await anomaly.save();
    } catch (error) {
      console.error('Error storing anomaly:', error);
      return null;
    }
  }
}

module.exports = AnomalyDetectionAgent;