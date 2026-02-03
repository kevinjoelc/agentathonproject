import React from 'react'
import { Upload, Eye, Brain, BarChart3, ArrowRight } from 'lucide-react'

const SimpleWorkflow = () => {
  const steps = [
    {
      icon: Upload,
      title: 'Upload',
      description: 'Drop bill image'
    },
    {
      icon: Eye,
      title: 'OCR',
      description: 'Extract text data'
    },
    {
      icon: Brain,
      title: 'AI Agents',
      description: 'Validate & process'
    },
    {
      icon: BarChart3,
      title: 'Insights',
      description: 'Business analytics'
    }
  ]

  return (
    <div className="py-20 bg-dark-900">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            Simple. Intelligent. Instant.
          </h2>
          <p className="text-dark-300">
            From handwritten bill to business insights in seconds
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <React.Fragment key={index}>
                <div className="flex flex-col items-center text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                  <p className="text-dark-400 text-sm">{step.description}</p>
                </div>
                
                {index < steps.length - 1 && (
                  <ArrowRight size={24} className="text-primary-400 hidden md:block" />
                )}
              </React.Fragment>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default SimpleWorkflow