import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import EnhancedLayout from './components/EnhancedLayout'
import ProfessionalLayout from './components/navigation/ProfessionalLayout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import EnhancedDashboard from './pages/EnhancedDashboard'
import EnhancedUploadBill from './pages/EnhancedUploadBill'
import Bills from './pages/Bills'
import BillDetail from './pages/BillDetail'
import Analytics from './pages/Analytics'
import AIInsights from './pages/AIInsights'
import Settings from './pages/Settings'
import LoadingSpinner from './components/LoadingSpinner'

import LandingPage from './pages/LandingPage'
import MinimalHomePage from './pages/MinimalHomePage'
import ProfessionalHomePage from './pages/ProfessionalHomePage'
import DeveloperHomePage from './pages/DeveloperHomePage'
import ContentHomePage from './pages/ContentHomePage'
import FuturisticHomePage from './pages/FuturisticHomePage'
import ModernAIHomePage from './pages/ModernAIHomePage'

import ProfessionalDashboard from './pages/ProfessionalDashboard'
import AIAgentsStatus from './pages/AIAgentsStatus'
import ProcessingQueue from './pages/ProcessingQueue'
import PerformanceMonitoring from './pages/PerformanceMonitoring'

function App() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/home" element={<ModernAIHomePage />} />
      <Route path="/landing" element={<LandingPage />} />
      <Route path="/minimal" element={<MinimalHomePage />} />
      <Route path="/professional" element={<ProfessionalHomePage />} />
      <Route path="/developer" element={<DeveloperHomePage />} />
      <Route path="/content" element={<ContentHomePage />} />
      <Route path="/futuristic" element={<FuturisticHomePage />} />
      
      {!isAuthenticated ? (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </>
      ) : (
        <Route path="/" element={<ProfessionalLayout />}>
          <Route index element={<ProfessionalDashboard />} />
          <Route path="dashboard" element={<ProfessionalDashboard />} />
          <Route path="upload" element={<EnhancedUploadBill />} />
          <Route path="bills" element={<Bills />} />
          <Route path="bills/:id" element={<BillDetail />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="ai-insights" element={<AIInsights />} />
          <Route path="ai-agents" element={<AIAgentsStatus />} />
          <Route path="queue" element={<ProcessingQueue />} />
          <Route path="performance" element={<PerformanceMonitoring />} />
          <Route path="settings" element={<Settings />} />
          
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      )}
    </Routes>
  )
}

export default App