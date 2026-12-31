import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { selectOutsideOutcomes } from '@/lib/outside-markets'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '../../..')

function read(relativePath: string) {
  return readFileSync(path.join(repoRoot, relativePath), 'utf8')
}

describe('Home and Markets no longer use sample play markets', () => {
  it('does not import PLAY_MARKETS on Home or Markets', () => {
    expect(read('src/app/page.tsx')).not.toContain('PLAY_MARKETS')
    expect(read('src/app/markets/page.tsx')).not.toContain('PLAY_MARKETS')
    expect(read('src/app/page.tsx')).not.toContain('Sample pool')
    expect(read('src/app/markets/page.tsx')).not.toContain('Sample pool')
  })

  it('reads Stickee forecasts without falling back to mock markets', () => {
    const source = read('src/lib/stickee-forecasts.ts')
    expect(source).toContain("from('issue_markets')")
    expect(source).not.toContain('PLAY_MARKETS')
    expect(source).toContain('13 March 2027')
    expect(source).toContain('August 2027 and May 2028')
  })

  it('does not fall back to mock bill markets when the database is empty', () => {
    const source = read('src/lib/predictions-db.ts')
    expect(source).not.toContain('allMarkets')
  })
})

describe('Outside market display rules', () => {
  it('drops placeholder outcomes and zero-volume 50 percent markets', () => {
    const outcomes = selectOutsideOutcomes([
      { groupItemTitle: 'Labor', outcomePrices: '["0.79","0.21"]', volume: 100 },
      { groupItemTitle: 'Party A', outcomePrices: '["0.5","0.5"]', volume: 0 },
      { groupItemTitle: 'Candidate B', outcomePrices: '["0.495","0.505"]', volume: 0 },
    ])
    expect(outcomes).toEqual([{ label: 'Labor', yesPercent: 79 }])
  })

  it('labels Polymarket as reference odds and withholds Kalshi prices', () => {
    const source = read('src/components/OutsideMarketList.tsx')
    expect(source).toContain('Outside market odds (Polymarket), for reference')
    expect(source).toContain('free points only')
    expect(source).toContain('does not display Kalshi prices')
    expect(source).not.toContain('api.elections.kalshi.com')
  })
})
