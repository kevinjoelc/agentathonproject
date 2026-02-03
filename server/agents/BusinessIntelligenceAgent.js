const Bill = require('../models/Bill');
const { BillContext, Prediction } = require('../models/Extended');

class BusinessIntelligenceAgent {
  constructor() {
    this.name = 'BUSINESS_INTELLIGENCE_AGENT';
  }

  async process(billData, userId) {
    const decisions = [];
    
    // Generate comprehensive insights
    const spendingInsights = await this.generateSpendingInsights(userId);
    const trendAnalysis = await this.analyzeTrends(userId);
    const performanceMetrics = await this.calculatePerformanceMetrics(userId);
    const recommendations = await this.generateRecommendations(userId, billData);
    
    const insights = {
      spending: spendingInsights,
      trends: trendAnalysis,
      performance: performanceMetrics,
      recommendations
    };

    decisions.push({
      agent: this.name,
      decision: 'INSIGHTS_GENERATED',
      confidence: 0.85,
      insightsCount: Object.keys(insights).length,
      recommendationsCount: recommendations.length,
      timestamp: new Date()
    });

    return {
      decisions,
      insights,
      summary: this.generateSummary(insights)
    };
  }

  async generateSpendingInsights(userId) {
    try {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const bills = await Bill.find({
        userId,
        createdAt: { $gte: thirtyDaysAgo },
        status: { $ne: 'rejected' }
      });

      const totalSpent = bills.reduce((sum, bill) => sum + bill.grandTotal, 0);
      const avgBillAmount = totalSpent / bills.length || 0;
      
      // Category-wise spending
      const contexts = await BillContext.find({
        userId,
        createdAt: { $gte: thirtyDaysAgo }
      }).populate('billId');
      
      const categorySpending = {};
      contexts.forEach(context => {
        if (context.billId) {
          const category = context.billType || 'other';
          categorySpending[category] = (categorySpending[category] || 0) + context.billId.grandTotal;
        }
      });

      // Top spending categories
      const topCategories = Object.entries(categorySpending)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5)
        .map(([category, amount]) => ({ category, amount, percentage: (amount / totalSpent) * 100 }));

      // Spending velocity
      const dailySpending = this.calculateDailySpending(bills);
      const spendingVelocity = this.calculateSpendingVelocity(dailySpending);

      return {
        totalSpent,
        avgBillAmount,
        billCount: bills.length,
        topCategories,
        spendingVelocity,
        dailyAverage: totalSpent / 30
      };
    } catch (error) {
      console.error('Error generating spending insights:', error);
      return {};
    }
  }

  async analyzeTrends(userId) {
    try {
      const ninetyDaysAgo = new Date();
      ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
      
      const bills = await Bill.find({
        userId,
        createdAt: { $gte: ninetyDaysAgo },
        status: { $ne: 'rejected' }
      }).sort({ createdAt: 1 });

      // Weekly trends
      const weeklyData = this.groupByWeek(bills);
      const weeklyTrend = this.calculateTrend(weeklyData.map(w => w.total));
      
      // Item frequency trends
      const itemFrequency = this.calculateItemFrequency(bills);
      const trendingItems = this.identifyTrendingItems(bills);
      
      // Seasonal patterns
      const seasonalPatterns = this.identifySeasonalPatterns(bills);

      return {
        weeklyTrend: {
          direction: weeklyTrend > 0.05 ? 'increasing' : weeklyTrend < -0.05 ? 'decreasing' : 'stable',
          percentage: Math.abs(weeklyTrend * 100),
          data: weeklyData
        },
        itemFrequency,
        trendingItems,
        seasonalPatterns
      };
    } catch (error) {
      console.error('Error analyzing trends:', error);
      return {};
    }
  }

  async calculatePerformanceMetrics(userId) {
    try {
      const bills = await Bill.find({ userId });
      
      // OCR accuracy metrics
      const ocrAccuracy = bills.reduce((sum, bill) => sum + (bill.confidenceScore || 0), 0) / bills.length || 0;
      
      // Processing efficiency
      const autoSavedCount = bills.filter(b => b.status === 'auto_saved').length;
      const reviewRequiredCount = bills.filter(b => b.status === 'review_required').length;
      const autoSaveRate = autoSavedCount / bills.length || 0;
      
      // Correction frequency
      const correctionsCount = bills.reduce((sum, bill) => sum + (bill.corrections?.length || 0), 0);
      const avgCorrectionsPerBill = correctionsCount / bills.length || 0;
      
      // Time savings estimation
      const estimatedTimeSaved = autoSavedCount * 2; // 2 minutes per auto-saved bill

      return {
        ocrAccuracy: ocrAccuracy * 100,
        autoSaveRate: autoSaveRate * 100,
        avgCorrectionsPerBill,
        estimatedTimeSaved,
        totalBillsProcessed: bills.length,
        processingEfficiency: {
          autoSaved: autoSavedCount,
          reviewRequired: reviewRequiredCount,
          verified: bills.filter(b => b.status === 'verified').length
        }
      };
    } catch (error) {
      console.error('Error calculating performance metrics:', error);
      return {};
    }
  }

  async generateRecommendations(userId, currentBill) {
    const recommendations = [];
    
    try {
      // Spending optimization recommendations
      const spendingInsights = await this.generateSpendingInsights(userId);
      
      if (spendingInsights.spendingVelocity > 1.2) {
        recommendations.push({
          type: 'spending_alert',
          priority: 'high',
          message: 'Your spending has increased by 20% compared to last month',
          actionRequired: true,
          suggestion: 'Review your recent purchases and consider budget adjustments'
        });
      }
      
      // Category-based recommendations
      if (spendingInsights.topCategories && spendingInsights.topCategories.length > 0) {
        const topCategory = spendingInsights.topCategories[0];
        if (topCategory.percentage > 60) {
          recommendations.push({
            type: 'category_dominance',
            priority: 'medium',
            message: `${topCategory.category} spending dominates your budget (${topCategory.percentage.toFixed(1)}%)`,
            actionRequired: false,
            suggestion: 'Consider diversifying your spending across categories'
          });
        }
      }
      
      // Duplicate prevention
      if (currentBill) {
        const recentSimilar = await this.findSimilarRecentBills(userId, currentBill);
        if (recentSimilar.length > 0) {
          recommendations.push({
            type: 'duplicate_warning',
            priority: 'medium',
            message: 'Similar bills detected in recent history',
            actionRequired: true,
            suggestion: 'Verify this is not a duplicate entry'
          });
        }
      }
      
      // Efficiency recommendations
      const performance = await this.calculatePerformanceMetrics(userId);
      if (performance.avgCorrectionsPerBill > 2) {
        recommendations.push({
          type: 'accuracy_improvement',
          priority: 'low',
          message: 'Consider improving image quality for better OCR accuracy',
          actionRequired: false,
          suggestion: 'Take clearer photos with good lighting for better results'
        });
      }

    } catch (error) {
      console.error('Error generating recommendations:', error);
    }
    
    return recommendations;
  }

  calculateDailySpending(bills) {
    const dailyTotals = {};
    bills.forEach(bill => {
      const date = bill.createdAt.toISOString().split('T')[0];
      dailyTotals[date] = (dailyTotals[date] || 0) + bill.grandTotal;
    });
    return dailyTotals;
  }

  calculateSpendingVelocity(dailySpending) {
    const values = Object.values(dailySpending);
    if (values.length < 14) return 1; // Not enough data
    
    const firstHalf = values.slice(0, Math.floor(values.length / 2));
    const secondHalf = values.slice(Math.floor(values.length / 2));
    
    const firstAvg = firstHalf.reduce((sum, val) => sum + val, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((sum, val) => sum + val, 0) / secondHalf.length;
    
    return secondAvg / firstAvg || 1;
  }

  groupByWeek(bills) {
    const weeks = {};
    bills.forEach(bill => {
      const weekStart = this.getWeekStart(bill.createdAt);
      const weekKey = weekStart.toISOString().split('T')[0];
      
      if (!weeks[weekKey]) {
        weeks[weekKey] = { date: weekStart, total: 0, count: 0 };
      }
      weeks[weekKey].total += bill.grandTotal;
      weeks[weekKey].count += 1;
    });
    
    return Object.values(weeks).sort((a, b) => a.date - b.date);
  }

  getWeekStart(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day;
    return new Date(d.setDate(diff));
  }

  calculateTrend(values) {
    if (values.length < 2) return 0;
    
    const n = values.length;
    const sumX = (n * (n + 1)) / 2;
    const sumY = values.reduce((sum, val) => sum + val, 0);
    const sumXY = values.reduce((sum, val, i) => sum + val * (i + 1), 0);
    const sumX2 = (n * (n + 1) * (2 * n + 1)) / 6;
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const avgY = sumY / n;
    
    return slope / avgY; // Normalized slope
  }

  calculateItemFrequency(bills) {
    const frequency = {};
    bills.forEach(bill => {
      if (bill.items) {
        bill.items.forEach(item => {
          const itemName = item.name.toLowerCase().trim();
          frequency[itemName] = (frequency[itemName] || 0) + item.quantity;
        });
      }
    });
    
    return Object.entries(frequency)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([item, count]) => ({ item, count }));
  }

  identifyTrendingItems(bills) {
    // Simple trending logic: items appearing more frequently in recent bills
    const recentBills = bills.slice(-10);
    const olderBills = bills.slice(0, -10);
    
    const recentItems = this.getItemCounts(recentBills);
    const olderItems = this.getItemCounts(olderBills);
    
    const trending = [];
    Object.keys(recentItems).forEach(item => {
      const recentCount = recentItems[item];
      const olderCount = olderItems[item] || 0;
      
      if (recentCount > olderCount * 1.5 && recentCount >= 2) {
        trending.push({
          item,
          recentCount,
          growth: olderCount > 0 ? ((recentCount - olderCount) / olderCount) * 100 : 100
        });
      }
    });
    
    return trending.sort((a, b) => b.growth - a.growth).slice(0, 5);
  }

  getItemCounts(bills) {
    const counts = {};
    bills.forEach(bill => {
      if (bill.items) {
        bill.items.forEach(item => {
          const itemName = item.name.toLowerCase().trim();
          counts[itemName] = (counts[itemName] || 0) + 1;
        });
      }
    });
    return counts;
  }

  identifySeasonalPatterns(bills) {
    const monthlySpending = {};
    bills.forEach(bill => {
      const month = bill.createdAt.getMonth();
      monthlySpending[month] = (monthlySpending[month] || 0) + bill.grandTotal;
    });
    
    const avgSpending = Object.values(monthlySpending).reduce((sum, val) => sum + val, 0) / Object.keys(monthlySpending).length;
    
    const patterns = [];
    Object.entries(monthlySpending).forEach(([month, spending]) => {
      const deviation = ((spending - avgSpending) / avgSpending) * 100;
      if (Math.abs(deviation) > 20) {
        patterns.push({
          month: parseInt(month),
          monthName: new Date(2023, month, 1).toLocaleString('default', { month: 'long' }),
          spending,
          deviation: deviation.toFixed(1)
        });
      }
    });
    
    return patterns;
  }

  async findSimilarRecentBills(userId, currentBill) {
    const threeDaysAgo = new Date();
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
    
    return await Bill.find({
      userId,
      createdAt: { $gte: threeDaysAgo },
      shopName: currentBill.shopName,
      grandTotal: {
        $gte: currentBill.grandTotal * 0.9,
        $lte: currentBill.grandTotal * 1.1
      }
    });
  }

  generateSummary(insights) {
    const summary = [];
    
    if (insights.spending?.totalSpent) {
      summary.push(`Total spending: $${insights.spending.totalSpent.toFixed(2)} across ${insights.spending.billCount} bills`);
    }
    
    if (insights.trends?.weeklyTrend) {
      const trend = insights.trends.weeklyTrend;
      summary.push(`Spending trend: ${trend.direction} by ${trend.percentage.toFixed(1)}%`);
    }
    
    if (insights.performance?.autoSaveRate) {
      summary.push(`AI automation rate: ${insights.performance.autoSaveRate.toFixed(1)}%`);
    }
    
    return summary.join(' | ');
  }
}

module.exports = BusinessIntelligenceAgent;