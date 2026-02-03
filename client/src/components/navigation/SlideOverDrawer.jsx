import React from 'react'
import { X } from 'lucide-react'

const SlideOverDrawer = ({ open, onClose, content }) => {
  if (!open || !content) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose} />
        
        <section className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
          <div className="w-screen max-w-md transform transition-transform duration-300 ease-in-out">
            <div className="h-full flex flex-col bg-white shadow-xl overflow-y-auto">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">{content.title}</h2>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 px-6 py-6 overflow-y-auto">
                {content.content}
              </div>
              
              {content.actions && (
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                  <div className="flex justify-end space-x-3">
                    {content.actions}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default SlideOverDrawer