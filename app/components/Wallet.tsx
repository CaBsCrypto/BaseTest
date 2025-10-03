'use client'

import { useAccount, useBalance } from 'wagmi'
import { formatEther } from 'viem'
import { Wallet, Coins, Activity } from 'lucide-react'

export function Wallet() {
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({
    address: address,
  })

  if (!isConnected) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-base-200">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-base-100 rounded-full flex items-center justify-center mx-auto">
            <Wallet className="w-8 h-8 text-base-500" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-base-900 mb-2">
              Conecta tu Wallet
            </h2>
            <p className="text-base-600">
              Conecta tu wallet para interactuar con la aplicación en Base
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-base-200">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-r from-base-500 to-base-600 rounded-lg flex items-center justify-center">
          <Wallet className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-xl font-semibold text-base-900">Mi Wallet</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-base-50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Coins className="w-4 h-4 text-base-500" />
            <span className="text-sm font-medium text-base-600">Balance</span>
          </div>
          <p className="text-2xl font-bold text-base-900">
            {balance ? parseFloat(formatEther(balance.value)).toFixed(4) : '0.0000'} ETH
          </p>
        </div>

        <div className="bg-base-50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="w-4 h-4 text-base-500" />
            <span className="text-sm font-medium text-base-600">Red</span>
          </div>
          <p className="text-lg font-semibold text-base-900">Base</p>
        </div>

        <div className="bg-base-50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Wallet className="w-4 h-4 text-base-500" />
            <span className="text-sm font-medium text-base-600">Dirección</span>
          </div>
          <p className="text-sm font-mono text-base-900 break-all">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </p>
        </div>
      </div>
    </div>
  )
}
