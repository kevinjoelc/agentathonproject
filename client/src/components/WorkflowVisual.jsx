import React from 'react'
import { Upload, Eye, Brain, CheckCircle, BarChart3, ArrowRight } from 'lucide-react'

const WorkflowVisual = () => {
  const steps = [
    { icon: Upload, label: 'Upload Bill' },
    { icon: Eye, label: 'OCR' },
    { icon: Brain, label: 'AI Agents' },
    { icon: CheckCircle, label: 'Verified Data' },
    { icon: BarChart3, label: 'Insights' }
  ]

  return (
    <div className="py-20 bg-dark-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <React.Fragment key={index}>
                <div className="flex flex-col items-center group">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Icon size={32} className="text-white" />
                  </div>
                  <span className="text-white font-semibold text-lg">{step.label}</span>
                </div>
                
                {index < steps.length - 1 && (
                  <ArrowRight size={28} className="text-primary-400 hidden lg:block" />
                )}
              </React.Fragment>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default WorkflowVisual