import React from 'react'
import { TrendingUp, Clock, Target, Brain } from 'lucide-react'

const BusinessImpact = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: '87%',
      label: 'Reduced Manual Effort',
      description: 'Automation eliminates repetitive data entry tasks',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Clock,
      value: '2.3s',
      label: 'Faster Processing',
      description: 'Bills processed in seconds instead of minutes',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Target,
      value: '94%',
      label: 'Higher Accuracy',
      description: 'AI validation ensures data quality and consistency',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Brain,
      value: '10x',
      label: 'Smarter Decision Making',
      description: 'AI-powered insights drive better business decisions',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  return (
    <div className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Measurable Business Impact
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Real results that transform your business operations and drive growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <div 
                key={index}
                className="bg-dark-800 border border-dark-600 rounded-2xl p-8 text-center hover:border-primary-500/50 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 group"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${metric.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={32} className="text-white" />
                </div>
                
                <div className="text-4xl font-black text-white mb-2">{metric.value}</div>
                <h3 className="text-xl font-bold text-white mb-4">{metric.label}</h3>
                <p className="text-dark-300 leading-relaxed">{metric.description}</p>
                
                {/* Progress bar effect */}
                <div className="mt-6 w-full bg-dark-700 rounded-full h-2">
                  <div className={`bg-gradient-to-r ${metric.color} h-2 rounded-full transition-all duration-1000 group-hover:w-full`} style={{ width: '70%' }}></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default BusinessImpact