import React from 'react'
import { Brain, TrendingUp, Zap } from 'lucide-react'

const CoreValue = () => {
  const values = [
    {
      icon: Brain,
      title: 'Autonomous AI Agents',
      description: '10 intelligent agents process bills automatically'
    },
    {
      icon: TrendingUp,
      title: 'Smart Insights & Predictions',
      description: 'Business intelligence and inventory forecasting'
    },
    {
      icon: Zap,
      title: 'Fully Automated Processing',
      description: '94% accuracy with zero manual intervention'
    }
  ]

  return (
    <div className="py-32 bg-dark-800">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-primary-600/20 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-primary-600/30 transition-all duration-300">
                  <Icon size={40} className="text-primary-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-lg text-dark-300">{value.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CoreValue