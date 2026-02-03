const crypto = require('crypto');
const Bill = require('../models/Bill');

class DuplicateDetectionAgent {
  constructor() {
    this.name = 'DUPLICATE_DETECTION_AGENT';
    this.similarityThreshold = 0.85;
  }

  async process(billData, imageBuffer, userId) {
    const decisions = [];
    
    // Generate image hash
    const imageHash = this.generateImageHash(imageBuffer);
    billData.imageHash = imageHash;

    // Check for exact duplicates
    const exactDuplicate = await this.findExactDuplicate(imageHash, userId);
    
    if (exactDuplicate) {
      billData.isDuplicate = true;
      billData.duplicateOf = exactDuplicate._id;
      billData.status = 'rejected';

      decisions.push({
        agent: this.name,
        decision: 'EXACT_DUPLICATE_FOUND',
        confidence: 1.0,
        duplicateId: exactDuplicate._id,
        originalDate: exactDuplicate.createdAt,
        timestamp: new Date()
      });

      return {
        decisions,
        isDuplicate: true,
        duplicateType: 'EXACT',
        originalBill: exactDuplicate
      };
    }

    // Check for similar bills (OCR similarity)
    const similarBills = await this.findSimilarBills(billData, userId);
    
    if (similarBills.length > 0) {
      const mostSimilar = similarBills[0];
      const similarity = this.calculateOCRSimilarity(billData, mostSimilar);

      if (similarity > this.similarityThreshold) {
        billData.reviewFlags = billData.reviewFlags || [];
        billData.reviewFlags.push('POTENTIAL_DUPLICATE');

        decisions.push({
          agent: this.name,
          decision: 'POTENTIAL_DUPLICATE',
          confidence: similarity,
          similarBillId: mostSimilar._id,
          similarity,
          timestamp: new Date()
        });

        return {
          decisions,
          isPotentialDuplicate: true,
          duplicateType: 'SIMILAR',
          similarBills: similarBills.slice(0, 3) // Top 3 similar bills
        };
      }
    }

    // No duplicates found
    decisions.push({
      agent: this.name,
      decision: 'NO_DUPLICATE',
      confidence: 0.9,
      timestamp: new Date()
    });

    return {
      decisions,
      isDuplicate: false,
      checkedBills: similarBills.length
    };
  }

  generateImageHash(imageBuffer) {
    // Generate SHA-256 hash of the image
    return crypto.createHash('sha256').update(imageBuffer).digest('hex');
  }

  async findExactDuplicate(imageHash, userId) {
    try {
      return await Bill.findOne({
        userId,
        imageHash,
        status: { $ne: 'rejected' }
      });
    } catch (error) {
      console.error('Error finding exact duplicate:', error);
      return null;
    }
  }

  async findSimilarBills(billData, userId) {
    try {
      // Find bills from the same user within the last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const recentBills = await Bill.find({
        userId,
        createdAt: { $gte: thirtyDaysAgo },
        status: { $ne: 'rejected' },
        grandTotal: {
          $gte: billData.grandTotal * 0.9,
          $lte: billData.grandTotal * 1.1
        }
      }).limit(10);

      // Calculate similarity scores
      const similarBills = recentBills
        .map(bill => ({
          ...bill.toObject(),
          similarity: this.calculateOCRSimilarity(billData, bill)
        }))
        .filter(bill => bill.similarity > 0.5)
        .sort((a, b) => b.similarity - a.similarity);

      return similarBills;
    } catch (error) {
      console.error('Error finding similar bills:', error);
      return [];
    }
  }

  calculateOCRSimilarity(bill1, bill2) {
    let similarity = 0;
    let factors = 0;

    // Compare shop names
    if (bill1.shopName && bill2.shopName) {
      similarity += this.stringSimilarity(bill1.shopName, bill2.shopName) * 0.3;
      factors += 0.3;
    }

    // Compare bill numbers
    if (bill1.billNumber && bill2.billNumber) {
      const billNumSim = this.stringSimilarity(bill1.billNumber, bill2.billNumber);
      similarity += billNumSim * 0.2;
      factors += 0.2;
    }

    // Compare dates (within 1 day = high similarity)
    if (bill1.date && bill2.date) {
      const date1 = new Date(bill1.date);
      const date2 = new Date(bill2.date);
      const daysDiff = Math.abs(date1 - date2) / (1000 * 60 * 60 * 24);
      const dateSim = daysDiff <= 1 ? 1 : Math.max(0, 1 - daysDiff / 7);
      similarity += dateSim * 0.2;
      factors += 0.2;
    }

    // Compare grand totals
    if (bill1.grandTotal && bill2.grandTotal) {
      const totalDiff = Math.abs(bill1.grandTotal - bill2.grandTotal);
      const avgTotal = (bill1.grandTotal + bill2.grandTotal) / 2;
      const totalSim = Math.max(0, 1 - (totalDiff / avgTotal));
      similarity += totalSim * 0.3;
      factors += 0.3;
    }

    return factors > 0 ? similarity / factors : 0;
  }

  stringSimilarity(str1, str2) {
    // Simple Levenshtein distance-based similarity
    const s1 = str1.toLowerCase().trim();
    const s2 = str2.toLowerCase().trim();

    if (s1 === s2) return 1;
    if (s1.length === 0 || s2.length === 0) return 0;

    const matrix = [];
    for (let i = 0; i <= s2.length; i++) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= s1.length; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= s2.length; i++) {
      for (let j = 1; j <= s1.length; j++) {
        if (s2.charAt(i - 1) === s1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }

    const maxLength = Math.max(s1.length, s2.length);
    return (maxLength - matrix[s2.length][s1.length]) / maxLength;
  }
}

module.exports = DuplicateDetectionAgent;