import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (rel: string) => readFileSync(path.join(process.cwd(), rel), 'utf8')

describe('combined sign-in screen', () => {
  it('uses one short headline and keeps password login behind a secondary link', () => {
    const screen = read('src/app/auth/sign-in/SignInScreen.tsx')
    expect(screen).toContain('Follow your MPs, votes and elections')
    expect(screen).toContain('Continue with Email')
    expect(screen).toContain('Use password instead')
    expect(screen).toContain('autoComplete="one-time-code"')
    expect(screen).toContain('min-h-12')
    expect(screen).not.toContain('Create a password')
    expect(screen).not.toContain('/onboarding')
  })

  it('sends sign-up to the combined screen and does not force onboarding', () => {
    expect(read('src/app/auth/sign-up/page.tsx')).toContain('/auth/sign-in')
    expect(read('src/app/auth/sign-up/actions.ts')).not.toContain('/onboarding')
    expect(read('src/app/auth/sign-in/actions.ts')).toContain('verifyOtp')
    expect(read('src/app/auth/sign-in/actions.ts')).toContain("signInWithProvider('apple'")
  })

  it('shows social buttons only from provider settings or the public flag fallback', () => {
    const source = read('src/lib/auth-providers.ts')
    expect(source).toContain('/auth/v1/settings')
    expect(source).toContain('NEXT_PUBLIC_AUTH_GOOGLE')
    expect(source).toContain('NEXT_PUBLIC_AUTH_APPLE')
  })
})
