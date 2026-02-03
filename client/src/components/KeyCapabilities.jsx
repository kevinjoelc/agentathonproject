import React from 'react'
import { 
  Brain, 
  BookOpen, 
  Workflow, 
  BarChart3, 
  Package, 
  Shield 
} from 'lucide-react'

const KeyCapabilities = () => {
  const capabilities = [
    {
      icon: Brain,
      title: 'Autonomous AI Validation',
      description: 'Multiple AI agents work together to validate and correct bill data automatically.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: BookOpen,
      title: 'Self-Learning OCR Improvement',
      description: 'OCR accuracy improves continuously through machine learning and user feedback.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Workflow,
      title: 'Workflow Automation',
      description: 'Intelligent routing minimizes manual review while maintaining quality standards.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: BarChart3,
      title: 'Business Intelligence & Analytics',
      description: 'Generate comprehensive insights, trends, and performance metrics automatically.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Package,
      title: 'Inventory Forecasting',
      description: 'Predict inventory needs and identify purchasing patterns from historical data.',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: Shield,
      title: 'Anomaly Detection',
      description: 'Automatically identify unusual patterns, potential fraud, and data inconsistencies.',
      color: 'from-pink-500 to-pink-600'
    }
  ]

  return (
    <div className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-4xl font-bold text-white mb-6 animate-pulse">
            Intelligent <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent animate-bounce">Capabilities</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Advanced AI-powered features that transform bill processing into intelligent business automation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon
            return (
              <div 
                key={index}
                className="group p-8 bg-black border border-gray-800 rounded-2xl hover:bg-gray-900 hover:border-gray-700 hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-4 hover:scale-105 gentle-hover fade-in-section"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${capability.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-125 group-hover:rotate-12 group-hover:shadow-lg transition-all duration-700 animate-pulse ai-glow icon-float`}>
                  <Icon size={28} className="text-white ai-brain-wave" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{capability.title}</h3>
                <p className="text-gray-400 leading-relaxed">{capability.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default KeyCapabilities