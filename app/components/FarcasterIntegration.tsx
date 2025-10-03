'use client'

import { useEffect, useState } from 'react'
import { MessageCircle, Users, Heart } from 'lucide-react'

interface FarcasterUser {
  fid?: number
  username?: string
  displayName?: string
}

export function FarcasterIntegration() {
  const [user, setUser] = useState<FarcasterUser | null>(null)
  const [isInFarcaster, setIsInFarcaster] = useState(false)

  useEffect(() => {
    // Detectar si estamos en Farcaster
    const checkFarcaster = () => {
      const userAgent = navigator.userAgent
      const isFarcasterApp = userAgent.includes('Farcaster') || 
                            window.location.hostname.includes('farcaster')
      
      setIsInFarcaster(isFarcasterApp)

      // Intentar obtener información del usuario de Farcaster
      if (window.farcaster) {
        setUser({
          fid: window.farcaster.user?.fid,
          username: window.farcaster.user?.username,
          displayName: window.farcaster.user?.displayName,
        })
      }
    }

    checkFarcaster()
  }, [])

  if (!isInFarcaster) {
    return null
  }

  return (
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
      <div className="flex items-center space-x-3 mb-4">
        <MessageCircle className="w-6 h-6" />
        <h3 className="text-xl font-bold">Farcaster Integration</h3>
      </div>

      {user ? (
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">{user.displayName}</p>
              <p className="text-sm opacity-80">@{user.username}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Heart className="w-4 h-4" />
              <span>FID: {user.fid}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center space-y-2">
          <p className="text-purple-100">
            Conectado desde Farcaster
          </p>
          <p className="text-sm text-purple-200">
            Usa las características nativas de Farcaster
          </p>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-white/20">
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
            Mini App
          </span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
            Base Network
          </span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
            Social Features
          </span>
        </div>
      </div>
    </div>
  )
}

// Extender el tipo Window para incluir Farcaster
declare global {
  interface Window {
    farcaster?: {
      user?: {
        fid: number
        username: string
        displayName: string
      }
    }
  }
}
