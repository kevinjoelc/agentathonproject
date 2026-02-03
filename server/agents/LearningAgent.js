const Bill = require('../models/Bill');
const { AIMetrics } = require('../models/Extended');

class LearningAgent {
  constructor() {
    this.name = 'LEARNING_AGENT';
    this.shortTermMemory = new Map(); // Recent corrections (session-based)
    this.longTermMemory = new Map();  // Persistent patterns
    this.correctionPatterns = new Map();
    this.handwritingProfiles = new Map();
    this.learningRate = 0.1;
  }

  async process(billData, userId) {
    const decisions = [];
    
    // Load comprehensive learning data
    await this.loadLearningMemory(userId);
    
    // Apply intelligent corrections based on learned patterns
    const appliedCorrections = await this.applyIntelligentCorrections(billData, userId);
    
    // Update confidence based on learning patterns
    const confidenceAdjustments = this.adjustConfidenceWithLearning(billData, userId);
    
    // Generate handwriting profile insights
    const handwritingInsights = this.analyzeHandwritingPatterns(billData, userId);
    
    // Update learning metrics
    await this.updateLearningMetrics(userId, appliedCorrections.length);
    
    decisions.push({
      agent: this.name,
      decision: 'INTELLIGENT_LEARNING_APPLIED',
      confidence: 0.85,
      appliedCorrections: appliedCorrections.length,
      confidenceAdjustments: confidenceAdjustments.length,
      handwritingInsights: handwritingInsights.length,
      learningEffectiveness: this.calculateLearningEffectiveness(),
      timestamp: new Date()
    });

    return {
      decisions,
      appliedCorrections,
      confidenceAdjustments,
      handwritingInsights,
      learnedPatterns: this.longTermMemory.size,
      learningStats: {
        shortTermPatterns: this.shortTermMemory.size,
        longTermPatterns: this.longTermMemory.size,
        handwritingProfiles: this.handwritingProfiles.size
      }
    };
  }

