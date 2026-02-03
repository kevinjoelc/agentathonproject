import React from 'react'
import StrongHero from '../components/StrongHero'
import ProblemSolution from '../components/ProblemSolution'
import SystemOverview from '../components/SystemOverview'
import KeyCapabilities from '../components/KeyCapabilities'
import ProfessionalCTA from '../components/ProfessionalCTA'

const ContentHomePage = () => {
  return (
    <div className="min-h-screen">
      <StrongHero />
      <ProblemSolution />
      <SystemOverview />
      <KeyCapabilities />
      <ProfessionalCTA />
    </div>
  )
}

export default ContentHomePage