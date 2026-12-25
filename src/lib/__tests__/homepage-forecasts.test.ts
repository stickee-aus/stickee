import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '../../..')

function read(relativePath: string) {
  return readFileSync(path.join(repoRoot, relativePath), 'utf8')
}

describe('Home page — postcode first, no forecasts or empty prepared sections', () => {
  const source = read('src/app/page.tsx')

  it('asks for a postcode up front', () => {
    expect(source).toContain('PostcodeForm')
    expect(source).toContain('Enter your postcode')
  })

  it('states that Stickee does not tell you who to vote for', () => {
    expect(source).toContain('Stickee doesn&rsquo;t tell you who to vote for.')
  })

  it('offers Your reps, Issues, and Elections as the three doors', () => {
    expect(source).toContain("title: 'Your reps'")
    expect(source).toContain("title: 'Issues'")
    expect(source).toContain("title: 'Elections'")
    expect(source).toContain("href: '/reps'")
    expect(source).toContain("href: '/issues'")
    expect(source).toContain("href: '/elections'")
  })

  it('does not render Forecasts, Simulator, or empty being-prepared sections', () => {
    expect(source).not.toContain('Forecasts')
    expect(source).not.toContain('/predictions')
    expect(source).not.toContain('/simulator')
    expect(source).not.toContain('being prepared')
    expect(source).not.toContain('getLiveBillMarkets')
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
    expect(source).not.toContain('Make a prediction')
    expect(source).not.toContain('Choose your first loop')
  })
})
