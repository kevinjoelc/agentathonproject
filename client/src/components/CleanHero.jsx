import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'

const CleanHero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-dark-900 overflow-hidden">
      {/* Gradient Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-purple-600/10 to-dark-900"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          AI-Powered Intelligent
          <span className="block text-primary-400">Bill Management Platform</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-dark-300 mb-12 max-w-3xl mx-auto">
          Automating handwritten bills using smart AI agents
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            to="/login"
            className="inline-flex items-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-2xl hover:shadow-primary-500/25 group"
          >
            Launch Platform
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <button className="inline-flex items-center px-8 py-4 bg-dark-700/50 hover:bg-dark-600/50 text-white font-semibold rounded-xl transition-all duration-300 border border-dark-600 backdrop-blur-sm group">
            <Play size={20} className="mr-2 group-hover:scale-110 transition-transform" />
            View AI Workflow
          </button>
        </div>
      </div>
    </div>
  )
}

export default CleanHero