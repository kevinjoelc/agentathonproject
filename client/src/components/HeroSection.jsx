import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Brain, Zap } from 'lucide-react'

const HeroSection = ({ onGetStarted, onLaunchPlatform }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900/20"></div>
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-8"
        >
          <Sparkles size={16} className="text-primary-400" />
          <span className="text-primary-300 text-sm font-medium">Next-Generation AI Platform</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
        >
          AI-Powered Intelligent
          <br />
          <span className="bg-gradient-to-r from-primary-400 to-blue-400 bg-clip-text text-transparent">
            Bill Management
          </span>
          <br />
          Platform
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-dark-300 mb-12 max-w-4xl mx-auto leading-relaxed"
        >
          Transform handwritten bills into intelligent business insights with 
          <span className="text-primary-400 font-semibold"> 10 autonomous AI agents</span> that learn, 
          validate, and optimize your business operations automatically.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <button
            onClick={onGetStarted}
            className="group bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary-500/25 flex items-center space-x-2"
          >
            <span>Get Started Free</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={onLaunchPlatform}
            className="group bg-dark-700 hover:bg-dark-600 border border-dark-600 hover:border-primary-500/50 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center space-x-2"
          >
            <Brain size={20} className="text-primary-400" />
            <span>Launch Platform</span>
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">94.2%</div>
            <div className="text-dark-400">AI Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">10</div>
            <div className="text-dark-400">AI Agents</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">2.3s</div>
            <div className="text-dark-400">Processing Time</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection