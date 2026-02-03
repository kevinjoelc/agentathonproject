import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const FinalCTA = () => {
  return (
    <div className="py-20 bg-gradient-to-r from-primary-600 to-purple-600">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
          Experience intelligent bill automation.
        </h2>

        <Link
          to="/login"
          className="inline-flex items-center px-10 py-5 bg-white text-primary-600 font-bold text-lg rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl group"
        >
          Get Started Now
          <ArrowRight size={24} className="ml-3 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  )
}

export default FinalCTA