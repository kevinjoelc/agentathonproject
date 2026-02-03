const fs = require('fs').promises
const path = require('path')

class AdvancedExportService {
  constructor() {
    this.name = 'AdvancedExportService'
    this.version = '1.0.0'
    this.exportFormats = ['csv', 'json', 'xlsx', 'pdf']
    this.exportTypes = [
      'bills', 'analytics', 'audit_logs', 'ai_insights', 
      'performance_metrics', 'predictions', 'anomalies'
    ]
  }

  async generateExport(exportConfig) {
    try {
      const {
        type,
        format,
        filters = {},
        fields = [],
        workspace,
        user,
        customQuery = null
      } = exportConfig

      // Validate export configuration
      const validation = this.validateExportConfig(exportConfig)
      if (!validation.valid) {
        throw new Error(`Invalid export configuration: ${validation.errors.join(', ')}`)
      }

      // Get data based on type
      const data = await this.fetchExportData(type, filters, fields, workspace, customQuery)

      // Transform data for export
      const transformedData = await this.transformDataForExport(data, type, format)

      // Generate export file
      const exportResult = await this.createExportFile(transformedData, format, type)

      // Log export activity
      await this.logExportActivity(exportConfig, exportResult, user)

      return {
        success: true,
        exportId: exportResult.exportId,
        filename: exportResult.filename,
        filePath: exportResult.filePath,
        fileSize: exportResult.fileSize,
        recordCount: Array.isArray(transformedData) ? transformedData.length : 1,
        format,
        type,
        generatedAt: new Date(),
        downloadUrl: `/api/exports/download/${exportResult.exportId}`
      }

    } catch (error) {
      return {
        success: false,
        error: error.message,
        timestamp: new Date()
      }
    }
  }

  validateExportConfig(config) {
    const errors = []

    if (!config.type || !this.exportTypes.includes(config.type)) {
      errors.push(`Invalid export type. Must be one of: ${this.exportTypes.join(', ')}`)
    }

    if (!config.format || !this.exportFormats.includes(config.format)) {
      errors.push(`Invalid export format. Must be one of: ${this.exportFormats.join(', ')}`)
    }

    if (!config.workspace) {
      errors.push('Workspace ID is required')
    }

    return {
      valid: errors.length === 0,
      errors
    }
  }

  async fetchExportData(type, filters, fields, workspace, customQuery) {
    switch (type) {
      case 'bills':
        return await this.fetchBillsData(filters, fields, workspace)
      
      case 'analytics':
        return await this.fetchAnalyticsData(filters, workspace)
      
      case 'audit_logs':
        return await this.fetchAuditLogsData(filters, workspace)
      
      case 'ai_insights':
        return await this.fetchAIInsightsData(filters, workspace)
      
      case 'performance_metrics':
        return await this.fetchPerformanceData(filters, workspace)
      
      case 'predictions':
        return await this.fetchPredictionsData(filters, workspace)
      
      case 'anomalies':
        return await this.fetchAnomaliesData(filters, workspace)
      
      default:
        throw new Error(`Unsupported export type: ${type}`)
    }
  }

  async fetchBillsData(filters, fields, workspace) {
    const Bill = require('../models/Bill')
    
    let query = { workspace }

    // Apply filters
    if (filters.dateFrom) {
      query.createdAt = { ...query.createdAt, $gte: new Date(filters.dateFrom) }
    }
    if (filters.dateTo) {
      query.createdAt = { ...query.createdAt, $lte: new Date(filters.dateTo) }
    }
    if (filters.minAmount) {
      query.total = { ...query.total, $gte: filters.minAmount }
    }
    if (filters.maxAmount) {
      query.total = { ...query.total, $lte: filters.maxAmount }
    }
    if (filters.status) {
      query.status = filters.status
    }
    if (filters.merchant) {
      query.merchant = new RegExp(filters.merchant, 'i')
    }

    let billQuery = Bill.find(query)

    // Select specific fields if provided
    if (fields.length > 0) {
      billQuery = billQuery.select(fields.join(' '))
    }

    const bills = await billQuery
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .lean()

    return bills
  }

  async fetchAnalyticsData(filters, workspace) {
    const Analytics = require('../models/Analytics')
    
    const query = { workspace }
    if (filters.dateFrom) {
      query.date = { ...query.date, $gte: new Date(filters.dateFrom) }
    }
    if (filters.dateTo) {
      query.date = { ...query.date, $lte: new Date(filters.dateTo) }
    }

    return await Analytics.find(query).sort({ date: -1 }).lean()
  }

