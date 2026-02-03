import React from 'react'
import { Upload, Eye, Brain, BookOpen, Database, BarChart3 } from 'lucide-react'

const IntelligentSystemOverview = () => {
  const steps = [
    {
      icon: Upload,
      title: 'Bill Capture',
      description: 'Handwritten bills are captured or uploaded through the platform interface.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Eye,
      title: 'OCR Processing',
      description: 'Advanced OCR technology converts handwritten text into structured digital data.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Brain,
      title: 'AI Validation',
      description: 'Multiple AI agents validate data accuracy and automatically correct errors.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: BookOpen,
      title: 'Continuous Learning',
      description: 'The system learns from user corrections to improve future accuracy.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Database,
      title: 'Secure Storage',
      description: 'Verified data is stored securely with full audit trails and version control.',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: BarChart3,
      title: 'Smart Analytics',
      description: 'Business intelligence and predictive analytics are generated automatically.',
      color: 'from-pink-500 to-pink-600'
    }
  ]

  return (
    <div className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-6">
            Intelligent System <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Architecture</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A comprehensive AI-driven workflow that transforms manual processes into intelligent automation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* System Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="flex items-start space-x-6 p-6 bg-slate-800 border border-slate-700 rounded-2xl hover:bg-slate-750 hover:border-slate-600 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 group">
                  <div className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center flex-shrink-0 transform group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* AI Pipeline Illustration */}
          <div className="relative">
            <div className="bg-slate-800 border border-slate-700 rounded-3xl shadow-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6 text-center">AI Processing Pipeline</h3>
              
              {/* Pipeline Flow */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center">
                    <Upload size={20} className="text-blue-400" />
                  </div>
                  <div className="flex-1 h-2 bg-slate-600 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="w-12 h-12 bg-green-900 rounded-lg flex items-center justify-center">
                    <Eye size={20} className="text-green-400" />
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-900 rounded-lg flex items-center justify-center">
                    <Brain size={20} className="text-purple-400" />
                  </div>
                  <div className="flex-1 h-2 bg-slate-600 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-orange-500 rounded-full animate-pulse delay-500"></div>
                  </div>
                  <div className="w-12 h-12 bg-orange-900 rounded-lg flex items-center justify-center">
                    <BookOpen size={20} className="text-orange-400" />
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-indigo-900 rounded-lg flex items-center justify-center">
                    <Database size={20} className="text-indigo-400" />
                  </div>
                  <div className="flex-1 h-2 bg-slate-600 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full animate-pulse delay-1000"></div>
                  </div>
                  <div className="w-12 h-12 bg-pink-900 rounded-lg flex items-center justify-center">
                    <BarChart3 size={20} className="text-pink-400" />
                  </div>
                </div>
              </div>
              
              {/* Status Indicators */}
              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">94%</div>
                  <div className="text-sm text-gray-400">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">2.3s</div>
                  <div className="text-sm text-gray-400">Processing</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">10</div>
                  <div className="text-sm text-gray-400">AI Agents</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IntelligentSystemOverview