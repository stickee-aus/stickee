'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { PostcodeForm } from '@/components/PostcodeForm'

const STORAGE_KEY = 'stickee:onboarding-complete'

export function OnboardingModal({ onComplete }: { onComplete: () => void }) {
  function skip() {
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
    onComplete()
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
      <button type="button" className="absolute inset-0 bg-black/40" aria-label="Skip postcode step" onClick={skip} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Enter your postcode"
        className="relative w-full max-w-md border border-border bg-background p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-medium text-foreground">Enter your postcode</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Optional. You can skip this and look it up later.
            </p>
          </div>
          <button type="button" onClick={skip} aria-label="Skip" className="text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
        <PostcodeForm compact />
        <button
          type="button"
          onClick={skip}
          className="mt-4 text-sm text-muted-foreground underline hover:text-foreground"
        >
          Skip
        </button>
      </div>
    </div>
  )
}

export function OnboardingController() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      const done = localStorage.getItem(STORAGE_KEY)
      if (!done) setShow(true)
    } catch {
      /* ignore */
    }
  }, [])

  if (!show) return null

  return <OnboardingModal onComplete={() => setShow(false)} />
}
