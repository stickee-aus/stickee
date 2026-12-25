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

  it('uses SectionHeader and ArticleCard', () => {
    expect(source).toContain('<SectionHeader')
    expect(source).toContain('<ArticleCard')
  })
})

describe('Homepage typography uses the heading token', () => {
  const source = read('src/app/page.tsx')

  it('the hero headline is bound to the heading font', () => {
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

  it('Navbar/BottomNav-only .simple-* selectors are still present', () => {
    for (const selector of ['.simple-nav {', '.simple-brand {', '.simple-nav-link {', '.simple-bottom-nav {']) {
      expect(cssSource).toContain(selector)
    }
  })
})

describe('Public navigation terminology stays consistent with src/lib/navigation.ts', () => {
  it('uses the current primary labels', () => {
    expect(PRIMARY_NAV.map(item => item.label)).toEqual(['Home', 'Markets', 'Objectives', 'Your reps'])
  })
})
