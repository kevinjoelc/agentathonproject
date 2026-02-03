import React from 'react'
import { 
  Brain, 
  AlertTriangle, 
  BookOpen, 
  Workflow, 
  BarChart3, 
  Package, 
  Shield 
} from 'lucide-react'

const AIAgentsShowcase = () => {
  const agents = [
    {
      icon: Brain,
      name: 'Confidence Intelligence Agent',
      description: 'Analyzes OCR confidence levels and assigns reliability scores to extracted data fields.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: AlertTriangle,
      name: 'Error Reasoning & Correction Agent',
      description: 'Detects calculation errors, validates totals, and suggests intelligent corrections.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: BookOpen,
      name: 'Continuous Learning Agent',
      description: 'Learns from user corrections and improves system accuracy over time.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Workflow,
      name: 'Workflow Optimization Agent',
      description: 'Makes intelligent routing decisions to minimize manual review requirements.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: BarChart3,
      name: 'Business Intelligence Agent',
      description: 'Generates insights, trends analysis, and comprehensive business reports.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Package,
      name: 'Inventory Prediction Agent',
      description: 'Forecasts inventory needs and identifies purchasing patterns from bill data.',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: Shield,
      name: 'Anomaly Detection Agent',
      description: 'Identifies unusual patterns, potential fraud, and data inconsistencies.',
      color: 'from-pink-500 to-pink-600'
    }
  ]

  return (
    <div className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Advanced AI Agents
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Seven specialized AI agents work in harmony to deliver unmatched intelligence and automation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent, index) => {
            const Icon = agent.icon
            return (
              <div 
                key={index}
                className="bg-dark-800 border border-dark-600 rounded-2xl p-8 hover:border-primary-500/50 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${agent.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-white font-bold text-xl mb-4">{agent.name}</h3>
                <p className="text-dark-300 leading-relaxed">{agent.description}</p>
                
                {/* Subtle glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default AIAgentsShowcase