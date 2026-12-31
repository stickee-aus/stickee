'use client'

import { useMemo, useState } from 'react'
import { LockKeyhole } from 'lucide-react'

type Cadence = 'once' | 'monthly'

interface DonateAmountFormProps {
  donationUrl: string
}

const AMOUNTS = [5, 10, 25, 50, 100]

export function DonateAmountForm({ donationUrl }: DonateAmountFormProps) {
  const [cadence, setCadence] = useState<Cadence>('once')
  const [selectedAmount, setSelectedAmount] = useState(10)
  const [customAmount, setCustomAmount] = useState('')
  const [customMode, setCustomMode] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const amount = useMemo(() => {
    if (!customMode) return selectedAmount
    const parsed = Number(customAmount)
    return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0
  }, [customAmount, customMode, selectedAmount])

  const cadenceLabel = cadence === 'monthly' ? 'monthly' : 'one-time'
  const canDonate = amount > 0
  const fallbackHref = `mailto:hello@stickee.au?subject=I%20want%20to%20support%20Stickee&body=I%27d%20like%20to%20donate%20AUD%20${amount || 10}%20${cadenceLabel}.`
  const href = donationUrl || fallbackHref

  function chooseAmount(value: number) {
    setSelectedAmount(value)
    setCustomAmount('')
    setCustomMode(false)
  }

  async function startCheckout() {
    if (!canDonate || loading) return

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/donations/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, cadence }),
      })
      const data = await response.json()

      if (response.ok && data.url) {
        window.location.href = data.url
        return
      }

      if (donationUrl || response.status === 503) {
        window.location.href = href
        return
      }

      setError(data.error || 'Unable to start donation checkout.')
    } catch {
      if (donationUrl) {
        window.location.href = href
        return
      }
      setError('Unable to start donation checkout.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full border border-border bg-card p-5">
      <div className="grid grid-cols-2 border border-border">
        {(['once', 'monthly'] as Cadence[]).map(option => {
          const active = cadence === option
          return (
            <button
              key={option}
              type="button"
              onClick={() => setCadence(option)}
              className={`pressable min-h-12 text-sm font-medium ${active ? 'bg-foreground text-background' : 'bg-transparent text-muted-foreground'}`}
            >
              {option === 'once' ? 'One-time' : 'Monthly'}
            </button>
          )
        })}
      </div>

      <p className="text-micro-label mt-6 mb-2">Amount</p>

      <div className="grid grid-cols-3 border border-border">
        {AMOUNTS.map(value => {
          const active = !customMode && selectedAmount === value
          return (
            <button
              key={value}
              type="button"
              onClick={() => chooseAmount(value)}
              className={`pressable min-h-16 border-r border-b border-border text-base tabular-nums last:border-r-0 ${active ? 'bg-foreground text-background' : 'text-foreground'}`}
            >
              ${value}
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => setCustomMode(true)}
          className={`pressable min-h-16 border-b border-border text-base ${customMode ? 'bg-foreground text-background' : 'text-foreground'}`}
        >
          Custom
        </button>
      </div>

      {customMode && (
        <label className="mt-3 flex min-h-12 items-center border border-border bg-background px-4">
          <span className="text-lg text-muted-foreground">$</span>
          <input
            type="number"
            min="1"
            inputMode="decimal"
            value={customAmount}
            onChange={event => setCustomAmount(event.target.value)}
            className="ml-2 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
            placeholder="Enter amount"
          />
          <span className="text-xs uppercase tracking-widest text-muted-foreground">AUD</span>
        </label>
      )}

      <div className="mt-5 flex items-end justify-between gap-4 border-t border-border pt-5">
        <p className="text-micro-label">Your contribution</p>
        <div className="text-right">
          <p className="tabular-nums font-heading text-4xl text-foreground">${amount || 0}</p>
          <p className="mt-1 text-sm text-muted-foreground">{cadenceLabel}</p>
        </div>
      </div>

      {cadence === 'monthly' && (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Monthly support gives Stickee predictable runway without ads or paywalls.
        </p>
      )}

      {error && (
        <p className="mt-3 border border-[var(--status-negative)] px-3 py-2 text-sm text-[var(--status-negative)]" role="alert">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={startCheckout}
        disabled={!canDonate || loading}
        aria-disabled={!canDonate}
        className="pressable mt-4 flex min-h-12 w-full items-center justify-center bg-foreground px-4 text-sm font-medium text-background disabled:opacity-40"
      >
        {loading ? 'Starting checkout...' : `Donate $${amount || 0}`}
      </button>

      <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
        <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Secure payment powered by Stripe. Stickee does not store your payment information.
      </p>
    </div>
  )
}
