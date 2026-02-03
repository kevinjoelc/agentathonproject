import React from 'react'
import { motion } from 'framer-motion'
import { X, Check, Clock, Brain, TrendingUp, Shield, Zap, Eye } from 'lucide-react'

const ComparisonSection = () => {
  const comparisons = [
    {
      feature: 'Processing Speed',
      traditional: 'Hours of manual work',
      ai: '2.3 seconds automated',
      icon: Clock
    },
    {
      feature: 'Accuracy Rate',
      traditional: '70-80% human error prone',
      ai: '94.2% AI-powered precision',
      icon: Eye
    },
    {
      feature: 'Learning Capability',
      traditional: 'No improvement over time',
      ai: 'Continuous learning & adaptation',
      icon: Brain
    },
    {
      feature: 'Business Insights',
      traditional: 'Basic reporting only',
      ai: 'Advanced analytics & predictions',
      icon: TrendingUp
    },
    {
      feature: 'Fraud Detection',
      traditional: 'Manual review required',
      ai: 'Real-time anomaly detection',
      icon: Shield
    },
    {
      feature: 'Scalability',
      traditional: 'Limited by human resources',
      ai: 'Infinite scalability',
      icon: Zap
    }
  ]

  return (
    <section className="py-20 bg-dark-800/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why Choose AI Over Traditional Methods?
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            See how our intelligent AI platform revolutionizes bill management compared to outdated manual processes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Traditional Systems */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-red-500/5 border border-red-500/20 rounded-xl p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
                <X size={24} className="text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Traditional Manual Systems</h3>
            </div>
            
            <div className="space-y-4">
              {comparisons.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <X size={16} className="text-red-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium">{item.feature}</div>
                    <div className="text-red-300 text-sm">{item.traditional}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-red-500/10 rounded-lg">
              <div className="text-red-300 text-sm">
                <strong>Result:</strong> Slow, error-prone, expensive, and limited scalability
              </div>
            </div>
          </motion.div>

          {/* AI Platform */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-green-500/5 border border-green-500/20 rounded-xl p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                <Check size={24} className="text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Your AI Platform</h3>
            </div>
            
            <div className="space-y-4">
              {comparisons.map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="flex items-start space-x-3">
                    <Check size={16} className="text-green-400 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <Icon size={14} className="text-primary-400" />
                        <div className="text-white font-medium">{item.feature}</div>
                      </div>
                      <div className="text-green-300 text-sm">{item.ai}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 p-4 bg-green-500/10 rounded-lg">
              <div className="text-green-300 text-sm">
                <strong>Result:</strong> Lightning-fast, highly accurate, cost-effective, and infinitely scalable
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-500/10 to-blue-500/10 border border-primary-500/20 rounded-xl p-8"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Transform Your Business Operations
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap size={24} className="text-primary-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">95%</div>
              <div className="text-dark-300 text-sm">Faster Processing</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp size={24} className="text-green-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">87%</div>
              <div className="text-dark-300 text-sm">Cost Reduction</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain size={24} className="text-blue-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">24%</div>
              <div className="text-dark-300 text-sm">Accuracy Improvement</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield size={24} className="text-purple-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-dark-300 text-sm">Fraud Detection</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ComparisonSection