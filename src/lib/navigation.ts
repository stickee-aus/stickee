import type { LucideIcon } from 'lucide-react'
import { Home, Users, FileText, Vote } from 'lucide-react'

// Canonical primary navigation: Home, Your reps, Issues, Elections.
// Secondary pages live under MORE_NAV so Navbar, BottomNav and CommandPalette
// stay in agreement.

export type PrimaryNavId = 'home' | 'reps' | 'issues' | 'elections'

export interface PrimaryNavItem {
  id: PrimaryNavId
  label: string
  href: string
  icon: LucideIcon
  activePrefixes: string[]
}

export const PRIMARY_NAV: PrimaryNavItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/',
    icon: Home,
    activePrefixes: [],
  },
  {
    id: 'reps',
    label: 'Your reps',
    href: '/reps',
    icon: Users,
    activePrefixes: ['/leaders', '/mp'],
  },
  {
    id: 'issues',
    label: 'Issues',
    href: '/issues',
    icon: FileText,
    activePrefixes: ['/issue'],
  },
  {
    id: 'elections',
    label: 'Elections',
    href: '/elections',
    icon: Vote,
    activePrefixes: [],
  },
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
  { label: 'Parliament activity', href: '/parliament' },
  { label: 'Contact your rep', href: '/campaigns' },
  { label: 'About & neutrality', href: '/about' },
  { label: 'Donate / Support', href: '/donate' },
  { label: 'Account', href: '/profile' },
]

export const SECONDARY_NAV: { label: string; href: string }[] = [
  { label: 'Support', href: '/donate' },
]
