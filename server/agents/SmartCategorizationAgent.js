class SmartCategorizationAgent {
  constructor() {
    this.name = 'SmartCategorizationAgent'
    this.version = '2.0.0'
    this.categories = {
      'Food & Beverages': ['food', 'drink', 'beverage', 'meal', 'snack', 'coffee', 'tea', 'juice', 'water', 'soda'],
      'Electronics': ['phone', 'laptop', 'computer', 'tablet', 'headphone', 'charger', 'cable', 'battery', 'speaker'],
      'Clothing': ['shirt', 'pants', 'dress', 'shoes', 'jacket', 'hat', 'socks', 'underwear', 'belt', 'tie'],
      'Health & Beauty': ['medicine', 'vitamin', 'cream', 'shampoo', 'soap', 'toothpaste', 'makeup', 'perfume'],
      'Home & Garden': ['furniture', 'lamp', 'curtain', 'plant', 'tool', 'paint', 'cleaning', 'detergent'],
      'Transportation': ['fuel', 'gas', 'parking', 'taxi', 'uber', 'bus', 'train', 'flight', 'rental'],
      'Entertainment': ['movie', 'game', 'book', 'music', 'ticket', 'subscription', 'streaming'],
      'Office Supplies': ['pen', 'paper', 'notebook', 'stapler', 'folder', 'printer', 'ink', 'toner'],
      'Groceries': ['milk', 'bread', 'egg', 'meat', 'vegetable', 'fruit', 'rice', 'pasta', 'cereal'],
      'Services': ['repair', 'maintenance', 'consultation', 'delivery', 'installation', 'cleaning']
    }
    this.learningPatterns = new Map()
  }

  async categorizeItems(billData, userHistory = []) {
    try {
      const categorizedItems = []
      const items = billData.items || []

      for (const item of items) {
        const category = await this.classifyItem(item, userHistory)
        categorizedItems.push({
          ...item,
          category: category.name,
          confidence: category.confidence,
          reasoning: category.reasoning
        })
      }

      return {
        success: true,
        categorizedItems,
        insights: this.generateCategoryInsights(categorizedItems),
        confidence: this.calculateOverallConfidence(categorizedItems)
      }
    } catch (error) {
      return {
        success: false,
        error: error.message,
        categorizedItems: billData.items || []
      }
    }
  }

  async classifyItem(item, userHistory) {
    const itemName = (item.name || '').toLowerCase()
    const itemDescription = (item.description || '').toLowerCase()
    const searchText = `${itemName} ${itemDescription}`.trim()

    // Check user learning patterns first
    const learnedCategory = this.checkLearnedPatterns(searchText, userHistory)
    if (learnedCategory) {
      return {
        name: learnedCategory.category,
        confidence: learnedCategory.confidence,
        reasoning: [`Learned from previous categorizations`, `Pattern match: ${learnedCategory.pattern}`]
      }
    }

    // Keyword-based classification
    let bestMatch = { category: 'Miscellaneous', score: 0, matches: [] }

    for (const [category, keywords] of Object.entries(this.categories)) {
      const matches = keywords.filter(keyword => 
        searchText.includes(keyword) || 
        this.fuzzyMatch(searchText, keyword)
      )

      if (matches.length > 0) {
        const score = matches.length / keywords.length
        if (score > bestMatch.score) {
          bestMatch = { category, score, matches }
        }
      }
    }

    // Context-based enhancement
    const contextScore = this.analyzeContext(item, bestMatch.category)
    const finalConfidence = Math.min(0.95, bestMatch.score * 0.7 + contextScore * 0.3)

    return {
      name: bestMatch.category,
      confidence: finalConfidence,
      reasoning: [
        `Keyword matches: ${bestMatch.matches.join(', ')}`,
        `Context analysis score: ${(contextScore * 100).toFixed(0)}%`,
        `Price range validation: ${this.validatePriceRange(item.amount, bestMatch.category)}`
      ]
    }
  }

  checkLearnedPatterns(searchText, userHistory) {
    for (const [pattern, data] of this.learningPatterns) {
      if (searchText.includes(pattern) || this.fuzzyMatch(searchText, pattern)) {
        return {
          category: data.category,
          confidence: Math.min(0.9, data.frequency * 0.1 + 0.5),
          pattern
        }
      }
    }
    return null
  }

  fuzzyMatch(text, keyword, threshold = 0.8) {
    const longer = text.length > keyword.length ? text : keyword
    const shorter = text.length > keyword.length ? keyword : text
    const editDistance = this.levenshteinDistance(longer, shorter)
    return (longer.length - editDistance) / longer.length >= threshold
  }

  levenshteinDistance(str1, str2) {
    const matrix = []
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i]
    }
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j
    }
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1]
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          )
        }
      }
    }
    return matrix[str2.length][str1.length]
  }

  analyzeContext(item, category) {
    let contextScore = 0.5

    // Price validation
    if (this.validatePriceRange(item.amount, category)) {
      contextScore += 0.2
    }

    // Quantity analysis
    if (item.quantity && this.validateQuantityPattern(item.quantity, category)) {
      contextScore += 0.1
    }

    // Time-based context (if available)
    if (item.timestamp) {
      const timeContext = this.analyzeTimeContext(item.timestamp, category)
      contextScore += timeContext * 0.2
    }

    return Math.min(1.0, contextScore)
  }

  validatePriceRange(amount, category) {
    const priceRanges = {
      'Food & Beverages': { min: 1, max: 100 },
      'Electronics': { min: 10, max: 5000 },
      'Clothing': { min: 5, max: 500 },
      'Health & Beauty': { min: 2, max: 200 },
      'Home & Garden': { min: 5, max: 1000 },
      'Transportation': { min: 5, max: 500 },
      'Entertainment': { min: 5, max: 200 },
      'Office Supplies': { min: 1, max: 100 },
      'Groceries': { min: 1, max: 200 },
      'Services': { min: 20, max: 1000 }
    }

    const range = priceRanges[category]
    if (!range) return true

    return amount >= range.min && amount <= range.max
  }

  validateQuantityPattern(quantity, category) {
    const typicalQuantities = {
      'Food & Beverages': [1, 2, 3, 4, 5],
      'Electronics': [1, 2],
      'Clothing': [1, 2, 3],
      'Groceries': [1, 2, 3, 4, 5, 6, 10, 12]
    }

    const typical = typicalQuantities[category]
    return !typical || typical.includes(quantity)
  }

  analyzeTimeContext(timestamp, category) {
    const date = new Date(timestamp)
    const hour = date.getHours()
    const dayOfWeek = date.getDay()

    // Time-based category likelihood
    if (category === 'Food & Beverages') {
      if ((hour >= 7 && hour <= 9) || (hour >= 12 && hour <= 14) || (hour >= 18 && hour <= 21)) {
        return 0.3 // Meal times
      }
    }

    if (category === 'Entertainment') {
      if (dayOfWeek === 0 || dayOfWeek === 6) { // Weekend
        return 0.2
      }
    }

    return 0.1
  }

  generateCategoryInsights(categorizedItems) {
    const categoryStats = {}
    let totalAmount = 0

    categorizedItems.forEach(item => {
      const category = item.category
      if (!categoryStats[category]) {
        categoryStats[category] = { count: 0, amount: 0, items: [] }
      }
      categoryStats[category].count++
      categoryStats[category].amount += item.amount || 0
      categoryStats[category].items.push(item.name)
      totalAmount += item.amount || 0
    })

    const insights = []
    const sortedCategories = Object.entries(categoryStats)
      .sort(([,a], [,b]) => b.amount - a.amount)

    insights.push(`Total categories identified: ${Object.keys(categoryStats).length}`)
    
    if (sortedCategories.length > 0) {
      const topCategory = sortedCategories[0]
      const percentage = ((topCategory[1].amount / totalAmount) * 100).toFixed(1)
      insights.push(`Largest expense category: ${topCategory[0]} (${percentage}% of total)`)
    }

    if (sortedCategories.length > 1) {
      const diversityScore = Object.keys(categoryStats).length / categorizedItems.length
      insights.push(`Spending diversity: ${diversityScore > 0.5 ? 'High' : 'Low'} (${diversityScore.toFixed(2)})`)
    }

    return insights
  }

  calculateOverallConfidence(categorizedItems) {
    if (categorizedItems.length === 0) return 0
    
    const totalConfidence = categorizedItems.reduce((sum, item) => sum + (item.confidence || 0), 0)
    return totalConfidence / categorizedItems.length
  }

  learnFromCorrection(originalItem, correctedCategory, userFeedback) {
    const itemText = `${originalItem.name || ''} ${originalItem.description || ''}`.toLowerCase().trim()
    
    if (this.learningPatterns.has(itemText)) {
      const existing = this.learningPatterns.get(itemText)
      existing.frequency++
      existing.category = correctedCategory
    } else {
      this.learningPatterns.set(itemText, {
        category: correctedCategory,
        frequency: 1,
        timestamp: new Date(),
        userFeedback
      })
    }

    return {
      success: true,
      message: `Learned categorization pattern for "${itemText}" -> ${correctedCategory}`,
      totalPatterns: this.learningPatterns.size
    }
  }

  getAgentStatus() {
    return {
      name: this.name,
      version: this.version,
      status: 'active',
      categories: Object.keys(this.categories).length,
      learnedPatterns: this.learningPatterns.size,
      capabilities: [
        'Keyword-based classification',
        'Fuzzy text matching',
        'Price range validation',
        'Context analysis',
        'Learning from corrections',
        'Time-based insights'
      ]
    }
  }
}

module.exports = SmartCategorizationAgent