import React, { useState, useEffect } from 'react'
import { 
  Brain, 
  Activity, 
  CheckCircle, 
  AlertTriangle,
  TrendingUp,
  Zap,
  Shield,
  Target
} from 'lucide-react'
import LoadingSpinner from '../components/LoadingSpinner'

const AIAgentsStatus = () => {
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAgentStatus()
  }, [])

  const fetchAgentStatus = async () => {
    try {
      setLoading(true)
      // Mock data for demo
      setAgents([
        {
          name: 'OCR Confidence Agent',
          status: 'active',
          accuracy: 94.2,
          processed: 1247,
          lastUpdate: '2 minutes ago',
          description: 'Analyzes OCR confidence and field reliability',
          metrics: { avgProcessingTime: '0.3s', successRate: '94.2%' }
        },
        {
          name: 'Error Detection Agent',
          status: 'active',
          accuracy: 91.8,
          processed: 1247,
          lastUpdate: '1 minute ago',
          description: 'Detects calculation errors and inconsistencies',
          metrics: { avgProcessingTime: '0.5s', successRate: '91.8%' }
        },
        {
          name: 'Learning Agent',
          status: 'active',
          accuracy: 89.3,
          processed: 856,
          lastUpdate: '3 minutes ago',
          description: 'Learns from user corrections and improves accuracy',
          metrics: { avgProcessingTime: '0.2s', successRate: '89.3%' }
        },
        {
          name: 'Workflow Decision Agent',
          status: 'active',
          accuracy: 96.1,
          processed: 1247,
          lastUpdate: '1 minute ago',
          description: 'Makes intelligent workflow routing decisions',
          metrics: { avgProcessingTime: '0.1s', successRate: '96.1%' }
        },
        {
          name: 'Duplicate Detection Agent',
          status: 'active',
          accuracy: 98.7,
          processed: 1247,
          lastUpdate: '2 minutes ago',
          description: 'Identifies duplicate bill uploads',
          metrics: { avgProcessingTime: '0.4s', successRate: '98.7%' }
        },
        {
          name: 'Smart Categorization Agent',
          status: 'active',
          accuracy: 87.5,
          processed: 1156,
          lastUpdate: '4 minutes ago',
          description: 'Categorizes items and learns patterns',
          metrics: { avgProcessingTime: '0.6s', successRate: '87.5%' }
        },
        {
          name: 'Anomaly Detection Agent',
          status: 'warning',
          accuracy: 85.2,
          processed: 1089,
          lastUpdate: '5 minutes ago',
          description: 'Detects unusual patterns and potential fraud',
          metrics: { avgProcessingTime: '0.8s', successRate: '85.2%' }
        },
        {
          name: 'Business Intelligence Agent',
          status: 'active',
          accuracy: 92.4,
          processed: 1247,
          lastUpdate: '1 minute ago',
          description: 'Generates business insights and trends',
          metrics: { avgProcessingTime: '1.2s', successRate: '92.4%' }
        },
        {
          name: 'Predictive Forecasting Agent',
          status: 'active',
          accuracy: 88.9,
          processed: 967,
          lastUpdate: '6 minutes ago',
          description: 'Predicts trends and inventory needs',
          metrics: { avgProcessingTime: '2.1s', successRate: '88.9%' }
        },
        {
          name: 'Context Understanding Agent',
          status: 'active',
          accuracy: 90.7,
          processed: 1134,
          lastUpdate: '3 minutes ago',
          description: 'Understands bill context and business type',
          metrics: { avgProcessingTime: '0.7s', successRate: '90.7%' }
        }
      ])
    } catch (error) {
      console.error('Error fetching agent status:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle size={16} className="text-green-400" />
      case 'warning':
        return <AlertTriangle size={16} className="text-orange-400" />
      case 'error':
        return <AlertTriangle size={16} className="text-red-400" />
      default:
        return <Activity size={16} className="text-dark-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-400 bg-green-400/10'
      case 'warning':
        return 'text-orange-400 bg-orange-400/10'
      case 'error':
        return 'text-red-400 bg-red-400/10'
      default:
        return 'text-dark-400 bg-dark-400/10'
    }
  }

  if (loading) {
    return <LoadingSpinner text="Loading AI agents status..." />
  }

  const activeAgents = agents.filter(agent => agent.status === 'active').length
  const avgAccuracy = agents.reduce((sum, agent) => sum + agent.accuracy, 0) / agents.length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">AI Agents Status</h1>
        <p className="text-dark-400 mt-1">Monitor and manage your AI agent performance</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-400/20 rounded-lg flex items-center justify-center">
              <Brain size={24} className="text-green-400" />
            </div>
            <span className="text-green-400 text-sm">+2</span>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{activeAgents}</div>
          <div className="text-sm text-dark-400">Active Agents</div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-400/20 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-blue-400" />
            </div>
            <span className="text-green-400 text-sm">+1.2%</span>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{avgAccuracy.toFixed(1)}%</div>
          <div className="text-sm text-dark-400">Avg Accuracy</div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-400/20 rounded-lg flex items-center justify-center">
              <Zap size={24} className="text-purple-400" />
            </div>
            <span className="text-green-400 text-sm">-0.3s</span>
          </div>
          <div className="text-2xl font-bold text-white mb-1">0.6s</div>
          <div className="text-sm text-dark-400">Avg Response</div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-400/20 rounded-lg flex items-center justify-center">
              <Target size={24} className="text-orange-400" />
            </div>
            <span className="text-green-400 text-sm">+156</span>
          </div>
          <div className="text-2xl font-bold text-white mb-1">12,470</div>
          <div className="text-sm text-dark-400">Total Processed</div>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {agents.map((agent, index) => (
          <div key={index} className="bg-dark-800 border border-dark-600 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-600/20 rounded-lg flex items-center justify-center">
                  <Brain size={20} className="text-primary-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{agent.name}</h3>
                  <p className="text-dark-400 text-sm">{agent.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusIcon(agent.status)}
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(agent.status)}`}>
                  {agent.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-dark-400 text-sm">Accuracy</p>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-dark-600 rounded-full h-2">
                    <div 
                      className="bg-primary-500 h-2 rounded-full"
                      style={{ width: `${agent.accuracy}%` }}
                    />
                  </div>
                  <span className="text-white text-sm font-medium">{agent.accuracy}%</span>
                </div>
              </div>
              <div>
                <p className="text-dark-400 text-sm">Processed</p>
                <p className="text-white font-semibold">{agent.processed.toLocaleString()}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-dark-400 text-sm">Processing Time</p>
                <p className="text-white">{agent.metrics.avgProcessingTime}</p>
              </div>
              <div>
                <p className="text-dark-400 text-sm">Success Rate</p>
                <p className="text-white">{agent.metrics.successRate}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-dark-600">
              <span className="text-dark-400 text-sm">Last update: {agent.lastUpdate}</span>
              <button className="text-primary-400 hover:text-primary-300 text-sm">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* System Health */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4">System Health</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Shield size={24} className="text-green-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">99.8%</div>
            <div className="text-sm text-dark-400">System Uptime</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Activity size={24} className="text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">156ms</div>
            <div className="text-sm text-dark-400">Avg Latency</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp size={24} className="text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">2.1M</div>
            <div className="text-sm text-dark-400">Total Requests</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIAgentsStatus