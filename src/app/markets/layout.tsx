import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Markets — Stickee',
  description: 'Free-points Australian political forecasts. No real money.',
}

export default function MarketsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
