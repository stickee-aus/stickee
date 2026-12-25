'use client'

import { useMemo, useState } from 'react'
import { PLAY_MARKETS, type PlayMarket } from '@/lib/play-markets'
import { usePlayWallet } from '@/hooks/usePlayWallet'
import { useObjectives } from '@/hooks/useObjectives'
import { PageShell } from '@/components/ui/page-shell'

export default function MarketsPage() {
  const { balance, positions, stake, hydrated } = usePlayWallet()
  const { complete } = useObjectives()
  const [active, setActive] = useState<PlayMarket | null>(null)
  const [direction, setDirection] = useState<'yes' | 'no'>('yes')
  const [amount, setAmount] = useState(100)
  const [error, setError] = useState<string | null>(null)

  const accuracy = useMemo(() => {
    if (positions.length === 0) return null
    return `${positions.length} open`
  }, [positions.length])

  function openStake(market: PlayMarket, nextDirection: 'yes' | 'no') {
    setActive(market)
    setDirection(nextDirection)
    setAmount(100)
    setError(null)
  }

  function confirmStake() {
    if (!active) return
    const result = stake({
      marketId: active.id,
      question: active.question,
      direction,
      amount,
      probability: active.probability,
    })
    if ('error' in result) {
      setError(result.error)
      return
    }
    complete('first-prediction')
    setActive(null)
  }

  return (
    <PageShell>
      <div className="mb-5 rounded-lg border border-[var(--civic-accent)] bg-card px-4 py-3">
        <p className="text-sm font-semibold text-foreground">Free Points Only — No Real Money</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Points have no cash value. This is play money while Australian legal and regulatory review is underway.
        </p>
      </div>

      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Markets</p>
          <h1 className="text-2xl font-semibold text-foreground">Sample political forecasts</h1>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Play balance</p>
          <p className="text-lg font-semibold text-foreground">{hydrated ? `${balance} pts` : '—'}</p>
        </div>
      </div>

      <div className="space-y-3">
        {PLAY_MARKETS.map(market => (
          <article key={market.id} className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">{market.category}</span>
              <span className="text-xs text-muted-foreground">Sample · resolves {market.resolvesBy}</span>
            </div>
            <h2 className="mt-3 text-base font-semibold text-foreground">{market.question}</h2>
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span className="text-[var(--status-positive)]">Yes {market.probability}%</span>
                <span className="text-[var(--status-negative)]">No {100 - market.probability}%</span>
              </div>
              <div className="flex h-2 overflow-hidden rounded-md bg-muted">
                <div className="bg-[var(--status-positive)]" style={{ width: `${market.probability}%` }} />
                <div className="bg-[var(--status-negative)]" style={{ width: `${100 - market.probability}%` }} />
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Sample pool {market.pool.toLocaleString('en-AU')} pts</p>
            <p className="mt-2 text-sm text-muted-foreground">{market.resolution}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => openStake(market, 'yes')}
                className="min-h-11 rounded-md bg-[var(--status-positive)] text-sm font-semibold text-white"
              >
                Predict Yes
              </button>
              <button
                type="button"
                onClick={() => openStake(market, 'no')}
                className="min-h-11 rounded-md bg-[var(--status-negative)] text-sm font-semibold text-white"
              >
                Predict No
              </button>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-foreground">Open positions</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {accuracy ? `${accuracy} · accuracy appears after a market resolves` : 'No open positions yet.'}
        </p>
        <div className="mt-3 space-y-2">
          {positions.map(position => (
            <div key={position.id} className="rounded-md border border-border bg-card px-3 py-3">
              <p className="text-sm font-medium text-foreground">{position.question}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {position.direction.toUpperCase()} · {position.amount} pts · sample price {position.probability}%
              </p>
            </div>
          ))}
        </div>
      </section>

      {active && (
        <div className="fixed inset-0 z-[220] flex items-end justify-center bg-black/60 p-4 sm:items-center">
          <div className="w-full max-w-md rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Free points only</p>
            <h2 className="mt-1 text-base font-semibold text-foreground">{active.question}</h2>
            <p className="mt-2 text-sm text-muted-foreground">Predict {direction.toUpperCase()}</p>
            <label className="mt-3 block text-sm text-foreground" htmlFor="stake-amount">Points to use</label>
            <input
              id="stake-amount"
              type="number"
              min={1}
              max={balance}
              value={amount}
              onChange={e => setAmount(Number(e.target.value))}
              className="mt-1 h-(--control-height) w-full rounded-md border border-border bg-background px-3 text-foreground"
            />
            {error && <p className="mt-2 text-sm text-[var(--status-negative)]">{error}</p>}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setActive(null)} className="min-h-11 rounded-md border border-border text-sm">
                Cancel
              </button>
              <button type="button" onClick={confirmStake} className="min-h-11 rounded-md bg-[var(--civic-accent)] text-sm font-semibold text-white">
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  )
}
