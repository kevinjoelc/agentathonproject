import React from 'react'
import BoldHero from '../components/BoldHero'
import CoreValue from '../components/CoreValue'
import SimpleFlow from '../components/SimpleFlow'
import ConfidentCTA from '../components/ConfidentCTA'

const DeveloperHomePage = () => {
  return (
    <div className="min-h-screen bg-dark-900">
      <BoldHero />
      <CoreValue />
      <SimpleFlow />
      <ConfidentCTA />
    </div>
  )
}

export default DeveloperHomePage