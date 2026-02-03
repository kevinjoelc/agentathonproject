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
}

export default api