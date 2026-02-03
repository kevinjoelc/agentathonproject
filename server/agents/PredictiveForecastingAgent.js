const Bill = require('../models/Bill');
const { Prediction, BillContext } = require('../models/Extended');

class PredictiveForecastingAgent {
  constructor() {
    this.name = 'PREDICTIVE_FORECASTING_AGENT';
    this.minDataPoints = 5;
  }

  async process(billData, userId) {
    const decisions = [];
    
    // Generate various predictions
    const inventoryPredictions = await this.predictInventoryDepletion(userId);
    const demandForecasts = await this.forecastDemand(userId);
    const seasonalTrends = await this.identifySeasonalTrends(userId);
    const spendingPatterns = await this.predictSpendingPatterns(userId);
    
    // Store predictions
    await this.storePredictions(userId, {
      inventory: inventoryPredictions,
      demand: demandForecasts,
      seasonal: seasonalTrends,
      spending: spendingPatterns
    });

    decisions.push({
      agent: this.name,
      decision: 'PREDICTIONS_GENERATED',
      confidence: 0.8,
      inventoryPredictions: inventoryPredictions.length,
      demandForecasts: demandForecasts.length,
      seasonalTrends: seasonalTrends.length,
      timestamp: new Date()
    });

    return {
      decisions,
      predictions: {
        inventory: inventoryPredictions,
        demand: demandForecasts,
        seasonal: seasonalTrends,
        spending: spendingPatterns
      }
    };
  }

  async predictInventoryDepletion(userId) {
    try {
      const ninetyDaysAgo = new Date();
      ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
      
      const bills = await Bill.find({
        userId,
        createdAt: { $gte: ninetyDaysAgo },
        status: { $ne: 'rejected' }
      });

      // Calculate consumption rates for each item
      const itemConsumption = this.calculateItemConsumption(bills);
      const predictions = [];

      Object.entries(itemConsumption).forEach(([itemName, data]) => {
        if (data.purchases.length >= this.minDataPoints) {
          const avgConsumptionRate = this.calculateConsumptionRate(data.purchases);
          const lastPurchase = data.purchases[data.purchases.length - 1];
          const daysSinceLastPurchase = (Date.now() - lastPurchase.date) / (1000 * 60 * 60 * 24);
          
          // Predict when item might need restocking
          const predictedDepletionDays = Math.max(1, avgConsumptionRate - daysSinceLastPurchase);
          
          if (predictedDepletionDays <= 14) { // Alert for items needing restock within 2 weeks
            predictions.push({
              itemName,
              category: this.categorizeItem(itemName),
              predictedDepletionDays: Math.round(predictedDepletionDays),
              confidence: this.calculatePredictionConfidence(data.purchases),
              avgConsumptionRate,
              lastPurchaseDate: lastPurchase.date,
              recommendations: this.generateRestockRecommendations(itemName, avgConsumptionRate)
            });
          }
        }
      });

      return predictions.sort((a, b) => a.predictedDepletionDays - b.predictedDepletionDays);
    } catch (error) {
      console.error('Error predicting inventory depletion:', error);
      return [];
    }
  }

  async forecastDemand(userId) {
    try {
      const sixMonthsAgo = new Date();
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
      
      const bills = await Bill.find({
        userId,
        createdAt: { $gte: sixMonthsAgo },
        status: { $ne: 'rejected' }
      });

      const itemDemand = this.calculateItemDemand(bills);
      const forecasts = [];

      Object.entries(itemDemand).forEach(([itemName, demandData]) => {
        if (demandData.length >= this.minDataPoints) {
          const forecast = this.generateDemandForecast(itemName, demandData);
          if (forecast) {
            forecasts.push(forecast);
          }
        }
      });

      return forecasts.sort((a, b) => b.predictedDemand - a.predictedDemand);
    } catch (error) {
      console.error('Error forecasting demand:', error);
      return [];
    }
  }

  async identifySeasonalTrends(userId) {
    try {
      const oneYearAgo = new Date();
      oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
      
      const bills = await Bill.find({
        userId,
        createdAt: { $gte: oneYearAgo },
        status: { $ne: 'rejected' }
      });

      const monthlyData = this.groupByMonth(bills);
      const trends = [];

      // Analyze spending patterns by month
      const monthlySpending = monthlyData.map(month => month.totalSpending);
      const avgMonthlySpending = monthlySpending.reduce((sum, val) => sum + val, 0) / monthlySpending.length;

      monthlyData.forEach((month, index) => {
        const deviation = ((month.totalSpending - avgMonthlySpending) / avgMonthlySpending) * 100;
        
        if (Math.abs(deviation) > 15) { // Significant seasonal variation
          trends.push({
            month: index,
            monthName: new Date(2023, index, 1).toLocaleString('default', { month: 'long' }),
            spending: month.totalSpending,
            deviation: deviation.toFixed(1),
            trend: deviation > 0 ? 'high' : 'low',
            topCategories: month.topCategories,
            confidence: this.calculateSeasonalConfidence(monthlyData, index)
          });
        }
      });

      return trends;
    } catch (error) {
      console.error('Error identifying seasonal trends:', error);
      return [];
    }
  }

