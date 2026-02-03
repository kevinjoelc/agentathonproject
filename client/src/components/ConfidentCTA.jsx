import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const ConfidentCTA = () => {
  return (
    <div className="py-32 bg-gradient-to-r from-primary-600 to-purple-600">
      <div className="max-w-4xl mx-auto px-8 text-center">
        <h2 className="text-5xl md:text-6xl font-black text-white mb-12">
          Ready for intelligent automation?
        </h2>

        <Link
          to="/login"
          className="inline-flex items-center px-12 py-6 bg-white text-primary-600 font-black text-2xl rounded-3xl hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl group"
        >
          Enter Platform
          <ArrowRight size={28} className="ml-4 group-hover:translate-x-2 transition-transform" />
        </Link>
      </div>
    </div>
  )
}

export default ConfidentCTA