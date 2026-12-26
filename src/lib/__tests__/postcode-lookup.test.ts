import { describe, it, expect } from 'vitest'
import { lookupPostcode, normalizePostcode } from '@/lib/postcode-lookup'

describe('Postcode lookup', () => {
  it('normalises a 4-digit postcode', () => {
    expect(normalizePostcode('3000')).toBe('3000')
    expect(normalizePostcode(' 0800 ')).toBe('0800')
    expect(normalizePostcode('300')).toBeNull()
  })

  it('maps Melbourne 3000 to the Melbourne electorate', () => {
    const result = lookupPostcode('3000')
    expect(result?.state).toBe('VIC')
    expect(result?.electorates).toEqual(['Melbourne'])
  })

  it('returns more than one electorate when a postcode crosses a boundary', () => {
    const result = lookupPostcode('2600')
    expect(result?.electorates.length).toBeGreaterThan(1)
  })

  it('covers the requested capital and sample postcodes', () => {
    for (const pc of ['3000', '2000', '4000', '4128', '6000', '5000', '7000', '2600', '0800']) {
      expect(lookupPostcode(pc)?.postcode).toBe(pc)
    }
  })

  it('keeps Shailer Park on 4128 and marks it as spanning Forde and Rankin', () => {
    const result = lookupPostcode('4128')
    const suburb = result?.localities.find(item => item.locality === 'Shailer Park')
    expect(suburb?.electorates.sort()).toEqual(['Forde', 'Rankin'])
  })
})
