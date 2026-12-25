'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  emptyPlayWallet,
  readPlayWallet,
  stakePlayPoints,
  type PlayWalletState,
} from '@/lib/play-wallet'

export function usePlayWallet() {
  const [state, setState] = useState<PlayWalletState>(emptyPlayWallet)
  const [hydrated, setHydrated] = useState(false)

  const refresh = useCallback(() => {
    setState(readPlayWallet())
    setHydrated(true)
  }, [])

  useEffect(() => {
    refresh()
    window.addEventListener('stickee:play-wallet', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('stickee:play-wallet', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [refresh])

  const stake = useCallback((input: {
    marketId: string
    question: string
    direction: 'yes' | 'no'
    amount: number
    probability: number
  }) => {
    const result = stakePlayPoints(input)
    if ('error' in result) return result
    setState(result)
    return result
  }, [])

  return { ...state, hydrated, refresh, stake }
}
