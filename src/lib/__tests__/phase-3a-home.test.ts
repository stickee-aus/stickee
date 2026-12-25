import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { PRIMARY_NAV } from '@/lib/navigation'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '../../..')

function read(relativePath: string) {
  return readFileSync(path.join(repoRoot, relativePath), 'utf8')
}

describe('Homepage uses shared primitives, not a page-scoped dialect', () => {
  const source = read('src/app/page.tsx')

  it('uses PageShell for its below-hero content', () => {
    expect(source).toContain("from '@/components/ui/page-shell'")
    expect(source).toContain('<PageShell>')
  })

  it('uses SectionHeader as the canonical section-heading equivalent', () => {
    expect(source).toContain("from '@/components/ui/section-header'")
    expect(source).toContain('<SectionHeader')
  })

  it('uses ArticleCard for its three doors', () => {
    expect(source).toContain("from '@/components/ui/article-card'")
    expect(source).toContain('<ArticleCard')
  })

  it('no longer imports any homepage-only mock data source removed by this batch', () => {
    expect(source).not.toContain('mock-civic-data')
    expect(source).not.toContain('mock-government-data')
  })
})

describe('Homepage typography uses the serif heading token', () => {
  const source = read('src/app/page.tsx')

  it('the hero headline is bound to the civic heading font, not the sans body font', () => {
    expect(source).toMatch(/font-heading[^"]*"[^>]*>\s*See who represents you/)
  })
})

describe('No homepage gradient classes, hover-lift transforms, or orange accent remain', () => {
  const pageSource = read('src/app/page.tsx')
  const cssSource = read('src/app/globals.css')

  it('page.tsx contains no gradient, transform, or off-palette orange', () => {
    expect(pageSource).not.toMatch(/linear-gradient|radial-gradient/)
    expect(pageSource).not.toMatch(/translateY|hover:scale|hover:-translate/)
    expect(pageSource).not.toContain('#d85f36')
  })

  it('Navbar/BottomNav-only .simple-* selectors are still present (not blindly deleted)', () => {
    for (const selector of ['.simple-nav {', '.simple-brand {', '.simple-nav-link {', '.simple-bottom-nav {']) {
      expect(cssSource).toContain(selector)
    }
  })
})

describe('No fabricated National Civic Score or empty prepared sections render', () => {
  const source = read('src/app/page.tsx')

  it('does not compute or render a composite national civic score', () => {
    expect(source).not.toContain('CIVIC_PILLARS')
    expect(source).not.toContain('nationalCivicScore')
  })

  it('does not show being-prepared empty states', () => {
    expect(source).not.toContain('Verified national indicators are being prepared.')
    expect(source).not.toContain('Verified government decisions are being prepared.')
  })
})

describe('Public navigation terminology stays consistent with src/lib/navigation.ts', () => {
  const source = read('src/app/page.tsx')

  it('uses the same Your reps/Issues/Elections labels PRIMARY_NAV uses', () => {
    const navLabels = PRIMARY_NAV.map(item => item.label)
    expect(navLabels).toEqual(['Home', 'Your reps', 'Issues', 'Elections'])
    expect(source).toContain("'Your reps'")
    expect(source).toContain("'Issues'")
    expect(source).toContain("'Elections'")
  })
})

describe('No pill-shaped homepage actions are introduced', () => {
  const source = read('src/app/page.tsx')

  it('contains no rounded-full or 999px radius on any homepage element', () => {
    expect(source).not.toMatch(/rounded-full/)
    expect(source).not.toMatch(/999px/)
  })
})
