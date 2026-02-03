import React, { useState, useEffect } from 'react'
import { Activity, AlertTriangle, CheckCircle, Clock, TrendingUp, TrendingDown, Zap, Server } from 'lucide-react'
import { motion } from 'framer-motion'

const PerformanceDashboard = () => {
  const [metrics, setMetrics] = useState(null)
  const [alerts, setAlerts] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [timeframe, setTimeframe] = useState('1h')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMetrics()
    fetchAlerts()
    fetchAnalytics()
    
    // Set up polling for real-time updates
    const interval = setInterval(() => {
      fetchMetrics()
      fetchAlerts()
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    fetchAnalytics()
  }, [timeframe])

  const fetchMetrics = async () => {
    try {
      const response = await fetch('/api/performance/metrics')
      const data = await response.json()
      if (data.success) {
        setMetrics(data.metrics)
      }
    } catch (error) {
      console.error('Error fetching metrics:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchAlerts = async () => {
    try {
      const response = await fetch('/api/performance/alerts?limit=10')
      const data = await response.json()
      if (data.success) {
        setAlerts(data.alerts)
      }
    } catch (error) {
      console.error('Error fetching alerts:', error)
    }
  }

  const fetchAnalytics = async () => {
    try {
      const response = await fetch(`/api/performance/analytics?timeframe=${timeframe}`)
      const data = await response.json()
      if (data.success) {
        setAnalytics(data.analytics)
      }
    } catch (error) {
      console.error('Error fetching analytics:', error)
    }
  }

  const acknowledgeAlert = async (alertId) => {
    try {
      await fetch(`/api/performance/alerts/${alertId}/acknowledge`, {
        method: 'PUT'
      })
      fetchAlerts() // Refresh alerts
    } catch (error) {
      console.error('Error acknowledging alert:', error)
    }
  }

  const formatUptime = (ms) => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (days > 0) return `${days}d ${hours % 24}h`
    if (hours > 0) return `${hours}h ${minutes % 60}m`
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`
    return `${seconds}s`
  }

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getPerformanceColor = (score) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getPerformanceIcon = (score) => {
    if (score >= 80) return <CheckCircle size={20} className="text-green-400" />
    if (score >= 60) return <AlertTriangle size={20} className="text-yellow-400" />
    return <AlertTriangle size={20} className="text-red-400" />
  }

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'improving': return <TrendingUp size={16} className="text-green-400" />
      case 'degrading': return <TrendingDown size={16} className="text-red-400" />
      default: return <Activity size={16} className="text-gray-400" />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-400/10 border-red-400/20'
      case 'high': return 'text-orange-400 bg-orange-400/10 border-orange-400/20'
      case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
      default: return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary-400 border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Activity className="text-primary-400" size={24} />
          <h2 className="text-xl font-semibold text-white">Performance Dashboard</h2>
        </div>
        <select
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          className="bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white"
        >
          <option value="1h">Last Hour</option>
          <option value="24h">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
        </select>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-800 border border-dark-600 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              {getPerformanceIcon(metrics?.performance?.score || 0)}
              <span className="text-dark-300">Performance</span>
            </div>
            {getTrendIcon(metrics?.performance?.trend)}
          </div>
          <div className={`text-2xl font-bold ${getPerformanceColor(metrics?.performance?.score || 0)}`}>
            {metrics?.performance?.score || 0}%
          </div>
          <div className="text-xs text-dark-400 mt-1">
            Trend: {metrics?.performance?.trend || 'stable'}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-dark-800 border border-dark-600 rounded-lg p-6"
        >
          <div className="flex items-center space-x-2 mb-2">
            <Clock size={20} className="text-blue-400" />
            <span className="text-dark-300">Uptime</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {formatUptime(metrics?.uptime || 0)}
          </div>
          <div className="text-xs text-dark-400 mt-1">
            Since last restart
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-dark-800 border border-dark-600 rounded-lg p-6"
        >
          <div className="flex items-center space-x-2 mb-2">
            <Zap size={20} className="text-yellow-400" />
            <span className="text-dark-300">Processes</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {metrics?.totalProcesses || 0}
          </div>
          <div className="text-xs text-dark-400 mt-1">
            {metrics?.runningProcesses || 0} running
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-dark-800 border border-dark-600 rounded-lg p-6"
        >
          <div className="flex items-center space-x-2 mb-2">
            <Server size={20} className="text-green-400" />
            <span className="text-dark-300">Memory</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {metrics?.memoryUsage ? formatBytes(metrics.memoryUsage.heapUsed) : 'N/A'}
          </div>
          <div className="text-xs text-dark-400 mt-1">
            {metrics?.memoryUsage ? `of ${formatBytes(metrics.memoryUsage.heapTotal)}` : 'Unavailable'}
          </div>
        </motion.div>
      </div>

      {/* Analytics and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Analytics */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-dark-800 border border-dark-600 rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Performance Analytics</h3>
          
          {analytics && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-dark-300">Avg Duration</div>
                  <div className="text-xl font-bold text-white">
                    {analytics.averageDuration ? `${analytics.averageDuration.toFixed(0)}ms` : 'N/A'}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-dark-300">Error Rate</div>
                  <div className="text-xl font-bold text-white">
                    {(analytics.errorRate * 100).toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-sm text-dark-300">Throughput</div>
                  <div className="text-xl font-bold text-white">
                    {analytics.throughput.toFixed(1)}/hr
                  </div>
                </div>
                <div>
                  <div className="text-sm text-dark-300">P95 Duration</div>
                  <div className="text-xl font-bold text-white">
                    {analytics.p95Duration ? `${analytics.p95Duration.toFixed(0)}ms` : 'N/A'}
                  </div>
                </div>
              </div>

              {analytics.topErrors && analytics.topErrors.length > 0 && (
                <div>
                  <div className="text-sm text-dark-300 mb-2">Top Errors</div>
                  <div className="space-y-2">
                    {analytics.topErrors.slice(0, 3).map((error, index) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <span className="text-red-400 truncate">{error.error}</span>
                        <span className="text-dark-400">{error.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Active Alerts */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-dark-800 border border-dark-600 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Active Alerts</h3>
            <span className="text-sm text-dark-400">
              {alerts.length} alerts
            </span>
          </div>

          <div className="space-y-3 max-h-64 overflow-y-auto">
            {alerts.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle size={48} className="text-green-400 mx-auto mb-2" />
                <div className="text-dark-300">No active alerts</div>
                <div className="text-sm text-dark-400">System is running smoothly</div>
              </div>
            ) : (
              alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border ${getSeverityColor(alert.severity)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs font-medium uppercase">
                          {alert.severity}
                        </span>
                        <span className="text-xs text-dark-400">
                          {new Date(alert.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <div className="text-sm text-white mb-2">
                        {alert.message}
                      </div>
                    </div>
                    <button
                      onClick={() => acknowledgeAlert(alert.id)}
                      className="text-xs px-2 py-1 bg-dark-700 hover:bg-dark-600 rounded transition-colors"
                    >
                      Ack
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default PerformanceDashboard