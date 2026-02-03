import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Brain, ArrowRight, Mail, Github, Twitter } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import AIWorkflowVisualization from '../components/AIWorkflowVisualization'
import AIAgentsShowcase from '../components/AIAgentsShowcase'
import ComparisonSection from '../components/ComparisonSection'

const LandingPage = () => {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate('/login')
  }

  const handleLaunchPlatform = () => {
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-lg border-b border-dark-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <Brain size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white">AI Bill Manager</span>
            </div>
            
            <div className="flex items-center space-x-6">
              <button
                onClick={handleLaunchPlatform}
                className="text-dark-300 hover:text-white transition-colors"
              >
                Platform
              </button>
              <button
                onClick={handleGetStarted}
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <HeroSection 
        onGetStarted={handleGetStarted}
        onLaunchPlatform={handleLaunchPlatform}
      />

      {/* AI Workflow */}
      <AIWorkflowVisualization />

      {/* AI Agents Showcase */}
      <AIAgentsShowcase />

      {/* Comparison Section */}
      <ComparisonSection />

      {/* Business Impact */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Measurable Business Impact
            </h2>
            <p className="text-xl text-dark-300 max-w-3xl mx-auto">
              See the real-world results our AI platform delivers to businesses like yours
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { metric: '95%', label: 'Reduced Manual Effort', color: 'text-green-400' },
              { metric: '3x', label: 'Faster Processing', color: 'text-blue-400' },
              { metric: '94.2%', label: 'Higher Accuracy', color: 'text-purple-400' },
              { metric: '87%', label: 'Smarter Decisions', color: 'text-orange-400' }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-dark-800 border border-dark-600 rounded-xl p-8 text-center hover:border-primary-500/50 transition-colors"
              >
                <div className={`text-4xl font-bold ${item.color} mb-4`}>{item.metric}</div>
                <div className="text-dark-300">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600/10 to-blue-600/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Experience the Future of AI Bill Management
            </h2>
            <p className="text-xl text-dark-300 mb-8 max-w-2xl mx-auto">
              Join the revolution in intelligent business automation. Transform your operations with AI that learns, adapts, and delivers results.
            </p>
            <button
              onClick={handleGetStarted}
              className="group bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-10 py-4 rounded-lg font-semibold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary-500/25 flex items-center space-x-3 mx-auto"
            >
              <span>Start Your AI Journey</span>
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-800 border-t border-dark-700 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <Brain size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white">AI Bill Manager</span>
            </div>
            
            <div className="flex items-center space-x-6">
              <button className="text-dark-400 hover:text-white transition-colors">
                <Mail size={20} />
              </button>
              <button className="text-dark-400 hover:text-white transition-colors">
                <Github size={20} />
              </button>
              <button className="text-dark-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </button>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-dark-700 text-center">
            <p className="text-dark-400">
              © 2024 AI Bill Manager. Powered by next-generation artificial intelligence.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage