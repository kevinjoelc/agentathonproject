import React, { useState, useEffect } from 'react'
import { ChevronDown, ChevronRight, Brain, Info, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const AIExplanationPanel = ({ billId, explanations, className = '' }) => {
  const [expandedAgents, setExpandedAgents] = useState(new Set())
  const [expandedExplanations, setExpandedExplanations] = useState(new Set())

  const toggleAgent = (agentName) => {
    const newExpanded = new Set(expandedAgents)
    if (newExpanded.has(agentName)) {
      newExpanded.delete(agentName)
    } else {
      newExpanded.add(agentName)
    }
    setExpandedAgents(newExpanded)
  }

  const toggleExplanation = (explanationId) => {
    const newExpanded = new Set(expandedExplanations)
    if (newExpanded.has(explanationId)) {
      newExpanded.delete(explanationId)
    } else {
      newExpanded.add(explanationId)
    }
    setExpandedExplanations(newExpanded)
  }

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'critical':
      case 'high_risk':
      case 'urgent':
        return <AlertTriangle className="text-red-400" size={16} />
      case 'moderate':
      case 'warning':
        return <Info className="text-yellow-400" size={16} />
      case 'improvement':
      case 'automation':
        return <CheckCircle className="text-green-400" size={16} />
      default:
        return <Lightbulb className="text-blue-400" size={16} />
    }
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'critical':
      case 'high_risk':
      case 'urgent':
        return 'border-red-500/20 bg-red-500/5'
      case 'moderate':
      case 'warning':
        return 'border-yellow-500/20 bg-yellow-500/5'
      case 'improvement':
      case 'automation':
        return 'border-green-500/20 bg-green-500/5'
      default:
        return 'border-blue-500/20 bg-blue-500/5'
    }
  }

  const getConfidenceColor = (confidence) => {
    if (confidence > 0.8) return 'text-green-400'
    if (confidence > 0.6) return 'text-yellow-400'
    return 'text-red-400'
  }

  if (!explanations || !explanations.agentExplanations) {
    return (
      <div className={`card p-4 ${className}`}>
        <div className="flex items-center text-dark-400">
          <Brain size={20} className="mr-2" />
          <span>No AI explanations available</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`card p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Brain className="text-purple-400 mr-2" size={24} />
          <h3 className="text-lg font-semibold text-white">AI Decision Explanations</h3>
        </div>
        <div className="text-sm text-dark-400">
          {explanations.totalExplanations} explanations • {(explanations.averageConfidence * 100).toFixed(1)}% avg confidence
        </div>
      </div>

      {/* Summary */}
      <div className="mb-4 p-3 bg-dark-700 rounded-lg">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-red-400 font-semibold">{explanations.impactSummary?.high || 0}</div>
            <div className="text-xs text-dark-400">High Impact</div>
          </div>
          <div>
            <div className="text-yellow-400 font-semibold">{explanations.impactSummary?.medium || 0}</div>
            <div className="text-xs text-dark-400">Medium Impact</div>
          </div>
          <div>
            <div className="text-blue-400 font-semibold">{explanations.impactSummary?.low || 0}</div>
            <div className="text-xs text-dark-400">Low Impact</div>
          </div>
        </div>
      </div>

      {/* Agent Explanations */}
      <div className="space-y-3">
        {explanations.agentExplanations.map((agentExp, agentIndex) => (
          <div key={agentIndex} className="border border-dark-600 rounded-lg">
            <button
              onClick={() => toggleAgent(agentExp.agentName)}
              className="w-full flex items-center justify-between p-4 hover:bg-dark-700 transition-colors duration-200"
            >
              <div className="flex items-center">
                {expandedAgents.has(agentExp.agentName) ? 
                  <ChevronDown size={16} className="text-dark-400 mr-2" /> : 
                  <ChevronRight size={16} className="text-dark-400 mr-2" />
                }
                <span className="font-medium text-white">{agentExp.agentDisplayName}</span>
                <span className="ml-2 px-2 py-1 bg-primary-500/20 text-primary-400 text-xs rounded-full">
                  {agentExp.explanationCount}
                </span>
              </div>
            </button>

            <AnimatePresence>
              {expandedAgents.has(agentExp.agentName) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 space-y-3">
                    {agentExp.explanations.map((explanation, expIndex) => {
                      const explanationId = `${agentExp.agentName}-${expIndex}`
                      const isExpanded = expandedExplanations.has(explanationId)
                      
                      return (
                        <div
                          key={expIndex}
                          className={`p-3 rounded-lg border ${getImpactColor(explanation.impact)}`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-2 flex-1">
                              {getImpactIcon(explanation.impact)}
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <span className="text-sm font-medium text-white">
                                    {explanation.typeDisplayName}
                                  </span>
                                  {explanation.field && (
                                    <span className="text-xs px-2 py-1 bg-dark-600 text-dark-300 rounded">
                                      {explanation.field}
                                    </span>
                                  )}
                                  {explanation.confidence && (
                                    <span className={`text-xs font-medium ${getConfidenceColor(explanation.confidence)}`}>
                                      {(explanation.confidence * 100).toFixed(0)}%
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm text-dark-200 mb-2">
                                  {explanation.explanation}
                                </p>
                                
                                {explanation.reasoning && explanation.reasoning.length > 0 && (
                                  <button
                                    onClick={() => toggleExplanation(explanationId)}
                                    className="text-xs text-primary-400 hover:text-primary-300 flex items-center"
                                  >
                                    {isExpanded ? 'Hide' : 'Show'} reasoning
                                    {isExpanded ? 
                                      <ChevronDown size={12} className="ml-1" /> : 
                                      <ChevronRight size={12} className="ml-1" />
                                    }
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          <AnimatePresence>
                            {isExpanded && explanation.reasoning && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                className="mt-3 pl-6 border-l-2 border-dark-600"
                              >
                                <div className="space-y-1">
                                  {explanation.reasoning.map((reason, reasonIndex) => (
                                    <div key={reasonIndex} className="text-xs text-dark-300 flex items-start">
                                      <span className="text-primary-400 mr-2">•</span>
                                      <span>{reason}</span>
                                    </div>
                                  ))}
                                </div>
                                
                                {/* Additional details */}
                                {(explanation.errorType || explanation.severity || explanation.decision) && (
                                  <div className="mt-2 pt-2 border-t border-dark-600">
                                    <div className="flex flex-wrap gap-2">
                                      {explanation.errorType && (
                                        <span className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded">
                                          {explanation.errorType.replace(/_/g, ' ')}
                                        </span>
                                      )}
                                      {explanation.severity && (
                                        <span className="text-xs px-2 py-1 bg-orange-500/20 text-orange-400 rounded">
                                          {explanation.severity}
                                        </span>
                                      )}
                                      {explanation.decision && (
                                        <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded">
                                          {explanation.decision.replace(/_/g, ' ')}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-dark-700 text-xs text-dark-400 text-center">
        AI explanations generated at {new Date(explanations.generatedAt).toLocaleString()}
      </div>
    </div>
  )
}

export default AIExplanationPanel