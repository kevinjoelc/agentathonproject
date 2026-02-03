import React from 'react'
import { Upload, Eye, Brain, CheckCircle, Lightbulb, TrendingUp, ArrowRight } from 'lucide-react'

const AIWorkflowViz = () => {
  const steps = [
    { icon: Upload, label: 'Upload Bill', color: 'from-blue-500 to-blue-600' },
    { icon: Eye, label: 'OCR', color: 'from-green-500 to-green-600' },
    { icon: Brain, label: 'AI Agents', color: 'from-purple-500 to-purple-600' },
    { icon: CheckCircle, label: 'Validation', color: 'from-orange-500 to-orange-600' },
    { icon: Lightbulb, label: 'Insights', color: 'from-yellow-500 to-yellow-600' },
    { icon: TrendingUp, label: 'Predictions', color: 'from-pink-500 to-pink-600' }
  ]

  return (
    <div className="py-24 bg-dark-800">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Intelligent AI Workflow
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Watch how our advanced AI agents transform raw bill data into actionable business intelligence
          </p>
        </div>

        <div className="relative">
          {/* Connecting Lines */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500/50 to-purple-500/50 transform -translate-y-1/2 hidden lg:block"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="relative group">
                  <div className="flex flex-col items-center text-center">
                    <div className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 shadow-lg relative z-10`}>
                      <Icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-2">{step.label}</h3>
                    <div className="w-12 h-1 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full opacity-60"></div>
                  </div>
                  
                  {/* Arrow for mobile */}
                  {index < steps.length - 1 && (
                    <div className="flex justify-center mt-4 lg:hidden">
                      <ArrowRight size={24} className="text-primary-400" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIWorkflowViz