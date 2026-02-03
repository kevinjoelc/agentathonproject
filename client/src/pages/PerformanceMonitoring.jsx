import React, { useState, useEffect } from 'react'
import { 
  Activity, 
  Cpu, 
  HardDrive, 
  Wifi,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Monitor,
  Database,
  Server
} from 'lucide-react'
import LoadingSpinner from '../components/LoadingSpinner'

const PerformanceMonitoring = () => {
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [timeframe, setTimeframe] = useState('1h')

  useEffect(() => {
    fetchMetrics()
    const interval = setInterval(fetchMetrics, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [timeframe])

  const fetchMetrics = async () => {
    try {
      setLoading(false) // Don't show loading on refresh
      // Mock data for demo
      setMetrics({
        system: {
          cpu: { usage: 45.2, trend: '+2.1%' },
          memory: { usage: 68.7, trend: '+1.5%' },
          disk: { usage: 34.8, trend: '+0.3%' },
          network: { usage: 23.4, trend: '-1.2%' }
        },
        application: {
          responseTime: { value: '156ms', trend: '-12ms' },
          throughput: { value: '1,247 req/min', trend: '+89' },
          errorRate: { value: '0.12%', trend: '-0.03%' },
          uptime: { value: '99.98%', trend: '+0.01%' }
        },
        database: {
          connections: { active: 23, max: 100 },
          queryTime: { avg: '45ms', trend: '-5ms' },
          storage: { used: '2.3GB', total: '10GB' },
          transactions: { value: '456/sec', trend: '+23' }
        },
        ai: {
          agentsActive: { value: 10, total: 10 },
          processingTime: { value: '2.3s', trend: '-0.2s' },
          accuracy: { value: '92.8%', trend: '+1.1%' },
          queueLength: { value: 3, trend: '-2' }
        },
        alerts: [
          {
            id: 1,
            type: 'warning',
            message: 'Memory usage approaching 70% threshold',
            timestamp: new Date(Date.now() - 300000),
            component: 'System'
          },
          {
            id: 2,
            type: 'info',
            message: 'AI accuracy improved by 1.1% in last hour',
            timestamp: new Date(Date.now() - 600000),
            component: 'AI Engine'
          }
        ]
      })
    } catch (error) {
      console.error('Error fetching metrics:', error)
    } finally {
      setLoading(false)
    }
  }

  const getTrendIcon = (trend) => {
    if (trend.startsWith('+')) {
      return <TrendingUp size={14} className="text-green-400" />
    } else if (trend.startsWith('-')) {
      return <TrendingDown size={14} className="text-red-400" />
    }
    return null
  }

  const getTrendColor = (trend, isGoodWhenUp = true) => {
    const isUp = trend.startsWith('+')
    if (isGoodWhenUp) {
      return isUp ? 'text-green-400' : 'text-red-400'
    } else {
      return isUp ? 'text-red-400' : 'text-green-400'
    }
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'error':
        return <AlertTriangle size={16} className="text-red-400" />
      case 'warning':
        return <AlertTriangle size={16} className="text-orange-400" />
      case 'info':
        return <CheckCircle size={16} className="text-blue-400" />
      default:
        return <Activity size={16} className="text-dark-400" />
    }
  }

  if (loading && !metrics) {
    return <LoadingSpinner text="Loading performance metrics..." />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Performance Monitoring</h1>
          <p className="text-dark-400 mt-1">Real-time system and application metrics</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="5m">Last 5 minutes</option>
            <option value="1h">Last hour</option>
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
          </select>
        </div>
      </div>

      {/* System Metrics */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
          <Server size={20} />
          <span>System Resources</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Cpu size={16} className="text-blue-400" />
                <span className="text-dark-400">CPU Usage</span>
              </div>
              <div className="flex items-center space-x-1">
                {getTrendIcon(metrics?.system.cpu.trend)}
                <span className={`text-sm ${getTrendColor(metrics?.system.cpu.trend, false)}`}>
                  {metrics?.system.cpu.trend}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex-1 bg-dark-600 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${metrics?.system.cpu.usage}%` }}
                />
              </div>
              <span className="text-white font-medium">{metrics?.system.cpu.usage}%</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <HardDrive size={16} className="text-green-400" />
                <span className="text-dark-400">Memory</span>
              </div>
              <div className="flex items-center space-x-1">
                {getTrendIcon(metrics?.system.memory.trend)}
                <span className={`text-sm ${getTrendColor(metrics?.system.memory.trend, false)}`}>
                  {metrics?.system.memory.trend}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex-1 bg-dark-600 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${metrics?.system.memory.usage}%` }}
                />
              </div>
              <span className="text-white font-medium">{metrics?.system.memory.usage}%</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Database size={16} className="text-purple-400" />
                <span className="text-dark-400">Disk Usage</span>
              </div>
              <div className="flex items-center space-x-1">
                {getTrendIcon(metrics?.system.disk.trend)}
                <span className={`text-sm ${getTrendColor(metrics?.system.disk.trend, false)}`}>
                  {metrics?.system.disk.trend}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex-1 bg-dark-600 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full"
                  style={{ width: `${metrics?.system.disk.usage}%` }}
                />
              </div>
              <span className="text-white font-medium">{metrics?.system.disk.usage}%</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Wifi size={16} className="text-orange-400" />
                <span className="text-dark-400">Network</span>
              </div>
              <div className="flex items-center space-x-1">
                {getTrendIcon(metrics?.system.network.trend)}
                <span className={`text-sm ${getTrendColor(metrics?.system.network.trend, false)}`}>
                  {metrics?.system.network.trend}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex-1 bg-dark-600 rounded-full h-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full"
                  style={{ width: `${metrics?.system.network.usage}%` }}
                />
              </div>
              <span className="text-white font-medium">{metrics?.system.network.usage}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Application Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <Monitor size={20} />
            <span>Application Performance</span>
          </h2>
          <div className="space-y-4">
            {[
              { label: 'Response Time', value: metrics?.application.responseTime.value, trend: metrics?.application.responseTime.trend, icon: Activity },
              { label: 'Throughput', value: metrics?.application.throughput.value, trend: metrics?.application.throughput.trend, icon: TrendingUp },
              { label: 'Error Rate', value: metrics?.application.errorRate.value, trend: metrics?.application.errorRate.trend, icon: AlertTriangle },
              { label: 'Uptime', value: metrics?.application.uptime.value, trend: metrics?.application.uptime.trend, icon: CheckCircle }
            ].map((metric, index) => {
              const Icon = metric.icon
              return (
                <div key={index} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon size={16} className="text-primary-400" />
                    <span className="text-white">{metric.label}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-medium">{metric.value}</div>
                    <div className={`text-sm flex items-center space-x-1 ${getTrendColor(metric.trend, metric.label !== 'Error Rate')}`}>
                      {getTrendIcon(metric.trend)}
                      <span>{metric.trend}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <Database size={20} />
            <span>Database Performance</span>
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
              <span className="text-white">Active Connections</span>
              <div className="text-right">
                <div className="text-white font-medium">
                  {metrics?.database.connections.active}/{metrics?.database.connections.max}
                </div>
                <div className="text-sm text-dark-400">connections</div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
              <span className="text-white">Avg Query Time</span>
              <div className="text-right">
                <div className="text-white font-medium">{metrics?.database.queryTime.avg}</div>
                <div className={`text-sm ${getTrendColor(metrics?.database.queryTime.trend, false)}`}>
                  {metrics?.database.queryTime.trend}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
              <span className="text-white">Storage Used</span>
              <div className="text-right">
                <div className="text-white font-medium">
                  {metrics?.database.storage.used} / {metrics?.database.storage.total}
                </div>
                <div className="text-sm text-dark-400">database size</div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
              <span className="text-white">Transactions</span>
              <div className="text-right">
                <div className="text-white font-medium">{metrics?.database.transactions.value}</div>
                <div className={`text-sm ${getTrendColor(metrics?.database.transactions.trend)}`}>
                  {metrics?.database.transactions.trend}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Performance */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4">AI Engine Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-1">
              {metrics?.ai.agentsActive.value}/{metrics?.ai.agentsActive.total}
            </div>
            <div className="text-sm text-dark-400">Active Agents</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-1">{metrics?.ai.processingTime.value}</div>
            <div className="text-sm text-dark-400">Avg Processing Time</div>
            <div className={`text-xs ${getTrendColor(metrics?.ai.processingTime.trend, false)}`}>
              {metrics?.ai.processingTime.trend}
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-1">{metrics?.ai.accuracy.value}</div>
            <div className="text-sm text-dark-400">Overall Accuracy</div>
            <div className={`text-xs ${getTrendColor(metrics?.ai.accuracy.trend)}`}>
              {metrics?.ai.accuracy.trend}
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-1">{metrics?.ai.queueLength.value}</div>
            <div className="text-sm text-dark-400">Queue Length</div>
            <div className={`text-xs ${getTrendColor(metrics?.ai.queueLength.trend, false)}`}>
              {metrics?.ai.queueLength.trend}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Alerts</h2>
        {metrics?.alerts && metrics.alerts.length > 0 ? (
          <div className="space-y-3">
            {metrics.alerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3 p-3 bg-dark-700 rounded-lg">
                {getAlertIcon(alert.type)}
                <div className="flex-1">
                  <p className="text-white">{alert.message}</p>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-dark-400 text-sm">{alert.component}</span>
                    <span className="text-dark-400 text-sm">
                      {alert.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <CheckCircle size={48} className="mx-auto text-green-400 mb-4" />
            <p className="text-white">No recent alerts</p>
            <p className="text-dark-400 text-sm">System is running smoothly</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default PerformanceMonitoring