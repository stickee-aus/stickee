import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Your reps — Stickee',
  description: 'Find who represents you and browse the people elected to the Australian Parliament.',
}

export default function RepsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
