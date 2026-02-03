import React, { useState, useEffect } from 'react'
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  Activity,
  Zap,
  Target,
  Award
} from 'lucide-react'
import LoadingSpinner from '../components/LoadingSpinner'

const AIInsights = () => {
  const [insights, setInsights] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInsights()
  }, [])

  const fetchInsights = async () => {
    try {
      setLoading(true)
      // Mock data for demo
      setInsights({
        agentPerformance: [
          { name: 'OCR Confidence', accuracy: 94.2, trend: '+2.1%', status: 'excellent' },
          { name: 'Error Detection', accuracy: 91.8, trend: '+1.5%', status: 'good' },
          { name: 'Learning Agent', accuracy: 89.3, trend: '+3.2%', status: 'good' },
          { name: 'Workflow Decision', accuracy: 96.1, trend: '+0.8%', status: 'excellent' }
        ],
        patterns: [
          { pattern: 'Coffee shop bills', confidence: 95.2, frequency: 156 },
          { pattern: 'Restaurant receipts', confidence: 88.7, frequency: 89 },
          { pattern: 'Grocery bills', confidence: 92.1, frequency: 67 }
        ],
        improvements: [
          { area: 'Date Recognition', improvement: '+15%', description: 'Better date format detection' },
          { area: 'Item Parsing', improvement: '+8%', description: 'Improved item name extraction' },
          { area: 'Total Calculation', improvement: '+12%', description: 'Enhanced math validation' }
        ]
      })
    } catch (error) {
      console.error('Error fetching insights:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner text="Loading AI insights..." />
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent':
        return 'text-green-400 bg-green-400/10'
      case 'good':
        return 'text-blue-400 bg-blue-400/10'
      case 'warning':
        return 'text-orange-400 bg-orange-400/10'
      default:
        return 'text-dark-400 bg-dark-400/10'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent':
        return <CheckCircle size={16} className="text-green-400" />
      case 'good':
        return <Activity size={16} className="text-blue-400" />
      case 'warning':
        return <AlertTriangle size={16} className="text-orange-400" />
      default:
        return <Brain size={16} className="text-dark-400" />
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">AI Insights</h1>
        <p className="text-dark-400 mt-1">Artificial intelligence performance and learning analytics</p>
      </div>

      {/* AI Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-400/20 rounded-lg flex items-center justify-center">
              <Brain size={24} className="text-purple-400" />
            </div>
            <span className="text-green-400 text-sm">+2.3%</span>
          </div>
          <div className="text-2xl font-bold text-white mb-1">92.8%</div>
          <div className="text-sm text-dark-400">Overall AI Accuracy</div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-400/20 rounded-lg flex items-center justify-center">
              <Zap size={24} className="text-blue-400" />
            </div>
            <span className="text-green-400 text-sm">+5.1%</span>
          </div>
          <div className="text-2xl font-bold text-white mb-1">87.5%</div>
          <div className="text-sm text-dark-400">Automation Rate</div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-400/20 rounded-lg flex items-center justify-center">
              <Target size={24} className="text-green-400" />
            </div>
            <span className="text-green-400 text-sm">+1.8%</span>
          </div>
          <div className="text-2xl font-bold text-white mb-1">2.3s</div>
          <div className="text-sm text-dark-400">Avg Processing Time</div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-400/20 rounded-lg flex items-center justify-center">
              <Award size={24} className="text-orange-400" />
            </div>
            <span className="text-green-400 text-sm">+12%</span>
          </div>
          <div className="text-2xl font-bold text-white mb-1">1,247</div>
          <div className="text-sm text-dark-400">Bills Learned From</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Agent Performance */}
        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">AI Agent Performance</h2>
          <div className="space-y-4">
            {insights?.agentPerformance?.map((agent, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(agent.status)}
                  <div>
                    <p className="text-white font-medium">{agent.name}</p>
                    <p className="text-dark-400 text-sm">{agent.accuracy}% accuracy</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(agent.status)}`}>
                    {agent.status}
                  </span>
                  <p className="text-green-400 text-sm mt-1">{agent.trend}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Patterns */}
        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Learned Patterns</h2>
          <div className="space-y-4">
            {insights?.patterns?.map((pattern, index) => (
              <div key={index} className="p-3 bg-dark-700 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-white font-medium">{pattern.pattern}</p>
                  <span className="text-primary-400 text-sm">{pattern.frequency} samples</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-dark-600 rounded-full h-2">
                    <div 
                      className="bg-primary-500 h-2 rounded-full"
                      style={{ width: `${pattern.confidence}%` }}
                    />
                  </div>
                  <span className="text-white text-sm">{pattern.confidence}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Improvements */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Recent AI Improvements</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights?.improvements?.map((improvement, index) => (
            <div key={index} className="p-4 bg-dark-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-white font-medium">{improvement.area}</h3>
                <span className="text-green-400 font-semibold">{improvement.improvement}</span>
              </div>
              <p className="text-dark-400 text-sm">{improvement.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI Learning Timeline */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Learning Progress</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-white">Enhanced OCR accuracy for handwritten text</p>
              <p className="text-dark-400 text-sm">2 hours ago</p>
            </div>
            <span className="text-green-400 text-sm">+2.1% accuracy</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-white">Improved item categorization patterns</p>
              <p className="text-dark-400 text-sm">5 hours ago</p>
            </div>
            <span className="text-blue-400 text-sm">+1.8% precision</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-white">Optimized error detection algorithms</p>
              <p className="text-dark-400 text-sm">1 day ago</p>
            </div>
            <span className="text-purple-400 text-sm">+3.2% detection</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIInsights