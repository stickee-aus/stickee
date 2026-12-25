'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ELECTORATE_MP_MAP } from '@/lib/mock-parliament-data'
import { MPIndex } from '@/lib/mock-data'
import { lookupPostcode, normalizePostcode, type PostcodeLookupResult } from '@/lib/postcode-lookup'
import { useObjectives } from '@/hooks/useObjectives'

const STORAGE_KEY = 'stickee:electorate'
const POSTCODE_KEY = 'stickee:postcode'

function saveElectorate(electorate: string, postcode: string) {
  try {
    localStorage.setItem(STORAGE_KEY, electorate)
    localStorage.setItem(POSTCODE_KEY, postcode)
    window.dispatchEvent(new Event('stickee:electorate'))
  } catch {
    /* ignore */
  }
}

function mpFor(electorate: string) {
  const id = ELECTORATE_MP_MAP[electorate]
  if (!id) return null
  return MPIndex[id] ?? null
}

export function PostcodeForm({ compact = false }: { compact?: boolean }) {
  const { complete } = useObjectives()
  const [postcode, setPostcode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<PostcodeLookupResult | null>(null)
  const [suburbQuery, setSuburbQuery] = useState('')
  const [chosen, setChosen] = useState<string | null>(null)
  const [pendingElectorates, setPendingElectorates] = useState<string[] | null>(null)

  const filteredLocalities = useMemo(() => {
    if (!result) return []
    const q = suburbQuery.trim().toLowerCase()
    const list = q
      ? result.localities.filter(item => item.locality.toLowerCase().includes(q))
      : result.localities
    return list.slice(0, 12)
  }, [result, suburbQuery])

  function finish(electorate: string, pc: string) {
    setChosen(electorate)
    setPendingElectorates(null)
    saveElectorate(electorate, pc)
    complete('find-electorate')
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    const digits = normalizePostcode(postcode)
    if (!digits) {
      setError('Enter a 4-digit Australian postcode.')
      setResult(null)
      setChosen(null)
      return
    }

    const data = lookupPostcode(digits)
    if (!data) {
      setResult(null)
      setChosen(null)
      setError('That postcode is not in the AEC locality list. Check the digits, or use the AEC electorate finder.')
      return
    }

    setError(null)
    setResult(data)
    setSuburbQuery('')
    setChosen(null)
    setPendingElectorates(null)
    setPostcode(digits)

    if (data.electorates.length === 1) {
      finish(data.electorates[0], data.postcode)
    }
  }

  function chooseLocality(locality: string, electorates: string[]) {
    if (!result) return
    setSuburbQuery(locality)
    if (electorates.length === 1) {
      finish(electorates[0], result.postcode)
      return
    }
    setPendingElectorates(electorates)
    setChosen(null)
  }

  const mp = chosen ? mpFor(chosen) : null

  return (
    <div className={compact ? 'space-y-4' : 'space-y-4'}>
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
          placeholder="Postcode, e.g. 4128"
          className="h-(--control-height) flex-1 rounded-md border-2 border-[var(--civic-accent)] bg-[var(--paper-raised)] px-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[var(--civic-accent)]"
        />
        <button
          type="submit"
          className="h-(--control-height) rounded-md bg-[var(--civic-accent)] px-5 text-sm font-semibold text-[var(--civic-accent-foreground)]"
        >
          Find my reps
        </button>
      </form>

      {error && (
        <p className="text-sm text-[var(--status-negative)]">
          {error}{' '}
          <a href="https://electorate.aec.gov.au/" target="_blank" rel="noopener noreferrer" className="underline">
            AEC electorate finder
          </a>
        </p>
      )}

      {result && result.electorates.length > 1 && !chosen && (
        <div className="space-y-3 rounded-md border border-border bg-card p-4">
          <p className="text-sm text-foreground">
            Postcode {result.postcode} in {result.state} covers {result.electorates.join(' and ')}. Choose your suburb, then confirm the electorate.
          </p>
          <input
            type="search"
            value={suburbQuery}
            onChange={e => setSuburbQuery(e.target.value)}
            placeholder="Search suburb, e.g. Shailer Park"
            aria-label="Search suburb"
            className="h-(--control-height) w-full rounded-md border border-border bg-background px-3 text-sm text-foreground"
          />
          {!pendingElectorates && (
          <div className="flex flex-col gap-2">
            {filteredLocalities.map(item => (
              <button
                key={item.locality}
                type="button"
                onClick={() => chooseLocality(item.locality, item.electorates)}
                className="flex min-h-11 items-center justify-between rounded-md border border-border px-3 text-left text-sm text-foreground"
              >
                <span>{item.locality}</span>
                <span className="text-muted-foreground">{item.electorates.join(' / ')}</span>
              </button>
            ))}
            {filteredLocalities.length === 0 && (
              <p className="text-sm text-muted-foreground">No suburb matches that search in this postcode.</p>
            )}
          </div>
          )}
          {!pendingElectorates && (
            <div className="flex flex-wrap gap-2 pt-1">
              {result.electorates.map(electorate => (
                <button
                  key={electorate}
                  type="button"
                  onClick={() => finish(electorate, result.postcode)}
                  className="min-h-11 rounded-md border border-border px-3 text-sm text-foreground"
                >
                  {electorate}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {pendingElectorates && result && !chosen && (
        <div className="space-y-3 rounded-md border border-border bg-card p-4">
          <p className="text-sm text-foreground">
            {suburbQuery} sits across {pendingElectorates.join(' and ')}. Choose the electorate that matches your address.
          </p>
          <div className="flex flex-wrap gap-2">
            {pendingElectorates.map(electorate => (
              <button
                key={electorate}
                type="button"
                onClick={() => finish(electorate, result.postcode)}
                className="min-h-11 rounded-md bg-[var(--civic-accent)] px-3 text-sm font-medium text-[var(--civic-accent-foreground)]"
              >
                {electorate}
              </button>
            ))}
          </div>
        </div>
      )}

      {chosen && result && (
        <div className="space-y-3 rounded-md border border-border bg-card p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {result.state} · {result.postcode}
          </p>
          <p className="text-lg font-semibold text-foreground">{chosen}</p>
          {mp ? (
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-medium text-foreground">{mp.name}</p>
                <p className="text-sm text-muted-foreground">{mp.party} · House of Representatives</p>
              </div>
              <Link href={`/mp/${mp.id}`} className="text-sm font-medium text-[var(--civic-accent)] underline">
                View profile
              </Link>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Stickee does not yet have a profile for this electorate. Confirm the sitting member on the AEC website.
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            Some suburbs sit across electorate boundaries. Confirm on the{' '}
            <a href="https://electorate.aec.gov.au/" target="_blank" rel="noopener noreferrer" className="underline">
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
