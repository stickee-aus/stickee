import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '../../..')

function read(relativePath: string) {
  return readFileSync(path.join(repoRoot, relativePath), 'utf8')
}

describe('Home page — postcode, objectives, and civic doors', () => {
  const source = read('src/app/page.tsx')

  it('asks for a postcode up front', () => {
    expect(source).toContain('PostcodeForm')
    expect(source).toContain('Enter your postcode')
  })

  it('states that Stickee does not tell you who to vote for', () => {
    expect(source).toContain('Stickee doesn&rsquo;t tell you who to vote for.')
  })

  it('features objectives progress and Markets, Issues, and Elections', () => {
    expect(source).toContain('ObjectivesProgressCard')
    expect(source).toContain("href: '/markets'")
    expect(source).toContain("href: '/issues'")
    expect(source).toContain("href: '/elections'")
  })

  it('does not render Simulator or empty being-prepared sections', () => {
    expect(source).not.toContain('/simulator')
    expect(source).not.toContain('being prepared')
  })
})

describe('First-visit interruptions', () => {
  it('does not mount the daily bonus or push-permission banners', () => {
    const layout = read('src/app/layout.tsx')
    expect(layout).not.toContain('DailyBonusBanner')
    expect(layout).not.toContain('PushPermissionBanner')
  })

  it('onboarding is a single skippable postcode step', () => {
    const source = read('src/components/OnboardingModal.tsx')
    expect(source).toContain('Enter your postcode')
    expect(source).toContain('Skip')
  })
})

describe('Markets and Objectives public pages', () => {
  it('labels Markets as free points only', () => {
    const source = read('src/app/markets/page.tsx')
    expect(source).toContain('Free Points Only — No Real Money')
    expect(source).toContain('Predict Yes')
    expect(source).toContain('Predict No')
  })

  it('lists the requested civic objectives', () => {
    const source = read('src/lib/objectives.ts')
    expect(source).toContain('Find your electorate and federal MP')
    expect(source).toContain('Make your first play-points prediction')
    expect(source).toContain('Draft a message to your representative')
  })
})
