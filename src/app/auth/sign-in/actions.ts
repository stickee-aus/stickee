'use server'

import 'server-only'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { getTrustedSiteOrigin } from '@/lib/site-url'
import { getPostAuthRedirectPath, normalizeReturnPath } from '@/lib/admin-auth'
import { getEnabledAuthProviders } from '@/lib/auth-providers'
import type { SignInState, PasswordSignInState, OtpVerifyState } from './types'

// ─── Helpers ─────────────────────────────────────────────────────────────────

function createOtpClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    throw new Error('Supabase auth is not configured on the server.')
  }

  return createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function getRequestedPath(formData: FormData) {
  return normalizeReturnPath(
    String(formData.get('next') ?? formData.get('redirect') ?? ''),
    ''
  )
}

async function getRequestOrigin() {
  // Never trust the Origin / X-Forwarded-Host / Host headers here: they are
  // client-controlled. Use the configured site URL (see src/lib/site-url.ts).
  const headerStore = await headers()
  return getTrustedSiteOrigin(headerStore.get('host'))
}

// ─── Magic link ──────────────────────────────────────────────────────────────

export async function sendMagicLink(
  _prevState: SignInState,
  formData: FormData
): Promise<SignInState> {
  const email = String(formData.get('email') ?? '').trim()
  const ref = String(formData.get('ref') ?? '').trim()
  const next = getRequestedPath(formData)

  if (!email || !isValidEmail(email)) {
    return { email, error: 'Enter a valid email address.', sent: false }
  }

  try {
    const origin = await getRequestOrigin()
    if (!origin) {
      return { email, error: 'Unable to determine the sign-in origin.', sent: false }
    }

    const callbackUrl = new URL('/auth/callback', origin)
    if (ref) callbackUrl.searchParams.set('ref', ref)
    if (next) callbackUrl.searchParams.set('next', next)

    const supabase = createOtpClient()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: callbackUrl.toString(),
        shouldCreateUser: true,
      },
    })

    if (error) return { email, error: error.message, sent: false }

    return { email, error: null, sent: true }
  } catch (error) {
    return {
      email,
      error: error instanceof Error ? error.message : 'Unable to send magic link.',
      sent: false,
    }
  }
}

// ─── Password sign-in ────────────────────────────────────────────────────────

export async function signInWithPassword(
  _prevState: PasswordSignInState,
  formData: FormData
): Promise<PasswordSignInState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  const next = getRequestedPath(formData)

  if (!email || !isValidEmail(email)) {
    return { email, error: 'Enter a valid email address.' }
  }
  if (!password || password.length < 6) {
    return { email, error: 'Password must be at least 6 characters.' }
  }

  const supabase = await createServerSupabaseClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return { email, error: error.message }
  }

  redirect(await getPostAuthRedirectPath(supabase, next))
}

export async function verifyEmailCode(
  _prevState: OtpVerifyState,
  formData: FormData,
): Promise<OtpVerifyState> {
  const email = String(formData.get('email') ?? '').trim()
  const token = String(formData.get('token') ?? '').replace(/\D/g, '')
  const next = getRequestedPath(formData)

  if (!email || !isValidEmail(email)) {
    return { email, error: 'Enter a valid email address.' }
  }
  if (token.length !== 6) {
    return { email, error: 'Enter the 6-digit code from your email.' }
  }

  const supabase = await createServerSupabaseClient()
  const { error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: 'email',
  })

  if (error) return { email, error: error.message }

  redirect(await getPostAuthRedirectPath(supabase, next))
}

async function signInWithProvider(provider: 'google' | 'apple', formData?: FormData) {
  const enabled = await getEnabledAuthProviders()
  if (!enabled[provider]) {
    throw new Error(`${provider === 'google' ? 'Google' : 'Apple'} sign-in is not enabled.`)
  }

  const origin = await getRequestOrigin()
  if (!origin) throw new Error('Unable to determine origin for OAuth redirect.')

  const next = formData ? getRequestedPath(formData) : ''
  const callbackUrl = new URL('/auth/callback', origin)
  if (next) callbackUrl.searchParams.set('next', next)

  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: callbackUrl.toString(),
    },
  })

  if (error) throw new Error(error.message)
  if (!data?.url) throw new Error('Supabase did not return an OAuth URL.')

  redirect(data.url)
}

export async function signInWithGoogle(formData?: FormData) {
  return signInWithProvider('google', formData)
}

export async function signInWithApple(formData?: FormData) {
  return signInWithProvider('apple', formData)
}

// ─── Sign out ────────────────────────────────────────────────────────────────

export async function signOut() {
  const supabase = await createServerSupabaseClient()
  await supabase.auth.signOut()
  redirect('/')
}
