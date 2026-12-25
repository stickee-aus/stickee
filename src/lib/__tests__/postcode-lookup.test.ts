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
})
