'use client'

import { ConnectButton } from '@coinbase/onchainkit'
import { Wallet } from './Wallet'
import { BaseFeatures } from './BaseFeatures'
import { Header } from './Header'
import { FarcasterIntegration } from './FarcasterIntegration'
import { BaseAppIntegration } from './BaseAppIntegration'

export function MiniApp() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-50 to-base-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Hero Section */}
          <section className="text-center space-y-4 fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-base-900">
              Base Mini App
            </h1>
            <p className="text-xl text-base-600 max-w-2xl mx-auto">
              Una aplicación móvil construida en Base, lista para deploy en Farcaster y Base.app
            </p>
            
            <div className="flex justify-center pt-4">
              <ConnectButton />
            </div>
          </section>

          {/* Wallet Section */}
          <section className="fade-in">
            <Wallet />
          </section>

          {/* Farcaster Integration */}
          <section className="fade-in">
            <FarcasterIntegration />
          </section>

          {/* Base.app Integration */}
          <section className="fade-in">
            <BaseAppIntegration />
          </section>

          {/* Features Section */}
          <section className="fade-in">
            <BaseFeatures />
          </section>
        </div>
      </main>
    </div>
  )
}
