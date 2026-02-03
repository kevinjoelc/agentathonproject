import React, { useState } from 'react'

const TabbedInterface = ({ tabs, defaultTab = 0 }) => {
  const [activeTab, setActiveTab] = useState(defaultTab)

  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700">
      {/* Tab Headers */}
      <div className="border-b border-slate-700">
        <nav className="flex space-x-8 px-6">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === index
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center space-x-2">
                {tab.icon && <tab.icon size={16} />}
                <span>{tab.label}</span>
              </div>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        <div className="max-h-96 overflow-y-auto">
          {tabs[activeTab]?.content}
        </div>
      </div>
    </div>
  )
}

export default TabbedInterface