import React from 'react'
import { Upload, Eye, Brain, CheckCircle, Lightbulb, ArrowRight } from 'lucide-react'

const SimpleFlow = () => {
  const steps = [
    { icon: Upload, label: 'Upload' },
    { icon: Eye, label: 'OCR' },
    { icon: Brain, label: 'AI Agents' },
    { icon: CheckCircle, label: 'Verified Data' },
    { icon: Lightbulb, label: 'Intelligence' }
  ]

  return (
    <div className="py-32 bg-dark-900">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between space-y-12 lg:space-y-0">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <React.Fragment key={index}>
                <div className="flex flex-col items-center group">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                    <Icon size={36} className="text-white" />
                  </div>
                  <span className="text-xl font-bold text-white">{step.label}</span>
                </div>
                
                {index < steps.length - 1 && (
                  <ArrowRight size={32} className="text-primary-400 hidden lg:block opacity-60" />
                )}
              </React.Fragment>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default SimpleFlow