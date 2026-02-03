import React from 'react'
import { TrendingUp, Clock, Target, Brain, BarChart3, PieChart } from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'

const BusinessImpactAnalytics = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: '87%',
      label: 'Reduced Manual Effort',
      description: 'Automation eliminates repetitive tasks',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Clock,
      value: '2.3s',
      label: 'Faster Processing',
      description: 'Bills processed in seconds, not minutes',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Target,
      value: '94%',
      label: 'Higher Accuracy',
      description: 'AI validation ensures data quality',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Brain,
      value: '10x',
      label: 'Smarter Decisions',
      description: 'AI insights drive better outcomes',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  return (
    <div className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-4xl font-bold text-white mb-6">
            Measurable Business <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Impact</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real metrics that demonstrate the transformative power of AI automation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {metrics.map((metric, index) => {
              const Icon = metric.icon
              return (
                <div 
                  key={index}
                  className="p-8 bg-gray-900 border border-gray-800 rounded-2xl text-center hover:bg-gray-850 hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-4 hover:scale-110 group gentle-hover fade-in-section metric-counter"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${metric.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-125 group-hover:rotate-12 group-hover:shadow-xl transition-all duration-700 animate-bounce ai-glow icon-float`}>
                    <Icon size={28} className="text-white ai-brain-wave" />
                  </div>
                  
                  <AnimatedCounter 
                    value={metric.value} 
                    className="text-3xl font-black text-white mb-2" 
                  />
                  <h3 className="text-lg font-bold text-white mb-3">{metric.label}</h3>
                  <p className="text-gray-400">{metric.description}</p>
                </div>
              )
            })}
          </div>

          {/* Analytics Dashboard Visual */}
          <div className="relative">
            <div className="bg-gray-900 border border-gray-800 rounded-3xl shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-white">Business Analytics Dashboard</h3>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full ai-neural-pulse"></div>
                  <div className="w-3 h-3 bg-blue-500 rounded-full ai-neural-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <div className="w-3 h-3 bg-purple-500 rounded-full ai-neural-pulse" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>
              
              {/* Chart Visualization */}
              <div className="space-y-6">
                <div className="bg-black border border-gray-800 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <BarChart3 size={16} className="text-blue-400" />
                      <span className="text-sm font-medium text-white">Processing Efficiency</span>
                    </div>
                    <span className="text-sm text-green-400 font-medium">↑ 87%</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Manual</span>
                      <span className="text-white">13%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <div className="bg-red-400 h-2 rounded-full" style={{ width: '13%' }}></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">AI Automated</span>
                      <span className="text-white">87%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-black border border-gray-800 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <PieChart size={16} className="text-purple-400" />
                      <span className="text-sm font-medium text-white">Accuracy Metrics</span>
                    </div>
                    <span className="text-sm text-blue-400 font-medium">94.2%</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-green-400">94%</div>
                      <div className="text-xs text-gray-500">OCR</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-400">96%</div>
                      <div className="text-xs text-gray-500">Validation</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-purple-400">92%</div>
                      <div className="text-xs text-gray-500">Learning</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BusinessImpactAnalytics