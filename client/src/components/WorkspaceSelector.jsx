import React, { useState, useEffect } from 'react'
import { Building2, Plus, Settings, Users, BarChart3, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const WorkspaceSelector = ({ currentWorkspace, onWorkspaceChange, onCreateWorkspace }) => {
  const [workspaces, setWorkspaces] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWorkspaces()
  }, [])

  const fetchWorkspaces = async () => {
    try {
      const response = await fetch('/api/workspace')
      const data = await response.json()
      if (data.success) {
        setWorkspaces(data.workspaces)
        
        // Set default workspace if none selected
        if (!currentWorkspace && data.workspaces.length > 0) {
          onWorkspaceChange(data.workspaces[0])
        }
      }
    } catch (error) {
      console.error('Error fetching workspaces:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleWorkspaceSelect = (workspace) => {
    onWorkspaceChange(workspace)
    setIsOpen(false)
  }

  const getBusinessTypeIcon = (type) => {
    switch (type) {
      case 'retail': return '🏪'
      case 'restaurant': return '🍽️'
      case 'service': return '🔧'
      case 'manufacturing': return '🏭'
      case 'healthcare': return '🏥'
      case 'education': return '🎓'
      default: return '🏢'
    }
  }

  const getBusinessTypeColor = (type) => {
    switch (type) {
      case 'retail': return 'text-blue-400'
      case 'restaurant': return 'text-orange-400'
      case 'service': return 'text-green-400'
      case 'manufacturing': return 'text-purple-400'
      case 'healthcare': return 'text-red-400'
      case 'education': return 'text-yellow-400'
      default: return 'text-gray-400'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center space-x-2 px-3 py-2 bg-dark-700 rounded-lg">
        <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-400 border-t-transparent"></div>
        <span className="text-dark-300">Loading workspaces...</span>
      </div>
    )
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 px-4 py-3 bg-dark-700 hover:bg-dark-600 border border-dark-600 rounded-lg transition-colors w-full min-w-[250px]"
      >
        <div className="flex items-center space-x-2 flex-1">
          <span className="text-xl">{getBusinessTypeIcon(currentWorkspace?.businessType)}</span>
          <div className="text-left">
            <div className="text-white font-medium">
              {currentWorkspace?.name || 'Select Workspace'}
            </div>
            {currentWorkspace && (
              <div className={`text-xs ${getBusinessTypeColor(currentWorkspace.businessType)}`}>
                {currentWorkspace.businessType} • {currentWorkspace.memberCount} members
              </div>
            )}
          </div>
        </div>
        <ChevronDown 
          size={16} 
          className={`text-dark-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-full left-0 right-0 mt-2 bg-dark-800 border border-dark-600 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto"
          >
            {/* Current Workspace Details */}
            {currentWorkspace && (
              <div className="p-4 border-b border-dark-600">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">{getBusinessTypeIcon(currentWorkspace.businessType)}</span>
                    <span className="text-white font-medium">{currentWorkspace.name}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full bg-dark-700 ${getBusinessTypeColor(currentWorkspace.businessType)}`}>
                    {currentWorkspace.userRole}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div className="text-center">
                    <div className="text-dark-400">Bills</div>
                    <div className="text-white font-medium">{currentWorkspace.statistics?.totalBills || 0}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-dark-400">Members</div>
                    <div className="text-white font-medium">{currentWorkspace.memberCount}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-dark-400">Accuracy</div>
                    <div className="text-white font-medium">
                      {currentWorkspace.statistics?.averageAccuracy ? 
                        `${(currentWorkspace.statistics.averageAccuracy * 100).toFixed(0)}%` : 
                        'N/A'
                      }
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Workspace List */}
            <div className="py-2">
              {workspaces.map((workspace) => (
                <button
                  key={workspace._id}
                  onClick={() => handleWorkspaceSelect(workspace)}
                  className={`w-full px-4 py-3 text-left hover:bg-dark-700 transition-colors flex items-center justify-between ${
                    currentWorkspace?._id === workspace._id ? 'bg-dark-700' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{getBusinessTypeIcon(workspace.businessType)}</span>
                    <div>
                      <div className="text-white font-medium">{workspace.name}</div>
                      <div className="text-xs text-dark-400">
                        {workspace.businessType} • {workspace.memberCount} members
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {workspace.userRole === 'owner' && (
                      <span className="text-xs px-2 py-1 bg-primary-600/20 text-primary-400 rounded-full">
                        Owner
                      </span>
                    )}
                    {currentWorkspace?._id === workspace._id && (
                      <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="border-t border-dark-600 p-2">
              <button
                onClick={() => {
                  onCreateWorkspace()
                  setIsOpen(false)
                }}
                className="w-full flex items-center space-x-2 px-3 py-2 text-primary-400 hover:bg-dark-700 rounded-lg transition-colors"
              >
                <Plus size={16} />
                <span>Create New Workspace</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}

export default WorkspaceSelector