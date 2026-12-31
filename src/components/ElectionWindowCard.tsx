'use client'

import { FEDERAL_ELECTION_WINDOW } from '@/data/election-calendar'

function monthsUntil(isoDate: string, today = new Date()): number {
  const target = new Date(`${isoDate}T00:00:00Z`)
  const months = (target.getUTCFullYear() - today.getUTCFullYear()) * 12 + (target.getUTCMonth() - today.getUTCMonth())
  return Math.max(0, months)
}

export function ElectionWindowCard() {
  const monthsToStart = monthsUntil(FEDERAL_ELECTION_WINDOW.start)
  const monthsToEnd = monthsUntil(FEDERAL_ELECTION_WINDOW.end)

  return (
    <section className="mt-8 border border-border bg-card p-4">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">Next federal election</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{FEDERAL_ELECTION_WINDOW.label}</h2>
      <p className="mt-2 text-sm text-muted-foreground">No date has been set.</p>

      <ol className="mt-4 space-y-3 border-l border-border pl-4">
        <li>
          <p className="text-sm font-medium text-foreground">Window opens · August 2027</p>
          <p className="text-sm tabular-nums text-muted-foreground">{monthsToStart} months from this month</p>
        </li>
        <li>
          <p className="text-sm font-medium text-foreground">Window closes · May 2028</p>
          <p className="text-sm tabular-nums text-muted-foreground">{monthsToEnd} months from this month</p>
        </li>
      </ol>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{FEDERAL_ELECTION_WINDOW.note}</p>
      <p className="mt-2 text-xs text-muted-foreground">
        Source:{' '}
        <a href={FEDERAL_ELECTION_WINDOW.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
          {FEDERAL_ELECTION_WINDOW.source}
        </a>
        . Retrieved 31 December 2026.
      </p>
    </section>
  )
}
