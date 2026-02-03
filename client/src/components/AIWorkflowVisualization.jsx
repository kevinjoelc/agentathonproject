import React from 'react'
import { motion } from 'framer-motion'
import { Upload, Eye, Brain, CheckCircle, BarChart3, TrendingUp, ArrowRight } from 'lucide-react'

const AIWorkflowVisualization = () => {
  const workflowSteps = [
    {
      icon: Upload,
      title: 'Upload Bill',
      description: 'Drag & drop handwritten bills',
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10'
    },
    {
      icon: Eye,
      title: 'OCR Analysis',
      description: 'Advanced text recognition',
      color: 'text-green-400',
      bgColor: 'bg-green-400/10'
    },
    {
      icon: Brain,
      title: 'AI Agents',
      description: '10 intelligent agents process',
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10'
    },
    {
      icon: CheckCircle,
      title: 'Validation',
      description: 'Smart error detection & correction',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-400/10'
    },
    {
      icon: BarChart3,
      title: 'Insights',
      description: 'Business intelligence generated',
      color: 'text-orange-400',
      bgColor: 'bg-orange-400/10'
    },
    {
      icon: TrendingUp,
      title: 'Predictions',
      description: 'Future trends & forecasting',
      color: 'text-pink-400',
      bgColor: 'bg-pink-400/10'
    }
  ]

  return (
    <section className="py-20 bg-dark-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Intelligent AI Workflow
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Watch how our autonomous AI agents transform your handwritten bills into actionable business intelligence
          </p>
        </motion.div>

        <div className="relative">
          {/* Workflow Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-dark-700 border border-dark-600 rounded-xl p-6 text-center hover:border-primary-500/50 transition-all duration-300 group">
                    <div className={`w-16 h-16 ${step.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon size={24} className={step.color} />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-dark-400">{step.description}</p>
                  </div>

                  {/* Arrow */}
                  {index < workflowSteps.length - 1 && (
                    <div className="hidden xl:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <ArrowRight size={20} className="text-primary-400" />
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>

          {/* Animated Flow Line */}
          <div className="hidden xl:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500/20 via-primary-500/50 to-primary-500/20 transform -translate-y-1/2 -z-10">
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-primary-500 to-transparent w-32"
              animate={{ x: ['0%', '500%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </div>

        {/* Processing Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-dark-700 border border-dark-600 rounded-xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-400 mb-2">2.3s</div>
              <div className="text-dark-300">Average Processing</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">94.2%</div>
              <div className="text-dark-300">AI Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-2">87%</div>
              <div className="text-dark-300">Automation Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400 mb-2">10</div>
              <div className="text-dark-300">AI Agents Working</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AIWorkflowVisualization