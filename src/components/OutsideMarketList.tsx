import type { OutsideMarketEvent } from '@/lib/outside-markets'

function formatUpdated(value: string | null, fallback: string) {
  const date = new Date(value ?? fallback)
  if (Number.isNaN(date.getTime())) return 'Update time unavailable'
  return date.toLocaleString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Australia/Sydney',
  })
}

export function OutsideMarketList({
  events,
  fetchedAt,
  error,
}: {
  events: OutsideMarketEvent[]
  fetchedAt: string
  error: string | null
}) {
  return (
    <section>
      <h2 className="text-section-title">Outside market odds, for reference</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Outside market odds (Polymarket), for reference. These are not Stickee forecasts.
        Stickee itself is free points only. No real money.
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Kalshi lists Australian election markets, but Stickee does not display Kalshi prices.
        Kalshi requires a data licence before those prices can be shown to other people.
      </p>
      {error && <p className="mt-4 text-sm text-muted-foreground">{error}</p>}
      {!error && events.length === 0 && (
        <p className="mt-4 text-sm text-muted-foreground">No Australian Polymarket events could be loaded.</p>
      )}
      <div className="mt-6 space-y-6">
        {events.map(event => (
          <article key={event.url} className="border border-border bg-card p-5">
            <p className="text-micro-label">Polymarket · for reference</p>
            <h3 className="text-card-title mt-2">{event.title}</h3>
            <ul className="mt-4 divide-y divide-border">
              {event.outcomes.map(outcome => (
                <li key={outcome.label} className="flex items-baseline justify-between gap-4 py-2">
                  <span className="text-sm text-foreground">{outcome.label}</span>
                  <span className="tabular-nums font-heading text-2xl text-foreground">{outcome.yesPercent}%</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              Last updated {formatUpdated(event.updatedAt, fetchedAt)}.{' '}
              <a href={event.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                Source market
              </a>
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
