import type { Metadata } from 'next'
import { SimulatorClient } from './SimulatorClient'

export const metadata: Metadata = {
  title: 'Simulator · Stickee',
  robots: { index: false, follow: false },
}

export default function SimulatorPage() {
  return <SimulatorClient />
}
