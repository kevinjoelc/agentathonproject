const Bill = require('../models/Bill');

class ErrorDetectionAgent {
  constructor() {
    this.name = 'ERROR_DETECTION_AGENT';
    this.errorPatterns = new Map();
    this.correctionHistory = new Map();
  }

  async process(billData) {
    const decisions = [];
    const corrections = [];
    const errors = [];

    try {
      // Load historical error patterns for intelligent reasoning
      await this.loadErrorPatterns(billData.userId);

      // Advanced error detection with reasoning
      const calculationErrors = this.detectCalculationErrorsWithReasoning(billData);
      const totalErrors = this.detectTotalErrorsWithReasoning(billData);
      const formatErrors = this.detectFormatErrorsWithReasoning(billData);
      const logicalErrors = this.detectLogicalInconsistencies(billData);
      const ocrErrors = this.detectOCRErrorsWithPatterns(billData);

      errors.push(...calculationErrors, ...totalErrors, ...formatErrors, ...logicalErrors, ...ocrErrors);

      // Intelligent correction generation with root cause analysis
      for (const error of errors) {
        const correction = await this.generateIntelligentCorrection(error, billData);
        if (correction) {
          corrections.push(correction);
          decisions.push({
            agent: this.name,
            decision: 'INTELLIGENT_CORRECTION_SUGGESTED',
            confidence: correction.confidence,
            field: error.field,
            error: error.message,
            suggestion: correction.value,
            reasoning: correction.reasoning,
            rootCause: error.rootCause,
            timestamp: new Date()
          });
        }
      }

      return {
        decisions,
        corrections,
        errors,
        hasErrors: errors.length > 0,
        errorAnalysis: this.generateErrorAnalysis(errors)
      };
    } catch (error) {
      console.error('Error Detection Agent error:', error);
      // Return fallback response
      return {
        decisions: [{
          agent: this.name,
          decision: 'ERROR_ANALYSIS_FAILED',
          confidence: 0.5,
          field: 'general',
          reasoning: 'Error detection failed - manual review recommended',
          timestamp: new Date()
        }],
        corrections: [],
        errors: [],
        hasErrors: false,
        errorAnalysis: { totalErrors: 0, severityBreakdown: {}, typeBreakdown: {}, rootCauseAnalysis: {}, recommendedActions: [] }
      };
    }
  }

  async loadErrorPatterns(userId) {
    try {
      const recentBills = await Bill.find({
        userId,
        'corrections.0': { $exists: true }
      }).limit(100).sort({ createdAt: -1 });

      // Build error pattern recognition
      recentBills.forEach(bill => {
        bill.corrections.forEach(correction => {
          const pattern = this.extractErrorPattern(correction);
          if (pattern) {
            const key = `${correction.field}_${pattern.type}`;
            if (!this.errorPatterns.has(key)) {
              this.errorPatterns.set(key, { frequency: 0, examples: [] });
            }
            const existing = this.errorPatterns.get(key);
            existing.frequency++;
            existing.examples.push({
              original: correction.originalValue,
              corrected: correction.correctedValue,
              context: pattern.context
            });
          }
        });
      });
    } catch (error) {
      console.error('Error loading error patterns:', error);
    }
  }

  detectCalculationErrorsWithReasoning(billData) {
    const errors = [];

    if (billData.items) {
      billData.items.forEach((item, index) => {
        const expectedTotal = item.quantity * item.price;
        const actualTotal = item.total;
        const difference = Math.abs(expectedTotal - actualTotal);
        
        if (difference > 0.01) {
          const rootCause = this.analyzeCalculationRootCause(item, expectedTotal, actualTotal);
          
          errors.push({
            type: 'CALCULATION_ERROR',
            field: `items[${index}].total`,
            message: `Item calculation error: ${actualTotal} should be ${expectedTotal.toFixed(2)}`,
            expected: expectedTotal,
            actual: actualTotal,
            severity: difference > expectedTotal * 0.1 ? 'high' : 'medium',
            rootCause,
            confidence: this.calculateErrorConfidence('calculation', difference, expectedTotal)
          });
        }
      });
    }

    return errors;
  }