  async fetchAuditLogsData(filters, workspace) {
    const AuditLog = require('../models/AuditLog')
    
    const query = { workspace }
    if (filters.dateFrom) {
      query.createdAt = { ...query.createdAt, $gte: new Date(filters.dateFrom) }
    }
    if (filters.dateTo) {
      query.createdAt = { ...query.createdAt, $lte: new Date(filters.dateTo) }
    }
    if (filters.action) {
      query.action = filters.action
    }
    if (filters.severity) {
      query.severity = filters.severity
    }

    return await AuditLog.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(filters.limit || 10000)
      .lean()
  }

  async fetchAIInsightsData(filters, workspace) {
    const Intelligence = require('../models/Intelligence')
    
    return await Intelligence.find({ workspace })
      .sort({ createdAt: -1 })
      .lean()
  }

  async fetchPerformanceData(filters, workspace) {
    // This would integrate with the PerformanceMonitoringService
    const performanceService = require('./performanceMonitoring')
    return performanceService.getAnalytics(filters.timeframe || '24h')
  }

  async fetchPredictionsData(filters, workspace) {
    const Extended = require('../models/Extended')
    
    return await Extended.find({ 
      workspace,
      type: 'prediction'
    }).sort({ createdAt: -1 }).lean()
  }

  async fetchAnomaliesData(filters, workspace) {
    const Extended = require('../models/Extended')
    
    return await Extended.find({ 
      workspace,
      type: 'anomaly'
    }).sort({ createdAt: -1 }).lean()
  }

  async transformDataForExport(data, type, format) {
    switch (format) {
      case 'csv':
        return this.transformToCSV(data, type)
      
      case 'json':
        return this.transformToJSON(data, type)
      
      case 'xlsx':
        return this.transformToExcel(data, type)
      
      case 'pdf':
        return this.transformToPDF(data, type)
      
      default:
        return data
    }
  }

  transformToCSV(data, type) {
    if (!Array.isArray(data) || data.length === 0) {
      return 'No data available'
    }

    const headers = Object.keys(data[0])
    const csvRows = [headers.join(',')]

    data.forEach(row => {
      const values = headers.map(header => {
        const value = row[header]
        if (value === null || value === undefined) return ''
        if (typeof value === 'object') return JSON.stringify(value).replace(/"/g, '""')
        return `"${String(value).replace(/"/g, '""')}"`
      })
      csvRows.push(values.join(','))
    })

    return csvRows.join('\n')
  }

  transformToJSON(data, type) {
    return JSON.stringify({
      exportType: type,
      exportDate: new Date().toISOString(),
      recordCount: Array.isArray(data) ? data.length : 1,
      data: data
    }, null, 2)
  }

  transformToExcel(data, type) {
    // This would require a library like 'xlsx' or 'exceljs'
    // For now, return structured data that can be processed by Excel libraries
    return {
      worksheets: [{
        name: type.charAt(0).toUpperCase() + type.slice(1),
        data: data
      }],
      metadata: {
        exportType: type,
        exportDate: new Date().toISOString(),
        recordCount: Array.isArray(data) ? data.length : 1
      }
    }
  }

  transformToPDF(data, type) {
    // This would require a PDF library like 'pdfkit' or 'puppeteer'
    // For now, return structured data for PDF generation
    return {
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Export Report`,
      subtitle: `Generated on ${new Date().toLocaleDateString()}`,
      sections: this.createPDFSections(data, type),
      footer: `Total Records: ${Array.isArray(data) ? data.length : 1}`
    }
  }

  createPDFSections(data, type) {
    if (!Array.isArray(data)) return [{ title: 'Data', content: JSON.stringify(data, null, 2) }]

    const sections = []

    // Summary section
    sections.push({
      title: 'Summary',
      content: `Total records: ${data.length}\nExport type: ${type}\nGenerated: ${new Date().toLocaleString()}`
    })

    // Data sections (limit to first 100 records for PDF)
    const limitedData = data.slice(0, 100)
    limitedData.forEach((record, index) => {
      sections.push({
        title: `Record ${index + 1}`,
        content: this.formatRecordForPDF(record, type)
      })
    })

    if (data.length > 100) {
      sections.push({
        title: 'Note',
        content: `Only first 100 records shown. Total records: ${data.length}`
      })
    }

    return sections
  }

  formatRecordForPDF(record, type) {
    const formatted = []
    
    Object.entries(record).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        const displayValue = typeof value === 'object' 
          ? JSON.stringify(value, null, 2) 
          : String(value)
        formatted.push(`${key}: ${displayValue}`)
      }
    })

    return formatted.join('\n')
  }

  async createExportFile(data, format, type) {
    const exportId = `export_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const filename = `${type}_export_${new Date().toISOString().split('T')[0]}.${format}`
    const exportDir = path.join(__dirname, '../../exports')
    const filePath = path.join(exportDir, filename)

    // Ensure export directory exists
    try {
      await fs.mkdir(exportDir, { recursive: true })
    } catch (error) {
      // Directory might already exist
    }

    let fileContent
    switch (format) {
      case 'csv':
        fileContent = data
        break
      
      case 'json':
        fileContent = data
        break
      
      case 'xlsx':
        // Would use Excel library here
        fileContent = JSON.stringify(data, null, 2)
        break
      
      case 'pdf':
        // Would use PDF library here
        fileContent = JSON.stringify(data, null, 2)
        break
      
      default:
        fileContent = JSON.stringify(data, null, 2)
    }

    await fs.writeFile(filePath, fileContent, 'utf8')

    const stats = await fs.stat(filePath)

    return {
      exportId,
      filename,
      filePath,
      fileSize: stats.size
    }
  }

  async logExportActivity(exportConfig, exportResult, user) {
    const AuditLog = require('../models/AuditLog')
    
    await AuditLog.logAction({
      workspace: exportConfig.workspace,
      user: user,
      action: 'export_generated',
      entity: {
        type: 'system',
        id: exportConfig.workspace
      },
      details: {
        exportType: exportConfig.type,
        exportFormat: exportConfig.format,
        filename: exportResult.filename,
        fileSize: exportResult.fileSize,
        filters: exportConfig.filters
      },
      severity: 'low',
      status: 'success'
    })
  }

  async getExportHistory(workspace, limit = 50) {
    const AuditLog = require('../models/AuditLog')
    
    return await AuditLog.find({
      workspace,
      action: 'export_generated'
    })
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('user', 'name email')
    .lean()
  }

  async deleteExportFile(exportId) {
    try {
      const exportDir = path.join(__dirname, '../../exports')
      const files = await fs.readdir(exportDir)
      
      const exportFile = files.find(file => file.includes(exportId))
      if (exportFile) {
        await fs.unlink(path.join(exportDir, exportFile))
        return { success: true, message: 'Export file deleted' }
      }
      
      return { success: false, message: 'Export file not found' }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  async cleanupOldExports(maxAge = 7 * 24 * 60 * 60 * 1000) { // 7 days default
    try {
      const exportDir = path.join(__dirname, '../../exports')
      const files = await fs.readdir(exportDir)
      const cutoff = Date.now() - maxAge
      
      let deletedCount = 0
      
      for (const file of files) {
        const filePath = path.join(exportDir, file)
        const stats = await fs.stat(filePath)
        
        if (stats.mtime.getTime() < cutoff) {
          await fs.unlink(filePath)
          deletedCount++
        }
      }
      
      return {
        success: true,
        deletedFiles: deletedCount,
        message: `Cleaned up ${deletedCount} old export files`
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  }

  getExportTemplates() {
    return {
      bills: {
        name: 'Bills Export',
        description: 'Export all bill data with items and analytics',
        defaultFields: ['merchant', 'total', 'items', 'createdAt', 'status', 'confidence'],
        availableFilters: ['dateFrom', 'dateTo', 'minAmount', 'maxAmount', 'status', 'merchant']
      },
      analytics: {
        name: 'Analytics Export',
        description: 'Export analytics and performance data',
        defaultFields: ['date', 'totalBills', 'totalAmount', 'averageAccuracy'],
        availableFilters: ['dateFrom', 'dateTo']
      },
      audit_logs: {
        name: 'Audit Logs Export',
        description: 'Export system activity and audit trail',
        defaultFields: ['action', 'user', 'createdAt', 'details', 'severity'],
        availableFilters: ['dateFrom', 'dateTo', 'action', 'severity', 'limit']
      },
      ai_insights: {
        name: 'AI Insights Export',
        description: 'Export AI learning patterns and insights',
        defaultFields: ['agentName', 'insights', 'confidence', 'createdAt'],
        availableFilters: ['dateFrom', 'dateTo']
      }
    }
  }
}

module.exports = AdvancedExportService