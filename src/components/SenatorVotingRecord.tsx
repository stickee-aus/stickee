'use client'

import { useMemo, useState } from 'react'
import {
  analyseSenatorVotes,
  getSenateDivisionRows,
  senateVotingProvenance,
} from '@/lib/senate-voting'
import { formatDivisionDate, formatPercent, type RecordedVote } from '@/lib/mp-voting'
import { formatCivicDate } from '@/lib/civic-dates'

const PAGE_SIZE = 20
const FILTERS: Array<'All' | RecordedVote> = ['All', 'Aye', 'No', 'Absent']

export function SenatorVotingRecord({ senatorId, party }: { senatorId: string; party: string }) {
  const analysis = analyseSenatorVotes(senatorId, party)
  const rows = useMemo(() => getSenateDivisionRows(senatorId), [senatorId])
  const [filter, setFilter] = useState<'All' | RecordedVote>('All')
  const [query, setQuery] = useState('')
  const [visible, setVisible] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return rows.filter(row => {
      if (filter !== 'All' && row.vote !== filter) return false
      if (needle && !row.title.toLowerCase().includes(needle)) return false
      return true
    })
  }, [rows, filter, query])

  const dataUpTo = senateVotingProvenance.dataUpTo ?? senateVotingProvenance.to
  const dataNote = dataUpTo && senateVotingProvenance.retrieved
    ? `Data up to ${formatCivicDate(dataUpTo)}. Retrieved ${formatCivicDate(senateVotingProvenance.retrieved)}.`
    : null

  if (!analysis || analysis.voted === 0) {
    return (
      <>
        <section className="mb-6 border-b border-border pb-5">
          <h2 className="font-semibold text-foreground">Individual voting analysis</h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            No recorded votes yet.
          </p>
          {dataNote && <p className="mt-2 text-xs text-muted-foreground">{dataNote}</p>}
        </section>
        <section>
          <h2 className="font-semibold text-foreground">Voting History</h2>
          <p className="mt-2 text-sm text-muted-foreground">No recorded votes yet.</p>
        </section>
      </>
    )
  }

  const ayeShare = analysis.voted === 0 ? 0 : (analysis.aye / analysis.voted) * 100

  return (
    <>
      <section className="mb-6 border border-border bg-card p-4">
        <h2 className="font-semibold text-foreground">Individual voting analysis</h2>
        <dl className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <dt className="text-xs text-muted-foreground">Divisions voted</dt>
            <dd className="mt-1 text-lg font-semibold tabular-nums text-foreground">
              {analysis.voted} / {analysis.divisionCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Attendance</dt>
            <dd className="mt-1 text-lg font-semibold tabular-nums text-foreground">
              {formatPercent(analysis.attendanceRate)}
            </dd>
          </div>
        </dl>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
            <span className="tabular-nums">Aye {analysis.aye}</span>
            <span className="tabular-nums">No {analysis.no}</span>
          </div>
          <div className="flex h-2 w-full overflow-hidden border border-border" aria-hidden="true">
            <span className="bg-[#047857]" style={{ width: `${ayeShare}%` }} />
            <span className="bg-[#B42318]" style={{ width: `${100 - ayeShare}%` }} />
          </div>
        </div>

        <div className="mt-4 border-t border-border pt-3 text-sm text-muted-foreground">
          {analysis.partyLineKind === 'independent' && (
            <p>Independent — votes without a party whip.</p>
          )}
          {analysis.partyLineKind === 'sole-member' && (
            <p>Sole Senate member of this party — no party-line comparison.</p>
          )}
          {analysis.partyLineKind === 'party' && (
            <p className="tabular-nums">
              <span className="flex flex-wrap gap-x-3 gap-y-1">
                <span>Party-line alignment {analysis.partyLineAligned} / {analysis.partyLineComparable}</span>
                <span>Cross-floor votes {analysis.crossFloor}</span>
              </span>
            </p>
          )}
        </div>
      </section>

      <section>
        <h2 className="font-semibold text-foreground">Voting History</h2>
        {dataNote && <p className="mt-2 text-xs text-muted-foreground">{dataNote}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          {FILTERS.map(item => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setFilter(item)
                setVisible(PAGE_SIZE)
              }}
              className={`border px-2.5 py-1 text-xs ${
                filter === item
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-card text-foreground'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="mt-3 block">
          <span className="sr-only">Search divisions by bill or motion title</span>
          <input
            value={query}
            onChange={event => {
              setQuery(event.target.value)
              setVisible(PAGE_SIZE)
            }}
            placeholder="Search bill or motion"
            className="h-10 w-full border border-border bg-card px-3 text-sm text-foreground outline-none"
          />
        </label>

        <ul className="mt-3 divide-y divide-border border border-border bg-card">
          {filtered.slice(0, visible).map(row => (
            <li key={row.id} className="px-3 py-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs tabular-nums text-muted-foreground">{formatDivisionDate(row.date)}</p>
                  <p className="mt-0.5 text-sm font-medium leading-snug text-foreground break-words">{row.title}</p>
                  <p className="mt-1 text-xs tabular-nums text-muted-foreground">
                    {row.outcome} {row.ayes}–{row.noes}
                    {' · '}
                    <a href={row.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                      Hansard
                    </a>
                  </p>
                </div>
                <VoteBadge vote={row.vote} />
              </div>
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className="mt-3 text-sm text-muted-foreground">No divisions match this filter.</p>
        )}

        {visible < filtered.length && (
          <button
            type="button"
            onClick={() => setVisible(count => count + PAGE_SIZE)}
            className="mt-3 border border-border bg-card px-3 py-2 text-sm text-foreground"
          >
            Show more
          </button>
        )}
      </section>
    </>
  )
}

function VoteBadge({ vote }: { vote: RecordedVote }) {
  const tone =
    vote === 'Aye'
      ? 'bg-[#E6F8F1] text-[#047857]'
      : vote === 'No'
        ? 'bg-[#FDECEC] text-[#B42318]'
        : 'bg-muted text-muted-foreground'
  return (
    <span className={`shrink-0 px-2 py-0.5 text-xs font-medium ${tone}`}>
      {vote}
    </span>
  )
}
