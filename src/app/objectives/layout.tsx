import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Objectives — Stickee',
  description: 'Civic objectives that award free play points. Stickee does not tell you who to vote for.',
}

export default function ObjectivesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
