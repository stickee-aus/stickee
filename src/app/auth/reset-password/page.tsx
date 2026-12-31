'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { updatePassword } from './actions'
import { initialResetPasswordState } from './types'

export default function ResetPasswordPage() {
  const [state, action, pending] = useActionState(updatePassword, initialResetPasswordState)

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4.5rem)] w-full max-w-md flex-col justify-center px-(--layout-gutter) py-16">
      <p className="text-micro-label">Account</p>
      <h1 className="text-page-title mt-3">Set a new password</h1>
      <p className="text-lead mt-3 text-muted-foreground">
        Choose a password with at least 8 characters.
      </p>
      <form action={action} className="mt-8 space-y-4">
        <label className="block text-sm text-foreground" htmlFor="new-password">New password</label>
        <input
          id="new-password"
          type="password"
          required
          name="password"
          minLength={8}
          className="field"
        />
        <label className="block text-sm text-foreground" htmlFor="confirm-password">Confirm new password</label>
        <input
          id="confirm-password"
          type="password"
          required
          name="confirmPassword"
          minLength={8}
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
          {pending ? 'Saving…' : 'Update password'}
        </button>
      </form>
      <Link href="/auth/sign-in" className="mt-6 text-sm text-muted-foreground underline">
        Back to sign in
      </Link>
    </div>
  )
}
