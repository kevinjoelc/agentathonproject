import React from 'react'

const SystemOverview = () => {
  const steps = [
    {
      number: '01',
      title: 'Bill Digitization',
      description: 'Handwritten bills are processed using advanced OCR technology to extract text and numerical data with high accuracy.'
    },
    {
      number: '02',
      title: 'AI Validation',
      description: 'Multiple AI agents automatically validate extracted data, detect calculation errors, and flag inconsistencies for review.'
    },
    {
      number: '03',
      title: 'Continuous Learning',
      description: 'The system learns from user corrections and feedback, continuously improving accuracy and reducing manual intervention.'
    },
    {
      number: '04',
      title: 'Secure Storage',
      description: 'Validated bill data is securely stored in a structured database with full audit trails and version control.'
    },
    {
      number: '05',
      title: 'Business Intelligence',
      description: 'Advanced analytics generate insights, predictions, and reports to support data-driven business decisions.'
    }
  ]

  return (
    <div className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Intelligent System Overview
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A comprehensive AI-driven workflow that transforms manual bill processing 
            into an automated, intelligent business system.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start space-x-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-lg flex-shrink-0">
                {step.number}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-lg text-slate-700 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SystemOverview