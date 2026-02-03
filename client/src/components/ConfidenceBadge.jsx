import React, { useState } from 'react'
import { Info, CheckCircle, AlertCircle, XCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const ConfidenceBadge = ({ 
  confidence, 
  field, 
  explanation, 
  reasoning = [], 
  size = 'md',
  showTooltip = true 
}) => {
  const [showExplanation, setShowExplanation] = useState(false)

  const getConfidenceLevel = (conf) => {
    if (conf >= 0.8) return 'high'
    if (conf >= 0.6) return 'medium'
    if (conf >= 0.4) return 'low'
    return 'very-low'
  }

  const getConfidenceColor = (level) => {
    switch (level) {
      case 'high':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'low':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30'
      case 'very-low':
        return 'bg-red-500/20 text-red-400 border-red-500/30'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  const getConfidenceIcon = (level) => {
    switch (level) {
      case 'high':
        return <CheckCircle size={12} />
      case 'medium':
        return <Info size={12} />
      case 'low':
        return <AlertCircle size={12} />
      case 'very-low':
        return <XCircle size={12} />
      default:
        return <Info size={12} />
    }
  }

  const getSizeClasses = (size) => {
    switch (size) {
      case 'sm':
        return 'text-xs px-2 py-1'
      case 'lg':
        return 'text-sm px-3 py-2'
      default:
        return 'text-xs px-2 py-1'
    }
  }

  const level = getConfidenceLevel(confidence)
  const colorClasses = getConfidenceColor(level)
  const sizeClasses = getSizeClasses(size)

  return (
    <div className="relative inline-block">
      <div
        className={`inline-flex items-center space-x-1 rounded-full border font-medium cursor-pointer transition-all duration-200 hover:scale-105 ${colorClasses} ${sizeClasses}`}
        onMouseEnter={() => showTooltip && setShowExplanation(true)}
        onMouseLeave={() => showTooltip && setShowExplanation(false)}
        onClick={() => setShowExplanation(!showExplanation)}
      >
        {getConfidenceIcon(level)}
        <span>{(confidence * 100).toFixed(0)}%</span>
      </div>

      <AnimatePresence>
        {showExplanation && showTooltip && (explanation || reasoning.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64"
          >
            <div className="bg-dark-800 border border-dark-600 rounded-lg shadow-xl p-3">
              {/* Arrow */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                <div className="w-2 h-2 bg-dark-800 border-r border-b border-dark-600 transform rotate-45"></div>
              </div>

              {/* Header */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-white">
                  {field ? `${field} Confidence` : 'Confidence Score'}
                </span>
                <span className={`text-xs font-medium ${getConfidenceColor(level).split(' ')[1]}`}>
                  {level.replace('-', ' ').toUpperCase()}
                </span>
              </div>

              {/* Explanation */}
              {explanation && (
                <p className="text-sm text-dark-200 mb-2">
                  {explanation}
                </p>
              )}

              {/* Reasoning */}
              {reasoning.length > 0 && (
                <div className="space-y-1">
                  <div className="text-xs font-medium text-dark-300">Reasoning:</div>
                  {reasoning.map((reason, index) => (
                    <div key={index} className="text-xs text-dark-400 flex items-start">
                      <span className="text-primary-400 mr-1 mt-0.5">•</span>
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Confidence bar */}
              <div className="mt-3">
                <div className="flex justify-between text-xs text-dark-400 mb-1">
                  <span>Confidence Level</span>
                  <span>{(confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-dark-600 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${confidence * 100}%` }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className={`h-2 rounded-full ${
                      level === 'high' ? 'bg-green-500' :
                      level === 'medium' ? 'bg-yellow-500' :
                      level === 'low' ? 'bg-orange-500' : 'bg-red-500'
                    }`}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ConfidenceBadge