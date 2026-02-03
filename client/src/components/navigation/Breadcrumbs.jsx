import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

const Breadcrumbs = ({ location }) => {
  const pathMap = {
    '/dashboard': 'Dashboard',
    '/upload': 'Upload Bills',
    '/bills': 'Bills',
    '/analytics': 'Analytics',
    '/ai-insights': 'AI Insights',
    '/ai-agents': 'AI Operations',
    '/performance': 'Performance',
    '/queue': 'Processing Queue',
    '/settings': 'Settings'
  }

  const pathSegments = location.pathname.split('/').filter(Boolean)
  
  if (pathSegments.length === 0 || location.pathname === '/dashboard') {
    return null
  }

  const breadcrumbs = [
    { name: 'Dashboard', href: '/dashboard', icon: Home }
  ]

  let currentPath = ''
  pathSegments.forEach(segment => {
    currentPath += `/${segment}`
    if (pathMap[currentPath]) {
      breadcrumbs.push({
        name: pathMap[currentPath],
        href: currentPath
      })
    }
  })

  return (
    <nav className="bg-slate-800 border-b border-slate-700 px-6 py-3">
      <ol className="flex items-center space-x-2 text-sm">
        {breadcrumbs.map((breadcrumb, index) => (
          <li key={breadcrumb.href} className="flex items-center">
            {index > 0 && <ChevronRight size={16} className="text-slate-500 mx-2" />}
            {index === breadcrumbs.length - 1 ? (
              <span className="text-white font-medium flex items-center">
                {breadcrumb.icon && <breadcrumb.icon size={16} className="mr-2" />}
                {breadcrumb.name}
              </span>
            ) : (
              <Link
                to={breadcrumb.href}
                className="text-slate-400 hover:text-white transition-colors flex items-center"
              >
                {breadcrumb.icon && <breadcrumb.icon size={16} className="mr-2" />}
                {breadcrumb.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default Breadcrumbs