'use client'

import { useEffect, useState } from 'react'
import { formatUpdatedAgo } from '@/lib/market-freshness'

export function UpdatedAgo({ iso }: { iso: string | null }) {
  const [label, setLabel] = useState(() => formatUpdatedAgo(iso))

  useEffect(() => {
    setLabel(formatUpdatedAgo(iso))
    const timer = window.setInterval(() => setLabel(formatUpdatedAgo(iso)), 30000)
    return () => window.clearInterval(timer)
  }, [iso])

  return (
    <time dateTime={iso ?? undefined} suppressHydrationWarning>
      {label}
    </time>
  )
}
