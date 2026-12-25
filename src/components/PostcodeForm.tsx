'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ELECTORATE_MP_MAP } from '@/lib/mock-parliament-data'
import { MPIndex } from '@/lib/mock-data'

const STORAGE_KEY = 'stickee:electorate'

interface LookupResponse {
  postcode: string
  state: string
  electorates: string[]
  localities: { locality: string; electorate: string }[]
  source: string
  error?: string
}

function saveElectorate(electorate: string) {
  try {
    localStorage.setItem(STORAGE_KEY, electorate)
  } catch {
    /* ignore */
  }
}

function mpNameFor(electorate: string): string | null {
  const id = ELECTORATE_MP_MAP[electorate]
  if (!id) return null
  return MPIndex[id]?.name ?? null
}

export function PostcodeForm({ compact = false }: { compact?: boolean }) {
  const [postcode, setPostcode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<LookupResponse | null>(null)
  const [chosen, setChosen] = useState<string | null>(null)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    const digits = postcode.replace(/\D/g, '')
    if (digits.length !== 4) {
      setError('Enter a 4-digit Australian postcode.')
      setResult(null)
      setChosen(null)
      return
    }

    setLoading(true)
    setError(null)
    setChosen(null)
    try {
      const res = await fetch(`/api/electorate-lookup?postcode=${digits}`)
      const data = (await res.json().catch(() => ({}))) as LookupResponse
      if (!res.ok) {
        setResult(null)
        setError(data.error ?? 'That postcode could not be matched. Check it, or use the AEC electorate finder.')
        return
      }
      setResult(data)
      if (data.electorates.length === 1) {
        setChosen(data.electorates[0])
        saveElectorate(data.electorates[0])
      }
    } catch {
      setResult(null)
      setError('The lookup could not be completed. Try again, or use the AEC electorate finder.')
    } finally {
      setLoading(false)
    }
  }

  function choose(electorate: string) {
    setChosen(electorate)
    saveElectorate(electorate)
  }

  const mpName = chosen ? mpNameFor(chosen) : null

  return (
    <div className={compact ? 'space-y-4' : 'space-y-5'}>
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor={compact ? 'onboarding-postcode' : 'home-postcode'}>
          Australian postcode
        </label>
        <input
          id={compact ? 'onboarding-postcode' : 'home-postcode'}
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={4}
          value={postcode}
          onChange={e => setPostcode(e.target.value)}
          placeholder="e.g. 3000"
          className="h-(--control-height) flex-1 border border-border bg-background px-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-foreground/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="h-(--control-height) border border-foreground bg-foreground px-5 text-sm font-medium text-background disabled:opacity-60"
        >
          {loading ? 'Looking up…' : 'Find my reps'}
        </button>
      </form>

      {error && (
        <p className="text-sm text-muted-foreground">
          {error}{' '}
          <a href="https://electorate.aec.gov.au/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
            AEC electorate finder
          </a>
        </p>
      )}

      {result && result.electorates.length > 1 && !chosen && (
        <div className="space-y-3 border border-border p-4">
          <p className="text-sm text-foreground">
            Postcode {result.postcode} covers more than one electorate. Choose yours, or confirm on the AEC finder.
          </p>
          <div className="flex flex-wrap gap-2">
            {result.electorates.map(electorate => (
              <button
                key={electorate}
                type="button"
                onClick={() => choose(electorate)}
                className="border border-border px-3 py-2 text-sm text-foreground hover:border-foreground/50"
              >
                {electorate}
              </button>
            ))}
          </div>
        </div>
      )}

      {chosen && (
        <div className="space-y-2 border border-border p-4">
          <p className="text-sm text-foreground">
            {result ? `Postcode ${result.postcode}` : 'Your postcode'} is in {chosen}
            {result ? `, ${result.state}` : ''}.
          </p>
          {mpName ? (
            <p className="text-sm text-muted-foreground">
              The current House of Representatives member listed for {chosen} is {mpName}.
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Stickee does not yet have a profile for this electorate. Confirm the sitting member on the AEC website.
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            Some suburbs sit across electorate boundaries. Confirm on the{' '}
            <a href="https://electorate.aec.gov.au/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
              AEC electorate finder
            </a>
            .
          </p>
          <Link href="/reps" className="inline-flex min-h-11 items-center text-sm font-medium text-foreground underline">
            See your reps
          </Link>
        </div>
      )}
    </div>
  )
}
