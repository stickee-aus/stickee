'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ELECTORATE_MP_MAP } from '@/lib/mock-parliament-data'
import { MPIndex } from '@/lib/mock-data'
import { lookupPostcode, normalizePostcode, type PostcodeLookupResult } from '@/lib/postcode-lookup'
import { useObjectives } from '@/hooks/useObjectives'
import { SuccessCheck } from '@/components/SuccessCheck'
import { YourElectionsPanel } from '@/components/YourElectionsPanel'

const STORAGE_KEY = 'stickee:electorate'
const POSTCODE_KEY = 'stickee:postcode'

function saveElectorate(electorate: string, postcode: string) {
  try {
    localStorage.setItem(STORAGE_KEY, electorate)
    if (postcode) localStorage.setItem(POSTCODE_KEY, postcode)
    window.dispatchEvent(new Event('stickee:electorate'))
  } catch {
    /* ignore */
  }
}

interface StateDistrictResult {
  district: string
  region: string | null
  upperHouse: string | null
  note: string | null
  source: string
  sourceUrl: string
}

function mpFor(electorate: string) {
  const id = ELECTORATE_MP_MAP[electorate]
  if (!id) return null
  return MPIndex[id] ?? null
}

function isPostcodeQuery(value: string) {
  return /^\d{3,4}$/.test(value.trim())
}

