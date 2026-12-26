'use client'

import { useMemo, useState } from 'react'
import { PLAY_MARKETS, type PlayMarket } from '@/lib/play-markets'
import { usePlayWallet } from '@/hooks/usePlayWallet'
import { useObjectives } from '@/hooks/useObjectives'
import { PageShell } from '@/components/ui/page-shell'
import { RollingNumber } from '@/components/RollingNumber'
import { SuccessCheck } from '@/components/SuccessCheck'

function potentialReturn(amount: number, probability: number, direction: 'yes' | 'no') {
  const price = direction === 'yes' ? probability : 100 - probability
  if (price <= 0) return 0
  return Math.round((amount / price) * 100)
}

function MarketCard({
  market,
  balance,
  onStake,
}: {
  market: PlayMarket
  balance: number
  onStake: (market: PlayMarket, direction: 'yes' | 'no', amount: number) => string | null
}) {
  const [amountText, setAmountText] = useState('100')
  const [error, setError] = useState<string | null>(null)
  const [placed, setPlaced] = useState(false)
  const [shake, setShake] = useState(false)
  const amount = Number(amountText)
  const stakeAmount = Number.isFinite(amount) ? amount : 0
  const yesReturn = potentialReturn(stakeAmount, market.probability, 'yes')
  const noReturn = potentialReturn(stakeAmount, market.probability, 'no')

  function predict(next: 'yes' | 'no') {
    const message = onStake(market, next, stakeAmount)
    setError(message)
    if (message) {
      setShake(true)
      setPlaced(false)
      return
    }
    setPlaced(true)
  }

  return (
    <article className="border-b border-border py-4">
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>{market.category}</span>
        <span>Sample · resolves {market.resolvesBy}</span>
      </div>
      <h2 className="mt-2 text-base font-semibold text-foreground">{market.question}</h2>
      <div className="mt-3">
        <div className="mb-1 flex justify-between text-xs font-medium">
          <span className="tabular-nums text-[var(--status-positive)]">Yes {market.probability}%</span>
          <span className="tabular-nums text-[var(--status-negative)]">No {100 - market.probability}%</span>
        </div>
        <div className="flex h-2 overflow-hidden rounded-md bg-muted">
          <div className="bg-[var(--status-positive)]" style={{ width: `${market.probability}%` }} />
          <div className="bg-[var(--status-negative)]" style={{ width: `${100 - market.probability}%` }} />
        </div>
      </div>
      <p className="tabular-nums mt-3 text-xs text-muted-foreground">Sample pool {market.pool.toLocaleString('en-AU')} pts</p>
      <p className="mt-2 text-sm text-muted-foreground">{market.resolution}</p>

      <div className="mt-4 space-y-2">
        <label className="block text-sm text-foreground" htmlFor={`stake-${market.id}`}>Points</label>
        <input
          id={`stake-${market.id}`}
          type="number"
          min={1}
          max={balance}
          value={amountText}
          onChange={e => { setAmountText(e.target.value); setShake(false); setPlaced(false) }}
          className={`tabular-nums h-(--control-height) w-full rounded-md border border-border bg-background px-3 text-foreground ${shake ? 'shake' : ''}`}
        />
        <p className="tabular-nums text-sm text-muted-foreground">
          Yes returns about {yesReturn} pts. No returns about {noReturn} pts.
        </p>
        {error && <p className="text-sm text-[var(--status-negative)]">{error}</p>}
        {placed && !error && <SuccessCheck label="Prediction placed" />}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => predict('yes')}
            className="pressable min-h-11 rounded-md bg-[var(--status-positive)] text-sm font-semibold text-white"
          >
            Predict Yes
          </button>
          <button
            type="button"
            onClick={() => predict('no')}
            className="pressable min-h-11 rounded-md bg-[var(--status-negative)] text-sm font-semibold text-white"
          >
            Predict No
          </button>
        </div>
      </div>
    </article>
  )
}

export default function MarketsPage() {
  const { balance, positions, stake, hydrated } = usePlayWallet()
  const { complete } = useObjectives()

  const accuracy = useMemo(() => {
    if (positions.length === 0) return null
    return `${positions.length} open`
  }, [positions.length])

  function onStake(market: PlayMarket, direction: 'yes' | 'no', amount: number) {
    const result = stake({
      marketId: market.id,
      question: market.question,
      direction,
      amount,
      probability: market.probability,
    })
    if ('error' in result) return result.error
    complete('first-prediction')
    return null
  }

  return (
    <PageShell>
      <div className="mb-5 border-b border-border pb-4">
        <p className="text-sm font-semibold text-foreground">Free Points Only — No Real Money</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Points have no cash value.
        </p>
      </div>

      <div className="mb-2 flex items-end justify-between gap-3">
        <h1 className="text-2xl font-semibold text-foreground">Markets</h1>
        <p className="text-right text-lg font-semibold text-foreground">
          <RollingNumber value={hydrated ? balance : null} suffix=" pts" />
        </p>
      </div>

      <div>
        {PLAY_MARKETS.map(market => (
          <MarketCard key={market.id} market={market} balance={balance} onStake={onStake} />
        ))}
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-foreground">Open positions</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {accuracy ? `${accuracy}` : 'No open positions yet.'}
        </p>
        <div className="mt-3">
          {positions.map(position => (
            <div key={position.id} className="border-b border-border py-3">
              <p className="text-sm font-medium text-foreground">{position.question}</p>
              <p className="tabular-nums mt-1 text-xs text-muted-foreground">
                {position.direction.toUpperCase()} · {position.amount} pts · sample price {position.probability}%
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
