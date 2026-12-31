import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { SENATORS, SENATOR_LIST_PROVENANCE } from '@/data/senators'
import { fallbackSenateMembers, senateMembersFromLive } from '@/lib/senate-directory'
import { STATE_AND_TERRITORY_ELECTIONS } from '@/data/election-calendar'

function read(relativePath: string) {
  return readFileSync(path.join(process.cwd(), relativePath), 'utf8')
}

describe('Senate fallback directory', () => {
  it('lists all 76 current senators from the Parliament of Australia list', () => {
    expect(SENATORS).toHaveLength(76)
    expect(SENATOR_LIST_PROVENANCE.count).toBe(76)
    expect(SENATOR_LIST_PROVENANCE.sourceUrl).toContain('aph.gov.au')
    expect(SENATOR_LIST_PROVENANCE.retrieved).toBe('2026-12-31')
    expect(new Set(SENATORS.map(senator => senator.id)).size).toBe(76)
  })

  it('keeps the Senate directory populated when live data is empty', () => {
    expect(fallbackSenateMembers()).toHaveLength(76)
    expect(senateMembersFromLive([])).toHaveLength(76)
    const leaders = read('src/app/leaders/page.tsx')
    expect(leaders).toContain('fallbackSenateMembers')
    expect(leaders).toContain('liveSenate.length > 0')
    expect(leaders).toContain('fallbackSenateMembers()')
  })

  it('lets live Senate data win when it is present', () => {
    const live = senateMembersFromLive([
      { id: 'senate-labor-1', name: 'Penny Wong', party: 'Labor', electorate: 'SA' },
    ])
    expect(live).toHaveLength(1)
    expect(live[0].id).toBe('sen-wong')
    expect(live[0].party).toBe('Labor')
  })

  it('links senators to a profile that does not invent Senate votes', () => {
    const profile = read('src/app/senator/[id]/page.tsx')
    expect(profile).toContain('SenatorVotingRecord')
    expect(profile).toContain('Data up to')
    expect(profile).not.toContain('PARTY_VOTE_MAP')
    expect(profile).not.toContain('Senate voting history is not yet shown for this senator.')
    expect(read('src/app/leaders/page.tsx')).toContain('/senator/')
  })
})

describe('Elections calendar', () => {
  it('includes only sourced state and territory dates', () => {
    expect(STATE_AND_TERRITORY_ELECTIONS.length).toBeGreaterThanOrEqual(8)
    for (const entry of STATE_AND_TERRITORY_ELECTIONS) {
      expect(entry.sourceUrl.startsWith('https://')).toBe(true)
      expect(entry.dateLabel.length).toBeGreaterThan(0)
    }
    const page = read('src/app/elections/page.tsx')
    expect(page).toContain('ElectionsReady')
    expect(read('src/components/ElectionsReady.tsx')).toContain('PostcodeForm')
    expect(page).not.toContain('electorate.aec.gov.au')
  })
})

describe('Cookie banner clearance', () => {
  it('reserves page space while the cookie banner is shown', () => {
    expect(read('src/components/CookieBanner.tsx')).toContain('--cookie-banner-space')
    expect(read('src/app/layout.tsx')).toContain('--cookie-banner-space')
  })
})
