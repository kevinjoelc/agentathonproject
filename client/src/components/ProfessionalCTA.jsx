import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const ProfessionalCTA = () => {
  return (
    <div className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
      <div className="max-w-4xl mx-auto px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Transform Your Bill Processing Today
        </h2>
        
        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
          Experience the power of AI-driven automation and intelligent business insights.
        </p>

        <Link
          to="/login"
          className="inline-flex items-center px-12 py-6 bg-white text-blue-600 font-bold text-xl rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl group"
        >
          Access Platform
          <ArrowRight size={24} className="ml-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  )
}

export default ProfessionalCTA