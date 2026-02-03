import React from 'react'
import { 
  Brain, 
  BookOpen, 
  BarChart3, 
  Package, 
  AlertTriangle, 
  Zap 
} from 'lucide-react'

const AICapabilities = () => {
  const capabilities = [
    {
      icon: Brain,
      title: 'Smart Validation',
      description: 'Automatically checks and corrects bill data'
    },
    {
      icon: BookOpen,
      title: 'Self-Learning OCR',
      description: 'Improves accuracy over time'
    },
    {
      icon: BarChart3,
      title: 'Business Insights',
      description: 'Generates smart analytics'
    },
    {
      icon: Package,
      title: 'Inventory Prediction',
      description: 'Forecasts stock needs'
    },
    {
      icon: AlertTriangle,
      title: 'Anomaly Detection',
      description: 'Flags unusual bills'
    },
    {
      icon: Zap,
      title: 'Workflow Automation',
      description: 'Minimizes manual review'
    }
  ]

  return (
    <div className="py-20 bg-dark-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon
            return (
              <div 
                key={index}
                className="bg-dark-700 border border-dark-600 rounded-2xl p-8 hover:border-primary-500/50 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-primary-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600/30 transition-colors">
                  <Icon size={28} className="text-primary-400" />
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{capability.title}</h3>
                <p className="text-dark-300">{capability.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default AICapabilities