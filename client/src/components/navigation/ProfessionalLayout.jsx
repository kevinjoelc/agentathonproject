import React, { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import ProfessionalSidebar from './ProfessionalSidebar'
import ProfessionalHeader from './ProfessionalHeader'
import SlideOverDrawer from './SlideOverDrawer'
import Breadcrumbs from './Breadcrumbs'

const ProfessionalLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerContent, setDrawerContent] = useState(null)
  const location = useLocation()

  const openDrawer = (content) => {
    setDrawerContent(content)
    setDrawerOpen(true)
  }

  const closeDrawer = () => {
    setDrawerOpen(false)
    setDrawerContent(null)
  }

  return (
    <div className="h-screen flex overflow-hidden bg-slate-900">
      {/* Fixed Sidebar */}
      <ProfessionalSidebar 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Fixed Header */}
        <ProfessionalHeader 
          setSidebarOpen={setSidebarOpen}
          openDrawer={openDrawer}
        />

        {/* Breadcrumbs */}
        <Breadcrumbs location={location} />

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto bg-slate-900 focus:outline-none">
          <div className="py-6">
            <Outlet context={{ openDrawer, closeDrawer }} />
          </div>
        </main>
      </div>

      {/* Slide-over Drawer */}
      <SlideOverDrawer 
        open={drawerOpen}
        onClose={closeDrawer}
        content={drawerContent}
      />
    </div>
  )
}

export default ProfessionalLayout