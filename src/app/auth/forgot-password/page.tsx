'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { sendPasswordReset } from './actions'
import { initialForgotPasswordState } from './types'

export default function ForgotPasswordPage() {
  const [state, action, pending] = useActionState(sendPasswordReset, initialForgotPasswordState)

  if (state.sent) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-4.5rem)] w-full max-w-md flex-col justify-center px-(--layout-gutter) py-16">
        <CheckCircle2 className="h-7 w-7 text-[var(--status-positive)]" />
        <h1 className="text-page-title mt-6">Check your email</h1>
        <p className="text-lead mt-3 text-muted-foreground">
          We sent a password reset link to <span className="text-foreground">{state.email}</span>.
        </p>
        <Link href="/auth/sign-in" className="mt-8 text-sm underline">
          Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4.5rem)] w-full max-w-md flex-col justify-center px-(--layout-gutter) py-16">
      <p className="text-micro-label">Account</p>
      <h1 className="text-page-title mt-3">Reset password</h1>
      <p className="text-lead mt-3 text-muted-foreground">
        Enter your email and we&apos;ll send you a link to reset it.
      </p>
      <form action={action} className="mt-8 space-y-4">
        <label className="block text-sm text-foreground" htmlFor="reset-email">Email</label>
        <input
          id="reset-email"
          type="email"
          required
          name="email"
          placeholder="your@email.com"
          defaultValue={state.email}
          className="field"
        />
        {state.error && (
          <p className="border border-[var(--status-negative)] px-4 py-3 text-sm text-[var(--status-negative)]" role="alert">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="pressable flex min-h-12 w-full items-center justify-center bg-foreground px-4 text-sm font-medium text-background disabled:opacity-50"
        >
          {pending ? 'Sending…' : 'Send reset link'}
        </button>
      </form>
      <Link href="/auth/sign-in" className="mt-6 text-sm text-muted-foreground underline">
        Back to sign in
      </Link>
    </div>
  )
}
