import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

const FuturisticHero = () => {
  return (
    <div className="relative min-h-screen bg-dark-900 flex items-center overflow-hidden">
      {/* Futuristic Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-purple-600/10 to-dark-900"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-primary-600/20 border border-primary-500/30 rounded-full mb-8">
          <Sparkles size={16} className="text-primary-400 mr-2" />
          <span className="text-primary-300 text-sm font-medium">Next-Generation AI Technology</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-tight">
          AI-Powered Intelligent
          <span className="block bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
            Bill Management Platform
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-dark-200 mb-12 max-w-4xl mx-auto leading-relaxed">
          Revolutionary Agentic AI automation that transforms handwritten bills into intelligent business insights 
          with autonomous validation, continuous learning, and predictive analytics.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            to="/register"
            className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold text-xl rounded-2xl transition-all duration-300 shadow-2xl hover:shadow-primary-500/25 group"
          >
            Get Started
            <ArrowRight size={24} className="ml-3 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link
            to="/login"
            className="inline-flex items-center px-10 py-5 bg-dark-700/50 hover:bg-dark-600/50 text-white font-bold text-xl rounded-2xl transition-all duration-300 border border-dark-600 backdrop-blur-sm group"
          >
            Launch Platform
            <ArrowRight size={24} className="ml-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default FuturisticHero