  detectTotalErrorsWithReasoning(billData) {
    const errors = [];

    if (billData.items && billData.items.length > 0) {
      const calculatedSubtotal = billData.items.reduce((sum, item) => sum + item.total, 0);
      
      // Intelligent subtotal validation
      if (billData.subtotal && Math.abs(calculatedSubtotal - billData.subtotal) > 0.01) {
        const rootCause = this.analyzeSubtotalRootCause(billData, calculatedSubtotal);
        
        errors.push({
          type: 'SUBTOTAL_ERROR',
          field: 'subtotal',
          message: `Subtotal mismatch: ${billData.subtotal} should be ${calculatedSubtotal.toFixed(2)}`,
          expected: calculatedSubtotal,
          actual: billData.subtotal,
          severity: 'medium',
          rootCause,
          confidence: 0.9
        });
      }

      // Advanced grand total validation with tax/discount reasoning
      const expectedGrandTotal = this.calculateExpectedGrandTotal(calculatedSubtotal, billData);
      const actualGrandTotal = billData.grandTotal;
      
      if (Math.abs(expectedGrandTotal - actualGrandTotal) > 0.01) {
        const rootCause = this.analyzeGrandTotalRootCause(billData, expectedGrandTotal, actualGrandTotal);
        
        errors.push({
          type: 'GRAND_TOTAL_ERROR',
          field: 'grandTotal',
          message: `Grand total mismatch: ${actualGrandTotal} should be ${expectedGrandTotal.toFixed(2)}`,
          expected: expectedGrandTotal,
          actual: actualGrandTotal,
          severity: 'high',
          rootCause,
          confidence: 0.85
        });
      }
    }

    return errors;
  }

  detectLogicalInconsistencies(billData) {
    const errors = [];

    // Detect impossible quantities
    if (billData.items) {
      billData.items.forEach((item, index) => {
        if (item.quantity <= 0) {
          errors.push({
            type: 'LOGICAL_ERROR',
            field: `items[${index}].quantity`,
            message: `Impossible quantity: ${item.quantity}`,
            severity: 'high',
            rootCause: 'OCR_MISREAD_OR_DATA_ENTRY_ERROR',
            confidence: 0.95
          });
        }
        
        if (item.price <= 0) {
          errors.push({
            type: 'LOGICAL_ERROR',
            field: `items[${index}].price`,
            message: `Impossible price: ${item.price}`,
            severity: 'high',
            rootCause: 'OCR_MISREAD_OR_DECIMAL_ERROR',
            confidence: 0.95
          });
        }
      });
    }

    // Detect date inconsistencies
    if (billData.date) {
      const billDate = new Date(billData.date);
      const now = new Date();
      const daysDiff = (now - billDate) / (1000 * 60 * 60 * 24);
      
      if (daysDiff > 365) {
        errors.push({
          type: 'LOGICAL_ERROR',
          field: 'date',
          message: `Bill date is over a year old: ${billData.date}`,
          severity: 'medium',
          rootCause: 'OCR_DATE_MISREAD_OR_OLD_BILL',
          confidence: 0.7
        });
      }
      
      if (daysDiff < -1) {
        errors.push({
          type: 'LOGICAL_ERROR',
          field: 'date',
          message: `Future bill date detected: ${billData.date}`,
          severity: 'high',
          rootCause: 'OCR_DATE_MISREAD',
          confidence: 0.9
        });
      }
    }

    return errors;
  }

  detectOCRErrorsWithPatterns(billData) {
    const errors = [];

    // Use learned patterns to detect common OCR mistakes
    this.errorPatterns.forEach((pattern, key) => {
      if (pattern.frequency >= 3) { // Pattern seen at least 3 times
        const [field, errorType] = key.split('_');
        
        if (billData[field]) {
          const potentialError = this.checkForPatternMatch(billData[field], pattern);
          if (potentialError) {
            errors.push({
              type: 'OCR_PATTERN_ERROR',
              field,
              message: `Potential OCR error based on learned pattern: ${potentialError.description}`,
              severity: 'medium',
              rootCause: 'LEARNED_OCR_PATTERN',
              confidence: potentialError.confidence,
              suggestedFix: potentialError.suggestion
            });
          }
        }
      }
    });

    return errors;
  }

  async generateIntelligentCorrection(error, billData) {
    let correction = null;
    
    switch (error.type) {
      case 'CALCULATION_ERROR':
        correction = {
          field: error.field,
          value: error.expected,
          confidence: 0.95,
          reasoning: `Mathematical correction: ${error.rootCause}`,
          method: 'calculation'
        };
        break;

      case 'SUBTOTAL_ERROR':
        correction = {
          field: 'subtotal',
          value: error.expected,
          confidence: 0.9,
          reasoning: `Subtotal corrected based on item sum: ${error.rootCause}`,
          method: 'summation'
        };
        break;

      case 'GRAND_TOTAL_ERROR':
        correction = await this.generateGrandTotalCorrection(error, billData);
        break;

      case 'OCR_PATTERN_ERROR':
        correction = {
          field: error.field,
          value: error.suggestedFix,
          confidence: error.confidence,
          reasoning: `Applied learned OCR correction pattern`,
          method: 'pattern_matching'
        };
        break;

      case 'LOGICAL_ERROR':
        correction = await this.generateLogicalCorrection(error, billData);
        break;
    }

    return correction;
  }

  analyzeCalculationRootCause(item, expected, actual) {
    const qtyPriceProduct = item.quantity * item.price;
    
    if (Math.abs(qtyPriceProduct - actual) < 0.01) {
      return 'CORRECT_CALCULATION';
    }
    
    // Check if quantity might be wrong
    const impliedQty = actual / item.price;
    if (Math.abs(impliedQty - Math.round(impliedQty)) < 0.1) {
      return 'QUANTITY_OCR_ERROR';
    }
    
    // Check if price might be wrong
    const impliedPrice = actual / item.quantity;
    if (impliedPrice > 0 && impliedPrice < 1000) {
      return 'PRICE_OCR_ERROR';
    }
    
    return 'TOTAL_OCR_ERROR';
  }

  analyzeSubtotalRootCause(billData, calculatedSubtotal) {
    const difference = Math.abs(billData.subtotal - calculatedSubtotal);
    
    if (difference < 1) {
      return 'MINOR_ROUNDING_DIFFERENCE';
    } else if (difference > calculatedSubtotal * 0.1) {
      return 'MAJOR_OCR_ERROR';
    } else {
      return 'ITEM_CALCULATION_PROPAGATION';
    }
  }

  analyzeGrandTotalRootCause(billData, expected, actual) {
    const difference = Math.abs(expected - actual);
    
    if (billData.tax && Math.abs(difference - billData.tax) < 0.01) {
      return 'TAX_NOT_INCLUDED_IN_CALCULATION';
    }
    
    if (billData.discount && Math.abs(difference - billData.discount) < 0.01) {
      return 'DISCOUNT_NOT_APPLIED_IN_CALCULATION';
    }
    
    return 'GRAND_TOTAL_OCR_ERROR';
  }

  calculateExpectedGrandTotal(subtotal, billData) {
    let total = subtotal;
    if (billData.tax) total += billData.tax;
    if (billData.discount) total -= billData.discount;
    return total;
  }

  calculateErrorConfidence(errorType, difference, baseValue) {
    const relativeError = difference / baseValue;
    
    if (relativeError < 0.01) return 0.95;
    if (relativeError < 0.05) return 0.85;
    if (relativeError < 0.1) return 0.75;
    return 0.6;
  }

  async generateGrandTotalCorrection(error, billData) {
    // Intelligent grand total correction considering multiple scenarios
    const subtotal = billData.items ? billData.items.reduce((sum, item) => sum + item.total, 0) : 0;
    let correctedTotal = subtotal;
    
    // Apply tax if present
    if (billData.tax) correctedTotal += billData.tax;
    
    // Apply discount if present
    if (billData.discount) correctedTotal -= billData.discount;
    
    return {
      field: 'grandTotal',
      value: correctedTotal,
      confidence: 0.9,
      reasoning: `Corrected based on items (${subtotal.toFixed(2)}) + tax (${billData.tax || 0}) - discount (${billData.discount || 0})`,
      method: 'comprehensive_calculation'
    };
  }

