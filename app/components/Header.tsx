'use client'

import { Base } from 'lucide-react'

export function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-base-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-base-500 to-base-600 rounded-lg flex items-center justify-center">
              <Base className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-base-900">Base Mini App</h1>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-base-600">
            <span className="px-3 py-1 bg-base-100 rounded-full">
              Ready for Farcaster
            </span>
            <span className="px-3 py-1 bg-base-100 rounded-full">
              Base.app Compatible
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
