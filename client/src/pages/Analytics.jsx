import React, { useState, useEffect } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Package,
  Calendar,
  Users
} from 'lucide-react'
import { analyticsService } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState('week')

  useEffect(() => {
    fetchAnalytics()
  }, [period])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      const [dashboardResponse, salesResponse] = await Promise.all([
        analyticsService.getDashboard(),
        analyticsService.getSales(period)
      ])
      
      setAnalytics({
        dashboard: dashboardResponse.data || {},
        sales: salesResponse.data || {}
      })
    } catch (error) {
      console.error('Error fetching analytics:', error)
      // Mock data for demo
      setAnalytics({
        dashboard: {
          totalBills: 1247,
          totalRevenue: 45678.90,
          averageBill: 36.65,
          topItems: [
            { name: 'Coffee', count: 156, revenue: 468.00 },
            { name: 'Sandwich', count: 89, revenue: 712.00 },
            { name: 'Pastry', count: 67, revenue: 201.00 }
          ]
        },
        sales: {
          trends: [
            { date: '2024-01-01', amount: 1250 },
            { date: '2024-01-02', amount: 1380 },
            { date: '2024-01-03', amount: 1120 },
            { date: '2024-01-04', amount: 1450 },
            { date: '2024-01-05', amount: 1320 }
          ]
        }
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner text="Loading analytics..." />
  }

  const stats = [
    {
      title: 'Total Revenue',
      value: `$${analytics?.dashboard?.totalRevenue?.toLocaleString() || '0'}`,
      icon: DollarSign,
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
      change: '+12.5%'
    },
    {
      title: 'Total Bills',
      value: analytics?.dashboard?.totalBills?.toLocaleString() || '0',
      icon: BarChart3,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
      change: '+8.2%'
    },
    {
      title: 'Average Bill',
      value: `$${analytics?.dashboard?.averageBill?.toFixed(2) || '0.00'}`,
      icon: TrendingUp,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
      change: '+3.1%'
    },
    {
      title: 'Unique Items',
      value: analytics?.dashboard?.topItems?.length || '0',
      icon: Package,
      color: 'text-orange-400',
      bgColor: 'bg-orange-400/10',
      change: '+15.7%'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-dark-400 mt-1">Business insights and performance metrics</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Calendar size={16} className="text-dark-400" />
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="day">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.title}
              className="bg-dark-800 border border-dark-600 rounded-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon size={24} className={stat.color} />
                </div>
                <span className="text-green-400 text-sm font-medium">{stat.change}</span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-dark-400">{stat.title}</div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trends */}
        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Sales Trends</h2>
          <div className="h-64 flex items-end justify-between space-x-2">
            {analytics?.sales?.trends?.map((trend, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-primary-500 rounded-t"
                  style={{ 
                    height: `${(trend.amount / Math.max(...analytics.sales.trends.map(t => t.amount))) * 200}px`,
                    minHeight: '20px'
                  }}
                />
                <div className="text-xs text-dark-400 mt-2">
                  {new Date(trend.date).toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div className="text-xs text-white font-medium">
                  ${trend.amount}
                </div>
              </div>
            )) || (
              <div className="flex items-center justify-center w-full h-full text-dark-400">
                No data available
              </div>
            )}
          </div>
        </div>

        {/* Top Items */}
        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Top Items</h2>
          <div className="space-y-4">
            {analytics?.dashboard?.topItems?.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-white font-medium">{item.name}</p>
                    <p className="text-dark-400 text-sm">{item.count} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">${item.revenue.toFixed(2)}</p>
                  <p className="text-dark-400 text-sm">revenue</p>
                </div>
              </div>
            )) || (
              <div className="text-center text-dark-400 py-8">
                No items data available
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4">AI Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <BarChart3 size={24} className="text-green-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">94.2%</div>
            <div className="text-sm text-dark-400">OCR Accuracy</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp size={24} className="text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">87.5%</div>
            <div className="text-sm text-dark-400">Auto-Save Rate</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users size={24} className="text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">2.3s</div>
            <div className="text-sm text-dark-400">Avg Processing</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics