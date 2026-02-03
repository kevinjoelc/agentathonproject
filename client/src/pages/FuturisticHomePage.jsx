import React from 'react'
import FuturisticHero from '../components/FuturisticHero'
import AIWorkflowViz from '../components/AIWorkflowViz'
import AIAgentsShowcase from '../components/AIAgentsShowcase'
import ValueComparison from '../components/ValueComparison'
import BusinessImpact from '../components/BusinessImpact'
import FuturisticCTA from '../components/FuturisticCTA'
import ProfessionalFooter from '../components/ProfessionalFooter'

const FuturisticHomePage = () => {
  return (
    <div className="min-h-screen bg-dark-900">
      <FuturisticHero />
      <AIWorkflowViz />
      <AIAgentsShowcase />
      <ValueComparison />
      <BusinessImpact />
      <FuturisticCTA />
      <ProfessionalFooter />
    </div>
  )
}

export default FuturisticHomePage