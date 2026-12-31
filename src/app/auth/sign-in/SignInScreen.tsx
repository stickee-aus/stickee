'use client'

import { useActionState, useState } from 'react'
import Link from 'next/link'
import {
  sendMagicLink,
  signInWithApple,
  signInWithGoogle,
  signInWithPassword,
  verifyEmailCode,
} from './actions'
import {
  initialOtpVerifyState,
  initialPasswordSignInState,
  initialSignInState,
} from './types'

const buttonClass =
  'flex min-h-12 w-full items-center justify-center border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:opacity-50'

const primaryButtonClass =
  'flex min-h-12 w-full items-center justify-center bg-foreground px-4 text-sm font-medium text-background transition-colors hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:opacity-50'

const inputClass =
  'min-h-12 w-full border border-border bg-background px-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground'

export function SignInScreen({
  google,
  apple,
  next,
}: {
  google: boolean
  apple: boolean
  next: string
}) {
  const [mode, setMode] = useState<'choose' | 'email' | 'code' | 'password'>('choose')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')

  const [otpState, otpAction, otpPending] = useActionState(sendMagicLink, initialSignInState)
  const [verifyState, verifyAction, verifyPending] = useActionState(verifyEmailCode, initialOtpVerifyState)
  const [passwordState, passwordAction, passwordPending] = useActionState(
    signInWithPassword,
    initialPasswordSignInState,
  )

  const codeSent = otpState.sent || mode === 'code'

  return (
    <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] w-full max-w-sm flex-col justify-center px-6 py-12">
      <p className="text-micro-label text-center">Account</p>
      <h1 className="text-page-title mt-3 text-center">
        Follow your MPs, votes and elections
      </h1>

      {mode === 'choose' && (
        <div className="mt-8 space-y-3">
          {google && (
            <form action={signInWithGoogle}>
              <input type="hidden" name="next" value={next} />
              <button type="submit" className={primaryButtonClass}>
                Continue with Google
              </button>
            </form>
          )}
          {apple && (
            <form action={signInWithApple}>
              <input type="hidden" name="next" value={next} />
              <button type="submit" className={google ? buttonClass : primaryButtonClass}>
                Continue with Apple
              </button>
            </form>
          )}
          <button
            type="button"
            className={google || apple ? buttonClass : primaryButtonClass}
            onClick={() => setMode('email')}
          >
            Continue with Email
          </button>
        </div>
      )}

      {mode === 'email' && !codeSent && (
        <form action={otpAction} className="mt-8 space-y-3">
          <label className="block text-sm text-foreground" htmlFor="auth-email">
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={event => setEmail(event.target.value)}
            className={inputClass}
          />
          <input type="hidden" name="next" value={next} />
          {otpState.error && <p className="text-sm text-foreground" role="alert">{otpState.error}</p>}
          <button type="submit" disabled={otpPending} className={primaryButtonClass}>
            {otpPending ? 'Sending code…' : 'Email me a code'}
          </button>
          <button type="button" className="text-sm text-muted-foreground underline" onClick={() => setMode('choose')}>
            Back
          </button>
        </form>
      )}

      {codeSent && mode !== 'password' && (
        <form action={verifyAction} className="mt-8 space-y-3">
          <p className="text-sm text-muted-foreground">
            Enter the 6-digit code sent to {otpState.email || email}.
          </p>
          <label className="block text-sm text-foreground" htmlFor="auth-code">
            One-time code
          </label>
          <input
            id="auth-code"
            name="token"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]*"
            maxLength={6}
            required
            value={code}
            onChange={event => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
            onPaste={event => {
              const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
              if (!pasted) return
              event.preventDefault()
              setCode(pasted)
            }}
            className={inputClass}
          />
          <input type="hidden" name="email" value={otpState.email || email} />
          <input type="hidden" name="next" value={next} />
          {verifyState.error && <p className="text-sm text-foreground" role="alert">{verifyState.error}</p>}
          <button type="submit" disabled={verifyPending} className={primaryButtonClass}>
            {verifyPending ? 'Checking code…' : 'Continue'}
          </button>
        </form>
      )}

      {mode === 'password' && (
        <form action={passwordAction} className="mt-8 space-y-3">
          <label className="block text-sm text-foreground" htmlFor="password-email">
            Email
          </label>
          <input
            id="password-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={event => setEmail(event.target.value)}
            className={inputClass}
          />
          <label className="block text-sm text-foreground" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            autoComplete="current-password"
            required
            minLength={6}
            className={inputClass}
          />
          <input type="hidden" name="next" value={next} />
          {passwordState.error && <p className="text-sm text-foreground" role="alert">{passwordState.error}</p>}
          <button type="submit" disabled={passwordPending} className={primaryButtonClass}>
            {passwordPending ? 'Signing in…' : 'Log in'}
          </button>
          <Link href="/auth/forgot-password" className="block text-sm text-muted-foreground underline">
            Forgot password?
          </Link>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <button type="button" className="text-foreground underline" onClick={() => setMode('email')}>
          Log in
        </button>
      </p>
      <p className="mt-3 text-center text-sm">
        <button type="button" className="text-muted-foreground underline" onClick={() => setMode('password')}>
          Use password instead
        </button>
      </p>
      <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
        By continuing you agree to the{' '}
        <Link href="/about" className="underline">
          Stickee terms
        </Link>
        .
      </p>
    </div>
  )
}
