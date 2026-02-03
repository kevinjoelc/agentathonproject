import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

const FuturisticCTA = () => {
  return (
    <div className="py-24 bg-gradient-to-br from-primary-600 via-purple-600 to-pink-600 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600/90 via-purple-600/90 to-pink-600/90"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
        <div className="inline-flex items-center px-6 py-3 bg-white/20 border border-white/30 rounded-full mb-8">
          <Sparkles size={20} className="text-white mr-2" />
          <span className="text-white font-medium">The Future is Here</span>
        </div>

        <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight">
          Experience the Future of
          <span className="block">AI Bill Management</span>
        </h2>
        
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join the revolution in intelligent automation and transform your business operations today.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            to="/register"
            className="inline-flex items-center px-12 py-6 bg-white text-primary-600 font-black text-xl rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl group"
          >
            Start Your Journey
            <ArrowRight size={24} className="ml-4 group-hover:translate-x-2 transition-transform" />
          </Link>
          
          <Link
            to="/login"
            className="inline-flex items-center px-12 py-6 bg-white/10 text-white font-bold text-xl rounded-2xl hover:bg-white/20 transition-all duration-300 border border-white/20 backdrop-blur-sm group"
          >
            Enter Platform
            <ArrowRight size={24} className="ml-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default FuturisticCTA