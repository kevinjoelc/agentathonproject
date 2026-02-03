import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const StrongHero = () => {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto px-8 py-20">
        <div className="max-w-4xl">
          <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 leading-tight">
            AI-Powered Bill Management Platform
          </h1>
          
          <p className="text-2xl md:text-3xl text-slate-700 mb-12 leading-relaxed font-light max-w-4xl">
            An AI-powered platform that converts handwritten bills into intelligent digital business records 
            with autonomous validation, learning, and analytics.
          </p>

          <Link
            to="/login"
            className="inline-flex items-center px-12 py-6 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl group"
          >
            Enter Platform
            <ArrowRight size={24} className="ml-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default StrongHero