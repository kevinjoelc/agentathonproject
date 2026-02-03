import axios from 'axios'

const API_BASE_URL = '/api'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      // Only redirect if not already on login/register page
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/register') && !window.location.pathname.includes('/home')) {
        window.location.href = '/home'
      }
    }
    return Promise.reject(error)
  }
)

// Auth services
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  getCurrentUser: () => api.get('/auth/me'),
  refreshToken: () => api.post('/auth/refresh'),
}

// Bill services
export const billService = {
  upload: (formData) => api.post('/bills/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getAll: (params) => api.get('/bills', { params }),
  getById: (id) => api.get(`/bills/${id}`),
  verify: (id, data) => api.put(`/bills/${id}/verify`, data),
  delete: (id) => api.delete(`/bills/${id}`),
  getStatus: (id) => api.get(`/bills/${id}/status`),
}

// Analytics services
export const analyticsService = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getSales: (period) => api.get('/analytics/sales', { params: { period } }),
  getAccuracy: () => api.get('/analytics/accuracy'),
  
  // Extended analytics
  getExtendedInsights: (params) => api.get('/extended-analytics/insights', { params }),
  getAnomalies: (params) => api.get('/extended-analytics/anomalies', { params }),
  getPredictions: (params) => api.get('/extended-analytics/predictions', { params }),
  getAIPerformance: () => api.get('/extended-analytics/ai-performance'),
  updateAnomalyStatus: (id, status) => api.put(`/extended-analytics/anomalies/${id}/status`, { status }),
  getAuditLogs: (params) => api.get('/extended-analytics/audit-logs', { params }),
}

// Explainability services
export const explainabilityService = {
  getBillExplanations: (billId) => api.get(`/explainability/bill/${billId}`),
  getExplanationAnalytics: (params) => api.get('/explainability/analytics', { params }),
  submitFeedback: (feedback) => api.post('/explainability/feedback', feedback),
  getExplanationSummary: () => api.get('/explainability/summary'),
}

// Workspace services
export const workspaceService = {
  getAll: () => api.get('/workspace'),
  getById: (id) => api.get(`/workspace/${id}`),
  create: (data) => api.post('/workspace', data),
  update: (id, data) => api.put(`/workspace/${id}`, data),
  delete: (id) => api.delete(`/workspace/${id}`),
  addMember: (id, memberData) => api.post(`/workspace/${id}/members`, memberData),
  removeMember: (id, userId) => api.delete(`/workspace/${id}/members/${userId}`),
  updateMember: (id, userId, data) => api.put(`/workspace/${id}/members/${userId}`, data),
  getStats: (id) => api.get(`/workspace/${id}/stats`),
}

// Search services
export const searchService = {
  naturalLanguage: (query, workspace, filters) => api.post('/search/natural', { query, workspace, filters }),
  advanced: (params) => api.post('/search/advanced', params),
  getSuggestions: (workspace, query) => api.get('/search/suggestions', { params: { workspace, query } }),
  getAnalytics: (workspace, timeframe) => api.get('/search/analytics', { params: { workspace, timeframe } }),
  saveSearch: (data) => api.post('/search/save', data),
  getSavedSearches: (workspace) => api.get('/search/saved', { params: { workspace } }),
}

// Export services
export const exportService = {
  generate: (config) => api.post('/export/generate', config),
  download: (exportId) => api.get(`/export/download/${exportId}`, { responseType: 'blob' }),
  getHistory: (workspace, limit) => api.get('/export/history', { params: { workspace, limit } }),
  getTemplates: () => api.get('/export/templates'),
  delete: (exportId) => api.delete(`/export/${exportId}`),
  preview: (config) => api.post('/export/preview', config),
  getStats: (workspace, timeframe) => api.get('/export/stats', { params: { workspace, timeframe } }),
  cleanup: (maxAge) => api.post('/export/cleanup', { maxAge }),
}

// Performance services
export const performanceService = {
  getMetrics: () => api.get('/performance/metrics'),
  getAnalytics: (timeframe) => api.get('/performance/analytics', { params: { timeframe } }),
  getAlerts: (acknowledged, limit) => api.get('/performance/alerts', { params: { acknowledged, limit } }),
  acknowledgeAlert: (alertId) => api.put(`/performance/alerts/${alertId}/acknowledge`),
  getHealth: () => api.get('/performance/health'),
  getTrends: (timeframe) => api.get('/performance/trends', { params: { timeframe } }),
  exportMetrics: () => api.get('/performance/export'),
  cleanup: (maxAge) => api.post('/performance/cleanup', { maxAge }),
  updateThresholds: (thresholds) => api.put('/performance/thresholds', thresholds),
}

export default api