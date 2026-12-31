import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { SectionHeader } from '@/components/ui/section-header'
import { ElectionWindowCard } from '@/components/ElectionWindowCard'
import { ElectionsReady } from '@/components/ElectionsReady'
import {
  ELECTION_CALENDAR_RETRIEVED,
  FEDERAL_BY_ELECTION_NOTE,
  STATE_AND_TERRITORY_ELECTIONS,
} from '@/data/election-calendar'
import { STATE_GET_READY } from '@/data/state-get-ready'
import { formatCivicDate } from '@/lib/civic-dates'

export const metadata: Metadata = {
  title: 'Elections — Stickee',
  description:
    'Australian election basics: enrolment, how to vote, and how to find your electorate. Stickee is independent and not affiliated with the AEC.',
}

export default function ElectionsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Australia · Elections"
        title="Elections"
        summary="When elections are due, and the steps you can take before a date is set."
        metadata={{ source: `Dates verified ${formatCivicDate(ELECTION_CALENDAR_RETRIEVED)}` }}
      />

      <ElectionWindowCard />

      <section className="mt-10">
        <SectionHeader title="Get ready" />
        <ElectionsReady />
      </section>

      <section className="mt-10">
        <SectionHeader title="State and territory elections" />
        <p className="mt-3 text-sm text-muted-foreground">
          Dates below come from each electoral commission. A fixed-cycle date follows the commission&apos;s published rule. A due-by date means the polling day is not fixed.
        </p>
        <div className="mt-4 overflow-x-auto border border-border">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-card text-xs uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Jurisdiction</th>
                <th className="px-3 py-2 font-medium">Election</th>
                <th className="px-3 py-2 font-medium">Date</th>
                <th className="px-3 py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {STATE_AND_TERRITORY_ELECTIONS.map(entry => (
                <tr key={entry.jurisdiction} className="border-b border-border align-top">
                  <td className="px-3 py-3 text-foreground">{entry.jurisdiction}</td>
                  <td className="px-3 py-3 text-muted-foreground">{entry.election}</td>
                  <td className="px-3 py-3 tabular-nums text-foreground">{entry.dateLabel}</td>
                  <td className="px-3 py-3 text-muted-foreground">
                    {entry.certainty}
                    <span className="mt-1 block text-xs">
                      <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                        {entry.source}
                      </a>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Dates verified {ELECTION_CALENDAR_RETRIEVED}.</p>
        <div className="mt-4 space-y-2">
          {STATE_AND_TERRITORY_ELECTIONS.map(entry => {
            const code = Object.entries({
              'New South Wales': 'NSW',
              Victoria: 'VIC',
              Queensland: 'QLD',
              'Western Australia': 'WA',
              'South Australia': 'SA',
              Tasmania: 'TAS',
              'Australian Capital Territory': 'ACT',
              'Northern Territory': 'NT',
            }).find(([name]) => name === entry.jurisdiction)?.[1]
            const ready = code ? STATE_GET_READY[code] : null
            return (
              <details key={entry.jurisdiction} className="border border-border bg-card px-3 py-2">
                <summary className="cursor-pointer text-sm font-medium text-foreground">
                  {entry.jurisdiction}: {entry.dateLabel} · How to get ready
                </summary>
                {ready && (
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {ready.points.map(point => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </details>
            )
          })}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          No state parliamentary by-election is listed as scheduled on the electoral commission pages checked on 31 December 2026.
        </p>
      </section>

      <section className="mt-10">
        <SectionHeader title="Federal by-elections" />
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{FEDERAL_BY_ELECTION_NOTE.text}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Source:{' '}
          <a href={FEDERAL_BY_ELECTION_NOTE.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
            {FEDERAL_BY_ELECTION_NOTE.source}
          </a>
          .
        </p>
      </section>

      <section className="mt-10 flex flex-wrap gap-3">
        <Link href="/reps" className="border border-border bg-card px-3 py-2 text-sm text-foreground">Your reps</Link>
        <Link href="/markets" className="border border-border bg-card px-3 py-2 text-sm text-foreground">Markets</Link>
      </section>

      <section className="mt-10 border-t border-border pt-6">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Stickee is independent and not affiliated with the Australian Electoral Commission. Enrolment and
          voting instructions are administered by the AEC.
        </p>
      </section>
    </PageShell>
  )
}
