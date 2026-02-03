import React from 'react'
import { Brain, Github, Twitter, Linkedin, Mail } from 'lucide-react'

const ModernFooter = () => {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <Brain size={24} className="text-white" />
              </div>
              <span className="text-xl font-bold">AI Bill Manager</span>
            </div>
            <p className="text-slate-300 leading-relaxed max-w-md mb-6">
              Revolutionary AI-powered platform that transforms handwritten bills into intelligent business insights 
              with autonomous validation and predictive analytics.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">AI Agents</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Analytics</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Automation</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © 2024 AI Bill Manager. All rights reserved.
          </p>
          
          <p className="text-slate-400 text-sm mt-4 md:mt-0">
            Built with advanced AI technology for intelligent automation.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default ModernFooter