import React, { useState, useEffect } from 'react'
import { 
  Clock, 
  FileText, 
  Brain, 
  CheckCircle,
  AlertTriangle,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react'
import LoadingSpinner from '../components/LoadingSpinner'

const ProcessingQueue = () => {
  const [queue, setQueue] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    total: 0,
    processing: 0,
    completed: 0,
    failed: 0
  })

  useEffect(() => {
    fetchQueue()
    const interval = setInterval(fetchQueue, 5000) // Refresh every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchQueue = async () => {
    try {
      setLoading(false) // Don't show loading on refresh
      // Mock data for demo
      const mockQueue = [
        {
          id: '1',
          fileName: 'receipt_001.jpg',
          status: 'processing',
          progress: 65,
          currentAgent: 'OCR Confidence Agent',
          startTime: new Date(Date.now() - 120000), // 2 minutes ago
          estimatedCompletion: new Date(Date.now() + 30000) // 30 seconds from now
        },
        {
          id: '2',
          fileName: 'bill_grocery_002.png',
          status: 'processing',
          progress: 30,
          currentAgent: 'Error Detection Agent',
          startTime: new Date(Date.now() - 60000), // 1 minute ago
          estimatedCompletion: new Date(Date.now() + 90000) // 1.5 minutes from now
        },
        {
          id: '3',
          fileName: 'restaurant_bill_003.jpg',
          status: 'queued',
          progress: 0,
          currentAgent: null,
          startTime: null,
          estimatedCompletion: new Date(Date.now() + 180000) // 3 minutes from now
        },
        {
          id: '4',
          fileName: 'coffee_receipt_004.png',
          status: 'completed',
          progress: 100,
          currentAgent: 'Workflow Decision Agent',
          startTime: new Date(Date.now() - 300000), // 5 minutes ago
          completedTime: new Date(Date.now() - 60000) // 1 minute ago
        },
        {
          id: '5',
          fileName: 'pharmacy_bill_005.jpg',
          status: 'failed',
          progress: 45,
          currentAgent: 'OCR Confidence Agent',
          startTime: new Date(Date.now() - 240000), // 4 minutes ago
          error: 'OCR processing failed - image quality too low'
        }
      ]

      setQueue(mockQueue)
      setStats({
        total: mockQueue.length,
        processing: mockQueue.filter(item => item.status === 'processing').length,
        completed: mockQueue.filter(item => item.status === 'completed').length,
        failed: mockQueue.filter(item => item.status === 'failed').length
      })
    } catch (error) {
      console.error('Error fetching queue:', error)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return <Brain size={16} className="text-blue-400 animate-pulse" />
      case 'queued':
        return <Clock size={16} className="text-orange-400" />
      case 'completed':
        return <CheckCircle size={16} className="text-green-400" />
      case 'failed':
        return <AlertTriangle size={16} className="text-red-400" />
      default:
        return <FileText size={16} className="text-dark-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing':
        return 'text-blue-400 bg-blue-400/10'
      case 'queued':
        return 'text-orange-400 bg-orange-400/10'
      case 'completed':
        return 'text-green-400 bg-green-400/10'
      case 'failed':
        return 'text-red-400 bg-red-400/10'
      default:
        return 'text-dark-400 bg-dark-400/10'
    }
  }

  const formatTime = (date) => {
    if (!date) return 'N/A'
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const getTimeAgo = (date) => {
    if (!date) return 'N/A'
    const diff = Date.now() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const seconds = Math.floor((diff % 60000) / 1000)
    
    if (minutes > 0) {
      return `${minutes}m ${seconds}s ago`
    }
    return `${seconds}s ago`
  }

  if (loading) {
    return <LoadingSpinner text="Loading processing queue..." />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Processing Queue</h1>
          <p className="text-dark-400 mt-1">Monitor real-time bill processing status</p>
        </div>
        <button
          onClick={fetchQueue}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
        >
          <RotateCcw size={16} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-400/20 rounded-lg flex items-center justify-center">
              <FileText size={24} className="text-blue-400" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stats.total}</div>
          <div className="text-sm text-dark-400">Total Items</div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-400/20 rounded-lg flex items-center justify-center">
              <Brain size={24} className="text-orange-400" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stats.processing}</div>
          <div className="text-sm text-dark-400">Processing</div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-400/20 rounded-lg flex items-center justify-center">
              <CheckCircle size={24} className="text-green-400" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stats.completed}</div>
          <div className="text-sm text-dark-400">Completed</div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-400/20 rounded-lg flex items-center justify-center">
              <AlertTriangle size={24} className="text-red-400" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stats.failed}</div>
          <div className="text-sm text-dark-400">Failed</div>
        </div>
      </div>

      {/* Queue Items */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-dark-600">
          <h2 className="text-lg font-semibold text-white">Queue Items</h2>
        </div>
        
        {queue.length === 0 ? (
          <div className="p-12 text-center">
            <Clock size={48} className="mx-auto text-dark-400 mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">Queue is empty</h3>
            <p className="text-dark-400">No bills are currently being processed</p>
          </div>
        ) : (
          <div className="divide-y divide-dark-600">
            {queue.map((item) => (
              <div key={item.id} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    {getStatusIcon(item.status)}
                    <div>
                      <h3 className="text-white font-medium">{item.fileName}</h3>
                      <p className="text-dark-400 text-sm">
                        {item.currentAgent || 'Waiting in queue'}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                    {item.status.toUpperCase()}
                  </span>
                </div>

                {/* Progress Bar */}
                {item.status === 'processing' && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-dark-400 text-sm">Progress</span>
                      <span className="text-white text-sm">{item.progress}%</span>
                    </div>
                    <div className="w-full bg-dark-600 rounded-full h-2">
                      <div 
                        className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-dark-400">Started</p>
                    <p className="text-white">
                      {item.startTime ? getTimeAgo(item.startTime) : 'Not started'}
                    </p>
                  </div>
                  <div>
                    <p className="text-dark-400">
                      {item.status === 'completed' ? 'Completed' : 'ETA'}
                    </p>
                    <p className="text-white">
                      {item.completedTime 
                        ? getTimeAgo(item.completedTime)
                        : item.estimatedCompletion 
                        ? formatTime(item.estimatedCompletion)
                        : 'N/A'
                      }
                    </p>
                  </div>
                  <div>
                    <p className="text-dark-400">Current Agent</p>
                    <p className="text-white">
                      {item.currentAgent || 'None'}
                    </p>
                  </div>
                  <div>
                    <p className="text-dark-400">Actions</p>
                    <div className="flex space-x-2">
                      {item.status === 'processing' && (
                        <button className="text-orange-400 hover:text-orange-300">
                          <Pause size={14} />
                        </button>
                      )}
                      {item.status === 'failed' && (
                        <button className="text-blue-400 hover:text-blue-300">
                          <Play size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {item.error && (
                  <div className="mt-4 p-3 bg-red-400/10 border border-red-400/20 rounded-lg">
                    <p className="text-red-400 text-sm">{item.error}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* System Status */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4">System Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <div>
              <p className="text-white font-medium">Processing Engine</p>
              <p className="text-dark-400 text-sm">Operational</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
            <div>
              <p className="text-white font-medium">AI Agents</p>
              <p className="text-dark-400 text-sm">10/10 Active</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <div>
              <p className="text-white font-medium">Queue Manager</p>
              <p className="text-dark-400 text-sm">Running</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProcessingQueue