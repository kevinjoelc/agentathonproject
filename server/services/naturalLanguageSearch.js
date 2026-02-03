class NaturalLanguageSearchService {
  constructor() {
    this.name = 'NaturalLanguageSearchService'
    this.version = '1.0.0'
    this.searchPatterns = {
      amount: {
        patterns: ['cost', 'price', 'amount', 'total', 'spent', 'paid', 'worth', '$', 'dollar', 'expensive', 'cheap'],
        operators: ['>', '<', '>=', '<=', '=', 'above', 'below', 'over', 'under', 'exactly', 'around', 'about']
      },
      date: {
        patterns: ['date', 'when', 'time', 'day', 'month', 'year', 'ago', 'recent', 'old', 'last', 'this', 'yesterday', 'today'],
        periods: ['week', 'month', 'year', 'quarter', 'day']
      },
      category: {
        patterns: ['category', 'type', 'kind', 'food', 'electronics', 'clothing', 'health', 'transport', 'entertainment']
      },
      merchant: {
        patterns: ['store', 'shop', 'merchant', 'vendor', 'from', 'at', 'bought', 'purchased']
      },
      items: {
        patterns: ['item', 'product', 'bought', 'purchased', 'contains', 'includes', 'with']
      }
    }
  }

  async searchBills(query, bills, options = {}) {
    try {
      const searchContext = this.parseNaturalLanguageQuery(query)
      const filteredBills = this.applyFilters(bills, searchContext)
      const rankedResults = this.rankResults(filteredBills, searchContext, query)

      return {
        success: true,
        query: query,
        parsedQuery: searchContext,
        results: rankedResults,
        totalResults: rankedResults.length,
        searchTime: Date.now(),
        suggestions: this.generateSearchSuggestions(query, searchContext)
      }
    } catch (error) {
      return {
        success: false,
        error: error.message,
        results: [],
        suggestions: this.getDefaultSuggestions()
      }
    }
  }

  parseNaturalLanguageQuery(query) {
    const context = {
      originalQuery: query,
      filters: {},
      keywords: [],
      intent: 'general',
      confidence: 0
    }

    const normalizedQuery = query.toLowerCase().trim()
    
    // Parse amount filters
    context.filters.amount = this.parseAmountFilter(normalizedQuery)
    
    // Parse date filters
    context.filters.date = this.parseDateFilter(normalizedQuery)
    
    // Parse category filters
    context.filters.category = this.parseCategoryFilter(normalizedQuery)
    
    // Parse merchant filters
    context.filters.merchant = this.parseMerchantFilter(normalizedQuery)
    
    // Extract keywords
    context.keywords = this.extractKeywords(normalizedQuery)
    
    // Determine search intent
    context.intent = this.determineSearchIntent(normalizedQuery, context.filters)
    
    // Calculate confidence
    context.confidence = this.calculateParsingConfidence(context)

    return context
  }

  parseAmountFilter(query) {
    const amountPatterns = [
      /(?:cost|price|amount|total|spent|paid|worth)?\s*(?:is|was|over|above|more than|greater than|>)\s*\$?(\d+(?:\.\d{2})?)/i,
      /(?:cost|price|amount|total|spent|paid|worth)?\s*(?:under|below|less than|<)\s*\$?(\d+(?:\.\d{2})?)/i,
      /(?:cost|price|amount|total|spent|paid|worth)?\s*(?:exactly|equal to|=)\s*\$?(\d+(?:\.\d{2})?)/i,
      /\$(\d+(?:\.\d{2})?)\s*(?:to|and|\-)\s*\$?(\d+(?:\.\d{2})?)/i,
      /(?:between|from)\s*\$?(\d+(?:\.\d{2})?)\s*(?:to|and|\-)\s*\$?(\d+(?:\.\d{2})?)/i
    ]

    for (const pattern of amountPatterns) {
      const match = query.match(pattern)
      if (match) {
        if (query.includes('over') || query.includes('above') || query.includes('more than') || query.includes('>')) {
          return { operator: '>', value: parseFloat(match[1]) }
        } else if (query.includes('under') || query.includes('below') || query.includes('less than') || query.includes('<')) {
          return { operator: '<', value: parseFloat(match[1]) }
        } else if (query.includes('exactly') || query.includes('equal to') || query.includes('=')) {
          return { operator: '=', value: parseFloat(match[1]) }
        } else if (match[2]) {
          return { operator: 'between', min: parseFloat(match[1]), max: parseFloat(match[2]) }
        }
      }
    }

    return null
  }

  parseDateFilter(query) {
    const now = new Date()
    
    // Relative date patterns
    if (query.includes('today')) {
      return { type: 'date', value: now.toISOString().split('T')[0] }
    }
    
    if (query.includes('yesterday')) {
      const yesterday = new Date(now)
      yesterday.setDate(yesterday.getDate() - 1)
      return { type: 'date', value: yesterday.toISOString().split('T')[0] }
    }
    
    if (query.includes('last week')) {
      const lastWeek = new Date(now)
      lastWeek.setDate(lastWeek.getDate() - 7)
      return { type: 'after', value: lastWeek.toISOString().split('T')[0] }
    }
    
    if (query.includes('last month')) {
      const lastMonth = new Date(now)
      lastMonth.setMonth(lastMonth.getMonth() - 1)
      return { type: 'after', value: lastMonth.toISOString().split('T')[0] }
    }
    
    if (query.includes('this year')) {
      return { type: 'year', value: now.getFullYear() }
    }

    // Specific date patterns
    const datePatterns = [
      /(\d{1,2})\/(\d{1,2})\/(\d{4})/,
      /(\d{4})-(\d{1,2})-(\d{1,2})/,
      /(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2}),?\s+(\d{4})/i
    ]

    for (const pattern of datePatterns) {
      const match = query.match(pattern)
      if (match) {
        return { type: 'date', value: this.normalizeDate(match) }
      }
    }

    return null
  }

  parseCategoryFilter(query) {
    const categories = [
      'food', 'beverages', 'electronics', 'clothing', 'health', 'beauty',
      'home', 'garden', 'transportation', 'entertainment', 'office', 'groceries', 'services'
    ]

    for (const category of categories) {
      if (query.includes(category)) {
        return { value: category, confidence: 0.8 }
      }
    }

    return null
  }

  parseMerchantFilter(query) {
    const merchantPatterns = [
      /(?:from|at|bought from|purchased at)\s+([a-zA-Z\s]+?)(?:\s|$)/i,
      /([a-zA-Z\s]+?)\s+(?:store|shop|market|mall)/i
    ]

    for (const pattern of merchantPatterns) {
      const match = query.match(pattern)
      if (match) {
        return { value: match[1].trim(), confidence: 0.7 }
      }
    }

    return null
  }

  extractKeywords(query) {
    const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'was', 'are', 'were']
    const words = query.split(/\s+/).filter(word => 
      word.length > 2 && 
      !stopWords.includes(word.toLowerCase()) &&
      !/^\d+$/.test(word)
    )
    
    return words.map(word => word.toLowerCase())
  }

  determineSearchIntent(query, filters) {
    if (filters.amount) return 'amount-based'
    if (filters.date) return 'time-based'
    if (filters.category) return 'category-based'
    if (filters.merchant) return 'merchant-based'
    if (query.includes('total') || query.includes('sum')) return 'aggregation'
    if (query.includes('recent') || query.includes('latest')) return 'recent'
    return 'general'
  }

  calculateParsingConfidence(context) {
    let confidence = 0.3 // Base confidence
    
    if (Object.keys(context.filters).some(key => context.filters[key])) {
      confidence += 0.4 // Structured filters found
    }
    
    if (context.keywords.length > 0) {
      confidence += Math.min(0.3, context.keywords.length * 0.1)
    }
    
    return Math.min(1.0, confidence)
  }

  applyFilters(bills, searchContext) {
    let filteredBills = [...bills]

    // Apply amount filter
    if (searchContext.filters.amount) {
      const amountFilter = searchContext.filters.amount
      filteredBills = filteredBills.filter(bill => {
        const total = bill.total || 0
        switch (amountFilter.operator) {
          case '>': return total > amountFilter.value
          case '<': return total < amountFilter.value
          case '=': return Math.abs(total - amountFilter.value) < 0.01
          case 'between': return total >= amountFilter.min && total <= amountFilter.max
          default: return true
        }
      })
    }

    // Apply date filter
    if (searchContext.filters.date) {
      const dateFilter = searchContext.filters.date
      filteredBills = filteredBills.filter(bill => {
        const billDate = new Date(bill.createdAt || bill.date)
        switch (dateFilter.type) {
          case 'date': return billDate.toISOString().split('T')[0] === dateFilter.value
          case 'after': return billDate >= new Date(dateFilter.value)
          case 'year': return billDate.getFullYear() === dateFilter.value
          default: return true
        }
      })
    }

    // Apply category filter
    if (searchContext.filters.category) {
      filteredBills = filteredBills.filter(bill => {
        const items = bill.items || []
        return items.some(item => 
          (item.category || '').toLowerCase().includes(searchContext.filters.category.value)
        )
      })
    }

    // Apply merchant filter
    if (searchContext.filters.merchant) {
      filteredBills = filteredBills.filter(bill => 
        (bill.merchant || '').toLowerCase().includes(searchContext.filters.merchant.value.toLowerCase())
      )
    }

    return filteredBills
  }

  rankResults(bills, searchContext, originalQuery) {
    return bills.map(bill => {
      const relevanceScore = this.calculateRelevanceScore(bill, searchContext, originalQuery)
      return {
        ...bill,
        relevanceScore,
        matchReasons: this.getMatchReasons(bill, searchContext)
      }
    }).sort((a, b) => b.relevanceScore - a.relevanceScore)
  }

  calculateRelevanceScore(bill, searchContext, originalQuery) {
    let score = 0

    // Keyword matching in bill content
    const billText = `${bill.merchant || ''} ${(bill.items || []).map(i => i.name).join(' ')}`.toLowerCase()
    const keywordMatches = searchContext.keywords.filter(keyword => billText.includes(keyword))
    score += keywordMatches.length * 0.3

    // Filter match bonus
    if (searchContext.filters.amount && this.matchesAmountFilter(bill, searchContext.filters.amount)) {
      score += 0.4
    }
    
    if (searchContext.filters.date && this.matchesDateFilter(bill, searchContext.filters.date)) {
      score += 0.3
    }

    // Recency bonus
    const daysSinceCreated = (Date.now() - new Date(bill.createdAt).getTime()) / (1000 * 60 * 60 * 24)
    score += Math.max(0, 0.2 - daysSinceCreated * 0.01)

    return Math.min(1.0, score)
  }

  matchesAmountFilter(bill, amountFilter) {
    const total = bill.total || 0
    switch (amountFilter.operator) {
      case '>': return total > amountFilter.value
      case '<': return total < amountFilter.value
      case '=': return Math.abs(total - amountFilter.value) < 0.01
      case 'between': return total >= amountFilter.min && total <= amountFilter.max
      default: return false
    }
  }

  matchesDateFilter(bill, dateFilter) {
    const billDate = new Date(bill.createdAt || bill.date)
    switch (dateFilter.type) {
      case 'date': return billDate.toISOString().split('T')[0] === dateFilter.value
      case 'after': return billDate >= new Date(dateFilter.value)
      case 'year': return billDate.getFullYear() === dateFilter.value
      default: return false
    }
  }

  getMatchReasons(bill, searchContext) {
    const reasons = []

    if (searchContext.filters.amount) {
      reasons.push(`Amount matches filter: $${bill.total}`)
    }

    if (searchContext.filters.date) {
      reasons.push(`Date matches filter: ${new Date(bill.createdAt).toLocaleDateString()}`)
    }

    if (searchContext.keywords.length > 0) {
      const billText = `${bill.merchant || ''} ${(bill.items || []).map(i => i.name).join(' ')}`.toLowerCase()
      const matches = searchContext.keywords.filter(keyword => billText.includes(keyword))
      if (matches.length > 0) {
        reasons.push(`Keyword matches: ${matches.join(', ')}`)
      }
    }

    return reasons
  }

  generateSearchSuggestions(query, searchContext) {
    const suggestions = []

    if (!searchContext.filters.amount) {
      suggestions.push('Try adding amount filters like "over $50" or "under $20"')
    }

    if (!searchContext.filters.date) {
      suggestions.push('Try adding date filters like "last week" or "this month"')
    }

    if (searchContext.keywords.length === 0) {
      suggestions.push('Try adding specific item names or merchant names')
    }

    return suggestions
  }

  getDefaultSuggestions() {
    return [
      'Search by amount: "bills over $100"',
      'Search by date: "bills from last month"',
      'Search by category: "food expenses"',
      'Search by merchant: "bills from walmart"',
      'Search by items: "bills with coffee"'
    ]
  }

  normalizeDate(match) {
    // Implementation depends on the matched pattern
    if (match[3] && match[2] && match[1]) {
      return `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}`
    }
    return new Date().toISOString().split('T')[0]
  }
}

module.exports = NaturalLanguageSearchService