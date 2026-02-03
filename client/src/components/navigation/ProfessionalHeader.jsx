import React from 'react'
import { Menu, Bell, User, Search, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const ProfessionalHeader = ({ setSidebarOpen, openDrawer }) => {
  const { logout } = useAuth()

  const handleNotifications = () => {
    openDrawer({
      title: 'Notifications',
      content: (
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">Bill processing completed successfully</p>
          </div>
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-800">AI accuracy improved to 94.2%</p>
          </div>
        </div>
      )
    })
  }

  const handleProfile = () => {
    openDrawer({
      title: 'Profile Settings',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md" defaultValue="Demo User" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-md" defaultValue="demo@example.com" />
          </div>
          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={logout}
              className="flex items-center space-x-2 w-full px-4 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
            >
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )
    })
  }

  return (
    <header className="bg-slate-800 border-b border-slate-700 h-16 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <button
          className="lg:hidden text-slate-400 hover:text-white"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={20} />
        </button>
        
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search bills, insights..."
            className="pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={handleNotifications}
          className="relative p-2 text-slate-400 hover:text-white transition-colors"
        >
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <button
          onClick={handleProfile}
          className="flex items-center space-x-2 p-2 text-slate-400 hover:text-white transition-colors"
        >
          <User size={20} />
          <span className="text-sm">Demo User</span>
        </button>
      </div>
    </header>
  )
}

export default ProfessionalHeader