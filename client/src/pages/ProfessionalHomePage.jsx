import React from 'react'
import CleanHero from '../components/CleanHero'
import AICapabilities from '../components/AICapabilities'
import WorkflowVisual from '../components/WorkflowVisual'
import FinalCTA from '../components/FinalCTA'

const ProfessionalHomePage = () => {
  return (
    <div className="min-h-screen bg-dark-900">
      <CleanHero />
      <AICapabilities />
      <WorkflowVisual />
      <FinalCTA />
    </div>
  )
}

export default ProfessionalHomePage