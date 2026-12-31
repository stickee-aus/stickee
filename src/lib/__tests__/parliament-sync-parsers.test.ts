import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { filesToFetch, matchMember, parseDivisions } from '../../../scripts/lib/hansard-divisions.mjs'
import { listingLooksBlocked, parseBillsListing } from '../../../scripts/lib/bills-listing.mjs'
import { billIdFromOriginatingUri, parseActsPayload } from '../../../scripts/lib/acts-feed.mjs'

const fixture = (name: string) => readFileSync(path.join(process.cwd(), 'scripts/fixtures', name), 'utf8')

const senators = [
  { id: 'sen-waters', name: 'Larissa Waters' },
  { id: 'sen-hanson-young', name: 'Sarah Hanson-Young' },
  { id: 'sen-canavan', name: 'Matthew Canavan' },
  { id: 'sen-nampijinpa-price', name: 'Jacinta Nampijinpa Price' },
  { id: 'sen-pocock-barbara', name: 'Barbara Pocock' },
  { id: 'sen-pocock-david', name: 'David Pocock' },
]

describe('Hansard division parser', () => {
  it('reads Senate divisions and maps hyphenated and shared surnames', () => {
    const parsed = parseDivisions(fixture('senate-division.xml'), '2026-11-26', {
      members: senators,
      chamberLabel: 'Senate',
      urlForDate: (date: string) => `https://www.openaustralia.org.au/senate/?id=${date}`,
    })
    expect(parsed.divisions).toHaveLength(2)
    expect(parsed.divisions[0].title).toContain('Treasury Laws Amendment Bill 2026')
    expect(parsed.divisions[0].outcome).toBe('Passed')
    expect(parsed.divisions[1].outcome).toBe('Negatived')
    expect(parsed.votes['sen-waters'][0]).toBe('A')
    expect(parsed.votes['sen-hanson-young'][0]).toBe('A')
    expect(parsed.votes['sen-nampijinpa-price'][0]).toBe('N')
    expect(parsed.votes['sen-pocock-barbara'][1]).toBe('A')
    expect(parsed.votes['sen-pocock-david'][1]).toBe('N')
    expect(parsed.unmatched.size).toBe(0)
  })

  it('reads a House division fixture', () => {
    const parsed = parseDivisions(fixture('house-division.xml'), '2026-11-26', {
      members: [
        { id: 'mp-labor-43', name: 'Rowan Holzberger' },
        { id: 'former-sussan-ley', name: 'Sussan Ley' },
      ],
      chamberLabel: 'House of Representatives',
      urlForDate: (date: string) => `https://www.openaustralia.org.au/debates/?id=${date}`,
    })
    expect(parsed.divisions[0].ayes).toBe(1)
    expect(parsed.votes['mp-labor-43']).toEqual(['A'])
    expect(parsed.votes['former-sussan-ley']).toEqual(['N'])
  })

  it('refetches new sitting days and the latest 14-day revision window', () => {
    const files = ['2026-11-01.xml', '2026-11-20.xml', '2026-11-26.xml', '2026-12-01.xml']
    const existing = new Set(['2026-11-01', '2026-11-20', '2026-11-26'])
    expect(filesToFetch(files, existing, 14)).toEqual(['2026-11-20.xml', '2026-11-26.xml', '2026-12-01.xml'])
  })

  it('does not match a vacancy row to a senator', () => {
    expect(matchMember('Vacancy', senators)).toBeNull()
  })
})

describe('Bills listing parser', () => {
  it('reads title, chamber, dates, sponsor, stage, and link', () => {
    const bills = parseBillsListing(
      fixture('bills-listing.html'),
      'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation',
    )
    expect(bills).toHaveLength(2)
    expect(bills[0]).toMatchObject({
      id: 'r7549',
      chamber: 'House of Representatives',
      introduced: '2026-10-08',
      sponsor: 'Ms Plibersek',
      stage: 'Assent',
      lastUpdated: '2026-12-02',
    })
    expect(bills[1].id).toBe('r7509')
    expect(bills[1].stage).toBe('Before Senate')
  })

  it('treats an APH WAF page as a block', () => {
    expect(listingLooksBlocked(403, 'Page Blocked by WAF')).toBe(true)
    expect(listingLooksBlocked(200, '<html>Bills</html>')).toBe(false)
  })
})

describe('Acts feed parser', () => {
  it('keeps Acts, drops instruments, and links an originating bill id', () => {
    const payload = JSON.parse(fixture('acts-titles.json'))
    const acts = parseActsPayload(payload, {
      r7549: { title: 'Child Support Bill', url: 'https://www.aph.gov.au/bill/r7549' },
    })
    expect(acts).toHaveLength(1)
    expect(acts[0].id).toBe('C2026A00114')
    expect(acts[0].registeredAt).toBe('2026-12-04')
    expect(acts[0].originatingBillId).toBe('r7549')
    expect(acts[0].originatingBillTitle).toBe('Child Support Bill')
    expect(billIdFromOriginatingUri(acts[0].originatingBillUri)).toBe('r7549')
  })
})
