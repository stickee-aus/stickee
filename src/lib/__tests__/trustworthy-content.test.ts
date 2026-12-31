import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { MPs, FARRER_MEMBER_PROVENANCE } from '@/lib/mock-data'
import { SENATORS } from '@/data/senators'
import { senatePartyLabel } from '@/lib/senate-directory'

function read(relativePath: string) {
  return readFileSync(path.join(process.cwd(), relativePath), 'utf8')
}

describe('Farrer sitting member', () => {
  it('lists David Farley for Farrer and cites the official sources', () => {
    const farrer = MPs.find(mp => mp.electorate === 'Farrer')
    expect(farrer?.name).toBe('David Farley')
    expect(farrer?.party).toBe('One Nation')
    expect(MPs.some(mp => mp.name === 'Sussan Ley')).toBe(false)
    expect(FARRER_MEMBER_PROVENANCE.sources.map(source => source.url).join(' ')).toContain('aec.gov.au')
    expect(FARRER_MEMBER_PROVENANCE.sources.map(source => source.url).join(' ')).toContain('MPID=62329')
    expect(read('src/lib/mock-data.ts')).toContain('aec.gov.au/Elections/supplementary_by_elections/2026-farrer')
  })
})

describe('Visible data dates and Senate party names', () => {
  it('shows voting, Senate, and election dates from the data metadata', () => {
    expect(read('src/app/mp/[id]/page.tsx')).toContain('Data up to')
    expect(read('src/components/MpVotingRecord.tsx')).toContain('votingProvenance.dataUpTo')
    expect(read('src/app/leaders/page.tsx')).toContain('SENATOR_LIST_PROVENANCE.asAt')
    expect(read('src/app/leaders/page.tsx')).toContain('SENATOR_LIST_PROVENANCE.retrieved')
    expect(read('src/app/elections/page.tsx')).toContain('ELECTION_CALENDAR_RETRIEVED')
    expect(read('src/app/elections/page.tsx')).toContain('Dates verified')
  })

  it('names Pauline Hanson\'s One Nation in full on the Senate list', () => {
    expect(SENATORS.filter(senator => senator.partyCode === 'ON').every(senator => senator.party === "Pauline Hanson's One Nation")).toBe(true)
    expect(senatePartyLabel('One Nation')).toBe("Pauline Hanson's One Nation")
    expect(read('src/app/leaders/page.tsx')).toContain('senatePartyLabel')
  })

  it('states the unset federal election date once on the election window card', () => {
    const card = read('src/components/ElectionWindowCard.tsx')
    const note = read('src/data/election-calendar.ts')
    expect(card).toContain('FEDERAL_ELECTION_WINDOW.note')
    expect(card).not.toContain('No date has been set.')
    expect(note.match(/No date has been set/g) ?? []).toHaveLength(1)
  })
})

describe('User-facing pages do not substitute sample records', () => {
  it('does not load mock issues, civic scores, or sample public profiles', () => {
    expect(read('src/lib/issues-db.ts')).not.toContain('mock-data')
    expect(read('src/app/impact/page.tsx')).not.toContain('CIVIC_PILLARS')
    expect(read('src/app/profile/page.tsx')).not.toContain('CIVIC_PILLARS')
    expect(read('src/app/u/[handle]/page.tsx')).not.toContain('MOCK_PROFILES')
    expect(read('src/app/simulator/page.tsx')).not.toContain('SimulatorClient')
    expect(read('src/components/ParliamentExperienceClient.tsx')).not.toContain('mockBillRows')
  })
})
