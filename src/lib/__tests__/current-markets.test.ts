import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { formatUpdatedAgo, brisbaneToday, daysUntil, countdownLabel } from '@/lib/market-freshness'
import { getMarketCountdowns } from '@/lib/countdowns'
import { buildOddsSnapshotView, findPastOutcome, formatChangePts, sparklineFor } from '@/lib/odds-snapshot'
import { billQuestionsFromRepo } from '@/lib/stickee-forecasts'
import { buildNextSnapshot, pruneHistory, selectOutcomes } from '../../../scripts/sync-polymarket-odds.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '../../..')

function read(relativePath: string) {
  return readFileSync(path.join(repoRoot, relativePath), 'utf8')
}

describe('Market freshness', () => {
  it('formats the snapshot age in minutes, hours, and days', () => {
    const now = new Date('2026-12-31T14:10:00.000Z')
    expect(formatUpdatedAgo('2026-12-31T14:09:40.000Z', now)).toBe('Updated just now')
    expect(formatUpdatedAgo('2026-12-31T14:09:00.000Z', now)).toBe('Updated 1 min ago')
    expect(formatUpdatedAgo('2026-12-31T13:40:00.000Z', now)).toBe('Updated 30 min ago')
    expect(formatUpdatedAgo('2026-12-31T12:10:00.000Z', now)).toBe('Updated 2 hours ago')
    expect(formatUpdatedAgo(null, now)).toBe('Update time unavailable')
  })

  it('counts calendar days in Australia/Brisbane', () => {
    expect(brisbaneToday(new Date('2026-12-31T13:30:00.000Z'))).toBe('2026-12-31')
    expect(brisbaneToday(new Date('2026-12-31T14:30:00.000Z'))).toBe('2027-01-01')
    expect(daysUntil('2027-03-13', new Date('2026-12-31T04:00:00.000Z'))).toBe(72)
    expect(countdownLabel('nsw', 72)).toBe('NSW election in 72 days')
    expect(countdownLabel('sitting', 33)).toBe('Parliament sits again in 33 days')
  })
})

describe('Countdowns', () => {
  it('uses the NSW election date and the next House sitting day', () => {
    const countdowns = getMarketCountdowns(new Date('2026-12-31T04:00:00.000Z'))
    expect(countdowns.nsw.label).toBe('NSW election in 72 days')
    expect(countdowns.nsw.sourceUrl).toContain('elections.nsw.gov.au')
    expect(countdowns.sitting.nextSitting).toBe('2027-02-02')
    expect(countdowns.sitting.label).toBe('Parliament sits again in 33 days')
    expect(countdowns.sitting.sourceUrl).toContain('pmc.gov.au')
  })
})

describe('Odds movement', () => {
  const history = [
    {
      capturedAt: '2026-12-30T10:00:00.000Z',
      events: [{ slug: 'nsw', outcomes: [{ label: 'Labor', yesPercent: 77 }] }],
    },
    {
      capturedAt: '2026-12-31T09:00:00.000Z',
      events: [{ slug: 'nsw', outcomes: [{ label: 'Labor', yesPercent: 79 }] }],
    },
    {
      capturedAt: '2026-12-31T14:00:00.000Z',
      events: [{ slug: 'nsw', outcomes: [{ label: 'Labor', yesPercent: 80 }] }],
    },
  ]

  it('uses the latest snapshot at least 24 hours old', () => {
    expect(findPastOutcome(history, 'nsw', 'Labor', '2026-12-31T14:00:00.000Z')).toBe(77)
    expect(formatChangePts(3)).toBe('▲ 3 pts')
    expect(formatChangePts(-2)).toBe('▼ 2 pts')
    expect(formatChangePts(null)).toBe('Not enough history yet')
  })

  it('builds a sparkline and withholds a 24-hour change when history is short', () => {
    expect(sparklineFor(history, 'nsw', 'Labor')).toEqual([77, 79, 80])
    const short = buildOddsSnapshotView({
      source: 'Polymarket',
      capturedAt: '2026-12-31T14:00:00.000Z',
      events: [{
        source: 'Polymarket',
        title: 'NSW',
        url: 'https://polymarket.com/event/nsw',
        updatedAt: null,
        slug: 'nsw',
        outcomes: [{ label: 'Labor', yesPercent: 80 }],
      }],
      history: [history[2]],
    })
    expect(short.events[0].movement[0].changePts).toBeNull()
    expect(short.events[0].movement[0].sparkline).toEqual([80])
    expect(short.events[0].historyReady).toBe(false)
  })
})

describe('Odds history files', () => {
  it('prunes snapshots older than 30 days and appends the new point', () => {
    const now = Date.parse('2026-12-31T00:00:00.000Z')
    const kept = pruneHistory([
      { capturedAt: '2026-11-01T00:00:00.000Z', events: [] },
      { capturedAt: '2026-12-20T00:00:00.000Z', events: [] },
    ], now)
    expect(kept).toHaveLength(1)
    const next = buildNextSnapshot({
      existing: { history: kept },
      events: [{ slug: 'nsw', title: 'NSW', url: 'https://polymarket.com/event/nsw', outcomes: [{ label: 'Labor', yesPercent: 80 }] }],
      capturedAt: '2026-12-31T00:00:00.000Z',
      nowMs: now,
    })
    expect(next.history).toHaveLength(2)
    expect(next.source).toBe('Polymarket')
  })

  it('drops placeholder Polymarket outcomes', () => {
    expect(selectOutcomes([
      { groupItemTitle: 'Labor', outcomePrices: '["0.8","0.2"]', volume: 10 },
      { groupItemTitle: 'Party A', outcomePrices: '["0.5","0.5"]', volume: 0 },
    ])).toEqual([{ label: 'Labor', yesPercent: 80 }])
  })
})

describe('New bill questions', () => {
  it('creates a Will it pass question and marks bills first debated within 7 Brisbane days', () => {
    const questions = billQuestionsFromRepo(new Date('2026-11-27T04:00:00.000Z'))
    const fresh = questions.filter(item => item.isNew)
    expect(fresh.length).toBeGreaterThan(0)
    expect(fresh.every(item => item.question.startsWith('Will ') && item.question.endsWith(' pass Parliament?'))).toBe(true)
    expect(fresh.every(item => item.probability === null)).toBe(true)
  })

  it('does not mark older bills as New', () => {
    const questions = billQuestionsFromRepo(new Date('2026-12-31T04:00:00.000Z'))
    expect(questions.some(item => item.isNew)).toBe(false)
    expect(questions.some(item => item.question.includes('pass Parliament?'))).toBe(true)
  })
})

describe('Current markets wiring', () => {
  it('reads the committed snapshot and keeps Kalshi prices off the page', () => {
    expect(read('src/app/markets/page.tsx')).toContain('getOddsSnapshot')
    expect(read('src/app/page.tsx')).toContain('MarketCountdown')
    expect(read('src/components/OutsideMarketList.tsx')).toContain('UpdatedAgo')
    expect(read('src/components/OutsideMarketList.tsx')).toContain('does not display Kalshi prices')
    expect(read('src/components/OutsideMarketList.tsx')).not.toContain('api.elections.kalshi.com')
    expect(read('.github/workflows/sync-parliament-data.yml')).toContain('scripts/sync-polymarket-odds.mjs')
    expect(read('.github/workflows/sync-parliament-data.yml')).toContain("cron: '*/30 * * * *'")
    expect(read('scripts/sync-polymarket-odds.mjs')).not.toContain('kalshi.com')
    expect(read('src/data/odds-history/polymarket.json')).toContain('"source": "Polymarket"')
  })
})
