const { BillContext } = require('../models/Extended');

class ContextUnderstandingAgent {
  constructor() {
    this.name = 'CONTEXT_UNDERSTANDING_AGENT';
    this.billTypePatterns = {
      grocery: ['milk', 'bread', 'eggs', 'vegetables', 'fruits', 'meat', 'dairy'],
      restaurant: ['table', 'server', 'tip', 'menu', 'dine', 'meal', 'beverage'],
      pharmacy: ['medicine', 'prescription', 'tablet', 'capsule', 'syrup', 'rx'],
      hardware: ['tools', 'screws', 'paint', 'lumber', 'nails', 'hardware'],
      retail: ['clothing', 'shoes', 'accessories', 'fashion', 'size'],
      service: ['labor', 'service', 'repair', 'maintenance', 'consultation']
    };
    
    this.categories = {
      food: ['bread', 'milk', 'eggs', 'meat', 'vegetables', 'fruits', 'snacks'],
      beverages: ['water', 'juice', 'soda', 'coffee', 'tea', 'beer', 'wine'],
      household: ['detergent', 'soap', 'tissue', 'cleaning', 'paper'],
      health: ['medicine', 'vitamins', 'bandages', 'thermometer'],
      electronics: ['battery', 'charger', 'cable', 'phone', 'computer'],
      clothing: ['shirt', 'pants', 'shoes', 'jacket', 'dress'],
      tools: ['hammer', 'screwdriver', 'wrench', 'drill', 'saw']
    };
  }

  async process(billData, userId) {
    const decisions = [];
    
    // Identify bill type
    const billType = this.identifyBillType(billData);
    
    // Categorize items
    const categorizedItems = this.categorizeItems(billData.items || []);
    
    // Generate insights
    const insights = this.generateInsights(billData, billType, categorizedItems);
    
    // Store context data
    const contextData = await this.storeContext(billData._id, userId, {
      billType: billType.type,
      confidence: billType.confidence,
      categories: categorizedItems,
      insights
    });

    decisions.push({
      agent: this.name,
      decision: 'CONTEXT_ANALYZED',
      confidence: billType.confidence,
      billType: billType.type,
      categoriesFound: categorizedItems.length,
      insightsGenerated: insights.length,
      timestamp: new Date()
    });

    return {
      decisions,
      billType,
      categorizedItems,
      insights,
      contextId: contextData._id
    };
  }

  identifyBillType(billData) {
    const text = (billData.ocrText || '').toLowerCase();
    const shopName = (billData.shopName || '').toLowerCase();
    const items = billData.items || [];
    
    let scores = {};
    
    // Score based on shop name
    Object.keys(this.billTypePatterns).forEach(type => {
      scores[type] = 0;
      
      // Check shop name patterns
      if (shopName.includes('market') || shopName.includes('grocery')) scores.grocery += 0.3;
      if (shopName.includes('restaurant') || shopName.includes('cafe')) scores.restaurant += 0.3;
      if (shopName.includes('pharmacy') || shopName.includes('drug')) scores.pharmacy += 0.3;
      if (shopName.includes('hardware') || shopName.includes('home')) scores.hardware += 0.3;
      
      // Check item patterns
      this.billTypePatterns[type].forEach(keyword => {
        const itemMatches = items.filter(item => 
          item.name.toLowerCase().includes(keyword)
        ).length;
        scores[type] += itemMatches * 0.1;
        
        if (text.includes(keyword)) {
          scores[type] += 0.05;
        }
      });
    });
    
    // Find highest scoring type
    const bestType = Object.keys(scores).reduce((a, b) => 
      scores[a] > scores[b] ? a : b
    );
    
    return {
      type: bestType,
      confidence: Math.min(0.95, scores[bestType]),
      scores
    };
  }

  categorizeItems(items) {
    return items.map(item => {
      const itemName = item.name.toLowerCase();
      let bestCategory = 'other';
      let bestConfidence = 0;
      
      Object.keys(this.categories).forEach(category => {
        this.categories[category].forEach(keyword => {
          if (itemName.includes(keyword)) {
            const confidence = keyword.length / itemName.length;
            if (confidence > bestConfidence) {
              bestCategory = category;
              bestConfidence = confidence;
            }
          }
        });
      });
      
      return {
        itemName: item.name,
        category: bestCategory,
        subcategory: this.getSubcategory(bestCategory, itemName),
        confidence: bestConfidence
      };
    });
  }

  getSubcategory(category, itemName) {
    const subcategories = {
      food: {
        dairy: ['milk', 'cheese', 'yogurt', 'butter'],
        meat: ['chicken', 'beef', 'pork', 'fish'],
        produce: ['apple', 'banana', 'carrot', 'lettuce']
      },
      beverages: {
        soft: ['soda', 'juice', 'water'],
        hot: ['coffee', 'tea'],
        alcoholic: ['beer', 'wine']
      }
    };
    
    if (subcategories[category]) {
      for (const [sub, keywords] of Object.entries(subcategories[category])) {
        if (keywords.some(keyword => itemName.includes(keyword))) {
          return sub;
        }
      }
    }
    
    return 'general';
  }

  generateInsights(billData, billType, categorizedItems) {
    const insights = [];
    
    // Bill type insights
    if (billType.confidence > 0.8) {
      insights.push({
        type: 'bill_classification',
        message: `High confidence ${billType.type} bill detected`,
        severity: 'info'
      });
    }
    
    // Category distribution insights
    const categoryCount = {};
    categorizedItems.forEach(item => {
      categoryCount[item.category] = (categoryCount[item.category] || 0) + 1;
    });
    
    const dominantCategory = Object.keys(categoryCount).reduce((a, b) => 
      categoryCount[a] > categoryCount[b] ? a : b
    );
    
    if (categoryCount[dominantCategory] > categorizedItems.length * 0.6) {
      insights.push({
        type: 'category_dominance',
        message: `${dominantCategory} items dominate this bill (${categoryCount[dominantCategory]} items)`,
        severity: 'info'
      });
    }
    
    // High-value item insights
    const highValueItems = (billData.items || []).filter(item => item.total > 50);
    if (highValueItems.length > 0) {
      insights.push({
        type: 'high_value_items',
        message: `${highValueItems.length} high-value items detected`,
        severity: 'warning'
      });
    }
    
    return insights;
  }

  async storeContext(billId, userId, contextData) {
    try {
      const context = new BillContext({
        billId,
        userId,
        ...contextData
      });
      
      return await context.save();
    } catch (error) {
      console.error('Error storing bill context:', error);
      return null;
    }
  }
}

module.exports = ContextUnderstandingAgent;