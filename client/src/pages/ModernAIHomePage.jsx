import React from 'react'
import ModernHero from '../components/ModernHero'
import IntelligentSystemOverview from '../components/IntelligentSystemOverview'
import KeyCapabilities from '../components/KeyCapabilities'
import BusinessImpactAnalytics from '../components/BusinessImpactAnalytics'
import ModernFinalCTA from '../components/ModernFinalCTA'
import ModernFooter from '../components/ModernFooter'

const ModernAIHomePage = () => {
  return (
    <div className="min-h-screen">
      <ModernHero />
      <IntelligentSystemOverview />
      <KeyCapabilities />
      <BusinessImpactAnalytics />
      <ModernFinalCTA />
      <ModernFooter />
    </div>
  )
}

export default ModernAIHomePage