  async generateLogicalCorrection(error, billData) {
    // Generate corrections for logical errors
    if (error.field.includes('quantity') && error.message.includes('Impossible quantity')) {
      return {
        field: error.field,
        value: 1, // Default to quantity of 1
        confidence: 0.7,
        reasoning: 'Corrected impossible quantity to 1 (most common)',
        method: 'logical_default'
      };
    }
    
    return null;
  }

  checkForPatternMatch(value, pattern) {
    // Check if current value matches a learned error pattern
    const valueStr = String(value).toLowerCase();
    
    for (const example of pattern.examples) {
      if (valueStr === String(example.original).toLowerCase()) {
        return {
          description: `Value '${value}' matches known error pattern`,
          suggestion: example.corrected,
          confidence: Math.min(0.8, pattern.frequency / 10)
        };
      }
    }
    
    return null;
  }

  extractErrorPattern(correction) {
    return {
      type: 'correction_pattern',
      context: {
        fieldType: correction.field,
        originalLength: String(correction.originalValue).length,
        correctedLength: String(correction.correctedValue).length
      }
    };
  }

  generateErrorAnalysis(errors) {
    const analysis = {
      totalErrors: errors.length,
      severityBreakdown: { low: 0, medium: 0, high: 0, critical: 0 },
      typeBreakdown: {},
      rootCauseAnalysis: {},
      recommendedActions: []
    };

    errors.forEach(error => {
      // Severity breakdown
      analysis.severityBreakdown[error.severity] = (analysis.severityBreakdown[error.severity] || 0) + 1;
      
      // Type breakdown
      analysis.typeBreakdown[error.type] = (analysis.typeBreakdown[error.type] || 0) + 1;
      
      // Root cause analysis
      if (error.rootCause) {
        analysis.rootCauseAnalysis[error.rootCause] = (analysis.rootCauseAnalysis[error.rootCause] || 0) + 1;
      }
    });

    // Generate recommendations
    if (analysis.typeBreakdown.CALCULATION_ERROR > 2) {
      analysis.recommendedActions.push('Consider improving OCR preprocessing for numerical values');
    }
    
    if (analysis.rootCauseAnalysis.OCR_MISREAD_OR_DATA_ENTRY_ERROR > 1) {
      analysis.recommendedActions.push('Image quality may be affecting OCR accuracy');
    }

    return analysis;
  }

  // Preserve existing methods for backward compatibility
  validateCalculations(billData) {
    return this.detectCalculationErrorsWithReasoning(billData);
  }

  validateTotals(billData) {
    return this.detectTotalErrorsWithReasoning(billData);
  }

  validateFormats(billData) {
    return this.detectFormatErrorsWithReasoning(billData);
  }

  detectFormatErrorsWithReasoning(billData) {
    const errors = [];

    // Enhanced date validation
    if (billData.date && !this.isValidDate(billData.date)) {
      errors.push({
        type: 'FORMAT_ERROR',
        field: 'date',
        message: 'Invalid date format detected',
        actual: billData.date,
        severity: 'medium',
        rootCause: 'OCR_DATE_FORMAT_ERROR',
        confidence: 0.8
      });
    }

    // Enhanced amount validation
    const amountFields = ['grandTotal', 'subtotal', 'tax', 'discount'];
    amountFields.forEach(field => {
      if (billData[field] !== undefined && billData[field] < 0) {
        errors.push({
          type: 'FORMAT_ERROR',
          field,
          message: `${field} cannot be negative: ${billData[field]}`,
          actual: billData[field],
          severity: 'medium',
          rootCause: 'OCR_SIGN_ERROR',
          confidence: 0.9
        });
      }
    });

    return errors;
  }

  generateCorrection(error, billData) {
    return this.generateIntelligentCorrection(error, billData);
  }

  isValidDate(dateStr) {
    const date = new Date(dateStr);
    return date instanceof Date && !isNaN(date);
  }
}

module.exports = ErrorDetectionAgent;