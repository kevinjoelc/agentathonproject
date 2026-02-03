class PerformanceMonitoringService {
  constructor() {
    this.name = 'PerformanceMonitoringService'
    this.version = '1.0.0'
    this.metrics = new Map()
    this.alerts = []
    this.thresholds = {
      responseTime: 5000, // 5 seconds
      memoryUsage: 0.8, // 80%
      cpuUsage: 0.8, // 80%
      errorRate: 0.05, // 5%
      queueLength: 100
    }
    this.startTime = Date.now()
  }

  // Start monitoring a process
  startMonitoring(processId, metadata = {}) {
    const startTime = Date.now()
    this.metrics.set(processId, {
      startTime,
      metadata,
      status: 'running',
      checkpoints: []
    })

    return {
      processId,
      startTime,
      checkpoint: (name, data = {}) => this.addCheckpoint(processId, name, data),
      finish: (result = {}) => this.finishMonitoring(processId, result),
      error: (error) => this.errorMonitoring(processId, error)
    }
  }

  // Add checkpoint to a running process
  addCheckpoint(processId, name, data = {}) {
    const metric = this.metrics.get(processId)
    if (!metric) return false

    const checkpoint = {
      name,
      timestamp: Date.now(),
      duration: Date.now() - metric.startTime,
      data
    }

    metric.checkpoints.push(checkpoint)
    return checkpoint
  }

  // Finish monitoring a process
  finishMonitoring(processId, result = {}) {
    const metric = this.metrics.get(processId)
    if (!metric) return null

    const endTime = Date.now()
    const totalDuration = endTime - metric.startTime

    const finalMetric = {
      ...metric,
      endTime,
      totalDuration,
      status: 'completed',
      result,
      performance: this.analyzePerformance(metric, totalDuration)
    }

    this.metrics.set(processId, finalMetric)
    this.checkThresholds(finalMetric)

    return finalMetric
  }

  // Handle error in monitoring
  errorMonitoring(processId, error) {
    const metric = this.metrics.get(processId)
    if (!metric) return null

    const endTime = Date.now()
    const totalDuration = endTime - metric.startTime

    const finalMetric = {
      ...metric,
      endTime,
      totalDuration,
      status: 'error',
      error: {
        message: error.message,
        stack: error.stack,
        timestamp: endTime
      }
    }

    this.metrics.set(processId, finalMetric)
    this.generateAlert('error', `Process ${processId} failed: ${error.message}`, finalMetric)

    return finalMetric
  }

  // Analyze performance of a completed process
  analyzePerformance(metric, totalDuration) {
    const analysis = {
      totalDuration,
      checkpointCount: metric.checkpoints.length,
      averageCheckpointDuration: 0,
      slowestCheckpoint: null,
      fastestCheckpoint: null,
      performanceScore: 0
    }

    if (metric.checkpoints.length > 0) {
      const durations = metric.checkpoints.map(cp => cp.duration)
      analysis.averageCheckpointDuration = durations.reduce((a, b) => a + b, 0) / durations.length
      
      const slowestIndex = durations.indexOf(Math.max(...durations))
      const fastestIndex = durations.indexOf(Math.min(...durations))
      
      analysis.slowestCheckpoint = metric.checkpoints[slowestIndex]
      analysis.fastestCheckpoint = metric.checkpoints[fastestIndex]
    }

    // Calculate performance score (0-100)
    let score = 100
    if (totalDuration > this.thresholds.responseTime) {
      score -= 30
    }
    if (totalDuration > this.thresholds.responseTime * 2) {
      score -= 30
    }
    if (metric.checkpoints.some(cp => cp.data.error)) {
      score -= 20
    }

    analysis.performanceScore = Math.max(0, score)
    return analysis
  }

  // Check if metrics exceed thresholds
  checkThresholds(metric) {
    const alerts = []

    if (metric.totalDuration > this.thresholds.responseTime) {
      alerts.push({
        type: 'performance',
        severity: metric.totalDuration > this.thresholds.responseTime * 2 ? 'high' : 'medium',
        message: `Process ${metric.metadata.name || 'Unknown'} took ${metric.totalDuration}ms (threshold: ${this.thresholds.responseTime}ms)`,
        metric
      })
    }

    if (metric.performance.performanceScore < 50) {
      alerts.push({
        type: 'performance',
        severity: 'high',
        message: `Process ${metric.metadata.name || 'Unknown'} has low performance score: ${metric.performance.performanceScore}`,
        metric
      })
    }

    alerts.forEach(alert => this.generateAlert(alert.type, alert.message, alert.metric, alert.severity))
  }

  // Generate performance alert
  generateAlert(type, message, data = {}, severity = 'medium') {
    const alert = {
      id: `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type,
      severity,
      message,
      timestamp: new Date(),
      data,
      acknowledged: false
    }

    this.alerts.push(alert)

    // Keep only last 1000 alerts
    if (this.alerts.length > 1000) {
      this.alerts = this.alerts.slice(-1000)
    }

    return alert
  }

  // Get system metrics
  getSystemMetrics() {
    const now = Date.now()
    const uptime = now - this.startTime

    // Get process metrics
    const processMetrics = Array.from(this.metrics.values())
    const completedProcesses = processMetrics.filter(m => m.status === 'completed')
    const errorProcesses = processMetrics.filter(m => m.status === 'error')
    const runningProcesses = processMetrics.filter(m => m.status === 'running')

    // Calculate averages
    const avgDuration = completedProcesses.length > 0 
      ? completedProcesses.reduce((sum, m) => sum + m.totalDuration, 0) / completedProcesses.length 
      : 0

    const errorRate = processMetrics.length > 0 
      ? errorProcesses.length / processMetrics.length 
      : 0

    return {
      uptime,
      totalProcesses: processMetrics.length,
      completedProcesses: completedProcesses.length,
      errorProcesses: errorProcesses.length,
      runningProcesses: runningProcesses.length,
      averageDuration: avgDuration,
      errorRate,
      activeAlerts: this.alerts.filter(a => !a.acknowledged).length,
      totalAlerts: this.alerts.length,
      memoryUsage: this.getMemoryUsage(),
      performance: {
        score: this.calculateOverallPerformanceScore(),
        trend: this.getPerformanceTrend()
      }
    }
  }

  // Get memory usage (Node.js specific)
  getMemoryUsage() {
    if (typeof process !== 'undefined' && process.memoryUsage) {
      const usage = process.memoryUsage()
      return {
        heapUsed: usage.heapUsed,
        heapTotal: usage.heapTotal,
        external: usage.external,
        rss: usage.rss,
        heapUsedMB: Math.round(usage.heapUsed / 1024 / 1024),
        heapTotalMB: Math.round(usage.heapTotal / 1024 / 1024)
      }
    }
    return null
  }

  // Calculate overall performance score
  calculateOverallPerformanceScore() {
    const recentMetrics = Array.from(this.metrics.values())
      .filter(m => m.status === 'completed' && m.endTime > Date.now() - 3600000) // Last hour
      .slice(-50) // Last 50 processes

    if (recentMetrics.length === 0) return 100

    const avgScore = recentMetrics.reduce((sum, m) => sum + (m.performance?.performanceScore || 0), 0) / recentMetrics.length
    return Math.round(avgScore)
  }

  // Get performance trend
  getPerformanceTrend() {
    const recentMetrics = Array.from(this.metrics.values())
      .filter(m => m.status === 'completed')
      .slice(-20) // Last 20 processes

    if (recentMetrics.length < 10) return 'stable'

    const firstHalf = recentMetrics.slice(0, Math.floor(recentMetrics.length / 2))
    const secondHalf = recentMetrics.slice(Math.floor(recentMetrics.length / 2))

    const firstAvg = firstHalf.reduce((sum, m) => sum + m.totalDuration, 0) / firstHalf.length
    const secondAvg = secondHalf.reduce((sum, m) => sum + m.totalDuration, 0) / secondHalf.length

    const change = (secondAvg - firstAvg) / firstAvg

    if (change > 0.1) return 'degrading'
    if (change < -0.1) return 'improving'
    return 'stable'
  }

  // Get detailed analytics
  getAnalytics(timeframe = '1h') {
    const timeframes = {
      '1h': 3600000,
      '24h': 86400000,
      '7d': 604800000,
      '30d': 2592000000
    }

    const timeLimit = timeframes[timeframe] || timeframes['1h']
    const cutoff = Date.now() - timeLimit

    const relevantMetrics = Array.from(this.metrics.values())
      .filter(m => m.startTime > cutoff)

    const analytics = {
      timeframe,
      totalProcesses: relevantMetrics.length,
      completedProcesses: relevantMetrics.filter(m => m.status === 'completed').length,
      errorProcesses: relevantMetrics.filter(m => m.status === 'error').length,
      runningProcesses: relevantMetrics.filter(m => m.status === 'running').length,
      averageDuration: 0,
      medianDuration: 0,
      p95Duration: 0,
      errorRate: 0,
      throughput: 0,
      topErrors: [],
      slowestProcesses: [],
      performanceDistribution: {}
    }

    const completedMetrics = relevantMetrics.filter(m => m.status === 'completed')
    
    if (completedMetrics.length > 0) {
      const durations = completedMetrics.map(m => m.totalDuration).sort((a, b) => a - b)
      
      analytics.averageDuration = durations.reduce((a, b) => a + b, 0) / durations.length
      analytics.medianDuration = durations[Math.floor(durations.length / 2)]
      analytics.p95Duration = durations[Math.floor(durations.length * 0.95)]
      analytics.throughput = completedMetrics.length / (timeLimit / 3600000) // per hour
    }

    analytics.errorRate = relevantMetrics.length > 0 
      ? relevantMetrics.filter(m => m.status === 'error').length / relevantMetrics.length 
      : 0

    // Top errors
    const errorCounts = {}
    relevantMetrics.filter(m => m.status === 'error').forEach(m => {
      const errorMsg = m.error?.message || 'Unknown error'
      errorCounts[errorMsg] = (errorCounts[errorMsg] || 0) + 1
    })

    analytics.topErrors = Object.entries(errorCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([error, count]) => ({ error, count }))

    // Slowest processes
    analytics.slowestProcesses = completedMetrics
      .sort((a, b) => b.totalDuration - a.totalDuration)
      .slice(0, 5)
      .map(m => ({
        id: m.metadata.id || 'unknown',
        name: m.metadata.name || 'Unknown Process',
        duration: m.totalDuration,
        timestamp: m.startTime
      }))

    return analytics
  }

  // Get alerts
  getAlerts(acknowledged = false) {
    return this.alerts
      .filter(alert => alert.acknowledged === acknowledged)
      .sort((a, b) => b.timestamp - a.timestamp)
  }

  // Acknowledge alert
  acknowledgeAlert(alertId) {
    const alert = this.alerts.find(a => a.id === alertId)
    if (alert) {
      alert.acknowledged = true
      alert.acknowledgedAt = new Date()
      return true
    }
    return false
  }

  // Clear old metrics
  cleanup(maxAge = 86400000) { // 24 hours default
    const cutoff = Date.now() - maxAge
    const keysToDelete = []

    for (const [key, metric] of this.metrics.entries()) {
      if (metric.startTime < cutoff && metric.status !== 'running') {
        keysToDelete.push(key)
      }
    }

    keysToDelete.forEach(key => this.metrics.delete(key))

    // Clean old alerts
    this.alerts = this.alerts.filter(alert => 
      alert.timestamp.getTime() > cutoff || !alert.acknowledged
    )

    return {
      deletedMetrics: keysToDelete.length,
      remainingMetrics: this.metrics.size,
      remainingAlerts: this.alerts.length
    }
  }

  // Export metrics for external monitoring
  exportMetrics() {
    return {
      timestamp: new Date(),
      systemMetrics: this.getSystemMetrics(),
      recentAlerts: this.getAlerts().slice(0, 10),
      performanceTrend: this.getPerformanceTrend(),
      uptime: Date.now() - this.startTime
    }
  }
}

module.exports = PerformanceMonitoringService