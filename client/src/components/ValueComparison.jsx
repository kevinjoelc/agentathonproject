import React from 'react'
import { X, CheckCircle } from 'lucide-react'

const ValueComparison = () => {
  const comparisons = [
    {
      traditional: 'Manual data entry',
      ai: 'Automated OCR processing',
    },
    {
      traditional: 'Human error prone',
      ai: '94% AI accuracy with validation',
    },
    {
      traditional: 'No learning capability',
      ai: 'Continuous learning from corrections',
    },
    {
      traditional: 'Basic data storage',
      ai: 'Smart insights and predictions',
    },
    {
      traditional: 'No anomaly detection',
      ai: 'Advanced fraud detection',
    },
    {
      traditional: 'Time-consuming process',
      ai: 'Instant processing in seconds',
    }
  ]

  return (
    <div className="py-24 bg-dark-800">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Revolutionary Transformation
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            See how our AI platform completely transforms traditional bill management
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Traditional Systems */}
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center px-6 py-3 bg-red-500/20 border border-red-500/30 rounded-full">
                <X size={20} className="text-red-400 mr-2" />
                <span className="text-red-300 font-semibold">Traditional Manual Systems</span>
              </div>
            </div>
            
            {comparisons.map((item, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-dark-700/50 border border-red-500/20 rounded-xl">
                <X size={20} className="text-red-400 flex-shrink-0" />
                <span className="text-dark-300">{item.traditional}</span>
              </div>
            ))}
          </div>

          {/* AI Platform */}
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center px-6 py-3 bg-green-500/20 border border-green-500/30 rounded-full">
                <CheckCircle size={20} className="text-green-400 mr-2" />
                <span className="text-green-300 font-semibold">Your AI Platform</span>
              </div>
            </div>
            
            {comparisons.map((item, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-dark-700/50 border border-green-500/20 rounded-xl hover:border-green-500/40 transition-colors">
                <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                <span className="text-white font-medium">{item.ai}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ValueComparison