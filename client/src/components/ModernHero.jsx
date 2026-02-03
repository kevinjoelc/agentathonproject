import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Brain, Zap, Target } from 'lucide-react'
import '../styles/ai-animations.css'

const ModernHero = () => {
  return (
    <div className="relative min-h-screen hero-gradient flex items-center overflow-hidden">
      {/* AI Matrix Rain Effect */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-20 bg-gradient-to-b from-blue-400 to-transparent ai-matrix-rain"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`
            }}
          />
        ))}
      </div>

      {/* Floating AI Particles */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-600 rounded-full blur-3xl ai-float"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-purple-600 rounded-full blur-2xl ai-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-indigo-600 rounded-full blur-3xl ai-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Neural Network Pattern */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full animate-spin" style={{ animationDuration: '20s' }} viewBox="0 0 1000 1000">
          <defs>
            <pattern id="neural" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="2" fill="currentColor" className="animate-ping" />
              <line x1="50" y1="50" x2="100" y2="25" stroke="currentColor" strokeWidth="0.5" className="animate-pulse delay-300" />
              <line x1="50" y1="50" x2="100" y2="75" stroke="currentColor" strokeWidth="0.5" className="animate-pulse delay-600" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#neural)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div>
          <div className="inline-flex items-center px-4 py-2 bg-slate-800 border border-slate-700 rounded-full mb-8">
            <Brain size={16} className="text-blue-400 mr-2" />
            <span className="text-blue-300 text-sm font-medium">Advanced AI Technology</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight fade-in-section">
            AI-Powered Intelligent
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Bill Management Platform</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-2xl fade-in-section stagger-1">
            An intelligent platform that transforms handwritten bills into smart digital business records 
            using autonomous AI agents.
          </p>

          <Link
            to="/login"
            className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-xl rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl soft-glow-hover group fade-in-section stagger-2"
          >
            Enter Platform
            <ArrowRight size={24} className="ml-4 group-hover:translate-x-3 group-hover:scale-110 transition-all duration-300" />
          </Link>
        </div>

        {/* AI Visual */}
        <div className="relative">
          <div className="bg-slate-800 border border-slate-700 rounded-3xl shadow-2xl p-8 fade-in-section stagger-3">
            {/* AI Dashboard Mockup */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">AI Processing Pipeline</h3>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full ai-neural-pulse"></div>
                  <div className="w-3 h-3 bg-blue-500 rounded-full ai-neural-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <div className="w-3 h-3 bg-purple-500 rounded-full ai-neural-pulse" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-slate-700 rounded-xl">
                  <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
                    <Brain size={20} className="text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white">OCR Confidence: 94.2%</div>
                    <div className="w-full bg-slate-600 rounded-full h-2 mt-1">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-slate-700 rounded-xl">
                  <div className="w-10 h-10 bg-green-900 rounded-lg flex items-center justify-center">
                    <Zap size={20} className="text-green-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white">AI Validation: Complete</div>
                    <div className="w-full bg-slate-600 rounded-full h-2 mt-1">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-slate-700 rounded-xl">
                  <div className="w-10 h-10 bg-purple-900 rounded-lg flex items-center justify-center">
                    <Target size={20} className="text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white">Business Insights: Generated</div>
                    <div className="w-full bg-slate-600 rounded-full h-2 mt-1">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModernHero