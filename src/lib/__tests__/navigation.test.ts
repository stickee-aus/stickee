import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { PRIMARY_NAV, MORE_NAV, SECONDARY_NAV, isPrimaryNavItemActive, activePrimaryNavId } from '@/lib/navigation'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '../../..')

function read(relativePath: string) {
  return readFileSync(path.join(repoRoot, relativePath), 'utf8')
}

describe('Primary navigation — five public slots', () => {
  it('has Home, Markets, Objectives, Your reps, in that order', () => {
    expect(PRIMARY_NAV.map(item => item.label)).toEqual([
      'Home', 'Markets', 'Objectives', 'Your reps',
    ])
  })

  it('points each item at the public route', () => {
    const hrefById = Object.fromEntries(PRIMARY_NAV.map(item => [item.id, item.href]))
    expect(hrefById.home).toBe('/')
    expect(hrefById.markets).toBe('/markets')
    expect(hrefById.objectives).toBe('/objectives')
    expect(hrefById.reps).toBe('/reps')
  })

  it('keeps Issues, Elections and secondary pages under More', () => {
    expect(MORE_NAV.map(item => item.label)).toEqual([
      'Issues',
      'Elections',
      'Parliament activity',
      'Contact your rep',
      'About & neutrality',
      'Donate',
      'Account',
    ])
    expect(SECONDARY_NAV.find(item => item.label === 'Support')?.href).toBe('/donate')
  })
})

describe('Active-state mapping', () => {
  const cases: [string, string | null][] = [
    ['/', 'home'],
    ['/markets', 'markets'],
    ['/predictions', 'markets'],
    ['/objectives', 'objectives'],
    ['/reps', 'reps'],
    ['/leaders', 'reps'],
    ['/mp/mp-labor-1', 'reps'],
    ['/issues', null],
    ['/elections', null],
    ['/parliament', null],
    ['/campaigns', null],
  ]

  for (const [pathname, expected] of cases) {
    it(`${pathname} → ${expected ?? 'no primary section'}`, () => {
      expect(activePrimaryNavId(pathname)).toBe(expected)
    })
  }

  it('never marks two different primary items active for the same pathname', () => {
    for (const pathname of cases.map(([p]) => p)) {
      const matches = PRIMARY_NAV.filter(item => isPrimaryNavItemActive(item, pathname))
      expect(matches.length).toBeLessThanOrEqual(1)
    }
  })
})

describe('Desktop, mobile and command palette share one navigation source', () => {
  it('Navbar imports the shared config instead of defining its own array', () => {
    const source = read('src/components/Navbar.tsx')
    expect(source).toContain("from '@/lib/navigation'")
    expect(source).toContain('MORE_NAV')
  })

  it('BottomNav imports the shared config instead of defining its own array', () => {
    const source = read('src/components/BottomNav.tsx')
    expect(source).toContain("from '@/lib/navigation'")
    expect(source).toContain('MORE_NAV')
  })

  it('CommandPalette sources its primary section entries from the shared config', () => {
    const source = read('src/components/CommandPalette.tsx')
    expect(source).toContain('PRIMARY_NAV.map')
    expect(source).toContain('MORE_NAV')
    expect(source).not.toContain("href: '/feed'")
    expect(source).not.toContain("href: '/leaderboard'")
  })
})
