import React from 'react'
import { ArrowRight, Brain } from 'lucide-react'
import { Link } from 'react-router-dom'

const MinimalHero = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 min-h-screen flex items-center">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-purple-600/10"></div>
      
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-6">
            <Brain size={40} className="text-white" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            AI Bill Management
            <span className="block text-primary-400">Reimagined</span>
          </h1>
          
          <p className="text-xl text-dark-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Transform handwritten bills into structured data with 10 intelligent AI agents. 
            94% accuracy, instant processing, zero manual work.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/login"
            className="inline-flex items-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl group"
          >
            Get Started
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link
            to="/register"
            className="inline-flex items-center px-8 py-4 bg-dark-700 hover:bg-dark-600 text-white font-semibold rounded-xl transition-all duration-200 border border-dark-600"
          >
            Create Account
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">94%</div>
            <div className="text-sm text-dark-400">AI Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">2.3s</div>
            <div className="text-sm text-dark-400">Processing</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">10</div>
            <div className="text-sm text-dark-400">AI Agents</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MinimalHero