import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

const ModernFinalCTA = () => {
  return (
    <div className="py-24 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-gray-900/95 to-black/95"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 2px, transparent 2px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
        <div className="inline-flex items-center px-6 py-3 bg-white/10 border border-white/20 rounded-full mb-8">
          <Sparkles size={20} className="text-white mr-2" />
          <span className="text-white font-medium">Ready to Transform Your Business?</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
          Experience Intelligent
          <span className="block">Bill Management Today</span>
        </h2>
        
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join businesses already using AI to automate their operations and unlock intelligent insights.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            to="/register"
            className="inline-flex items-center px-12 py-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-xl rounded-2xl hover:from-blue-700 hover:to-purple-700 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-3xl group"
          >
            Get Started Free
            <ArrowRight size={24} className="ml-4 group-hover:translate-x-2 transition-transform" />
          </Link>
          
          <Link
            to="/login"
            className="inline-flex items-center px-12 py-6 bg-white/10 text-white font-bold text-xl rounded-2xl hover:bg-white/20 hover:scale-105 transition-all duration-300 border border-white/20 backdrop-blur-sm group"
          >
            Access Platform
            <ArrowRight size={24} className="ml-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="mt-8 text-white/70 text-sm">
          No setup required • Instant processing • Enterprise-grade security
        </div>
      </div>
    </div>
  )
}

export default ModernFinalCTA