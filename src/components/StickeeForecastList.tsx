import Link from 'next/link'
import type { StickeeForecast } from '@/lib/stickee-forecasts'

export function StickeeForecastList({
  forecasts,
  limit,
  showMarketsLink = true,
}: {
  forecasts: StickeeForecast[]
  limit?: number
  showMarketsLink?: boolean
}) {
  const visible = typeof limit === 'number' ? forecasts.slice(0, limit) : forecasts

  if (visible.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No predictions yet.</p>
    )
  }

  return (
    <ol className="divide-y divide-border border-y border-border">
      {visible.map((forecast, index) => (
        <li key={forecast.id} className="grid gap-3 py-5 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-micro-label">
              {String(index + 1).padStart(2, '0')} · {forecast.category}
              {forecast.isNew ? ' · New' : ''}
            </p>
            <h3 className="text-card-title mt-2">{forecast.question}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {forecast.source === 'database' && forecast.probability !== null
                ? `${forecast.participants ?? 0} Stickee predictions · resolves ${forecast.resolvesBy}`
                : `No predictions yet · ${forecast.resolvesBy}`}
            </p>
          </div>
          <p className="tabular-nums font-heading text-3xl text-foreground">
            {forecast.probability === null ? '—' : `${forecast.probability}%`}
          </p>
        </li>
      ))}
      {showMarketsLink && (
        <li className="py-4">
          <Link href="/markets" className="text-sm underline">Open Markets</Link>
        </li>
      )}
    </ol>
  )
}