  async predictSpendingPatterns(userId) {
    try {
      const threeMonthsAgo = new Date();
      threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
      
      const bills = await Bill.find({
        userId,
        createdAt: { $gte: threeMonthsAgo },
        status: { $ne: 'rejected' }
      });

      const weeklySpending = this.groupByWeek(bills);
      const predictions = [];

      if (weeklySpending.length >= 4) {
        // Predict next 4 weeks spending
        for (let i = 1; i <= 4; i++) {
          const prediction = this.predictNextWeekSpending(weeklySpending, i);
          predictions.push({
            period: `week_${i}`,
            predictedAmount: prediction.amount,
            confidence: prediction.confidence,
            date: this.getNextWeekDate(i),
            factors: prediction.factors
          });
        }
      }

      return predictions;
    } catch (error) {
      console.error('Error predicting spending patterns:', error);
      return [];
    }
  }

  calculateItemConsumption(bills) {
    const consumption = {};
    
    bills.forEach(bill => {
      if (bill.items) {
        bill.items.forEach(item => {
          const itemName = item.name.toLowerCase().trim();
          if (!consumption[itemName]) {
            consumption[itemName] = { purchases: [], totalQuantity: 0 };
          }
          
          consumption[itemName].purchases.push({
            date: bill.createdAt,
            quantity: item.quantity,
            price: item.price
          });
          consumption[itemName].totalQuantity += item.quantity;
        });
      }
    });
    
    return consumption;
  }

  calculateConsumptionRate(purchases) {
    if (purchases.length < 2) return 30; // Default 30 days
    
    purchases.sort((a, b) => a.date - b.date);
    const intervals = [];
    
    for (let i = 1; i < purchases.length; i++) {
      const daysBetween = (purchases[i].date - purchases[i-1].date) / (1000 * 60 * 60 * 24);
      intervals.push(daysBetween);
    }
    
    return intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length;
  }

  calculatePredictionConfidence(purchases) {
    const consistency = this.calculateConsistency(purchases);
    const dataPoints = Math.min(purchases.length / 10, 1); // More data = higher confidence
    return Math.min(0.95, consistency * dataPoints);
  }

  calculateConsistency(purchases) {
    if (purchases.length < 3) return 0.5;
    
    const intervals = [];
    purchases.sort((a, b) => a.date - b.date);
    
    for (let i = 1; i < purchases.length; i++) {
      const daysBetween = (purchases[i].date - purchases[i-1].date) / (1000 * 60 * 60 * 24);
      intervals.push(daysBetween);
    }
    
    const mean = intervals.reduce((sum, val) => sum + val, 0) / intervals.length;
    const variance = intervals.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / intervals.length;
    const stdDev = Math.sqrt(variance);
    
    // Lower standard deviation = higher consistency
    return Math.max(0.1, 1 - (stdDev / mean));
  }

  categorizeItem(itemName) {
    const categories = {
      food: ['bread', 'milk', 'eggs', 'meat', 'vegetables', 'fruits'],
      beverages: ['water', 'juice', 'soda', 'coffee', 'tea'],
      household: ['detergent', 'soap', 'tissue', 'cleaning'],
      health: ['medicine', 'vitamins', 'supplements']
    };
    
    const item = itemName.toLowerCase();
    for (const [category, keywords] of Object.entries(categories)) {
      if (keywords.some(keyword => item.includes(keyword))) {
        return category;
      }
    }
    return 'other';
  }

  generateRestockRecommendations(itemName, avgConsumptionRate) {
    const recommendations = [];
    
    if (avgConsumptionRate <= 7) {
      recommendations.push({
        type: 'urgent_restock',
        message: `Consider restocking ${itemName} immediately`,
        priority: 'high'
      });
    } else if (avgConsumptionRate <= 14) {
      recommendations.push({
        type: 'plan_restock',
        message: `Plan to restock ${itemName} within the next week`,
        priority: 'medium'
      });
    }
    
    return recommendations;
  }

  calculateItemDemand(bills) {
    const demand = {};
    
    bills.forEach(bill => {
      const month = bill.createdAt.getMonth();
      const year = bill.createdAt.getFullYear();
      const monthKey = `${year}-${month}`;
      
      if (bill.items) {
        bill.items.forEach(item => {
          const itemName = item.name.toLowerCase().trim();
          if (!demand[itemName]) demand[itemName] = {};
          if (!demand[itemName][monthKey]) demand[itemName][monthKey] = 0;
          
          demand[itemName][monthKey] += item.quantity;
        });
      }
    });
    
    // Convert to time series format
    const timeSeries = {};
    Object.entries(demand).forEach(([itemName, monthlyData]) => {
      timeSeries[itemName] = Object.entries(monthlyData)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([month, quantity]) => ({ month, quantity }));
    });
    
