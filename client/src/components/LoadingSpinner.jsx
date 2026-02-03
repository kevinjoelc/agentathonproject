import React from 'react'
import { Brain } from 'lucide-react'

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
          <Brain size={32} className="text-white animate-bounce" />
        </div>
        <p className="text-slate-300 text-lg">Loading AI Platform...</p>
      </div>
    </div>
  )
}

export default LoadingSpinner