import type { SnapshotMarketEvent } from '@/lib/odds-snapshot'
import { formatChangePts } from '@/lib/odds-snapshot'
import { OddsSparkline } from '@/components/OddsSparkline'
import { UpdatedAgo } from '@/components/UpdatedAgo'

export function OutsideMarketList({
  events,
  capturedAt,
  error,
}: {
  events: SnapshotMarketEvent[]
  capturedAt: string | null
  error: string | null
}) {
  return (
    <section>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-section-title">Outside market odds, for reference</h2>
        <p className="text-sm text-muted-foreground"><UpdatedAgo iso={capturedAt} /></p>
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Outside market odds (Polymarket), for reference. These are not Stickee forecasts.
        Stickee itself is free points only. No real money.
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Kalshi lists Australian election markets, but Stickee does not display Kalshi prices.
        Kalshi requires a data licence before those prices can be shown to other people.
      </p>
      {error ? <p className="mt-4 text-sm text-muted-foreground">{error}</p> : null}
      {!error && events.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No Australian Polymarket snapshot is available.</p>
      ) : null}
      <div className="mt-6 space-y-6">
        {events.map(event => {
          const lead = event.movement[0]
          return (
            <article key={event.url} className="border border-border bg-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-micro-label">Polymarket · for reference</p>
                  <h3 className="text-card-title mt-2">{event.title}</h3>
                </div>
                {lead ? <OddsSparkline values={lead.sparkline} label={lead.label} /> : null}
              </div>
              <ul className="mt-4 divide-y divide-border">
                {event.movement.map(outcome => (
                  <li key={outcome.label} className="flex items-start justify-between gap-4 py-2">
                    <span className="min-w-0 text-sm text-foreground">{outcome.label}</span>
                    <span className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                      <span className="text-xs text-[var(--civic-accent)]">{formatChangePts(outcome.changePts)}</span>
                      <span className="tabular-nums font-heading text-2xl text-foreground">{outcome.yesPercent}%</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted-foreground">
                <UpdatedAgo iso={event.updatedAt} />.{' '}
                <a href={event.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                  Source market
                </a>
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
