import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'

const BoldHero = () => {
  return (
    <div className="relative min-h-screen flex items-center bg-dark-900 overflow-hidden">
      {/* Subtle animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 via-dark-900 to-purple-600/5"></div>
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
        <div className="max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-none tracking-tight">
            Intelligent Bill
            <span className="block text-primary-400">Management</span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-dark-200 mb-12 font-light max-w-2xl">
            Autonomous AI agents transform handwritten bills into business intelligence
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              to="/login"
              className="inline-flex items-center px-10 py-5 bg-primary-600 hover:bg-primary-700 text-white font-bold text-xl rounded-2xl transition-all duration-300 shadow-2xl hover:shadow-primary-500/25 group"
            >
              Launch App
              <ArrowRight size={24} className="ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button className="inline-flex items-center px-10 py-5 bg-dark-700/50 hover:bg-dark-600/50 text-white font-bold text-xl rounded-2xl transition-all duration-300 border border-dark-600 backdrop-blur-sm group">
              <Play size={24} className="mr-3 group-hover:scale-110 transition-transform" />
              View Workflow
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BoldHero