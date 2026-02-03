import React from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'

const ProblemSolution = () => {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Problem */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <AlertCircle size={32} className="text-red-500" />
              <h2 className="text-3xl font-bold text-slate-900">Problem</h2>
            </div>
            
            <div className="space-y-4 text-lg text-slate-700">
              <p className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></span>
                <span>Manual bill handling is slow and time-consuming</span>
              </p>
              <p className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></span>
                <span>Human data entry introduces frequent errors</span>
              </p>
              <p className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></span>
                <span>No systematic learning from corrections</span>
              </p>
              <p className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></span>
                <span>Limited business insights from bill data</span>
              </p>
            </div>
          </div>

          {/* Solution */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <CheckCircle size={32} className="text-green-500" />
              <h2 className="text-3xl font-bold text-slate-900">Solution</h2>
            </div>
            
            <div className="space-y-4 text-lg text-slate-700">
              <p className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></span>
                <span>OCR technology digitizes handwritten bills instantly</span>
              </p>
              <p className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></span>
                <span>Autonomous AI agents validate and correct errors</span>
              </p>
              <p className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></span>
                <span>System learns continuously from user corrections</span>
              </p>
              <p className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></span>
                <span>Generates intelligent business analytics automatically</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProblemSolution