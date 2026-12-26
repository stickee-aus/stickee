import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Forecasts — Stickee',
  robots: { index: false, follow: false },
}

export default function PredictionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
