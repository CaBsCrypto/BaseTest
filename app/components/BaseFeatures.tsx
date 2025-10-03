'use client'

import { Zap, Globe, Users, Rocket } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Sub-cent Payments',
    description: 'Realiza pagos globales con costos sub-centavo y confirmaciones sub-segundo',
  },
  {
    icon: Globe,
    title: 'Global Economy',
    description: 'Construye servicios financieros globales con la infraestructura de Base',
  },
  {
    icon: Users,
    title: 'Creator Economy',
    description: 'Monetiza tu trabajo con herramientas de creator economy integradas',
  },
  {
    icon: Rocket,
    title: 'Mini App Ready',
    description: 'Optimizada para Farcaster y Base.app con distribución integrada',
  },
]

export function BaseFeatures() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-base-900">
          Características de Base
        </h2>
        <p className="text-base-600 max-w-2xl mx-auto">
          Aprovecha las mejores características de Base para construir tu aplicación
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm border border-base-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-base-500 to-base-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-base-900">
                    {feature.title}
                  </h3>
                  <p className="text-base-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-gradient-to-r from-base-500 to-base-600 rounded-2xl p-6 text-white">
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold">
            ¿Listo para construir?
          </h3>
          <p className="text-base-100 max-w-2xl mx-auto">
            Esta Mini App está lista para deploy en Farcaster y Base.app. 
            Conecta tu wallet y comienza a explorar las posibilidades de Base.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
              Farcaster Compatible
            </span>
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
              Base.app Ready
            </span>
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
              Mobile Optimized
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
