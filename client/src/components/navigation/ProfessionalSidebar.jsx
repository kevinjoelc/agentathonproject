import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, Upload, FileText, BarChart3, Brain, Settings, 
  X, Menu, Zap, Target, Database, Shield, LogOut 
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const ProfessionalSidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation()
  const { logout } = useAuth()

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Upload Bills', href: '/upload', icon: Upload },
    { name: 'Bills', href: '/bills', icon: FileText },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'AI Insights', href: '/ai-insights', icon: Brain },
    { name: 'AI Operations', href: '/ai-agents', icon: Zap },
    { name: 'Performance', href: '/performance', icon: Target },
    { name: 'Processing Queue', href: '/queue', icon: Database },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 border-r border-slate-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Brain size={20} className="text-white" />
            </div>
            <span className="text-white font-bold text-lg">AI Platform</span>
          </div>
          <button
            className="lg:hidden text-slate-400 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <item.icon size={20} className="mr-3" />
                {item.name}
              </Link>
            )
          })}
          
          <button
            onClick={logout}
            className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-900/20 hover:text-red-300 rounded-lg transition-all duration-200 mt-4"
          >
            <LogOut size={20} className="mr-3" />
            Sign Out
          </button>
        </nav>
      </div>
    </>
  )
}

export default ProfessionalSidebar