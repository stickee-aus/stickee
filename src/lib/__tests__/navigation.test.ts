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

describe('Primary navigation — four public items, in order', () => {
  it('has exactly Home, Your reps, Issues, Elections, in that order', () => {
    expect(PRIMARY_NAV.map(item => item.label)).toEqual([
      'Home', 'Your reps', 'Issues', 'Elections',
    ])
  })

  it('points each item at the public route', () => {
    const hrefById = Object.fromEntries(PRIMARY_NAV.map(item => [item.id, item.href]))
    expect(hrefById.home).toBe('/')
    expect(hrefById.reps).toBe('/reps')
    expect(hrefById.issues).toBe('/issues')
    expect(hrefById.elections).toBe('/elections')
  })

  it('keeps secondary pages under More, not in the primary four', () => {
    expect(MORE_NAV.map(item => item.label)).toEqual([
      'Parliament activity',
      'Contact your rep',
      'About & neutrality',
      'Donate / Support',
      'Account',
    ])
    expect(PRIMARY_NAV.some(item => item.label === 'Forecasts')).toBe(false)
    expect(SECONDARY_NAV.find(item => item.label === 'Support')?.href).toBe('/donate')
  })
})

describe('Active-state mapping', () => {
  const cases: [string, string | null][] = [
    ['/', 'home'],
    ['/issues', 'issues'],
    ['/issue/housing-affordability', 'issues'],
    ['/reps', 'reps'],
    ['/leaders', 'reps'],
    ['/mp/mp-labor-1', 'reps'],
    ['/elections', 'elections'],
    ['/parliament', null],
    ['/campaigns', null],
    ['/profile', null],
    ['/predictions', null],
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
    expect(source).not.toMatch(/const PRIMARY_NAV\s*=\s*\[/)
  })

  it('BottomNav imports the shared config instead of defining its own array', () => {
    const source = read('src/components/BottomNav.tsx')
    expect(source).toContain("from '@/lib/navigation'")
    expect(source).toContain('MORE_NAV')
  })

  it('CommandPalette sources its primary section entries from the shared config', () => {
    const source = read('src/components/CommandPalette.tsx')
    expect(source).toContain("from '@/lib/navigation'")
    expect(source).toContain('PRIMARY_NAV.map')
    expect(source).toContain('MORE_NAV')
    expect(source).not.toContain("href: '/feed'")
    expect(source).not.toContain("href: '/leaderboard'")
    expect(source).not.toContain("href: '/predictions'")
  })
})

describe('Public page titles use the current terminology', () => {
  it('/reps is publicly titled Your reps', () => {
    const source = read('src/app/reps/layout.tsx')
    expect(source).toContain('Your reps — Stickee')
  })

  it('/elections is publicly titled Elections', () => {
    const source = read('src/app/elections/page.tsx')
    expect(source).toContain('Elections — Stickee')
    expect(source).toContain('https://check.aec.gov.au/')
    expect(source).toContain('https://www.aec.gov.au/Voting/How_to_vote/')
    expect(source).toContain('https://electorate.aec.gov.au/')
    expect(source).toContain('not affiliated with the Australian Electoral Commission')
  })
})
