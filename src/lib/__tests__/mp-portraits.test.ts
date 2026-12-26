import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { MPs } from '@/lib/mock-data'
import { MP_PORTRAITS, getMpPortrait } from '@/lib/mp-portraits'

const here = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(here, '../../..')

function read(relativePath: string) {
  return readFileSync(path.join(repoRoot, relativePath), 'utf8')
}

describe('MP portraits', () => {
  it('gives every House MP in mock data a verified portrait URL', () => {
    expect(MPs).toHaveLength(150)
    for (const mp of MPs) {
      const portrait = getMpPortrait(mp.id)
      expect(portrait?.url).toMatch(/^https:\/\/(www\.aph\.gov\.au|thumb\.wikimedia\.org)\//)
    }
    expect(Object.keys(MP_PORTRAITS)).toHaveLength(150)
  })

  it('uses the official Parliament portrait for Rebekha Sharkie', () => {
    expect(getMpPortrait('mp-ca-1')?.url).toBe('https://www.aph.gov.au/api/parliamentarian/265980/image')
  })

  it('does not use pravatar or other stock face services', () => {
    const files = [
      'src/components/MPAvatar.tsx',
      'src/components/HouseChamber.tsx',
      'src/components/ShapeParliamentPanel.tsx',
      'src/components/ParliamentMap.tsx',
      'src/lib/mp-portraits.ts',
      'next.config.ts',
    ]
    for (const file of files) {
      expect(read(file)).not.toContain('pravatar')
    }
    expect(read('src/components/MPAvatar.tsx')).toContain('onError')
    expect(read('src/components/MPAvatar.tsx')).toContain('getInitials')
  })
})
