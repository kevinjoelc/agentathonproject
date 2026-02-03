import React from 'react'
import { 
  Brain, 
  Zap, 
  Shield, 
  TrendingUp,
  Eye,
  Target
} from 'lucide-react'

const CompactCapabilities = () => {
  const capabilities = [
    {
      icon: Brain,
      title: 'Intelligent OCR',
      description: 'Advanced text recognition with 94% accuracy'
    },
    {
      icon: Zap,
      title: 'Instant Processing',
      description: 'Bills processed in under 3 seconds'
    },
    {
      icon: Shield,
      title: 'Error Detection',
      description: 'Automatic validation and correction'
    },
    {
      icon: TrendingUp,
      title: 'Smart Learning',
      description: 'AI improves from every correction'
    },
    {
      icon: Eye,
      title: 'Anomaly Detection',
      description: 'Identifies unusual patterns and fraud'
    },
    {
      icon: Target,
      title: 'Business Intelligence',
      description: 'Actionable insights and forecasting'
    }
  ]

  return (
    <div className="py-20 bg-dark-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            Powered by Advanced AI
          </h2>
          <p className="text-dark-300 max-w-2xl mx-auto">
            10 specialized AI agents work together to deliver unmatched accuracy and intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon
            return (
              <div 
                key={index}
                className="bg-dark-700 border border-dark-600 rounded-xl p-6 hover:border-primary-500/50 transition-all duration-200 group"
              >
                <div className="w-12 h-12 bg-primary-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-600/30 transition-colors">
                  <Icon size={24} className="text-primary-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{capability.title}</h3>
                <p className="text-dark-300 text-sm">{capability.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CompactCapabilities