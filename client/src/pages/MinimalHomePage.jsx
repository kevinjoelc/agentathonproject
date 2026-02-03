import React from 'react'
import MinimalHero from '../components/MinimalHero'
import CompactCapabilities from '../components/CompactCapabilities'
import SimpleWorkflow from '../components/SimpleWorkflow'
import FinalCTA from '../components/FinalCTA'

const MinimalHomePage = () => {
  return (
    <div className="min-h-screen bg-dark-900">
      <MinimalHero />
      <CompactCapabilities />
      <SimpleWorkflow />
      <FinalCTA />
    </div>
  )
}

export default MinimalHomePage