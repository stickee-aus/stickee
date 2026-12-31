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
    <article className="flex h-full flex-col rounded-md border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>{market.category}</span>
        <span className="flex flex-wrap justify-end gap-x-3"><span>Sample</span><span className="tabular-nums">{market.resolvesBy}</span></span>
      </div>
      <h2 className="text-card-title mt-2">{market.question}</h2>
      <p className="tabular-nums mt-3 font-heading text-4xl text-foreground">{market.probability}%</p>
      <div className="mt-2 flex h-1.5 overflow-hidden rounded-md bg-muted">
        <div className="bg-[var(--ink)]" style={{ width: `${market.probability}%` }} />
        <div className="bg-[var(--line-strong)]" style={{ width: `${100 - market.probability}%` }} />
      </div>
      <p className="tabular-nums mt-2 text-xs text-muted-foreground">Sample pool {market.pool.toLocaleString('en-AU')} pts</p>
      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{market.resolution}</p>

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
            className="pressable min-h-11 border border-border bg-background text-sm font-semibold text-foreground"
          >
            Predict Yes
          </button>
          <button
            type="button"
            onClick={() => predict('no')}
            className="pressable min-h-11 border border-border bg-background text-sm font-semibold text-foreground"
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
  const categories = useMemo(() => ['All', ...new Set(PLAY_MARKETS.map(market => market.category))], [])
  const [category, setCategory] = useState('All')
  const visible = PLAY_MARKETS.filter(market => category === 'All' || market.category === category)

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
    <PageShell width="wide">
      <div className="mb-6 flex items-end justify-between gap-3 border-b border-border pb-6">
        <div>
          <p className="text-micro-label">Australia · Forecasts</p>
          <h1 className="text-page-title mt-2">Markets</h1>
          <p className="mt-2 text-sm text-muted-foreground">Free points only. Points have no cash value. Sample figures are labelled.</p>
        </div>
        <p className="shrink-0 whitespace-nowrap text-right font-heading text-3xl tabular-nums text-foreground">
          <RollingNumber value={hydrated ? balance : null} suffix=" pts" />
        </p>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {categories.map(item => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`chip pressable shrink-0 ${category === item ? 'is-active' : ''}`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {visible.map(market => (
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
              <p className="tabular-nums mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span>{position.direction.toUpperCase()}</span>
                <span>{position.amount} pts</span>
                <span>sample price {position.probability}%</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