    return timeSeries;
  }

  generateDemandForecast(itemName, demandData) {
    if (demandData.length < 3) return null;
    
    const quantities = demandData.map(d => d.quantity);
    const trend = this.calculateTrend(quantities);
    const avgDemand = quantities.reduce((sum, q) => sum + q, 0) / quantities.length;
    
    // Simple linear forecast for next 3 months
    const forecasts = [];
    for (let i = 1; i <= 3; i++) {
      const predictedDemand = Math.max(0, avgDemand + (trend * i));
      forecasts.push({
        month: i,
        predictedQuantity: Math.round(predictedDemand),
        confidence: Math.max(0.3, 0.9 - (i * 0.1)) // Confidence decreases with time
      });
    }
    
    return {
      itemName,
      category: this.categorizeItem(itemName),
      currentAvgDemand: Math.round(avgDemand),
      trend: trend > 0.1 ? 'increasing' : trend < -0.1 ? 'decreasing' : 'stable',
      forecasts,
      predictedDemand: forecasts[0].predictedQuantity
    };
  }

  calculateTrend(values) {
    if (values.length < 2) return 0;
    
    const n = values.length;
    const sumX = (n * (n + 1)) / 2;
    const sumY = values.reduce((sum, val) => sum + val, 0);
    const sumXY = values.reduce((sum, val, i) => sum + val * (i + 1), 0);
    const sumX2 = (n * (n + 1) * (2 * n + 1)) / 6;
    
    return (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  }

  groupByMonth(bills) {
    const months = Array(12).fill(null).map((_, i) => ({
      month: i,
      totalSpending: 0,
      billCount: 0,
      categories: {}
    }));
    
    bills.forEach(bill => {
      const month = bill.createdAt.getMonth();
      months[month].totalSpending += bill.grandTotal;
      months[month].billCount += 1;
    });
    
    // Add top categories for each month
    months.forEach(month => {
      const sortedCategories = Object.entries(month.categories)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 3);
      month.topCategories = sortedCategories.map(([cat, amount]) => ({ category: cat, amount }));
    });
    
    return months;
  }

  groupByWeek(bills) {
    const weeks = {};
    
    bills.forEach(bill => {
      const weekStart = this.getWeekStart(bill.createdAt);
      const weekKey = weekStart.toISOString().split('T')[0];
      
      if (!weeks[weekKey]) {
        weeks[weekKey] = { date: weekStart, totalSpending: 0, billCount: 0 };
      }
      weeks[weekKey].totalSpending += bill.grandTotal;
      weeks[weekKey].billCount += 1;
    });
    
    return Object.values(weeks).sort((a, b) => a.date - b.date);
  }

  getWeekStart(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day;
    return new Date(d.setDate(diff));
  }

  predictNextWeekSpending(weeklyData, weeksAhead) {
    const amounts = weeklyData.map(w => w.totalSpending);
    const trend = this.calculateTrend(amounts);
    const avgSpending = amounts.reduce((sum, val) => sum + val, 0) / amounts.length;
    
    const predictedAmount = Math.max(0, avgSpending + (trend * weeksAhead));
    const confidence = Math.max(0.3, 0.8 - (weeksAhead * 0.1));
    
    return {
      amount: Math.round(predictedAmount),
      confidence,
      factors: ['historical_trend', 'seasonal_adjustment']
    };
  }

  getNextWeekDate(weeksAhead) {
    const date = new Date();
    date.setDate(date.getDate() + (weeksAhead * 7));
    return date;
  }

  calculateSeasonalConfidence(monthlyData, monthIndex) {
    // Calculate confidence based on data consistency across years
    const monthSpending = monthlyData[monthIndex].totalSpending;
    const avgSpending = monthlyData.reduce((sum, m) => sum + m.totalSpending, 0) / monthlyData.length;
    
    const deviation = Math.abs(monthSpending - avgSpending) / avgSpending;
    return Math.min(0.95, Math.max(0.5, 1 - deviation));
  }

  async storePredictions(userId, predictions) {
    try {
      // Store inventory predictions
      for (const pred of predictions.inventory) {
        await new Prediction({
          userId,
          predictionType: 'inventory_depletion',
          itemName: pred.itemName,
          category: pred.category,
          predictions: [{
            period: 'days',
            value: pred.predictedDepletionDays,
            confidence: pred.confidence,
            date: new Date(Date.now() + pred.predictedDepletionDays * 24 * 60 * 60 * 1000)
          }],
          recommendations: pred.recommendations
        }).save();
      }
      
      // Store demand forecasts
      for (const forecast of predictions.demand) {
        await new Prediction({
          userId,
          predictionType: 'demand_forecast',
          itemName: forecast.itemName,
          category: forecast.category,
          predictions: forecast.forecasts.map(f => ({
            period: 'month',
            value: f.predictedQuantity,
            confidence: f.confidence,
            date: new Date(Date.now() + f.month * 30 * 24 * 60 * 60 * 1000)
          }))
        }).save();
      }
      
    } catch (error) {
      console.error('Error storing predictions:', error);
    }
  }
}

module.exports = PredictiveForecastingAgent;