  async loadLearningMemory(userId) {
    try {
      // Load recent corrections for short-term memory
      const recentBills = await Bill.find({
        userId,
        'corrections.0': { $exists: true },
        createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } // Last 7 days
      }).sort({ createdAt: -1 });

      // Load historical corrections for long-term memory
      const historicalBills = await Bill.find({
        userId,
        'corrections.0': { $exists: true }
      }).limit(200).sort({ createdAt: -1 });

      // Build short-term memory (recent patterns)
      this.buildShortTermMemory(recentBills);
      
      // Build long-term memory (persistent patterns)
      this.buildLongTermMemory(historicalBills);
      
      // Build handwriting profiles
      this.buildHandwritingProfiles(historicalBills, userId);
      
    } catch (error) {
      console.error('Error loading learning memory:', error);
    }
  }

  buildShortTermMemory(recentBills) {
    recentBills.forEach(bill => {
      bill.corrections.forEach(correction => {
        const pattern = this.extractAdvancedPattern(correction, 'short_term');
        if (pattern) {
          const key = this.generatePatternKey(pattern);
          if (!this.shortTermMemory.has(key)) {
            this.shortTermMemory.set(key, { 
              pattern, 
              frequency: 0, 
              confidence: 0,
              examples: [],
              lastSeen: new Date()
            });
          }
          const existing = this.shortTermMemory.get(key);
          existing.frequency++;
          existing.confidence = this.updatePatternConfidence(existing.confidence, existing.frequency);
          existing.examples.push({
            original: correction.originalValue,
            corrected: correction.correctedValue,
            context: bill.shopName,
            timestamp: correction.timestamp
          });
          existing.lastSeen = new Date();
        }
      });
    });
  }

  buildLongTermMemory(historicalBills) {
    const patternFrequency = new Map();
    
    historicalBills.forEach(bill => {
      bill.corrections.forEach(correction => {
        const pattern = this.extractAdvancedPattern(correction, 'long_term');
        if (pattern) {
          const key = this.generatePatternKey(pattern);
          if (!patternFrequency.has(key)) {
            patternFrequency.set(key, { pattern, count: 0, examples: [] });
          }
          const existing = patternFrequency.get(key);
          existing.count++;
          existing.examples.push({
            original: correction.originalValue,
            corrected: correction.correctedValue,
            context: bill.shopName,
            billDate: bill.createdAt
          });
        }
      });
    });

    // Only store patterns that appear multiple times (persistent patterns)
    patternFrequency.forEach((data, key) => {
      if (data.count >= 3) { // Minimum frequency for long-term storage
        this.longTermMemory.set(key, {
          pattern: data.pattern,
          frequency: data.count,
          confidence: this.calculateLongTermConfidence(data.count, data.examples),
          examples: data.examples.slice(-10), // Keep last 10 examples
          established: new Date()
        });
      }
    });
  }

  buildHandwritingProfiles(bills, userId) {
    const profile = {
      commonMistakes: new Map(),
      characterConfusion: new Map(),
      numberPatterns: new Map(),
      writingStyle: {
        avgWordLength: 0,
        numberFrequency: 0,
        specialCharUsage: 0
      }
    };

    bills.forEach(bill => {
      bill.corrections.forEach(correction => {
        // Analyze character-level mistakes
        this.analyzeCharacterMistakes(correction, profile.characterConfusion);
        
        // Analyze number patterns
        this.analyzeNumberPatterns(correction, profile.numberPatterns);
        
        // Track common mistakes
        const mistakeType = this.classifyMistake(correction);
        if (mistakeType) {
          profile.commonMistakes.set(mistakeType, 
            (profile.commonMistakes.get(mistakeType) || 0) + 1);
        }
      });
    });

    this.handwritingProfiles.set(userId, profile);
  }

  async applyIntelligentCorrections(billData, userId) {
    const corrections = [];

    // Apply short-term memory corrections (recent patterns)
    const shortTermCorrections = this.applyShortTermCorrections(billData);
    corrections.push(...shortTermCorrections);

    // Apply long-term memory corrections (established patterns)
    const longTermCorrections = this.applyLongTermCorrections(billData);
    corrections.push(...longTermCorrections);

    // Apply handwriting-specific corrections
    const handwritingCorrections = this.applyHandwritingCorrections(billData, userId);
    corrections.push(...handwritingCorrections);

    // Apply corrections to bill data
    corrections.forEach(correction => {
      this.applyCorrectionToBillData(billData, correction);
    });

    return corrections;
  }

  applyShortTermCorrections(billData) {
    const corrections = [];
    
    // Apply to text fields
    const textFields = ['shopName', 'billNumber'];
    textFields.forEach(field => {
      if (billData[field]) {
        const corrected = this.applyMemoryCorrections(billData[field], 'short_term');
        if (corrected !== billData[field]) {
          corrections.push({
            field,
            original: billData[field],
            corrected,
            reason: 'Applied recent learning pattern',
            confidence: 0.8,
            source: 'short_term_memory'
          });
        }
      }
    });

    // Apply to items
    if (billData.items) {
      billData.items.forEach((item, index) => {
        const correctedName = this.applyMemoryCorrections(item.name, 'short_term');
        if (correctedName !== item.name) {
          corrections.push({
            field: `items[${index}].name`,
            original: item.name,
            corrected: correctedName,
            reason: 'Applied recent item name correction',
            confidence: 0.75,
            source: 'short_term_memory'
          });
        }
      });
    }

    return corrections;
  }

  applyLongTermCorrections(billData) {
    const corrections = [];
    
    // Apply established patterns with higher confidence
    const textFields = ['shopName', 'billNumber'];
    textFields.forEach(field => {
      if (billData[field]) {
        const corrected = this.applyMemoryCorrections(billData[field], 'long_term');
        if (corrected !== billData[field]) {
          corrections.push({
            field,
            original: billData[field],
            corrected,
            reason: 'Applied established learning pattern',
            confidence: 0.9,
            source: 'long_term_memory'
          });
        }
      }
    });

    return corrections;
  }

  applyHandwritingCorrections(billData, userId) {
    const corrections = [];
    const profile = this.handwritingProfiles.get(userId);
    
    if (!profile) return corrections;

    // Apply character confusion corrections
    const textFields = ['shopName', 'billNumber'];
    textFields.forEach(field => {
      if (billData[field]) {
        const corrected = this.applyCharacterCorrections(billData[field], profile.characterConfusion);
        if (corrected !== billData[field]) {
          corrections.push({
            field,
            original: billData[field],
            corrected,
            reason: 'Applied handwriting-specific character correction',
            confidence: 0.7,
            source: 'handwriting_profile'
          });
        }
      }
    });

    // Apply number pattern corrections
    if (billData.items) {
      billData.items.forEach((item, index) => {
        const correctedPrice = this.applyNumberCorrections(item.price, profile.numberPatterns);
        if (correctedPrice !== item.price) {
          corrections.push({
            field: `items[${index}].price`,
            original: item.price,
            corrected: correctedPrice,
            reason: 'Applied number pattern correction',
            confidence: 0.8,
            source: 'handwriting_profile'
          });
        }
      });
    }

    return corrections;
  }

  applyMemoryCorrections(text, memoryType) {
    let corrected = text;
    const memory = memoryType === 'short_term' ? this.shortTermMemory : this.longTermMemory;
    
    memory.forEach((data, key) => {
      if (data.confidence > 0.7) {
        data.examples.forEach(example => {
          if (example.original && example.corrected) {
            // Apply exact matches
            if (corrected.toLowerCase() === String(example.original).toLowerCase()) {
              corrected = example.corrected;
            }
            
            // Apply partial matches for longer strings
            if (corrected.length > 5 && corrected.toLowerCase().includes(String(example.original).toLowerCase())) {
              corrected = corrected.replace(
                new RegExp(example.original, 'gi'),
                example.corrected
              );
            }
          }
        });
      }
    });

    return corrected;
  }

  applyCharacterCorrections(text, characterConfusion) {
    let corrected = text;
    
    characterConfusion.forEach((frequency, confusion) => {
      if (frequency >= 3) { // Apply if seen at least 3 times
        const [wrong, correct] = confusion.split('->');
        if (wrong && correct) {
          corrected = corrected.replace(new RegExp(wrong, 'g'), correct);
        }
      }
    });

    return corrected;
  }

  applyNumberCorrections(number, numberPatterns) {
    let corrected = number;
    
    numberPatterns.forEach((frequency, pattern) => {
      if (frequency >= 2) {
        const [wrong, correct] = pattern.split('->');
        if (String(number) === wrong) {
          corrected = parseFloat(correct) || number;
        }
      }
    });

    return corrected;
  }

  adjustConfidenceWithLearning(billData, userId) {
    const adjustments = [];
    const profile = this.handwritingProfiles.get(userId);
    
    // Boost confidence for fields that are historically reliable
    const reliableFields = this.getReliableFields(userId);
    reliableFields.forEach(field => {
      if (billData[field] && billData[`${field}Confidence`]) {
        const boost = this.calculateReliabilityBoost(field, profile);
        billData[`${field}Confidence`] = Math.min(0.98, billData[`${field}Confidence`] + boost);
        adjustments.push({
          field,
          adjustment: boost,
          reason: 'Historical reliability boost'
        });
      }
    });

    return adjustments;
  }

  analyzeHandwritingPatterns(billData, userId) {
    const insights = [];
    const profile = this.handwritingProfiles.get(userId);
    
    if (!profile) return insights;

    // Analyze current bill against known patterns
    if (profile.commonMistakes.size > 0) {
      const topMistake = [...profile.commonMistakes.entries()]
        .sort(([,a], [,b]) => b - a)[0];
      
      insights.push({
        type: 'handwriting_pattern',
        message: `Most common mistake type: ${topMistake[0]} (${topMistake[1]} occurrences)`,
        confidence: 0.8
      });
    }

    return insights;
  }

  extractAdvancedPattern(correction, memoryType) {
    const original = String(correction.originalValue).toLowerCase();
    const corrected = String(correction.correctedValue).toLowerCase();

    // Enhanced pattern extraction
    const patterns = [];

    // Character substitution patterns
    if (original.length === corrected.length) {
      for (let i = 0; i < original.length; i++) {
        if (original[i] !== corrected[i]) {
          patterns.push({
            type: 'CHARACTER_SUBSTITUTION',
            field: correction.field,
            from: original[i],
            to: corrected[i],
            position: i,
            context: original.substring(Math.max(0, i-2), i+3)
          });
        }
      }
    }

    // Word-level patterns
    if (original.includes(' ') || corrected.includes(' ')) {
      patterns.push({
        type: 'WORD_CORRECTION',
        field: correction.field,
        from: original,
        to: corrected,
        wordCount: corrected.split(' ').length
      });
    }

    // Number patterns
    if (/\d/.test(original) && /\d/.test(corrected)) {
      patterns.push({
        type: 'NUMBER_CORRECTION',
        field: correction.field,
        from: original,
        to: corrected,
        magnitude: this.calculateNumberMagnitude(original, corrected)
      });
    }

    return patterns.length > 0 ? patterns[0] : null; // Return most specific pattern
  }

  generatePatternKey(pattern) {
    return `${pattern.type}_${pattern.field}_${pattern.from}_${pattern.to}`;
  }

  updatePatternConfidence(currentConfidence, frequency) {
    // Exponential moving average for confidence
    const newConfidence = Math.min(0.95, frequency / 10);
    return currentConfidence + this.learningRate * (newConfidence - currentConfidence);
  }

  calculateLongTermConfidence(frequency, examples) {
    const baseConfidence = Math.min(0.9, frequency / 20);
    const consistencyBonus = this.calculateConsistency(examples) * 0.1;
    return Math.min(0.95, baseConfidence + consistencyBonus);
  }

  calculateConsistency(examples) {
    if (examples.length < 2) return 0;
    
    const corrections = examples.map(e => `${e.original}->${e.corrected}`);
    const uniqueCorrections = new Set(corrections);
    
    return 1 - (uniqueCorrections.size / corrections.length);
  }

  analyzeCharacterMistakes(correction, characterConfusion) {
    const original = String(correction.originalValue);
    const corrected = String(correction.correctedValue);
    
    if (original.length === corrected.length) {
      for (let i = 0; i < original.length; i++) {
        if (original[i] !== corrected[i]) {
          const confusion = `${original[i]}->${corrected[i]}`;
          characterConfusion.set(confusion, (characterConfusion.get(confusion) || 0) + 1);
        }
      }
    }
  }

  analyzeNumberPatterns(correction, numberPatterns) {
    const original = String(correction.originalValue);
    const corrected = String(correction.correctedValue);
    
    if (/^\d+\.?\d*$/.test(original) && /^\d+\.?\d*$/.test(corrected)) {
      const pattern = `${original}->${corrected}`;
      numberPatterns.set(pattern, (numberPatterns.get(pattern) || 0) + 1);
    }
  }

  classifyMistake(correction) {
    const original = String(correction.originalValue).toLowerCase();
    const corrected = String(correction.correctedValue).toLowerCase();
    
    if (original.length !== corrected.length) {
      return 'LENGTH_MISMATCH';
    }
    
    if (/\d/.test(original) && /\d/.test(corrected)) {
      return 'NUMBER_MISTAKE';
    }
    
    if (/[a-z]/.test(original) && /[a-z]/.test(corrected)) {
      return 'TEXT_MISTAKE';
    }
    
    return 'OTHER';
  }

  calculateNumberMagnitude(original, corrected) {
    const origNum = parseFloat(original) || 0;
    const corrNum = parseFloat(corrected) || 0;
    
    if (origNum === 0) return 0;
    return Math.abs((corrNum - origNum) / origNum);
  }

  getReliableFields(userId) {
    const reliable = [];
    
    this.longTermMemory.forEach((data, key) => {
      if (data.confidence > 0.8) {
        const field = data.pattern.field;
        if (!reliable.includes(field)) {
          reliable.push(field);
        }
      }
    });
    
    return reliable;
  }

  calculateReliabilityBoost(field, profile) {
    if (!profile) return 0;
    
    const mistakeCount = profile.commonMistakes.get(field) || 0;
    if (mistakeCount < 2) {
      return 0.1; // Boost for fields with few mistakes
    }
    
    return 0;
  }

  calculateLearningEffectiveness() {
    const totalPatterns = this.shortTermMemory.size + this.longTermMemory.size;
    const highConfidencePatterns = [...this.shortTermMemory.values(), ...this.longTermMemory.values()]
      .filter(data => data.confidence > 0.8).length;
    
    return totalPatterns > 0 ? highConfidencePatterns / totalPatterns : 0;
  }

  async updateLearningMetrics(userId, correctionsApplied) {
    try {
      await AIMetrics.findOneAndUpdate(
        { userId },
        {
          $inc: {
            'learningStats.totalCorrectionsApplied': correctionsApplied,
            'learningStats.learningCycles': 1
          },
          $set: {
            'learningStats.lastLearningUpdate': new Date(),
            'learningStats.currentEffectiveness': this.calculateLearningEffectiveness()
          }
        },
        { upsert: true }
      );
    } catch (error) {
      console.error('Error updating learning metrics:', error);
    }
  }

  applyCorrectionToBillData(billData, correction) {
    const fieldPath = correction.field.split('.');
    let target = billData;
    
    // Navigate to the field
    for (let i = 0; i < fieldPath.length - 1; i++) {
      const key = fieldPath[i];
      if (key.includes('[') && key.includes(']')) {
        const arrayKey = key.split('[')[0];
        const index = parseInt(key.split('[')[1].split(']')[0]);
        target = target[arrayKey][index];
      } else {
        target = target[key];
      }
    }

    // Apply correction
    const finalKey = fieldPath[fieldPath.length - 1];
    if (finalKey.includes('[') && finalKey.includes(']')) {
      const arrayKey = finalKey.split('[')[0];
      const index = parseInt(finalKey.split('[')[1].split(']')[0]);
      target[arrayKey][index] = correction.corrected;
    } else {
      target[finalKey] = correction.corrected;
    }
  }

  async storeCorrection(userId, field, originalValue, correctedValue) {
    // Enhanced correction storage with immediate learning
    const correction = {
      userId,
      field,
      originalValue,
      correctedValue,
      timestamp: new Date()
    };

    // Update short-term memory immediately
    const pattern = this.extractAdvancedPattern(correction, 'short_term');
    if (pattern) {
      const key = this.generatePatternKey(pattern);
      if (!this.shortTermMemory.has(key)) {
        this.shortTermMemory.set(key, { 
          pattern, 
          frequency: 0, 
          confidence: 0,
          examples: [],
          lastSeen: new Date()
        });
      }
      const existing = this.shortTermMemory.get(key);
      existing.frequency++;
      existing.confidence = this.updatePatternConfidence(existing.confidence, existing.frequency);
      existing.examples.push({
        original: originalValue,
        corrected: correctedValue,
        timestamp: new Date()
      });
      existing.lastSeen = new Date();
    }
  }

  // Preserve existing methods for backward compatibility
  async loadUserPatterns(userId) {
    return this.loadLearningMemory(userId);
  }

  applyLearnedCorrections(billData) {
    return this.applyIntelligentCorrections(billData, billData.userId);
  }

  adjustConfidenceBasedOnLearning(billData) {
    return this.adjustConfidenceWithLearning(billData, billData.userId);
  }

  // Legacy methods preserved
  extractPattern(correction) {
    return this.extractAdvancedPattern(correction, 'long_term');
  }

  applyOCRCorrections(text) {
    return this.applyMemoryCorrections(text, 'long_term');
  }

  getReliableFields() {
    return [...new Set([...this.longTermMemory.values()]
      .filter(data => data.confidence > 0.8)
      .map(data => data.pattern.field))];
  }

  detectDateFormat(dateStr) {
    if (/\d{2}\/\d{2}\/\d{4}/.test(dateStr)) return 'MM/DD/YYYY';
    if (/\d{2}-\d{2}-\d{4}/.test(dateStr)) return 'MM-DD-YYYY';
    if (/\d{4}-\d{2}-\d{2}/.test(dateStr)) return 'YYYY-MM-DD';
    return 'UNKNOWN';
  }
}

module.exports = LearningAgent;