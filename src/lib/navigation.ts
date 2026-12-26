import type { LucideIcon } from 'lucide-react'
import { Home, LineChart, Target, Users } from 'lucide-react'

export type PrimaryNavId = 'home' | 'markets' | 'objectives' | 'reps'

export interface PrimaryNavItem {
  id: PrimaryNavId
  label: string
  href: string
  icon: LucideIcon
  activePrefixes: string[]
}

export const PRIMARY_NAV: PrimaryNavItem[] = [
  { id: 'home', label: 'Home', href: '/', icon: Home, activePrefixes: [] },
  { id: 'markets', label: 'Markets', href: '/markets', icon: LineChart, activePrefixes: ['/predictions'] },
  { id: 'objectives', label: 'Objectives', href: '/objectives', icon: Target, activePrefixes: [] },
  { id: 'reps', label: 'Your reps', href: '/reps', icon: Users, activePrefixes: ['/leaders', '/mp'] },
]

export function isPrimaryNavItemActive(item: PrimaryNavItem, pathname: string): boolean {
  if (item.href === '/') return pathname === '/'
  const prefixes = [item.href, ...item.activePrefixes]
  return prefixes.some(prefix => pathname === prefix || pathname.startsWith(`${prefix}/`))
}

export function activePrimaryNavId(pathname: string): PrimaryNavId | null {
  const match = PRIMARY_NAV.find(item => isPrimaryNavItemActive(item, pathname))
  return match?.id ?? null
}

export const MORE_NAV: { label: string; href: string }[] = [
  { label: 'Issues', href: '/issues' },
  { label: 'Elections', href: '/elections' },
  { label: 'Parliament activity', href: '/parliament' },
  { label: 'Contact your rep', href: '/campaigns' },
  { label: 'About & neutrality', href: '/about' },
  { label: 'Donate', href: '/donate' },
  { label: 'Account', href: '/profile' },
]

export const SECONDARY_NAV: { label: string; href: string }[] = [
  { label: 'Support', href: '/donate' },
]