export function PostcodeForm() {
  const { complete } = useObjectives()
  const [query, setQuery] = useState('')
  const [street, setStreet] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<PostcodeLookupResult | null>(null)
  const [chosen, setChosen] = useState<string | null>(null)
  const [resolvedState, setResolvedState] = useState<string | null>(null)
  const [resolvedPostcode, setResolvedPostcode] = useState<string | null>(null)
  const [stateDistrict, setStateDistrict] = useState<StateDistrictResult | null>(null)
  const [stateDistrictUnavailable, setStateDistrictUnavailable] = useState<string | null>(null)
  const [shake, setShake] = useState(false)

  function showError(message: string) {
    setError(message)
    setShake(true)
  }

  function finish(electorate: string, state: string, postcode: string, district: StateDistrictResult | null = null, unavailable: string | null = null) {
    setChosen(electorate)
    setResolvedState(state)
    setResolvedPostcode(postcode)
    setStateDistrict(district)
    setStateDistrictUnavailable(unavailable)
    setError(null)
    saveElectorate(electorate, postcode)
    complete('find-electorate')
  }

  async function resolvePoint(lat: number, lng: number, postcode: string) {
    const response = await fetch('/api/electorate-lookup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lat, lng }),
    })
    const data = await response.json() as { electorate?: string; state?: string; error?: string; stateDistrict?: StateDistrictResult | null; stateDistrictUnavailable?: string | null }
    if (!response.ok || !data.electorate || !data.state) {
      showError(data.error ?? 'Stickee could not match that location.')
      return
    }
    if (result && !result.electorates.includes(data.electorate)) {
      showError('That location is outside this postcode.')
      return
    }
    finish(data.electorate, data.state, postcode || result?.postcode || '', data.stateDistrict ?? null, data.stateDistrictUnavailable ?? null)
  }

  async function resolveAddress(address: string, postcode?: string) {
    setBusy(true)
    setError(null)
    try {
      const response = await fetch('/api/electorate-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address, postcode }),
      })
      const data = await response.json() as { electorate?: string; state?: string; postcode?: string | null; error?: string; stateDistrict?: StateDistrictResult | null; stateDistrictUnavailable?: string | null }
      if (!response.ok || !data.electorate || !data.state) {
        showError(data.error ?? 'Stickee could not match that address.')
        return
      }
      finish(data.electorate, data.state, data.postcode ?? postcode ?? '', data.stateDistrict ?? null, data.stateDistrictUnavailable ?? null)
    } catch {
      showError('Stickee could not match that address.')
    } finally {
      setBusy(false)
    }
  }

  function requestLocation(postcode?: string) {
    if (!navigator.geolocation) {
      showError('Location is not available in this browser.')
      return
    }
    setBusy(true)
    setError(null)
    navigator.geolocation.getCurrentPosition(
      position => {
        void resolvePoint(position.coords.latitude, position.coords.longitude, postcode ?? '').finally(() => setBusy(false))
      },
      () => {
        setBusy(false)
        showError('Location was not shared. Enter a street address instead.')
      },
      { timeout: 8000, enableHighAccuracy: true }
    )
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    const value = query.trim()
    setChosen(null)
    setResult(null)
    setError(null)

    if (!value) {
      showError('Enter a postcode, suburb, or street address.')
      return
    }

    if (isPostcodeQuery(value)) {
      const digits = normalizePostcode(value)
      const data = digits ? lookupPostcode(digits) : null
      if (!data) {
        showError('That postcode is not in the AEC locality list.')
        return
      }
      setResult(data)
      setQuery(data.postcode)
      if (data.electorates.length === 1) {
        finish(data.electorates[0], data.state, data.postcode)
      }
      return
    }

    await resolveAddress(value)
  }

  const mp = chosen ? mpFor(chosen) : null
  const split = Boolean(result && result.electorates.length > 1 && !chosen)

  return (
    <div className="space-y-4">
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="home-postcode">
          Postcode, suburb, or street address
        </label>
        <input
          id="home-postcode"
          autoComplete="street-address"
          value={query}
          onChange={e => { setQuery(e.target.value); setShake(false) }}
          placeholder="Postcode, suburb, or street address"
          className={`h-(--control-height) flex-1 rounded-md border-2 border-[var(--civic-accent)] bg-[var(--paper-raised)] px-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[var(--civic-accent)] ${shake ? 'shake' : ''}`}
        />
        <button
          type="submit"
          disabled={busy}
          className="pressable h-(--control-height) rounded-md bg-[var(--civic-accent)] px-5 text-sm font-semibold text-[var(--civic-accent-foreground)] disabled:opacity-60"
        >
          Find my reps
        </button>
      </form>

      <button
        type="button"
        onClick={() => requestLocation()}
        disabled={busy}
        className="pressable inline-flex h-(--control-height) items-center rounded-md border border-border px-4 text-sm font-medium text-foreground disabled:opacity-60"
      >
        {busy ? 'Finding electorate…' : 'Use my location'}
      </button>

      {error && <p className="text-sm text-[var(--status-negative)]">{error}</p>}

      {split && result && (
        <div className="nested-card space-y-3 border border-border bg-card p-4">
          <p className="text-sm text-foreground">
            {result.postcode} covers {result.electorates.join(' and ')}. Add a street or use your location.
          </p>
          <form
            className="flex flex-col gap-3 sm:flex-row"
            onSubmit={event => {
              event.preventDefault()
              if (!street.trim()) {
                showError('Enter a street name or address.')
                return
              }
              void resolveAddress(street, result.postcode)
            }}
          >
            <label className="sr-only" htmlFor="split-street">Street or address</label>
            <input
              id="split-street"
              value={street}
              onChange={e => setStreet(e.target.value)}
              placeholder="Street or address, e.g. Bryants Road"
              className={`h-(--control-height) flex-1 rounded-md border border-border bg-background px-3 text-sm text-foreground ${shake ? 'shake' : ''}`}
            />
            <button
              type="submit"
              disabled={busy}
              className="pressable h-(--control-height) rounded-md bg-[var(--civic-accent)] px-4 text-sm font-semibold text-[var(--civic-accent-foreground)] disabled:opacity-60"
            >
              Find electorate
            </button>
          </form>
          <button
            type="button"
            onClick={() => requestLocation(result.postcode)}
            disabled={busy}
            className="pressable inline-flex h-(--control-height) items-center rounded-md border border-border px-4 text-sm font-medium text-foreground disabled:opacity-60"
          >
            Use my location
          </button>
          <details className="text-sm text-muted-foreground">
            <summary className="cursor-pointer">Choose electorate</summary>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.electorates.map(electorate => (
                <button
                  key={electorate}
                  type="button"
                  onClick={() => finish(electorate, result.state, result.postcode)}
                  className="min-h-11 rounded-md border border-border px-3 text-sm text-foreground"
                >
                  {electorate}
                </button>
              ))}
            </div>
          </details>
        </div>
      )}

      {chosen && (
        <div className="nested-card min-h-28 space-y-3 border border-border bg-card p-4">
          <SuccessCheck label="Electorate found" />
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {[resolvedState, resolvedPostcode].filter(Boolean).join(' · ')}
          </p>
          <p className="text-lg font-semibold text-foreground">{chosen}</p>
          {mp ? (
            <Link href={`/mp/${mp.id}`} className="flex min-h-11 items-center justify-between gap-3">
              <div>
                <p className="font-medium text-foreground">{mp.name}</p>
                <p className="text-sm text-muted-foreground">{mp.party} · House of Representatives</p>
              </div>
              <span aria-hidden="true" className="text-lg leading-none text-muted-foreground">›</span>
            </Link>
          ) : (
            <p className="text-sm text-muted-foreground">
              Stickee does not yet have a profile for this electorate.
            </p>
          )}
          <YourElectionsPanel state={resolvedState} district={stateDistrict} unavailable={stateDistrictUnavailable} />
        </div>
      )}
    </div>
  )
}
