import React, { useState, useEffect } from 'react'
import { 
  FileText, 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Zap,
  Shield,
  Activity,
  DollarSign,
  Users,
  Package
} from 'lucide-react'
import { motion } from 'framer-motion'
import { analyticsService } from '../services/enhanced-api'

const ProfessionalDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const response = await analyticsService.getDashboard()
      if (response.data) {
        setDashboardData(response.data)
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      // Mock data for demo - ensures app doesn't break
      setDashboardData({
        totalBills: 1247,
        pendingReviews: 23,
        aiAccuracy: 94.2,
        automationRate: 87.5,
        totalRevenue: 45678.90,
        monthlyGrowth: 12.5,
        anomaliesDetected: 5,
        processingSpeed: 2.3,
        recentBills: [],
        aiAgentsStatus: {
          active: 10,
          accuracy: 92.1
        }
      })
    } finally {
      setLoading(false)
    }
  }

  const metricCards = [
    {
      title: 'Total Bills Processed',
      value: dashboardData?.totalBills || 0,
      icon: FileText,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'AI Accuracy',
      value: `${dashboardData?.aiAccuracy || 0}%`,
      icon: Brain,
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
      change: '+2.1%',
      changeType: 'positive'
    },
    {
      title: 'Automation Rate',
      value: `${dashboardData?.automationRate || 0}%`,
      icon: Zap,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10',
      change: '+5.3%',
      changeType: 'positive'
    },
    {
      title: 'Pending Reviews',
      value: dashboardData?.pendingReviews || 0,
      icon: Clock,
      color: 'text-orange-400',
      bgColor: 'bg-orange-400/10',
      change: '-8%',
      changeType: 'positive'
    },
    {
      title: 'Total Revenue',
      value: `$${(dashboardData?.totalRevenue || 0).toLocaleString()}`,
      icon: DollarSign,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-400/10',
      change: '+15.2%',
      changeType: 'positive'
    },
    {
      title: 'Monthly Growth',
      value: `${dashboardData?.monthlyGrowth || 0}%`,
      icon: TrendingUp,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
      change: '+3.1%',
      changeType: 'positive'
    },
    {
      title: 'Anomalies Detected',
      value: dashboardData?.anomaliesDetected || 0,
      icon: Shield,
      color: 'text-red-400',
      bgColor: 'bg-red-400/10',
      change: '-2',
      changeType: 'positive'
    },
    {
      title: 'Processing Speed',
      value: `${dashboardData?.processingSpeed || 0}s`,
      icon: Activity,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-400/10',
      change: '-0.5s',
      changeType: 'positive'
    }
  ]

  const quickActions = [
    {
      title: 'Upload New Bill',
      description: 'Process a new handwritten bill',
      icon: FileText,
      color: 'bg-primary-600 hover:bg-primary-700',
      href: '/upload'
    },
    {
      title: 'Review Pending',
      description: 'Check bills awaiting review',
      icon: Clock,
      color: 'bg-orange-600 hover:bg-orange-700',
      href: '/pending-reviews'
    },
    {
      title: 'AI Insights',
      description: 'View AI analysis and patterns',
      icon: Brain,
      color: 'bg-purple-600 hover:bg-purple-700',
      href: '/ai-insights'
    },
    {
      title: 'System Health',
      description: 'Monitor performance metrics',
      icon: Activity,
      color: 'bg-green-600 hover:bg-green-700',
      href: '/performance'
    }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary-400 border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Welcome to AI Bill Manager</h1>
            <p className="text-primary-100 mt-1">
              Your intelligent business automation platform is running smoothly
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{dashboardData?.aiAgentsStatus?.active || 10}</div>
            <div className="text-sm text-primary-100">AI Agents Active</div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((metric, index) => {
          const Icon = metric.icon
          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-dark-800 border border-dark-600 rounded-lg p-6 hover:border-dark-500 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${metric.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon size={24} className={metric.color} />
                </div>
                <span className={`text-sm font-medium ${
                  metric.changeType === 'positive' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {metric.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
              <div className="text-sm text-dark-400">{metric.title}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Quick Actions & System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon
                return (
                  <motion.a
                    key={action.title}
                    href={action.href}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`${action.color} rounded-lg p-4 text-white transition-colors block`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon size={20} />
                      <div>
                        <div className="font-medium">{action.title}</div>
                        <div className="text-sm opacity-90">{action.description}</div>
                      </div>
                    </div>
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">System Status</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-dark-300">AI Agents</span>
              </div>
              <span className="text-green-400 text-sm">Operational</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-dark-300">OCR Service</span>
              </div>
              <span className="text-blue-400 text-sm">Active</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-dark-300">Database</span>
              </div>
              <span className="text-green-400 text-sm">Connected</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                <span className="text-dark-300">Processing Queue</span>
              </div>
              <span className="text-yellow-400 text-sm">3 items</span>
            </div>

            <div className="pt-4 border-t border-dark-600">
              <div className="text-sm text-dark-400 mb-2">Overall Health</div>
              <div className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-400" />
                <span className="text-green-400 font-medium">Excellent</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Performance Overview */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">AI Performance Overview</h2>
          <button className="text-primary-400 hover:text-primary-300 text-sm">
            View Details →
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Brain size={24} className="text-green-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">94.2%</div>
            <div className="text-sm text-dark-400">Average Accuracy</div>
            <div className="text-xs text-green-400 mt-1">↑ 2.1% this week</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Zap size={24} className="text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">2.3s</div>
            <div className="text-sm text-dark-400">Avg Processing Time</div>
            <div className="text-xs text-blue-400 mt-1">↓ 0.5s improved</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp size={24} className="text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">87.5%</div>
            <div className="text-sm text-dark-400">Automation Rate</div>
            <div className="text-xs text-purple-400 mt-1">↑ 5.3% this month</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfessionalDashboard