import React from 'react'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

const MeaningfulProblemSolution = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Solving Real Business Challenges
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Traditional bill processing creates bottlenecks. Our AI platform eliminates them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Problem */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <AlertCircle size={24} className="text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">The Problem</h3>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-6 bg-red-50 border border-red-100 rounded-2xl">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Manual Processing is Slow</h4>
                  <p className="text-slate-700">Hours spent manually entering bill data reduces productivity and delays business decisions.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-6 bg-red-50 border border-red-100 rounded-2xl">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Human Errors are Costly</h4>
                  <p className="text-slate-700">Data entry mistakes lead to incorrect inventory, financial discrepancies, and poor business insights.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-6 bg-red-50 border border-red-100 rounded-2xl">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">No Learning or Intelligence</h4>
                  <p className="text-slate-700">Traditional systems don't improve over time or provide predictive business intelligence.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Solution */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle2 size={24} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Our Solution</h3>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-6 bg-green-50 border border-green-100 rounded-2xl">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Instant OCR Processing</h4>
                  <p className="text-slate-700">Advanced OCR technology digitizes handwritten bills in seconds with 94% accuracy.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-6 bg-green-50 border border-green-100 rounded-2xl">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Autonomous AI Validation</h4>
                  <p className="text-slate-700">Multiple AI agents automatically validate, correct errors, and ensure data accuracy.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-6 bg-green-50 border border-green-100 rounded-2xl">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-2">Continuous Learning & Intelligence</h4>
                  <p className="text-slate-700">System learns from corrections and generates predictive business insights automatically.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MeaningfulProblemSolution