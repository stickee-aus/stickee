import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { filesToFetch, matchMember, parseDivisions } from '../../../scripts/lib/hansard-divisions.mjs'
import { newSittingFiles } from '../../../scripts/lib/hansard-index.mjs'
import { datasetContentChanged } from '../../../scripts/lib/parliament-dataset.mjs'
import { listingLooksBlocked, parseBillsListing } from '../../../scripts/lib/bills-listing.mjs'
import { billIdFromOriginatingUri, parseActsPayload } from '../../../scripts/lib/acts-feed.mjs'
import {
  absorbPrefixedTitles,
  extractBillTitles,
  extractBillsFromXml,
  joinActs,
  matchBillToAct,
  mergeBillMentions,
} from '../../../scripts/lib/hansard-bills.mjs'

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

  it('treats a sitting day missing from the stored dates as a new OpenAustralia file', () => {
    const index = '<a href="2026-11-26.xml">2026-11-26.xml</a><a href="2026-12-01.xml">2026-12-01.xml</a>'
    expect(newSittingFiles(index, ['2026-11-26'], '2025-07-22')).toEqual(['2026-12-01.xml'])
    expect(newSittingFiles(index, ['2026-11-26', '2026-12-01'], '2025-07-22')).toEqual([])
  })

  it('does not treat a retrieval timestamp alone as a data change', () => {
    const previous = { provenance: { retrievedAt: '2026-12-30T00:00:00.000Z', divisionCount: 1 }, divisions: [{ id: 'a' }] }
    const next = { provenance: { retrievedAt: '2026-12-31T00:00:00.000Z', divisionCount: 1 }, divisions: [{ id: 'a' }] }
    expect(datasetContentChanged(previous, next)).toBe(false)
    expect(datasetContentChanged(previous, { ...next, divisions: [{ id: 'b' }] })).toBe(true)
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

describe('Hansard bills parser', () => {
  it('splits cognate headings and ignores a stage with no bill context', () => {
    expect(extractBillTitles('Domestic Gas Reservation Bill 2026, Domestic Gas Reservation Levy Bill 2026')).toEqual([
      'Domestic Gas Reservation Bill 2026',
      'Domestic Gas Reservation Levy Bill 2026',
    ])
    expect(extractBillTitles('Aldcroft, Mr William Thomas (Bill), OAM')).toEqual([])
    expect(extractBillTitles('Combatting Antisemitism, Hate and Extremism (Criminal and Migration Laws) Bill 2026')).toEqual([
      'Combatting Antisemitism, Hate and Extremism (Criminal and Migration Laws) Bill 2026',
    ])
    expect(extractBillTitles('Online Gambling, Surveillance Legislation Amendment (Identify and Disrupt) Bill 2021')).toEqual([
      'Surveillance Legislation Amendment (Identify and Disrupt) Bill 2021',
    ])
    expect(extractBillTitles('Public Governance, Performance and Accountability Amendment (Local Industry Preference) Bill 2026')).toEqual([
      'Public Governance, Performance and Accountability Amendment (Local Industry Preference) Bill 2026',
    ])
  })

  it('merges the same bill across chambers and keeps only supported stages', () => {
    const house = extractBillsFromXml(fixture('hansard-bills-house.xml'), {
      date: '2026-11-25',
      chamber: 'House of Representatives',
      url: 'https://www.openaustralia.org.au/debates/?id=2026-11-25',
    })
    const senate = extractBillsFromXml(fixture('hansard-bills-senate.xml'), {
      date: '2026-11-26',
      chamber: 'Senate',
      url: 'https://www.openaustralia.org.au/senate/?id=2026-11-26',
    })
    const bills = mergeBillMentions([...house, ...senate])
    const trade = bills.find(bill => bill.title === 'Trade and Investment Agreements (Consultation) Bill 2026')
    const gas = bills.find(bill => bill.title === 'Domestic Gas Reservation Bill 2026')
    const appropriation = bills.find(bill => bill.title === 'Appropriation Bill (No. 1) 2026-2027')
    expect(trade?.chambers).toEqual(['House of Representatives', 'Senate'])
    expect(trade?.firstDebated).toBe('2026-11-25')
    expect(trade?.lastDebated).toBe('2026-11-26')
    expect(trade?.divisionCount).toBe(2)
    expect(trade?.stage).toBe('Third Reading')
    expect(gas?.stage).toBeNull()
    expect(gas?.status).toBe('last debated 2026-11-25')
    expect(appropriation?.stage).toBe('Committee of the Whole')
  })

  it('folds a topic-list heading into the bill title it ends with', () => {
    const bills = absorbPrefixedTitles([
      {
        id: 'online-safety',
        title: 'Online Safety Amendment (Digital Duty of Care) Bill 2026',
        chambers: ['Senate'],
        firstDebated: '2026-11-26',
        lastDebated: '2026-11-26',
        divisionCount: 1,
        stage: 'Second Reading',
        status: 'Second Reading',
        sourceUrl: 'https://www.openaustralia.org.au/senate/?id=2026-11-26',
        divisions: [{ chamber: 'Senate', id: '2026-11-26-1' }],
      },
      {
        id: 'prefixed',
        title: "St David's Anglican Church, Online Safety Amendment (Digital Duty of Care) Bill 2026",
        chambers: ['Senate'],
        firstDebated: '2026-11-20',
        lastDebated: '2026-11-20',
        divisionCount: 0,
        stage: null,
        status: 'last debated 2026-11-20',
        sourceUrl: 'https://www.openaustralia.org.au/senate/?id=2026-11-20',
        divisions: [],
      },
    ])
    expect(bills).toHaveLength(1)
    expect(bills[0].title).toBe('Online Safety Amendment (Digital Duty of Care) Bill 2026')
    expect(bills[0].firstDebated).toBe('2026-11-20')
    expect(bills[0].divisionCount).toBe(1)
  })

  it('marks a bill passed when its title matches an Act', () => {
    const acts = [
      { id: 'C2026A00001', title: 'Trade and Investment Agreements (Consultation) Act 2026', url: 'https://www.legislation.gov.au/C2026A00001' },
      { id: 'C2026A00002', title: 'Appropriation Act (No. 1) 2026-2027', url: 'https://www.legislation.gov.au/C2026A00002' },
    ]
    expect(matchBillToAct('Trade and Investment Agreements (Consultation) Bill 2026', acts)?.id).toBe('C2026A00001')
    expect(matchBillToAct('Appropriation Bill (No. 1) 2025-2026', acts)).toBeNull()
    expect(matchBillToAct('Appropriation Bill (No. 1) 2026-2027', acts)?.id).toBe('C2026A00002')
    expect(matchBillToAct('Example Reform Bill 2025', [
      { id: 'C2026A00003', title: 'Example Reform Act 2026', url: 'https://www.legislation.gov.au/C2026A00003' },
    ])?.id).toBe('C2026A00003')
    const kept = joinActs(
      [
        { title: 'Copyright Amendment Bill 2025', status: 'Second Reading' },
        { title: 'Copyright Amendment Bill 2026', status: 'Third Reading' },
      ],
      [{ id: 'C2026A00029', title: 'Copyright Amendment Act 2026', url: 'https://www.legislation.gov.au/C2026A00029' }],
    )
    expect(kept[0].actId).toBeNull()
    expect(kept[1].status).toBe('Passed, became Copyright Amendment Act 2026')
    const joined = joinActs(
      [{ title: 'Trade and Investment Agreements (Consultation) Bill 2026', status: 'Third Reading' }],
      acts,
    )
    expect(joined[0].status).toBe('Passed, became Trade and Investment Agreements (Consultation) Act 2026')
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
