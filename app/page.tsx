'use client'

import { Providers } from './providers'
import { MiniApp } from './components/MiniApp'

export default function Home() {
  return (
    <Providers>
      <MiniApp />
    </Providers>
  )
}
