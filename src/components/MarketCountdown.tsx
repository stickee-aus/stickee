import { getMarketCountdowns } from '@/lib/countdowns'

export function MarketCountdown() {
  const countdowns = getMarketCountdowns()
  return (
    <div className="grid gap-3 border border-border bg-card p-4 sm:grid-cols-2">
      <div>
        <p className="text-micro-label">NSW election</p>
        <p className="mt-1 font-heading text-2xl text-foreground">{countdowns.nsw.label}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          <a href={countdowns.nsw.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
            {countdowns.nsw.source}
          </a>
        </p>
      </div>
      <div>
        <p className="text-micro-label">Parliament</p>
        <p className="mt-1 font-heading text-2xl text-foreground">{countdowns.sitting.label}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          <a href={countdowns.sitting.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
            {countdowns.sitting.source}
          </a>
        </p>
      </div>
    </div>
  )
}
