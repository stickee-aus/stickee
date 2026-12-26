import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Impact — Stickee',
  robots: { index: false, follow: false },
}

export default function ImpactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
