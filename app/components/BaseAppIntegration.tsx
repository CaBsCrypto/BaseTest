'use client'

import { useEffect, useState } from 'react'
import { ExternalLink, Zap, Users, TrendingUp } from 'lucide-react'

interface BaseAppStats {
  users?: number
  transactions?: number
  volume?: string
}

export function BaseAppIntegration() {
  const [stats, setStats] = useState<BaseAppStats | null>(null)
  const [isInBaseApp, setIsInBaseApp] = useState(false)

  useEffect(() => {
    // Detectar si estamos en Base.app
    const checkBaseApp = () => {
      const isBaseApp = window.location.hostname.includes('base.app') ||
                       window.location.hostname.includes('base.org')
      
      setIsInBaseApp(isBaseApp)

      // Simular estadísticas de Base.app
      if (isBaseApp) {
        setStats({
          users: 1250000,
          transactions: 45000000,
          volume: '$2.5B',
        })
      }
    }

    checkBaseApp()
  }, [])

  if (!isInBaseApp) {
    return null
  }

  return (
    <div className="bg-gradient-to-r from-base-500 to-base-600 rounded-2xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Zap className="w-6 h-6" />
          <h3 className="text-xl font-bold">Base.app Integration</h3>
        </div>
        <ExternalLink className="w-5 h-5 opacity-80" />
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="w-4 h-4" />
              <span className="text-sm opacity-80">Usuarios</span>
            </div>
            <p className="text-2xl font-bold">
              {stats.users?.toLocaleString()}
            </p>
          </div>

          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm opacity-80">Transacciones</span>
            </div>
            <p className="text-2xl font-bold">
              {stats.transactions?.toLocaleString()}
            </p>
          </div>

          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="w-4 h-4" />
              <span className="text-sm opacity-80">Volumen</span>
            </div>
            <p className="text-2xl font-bold">
              {stats.volume}
            </p>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <p className="text-base-100">
          Tu aplicación está optimizada para Base.app
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
            Base Ecosystem
          </span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
            High Performance
          </span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
            Global Distribution
          </span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/20">
        <div className="flex items-center justify-between">
          <span className="text-sm opacity-80">
            Powered by Base Infrastructure
          </span>
          <div className="flex items-center space-x-1 text-sm">
            <span>⚡</span>
            <span>Sub-second</span>
          </div>
        </div>
      </div>
    </div>
  )
}
