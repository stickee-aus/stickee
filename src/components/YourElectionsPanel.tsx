'use client'

import { FEDERAL_ELECTION_WINDOW, STATE_AND_TERRITORY_ELECTIONS } from '@/data/election-calendar'
import { STATE_GET_READY } from '@/data/state-get-ready'

interface StateDistrictResult {
  district: string
  region: string | null
  upperHouse: string | null
  note: string | null
  source: string
  sourceUrl: string
}

const STATE_NAMES: Record<string, string> = {
  NSW: 'New South Wales',
  VIC: 'Victoria',
  QLD: 'Queensland',
  WA: 'Western Australia',
  SA: 'South Australia',
  TAS: 'Tasmania',
  ACT: 'Australian Capital Territory',
  NT: 'Northern Territory',
}

function daysUntil(isoDate: string): number {
  const target = new Date(`${isoDate}T00:00:00Z`).getTime()
  const today = new Date()
  const start = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())
  return Math.ceil((target - start) / 86_400_000)
}

export function YourElectionsPanel({
  state,
  district,
  unavailable,
}: {
  state: string | null
  district: StateDistrictResult | null
  unavailable: string | null
}) {
  const jurisdiction = state ? STATE_NAMES[state] : null
  const election = STATE_AND_TERRITORY_ELECTIONS.find(entry => entry.jurisdiction === jurisdiction)
  const ready = state ? STATE_GET_READY[state] : null

  return (
    <div className="space-y-3 border-t border-border pt-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Your elections</p>
      <div>
        <p className="text-sm font-medium text-foreground">Federal</p>
        <p className="text-sm text-muted-foreground">
          Next federal election: {FEDERAL_ELECTION_WINDOW.label}. No date has been set.
        </p>
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">State or territory</p>
        {district ? (
          <>
            <p className="text-sm text-foreground">{district.district}</p>
            {district.region && <p className="text-sm text-muted-foreground">Region: {district.region}</p>}
            {district.upperHouse && <p className="text-sm text-muted-foreground">{district.upperHouse}</p>}
            {district.note && <p className="text-sm text-muted-foreground">{district.note}</p>}
            <p className="text-xs text-muted-foreground">
              Current member not shown: the state parliament member list could not be verified from an official page in this update.
            </p>
            <p className="text-xs text-muted-foreground">
              Boundary source:{' '}
              <a href={district.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                {district.source}
              </a>
            </p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {unavailable ?? 'Add a street address or use your location to find the state district. A postcode alone is not enough.'}
          </p>
        )}
        {election && (
          <p className="mt-1 text-sm tabular-nums text-foreground">
            {election.dateLabel}
            {election.certainty !== 'Due by' && election.isoDate ? ` · ${daysUntil(election.isoDate)} days` : ''}
            {' · '}
            {election.certainty}
          </p>
        )}
      </div>
      {ready && (
        <div>
          <p className="text-sm font-medium text-foreground">How to get ready</p>
          <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
            {ready.points.map(point => <li key={point}>{point}</li>)}
          </ul>
          <a href={ready.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs underline hover:text-foreground">
            {ready.source}
          </a>
        </div>
      )}
    </div>
  )
}
