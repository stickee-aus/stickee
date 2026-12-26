import { describe, it, expect } from 'vitest'
import { lookupDivision } from '@/lib/division-lookup'

describe('Federal division point-in-polygon lookup', () => {
  it('places Bryants Road, Shailer Park in Forde', () => {
    expect(lookupDivision(-27.6671912, 153.1886601)?.electorate).toBe('Forde')
  })

  it('places 2A Aldora Street, Shailer Park in Rankin', () => {
    expect(lookupDivision(-27.6390142, 153.1634907)?.electorate).toBe('Rankin')
  })

  it('distinguishes the two 4128 points from each other', () => {
    const forde = lookupDivision(-27.6671912, 153.1886601)
    const rankin = lookupDivision(-27.6390142, 153.1634907)
    expect(forde?.electorate).not.toBe(rankin?.electorate)
    expect(forde?.state).toBe('QLD')
    expect(rankin?.state).toBe('QLD')
  })

  it('returns null outside Australia', () => {
    expect(lookupDivision(51.5, -0.12)).toBeNull()
  })
})
