import React from 'react'
import { X, CheckCircle } from 'lucide-react'

const UniqueValueComparison = () => {
  const comparisons = [
    {
      traditional: 'Manual data entry and processing',
      ai: 'Automated OCR with AI validation',
    },
    {
      traditional: 'High error rates and inconsistencies',
      ai: '94% accuracy with continuous improvement',
    },
    {
      traditional: 'No learning from past mistakes',
      ai: 'Self-learning system that improves over time',
    },
    {
      traditional: 'Basic data storage only',
      ai: 'Smart insights and predictive analytics',
    },
    {
      traditional: 'No fraud or anomaly detection',
      ai: 'Advanced anomaly and fraud detection',
    },
    {
      traditional: 'Time-consuming manual workflows',
      ai: 'Intelligent automation and instant processing',
    }
  ]

  return (
    <div className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Traditional vs AI-Powered Approach
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            See the dramatic difference between manual processes and intelligent automation
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Traditional Systems */}
            <div className="p-8 lg:p-12">
              <div className="text-center mb-8">
                <div className="inline-flex items-center px-6 py-3 bg-red-100 border border-red-200 rounded-full">
                  <X size={20} className="text-red-600 mr-2" />
                  <span className="text-red-700 font-semibold">Traditional Manual Systems</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {comparisons.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-red-50 border border-red-100 rounded-xl">
                    <X size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item.traditional}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Platform */}
            <div className="p-8 lg:p-12 bg-gradient-to-br from-blue-50 to-indigo-50">
              <div className="text-center mb-8">
                <div className="inline-flex items-center px-6 py-3 bg-green-100 border border-green-200 rounded-full">
                  <CheckCircle size={20} className="text-green-600 mr-2" />
                  <span className="text-green-700 font-semibold">AI-Powered Platform</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {comparisons.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-white border border-green-100 rounded-xl hover:shadow-md transition-shadow">
                    <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-900 font-medium">{item.ai}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UniqueValueComparison