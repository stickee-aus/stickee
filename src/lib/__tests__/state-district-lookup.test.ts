import { describe, it, expect } from 'vitest'
import { lookupStateDistrict, stateDistrictUnavailable } from '@/lib/state-district-lookup'

describe('state district lookup', () => {
  it('matches the two Shailer Park test points to Queensland districts', () => {
    const aldora = lookupStateDistrict(-27.6671912, 153.1886601, 'QLD')
    const bryants = lookupStateDistrict(-27.6390142, 153.1634907, 'QLD')
    expect(aldora?.district).toBeTruthy()
    expect(bryants?.district).toBeTruthy()
  })

  it('does not guess a district for Western Australia or the Northern Territory', () => {
    expect(lookupStateDistrict(-31.95, 115.86, 'WA')).toBeNull()
    expect(stateDistrictUnavailable('WA')).toContain('reuse permission')
    expect(lookupStateDistrict(-12.46, 130.84, 'NT')).toBeNull()
    expect(stateDistrictUnavailable('NT')).toContain('2019')
  })
})
