import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { analyseMpVotes, getDivisionRows, votingProvenance } from '@/lib/mp-voting'

const records = JSON.parse(
  readFileSync(path.join(process.cwd(), 'src/data/mp-voting-records.json'), 'utf8')
) as {
  provenance: { divisionCount: number; from: string; to: string; source: string }
  divisions: unknown[]
  votes: Record<string, string>
}

describe('48th Parliament House division dataset', () => {
  it('records Hansard provenance, date range, and 354 divisions', () => {
    expect(votingProvenance.source).toContain('Parliament of Australia')
    expect(votingProvenance.source).toContain('OpenAustralia')
    expect(records.provenance.divisionCount).toBe(354)
    expect(records.divisions).toHaveLength(354)
    expect(records.provenance.from).toBe('2025-07-23')
    expect(records.provenance.to).toBe('2026-11-26')
  })

  it('matches Rowan Holzberger to 353 recorded divisions', () => {
    const analysis = analyseMpVotes('mp-labor-43', 'Labor')
    expect(analysis?.voted).toBe(353)
    expect(analysis?.divisionCount).toBe(354)
    expect(analysis?.aye).toBe(170)
    expect(analysis?.no).toBe(183)
    const rows = getDivisionRows('mp-labor-43')
    expect(rows).toHaveLength(354)
    expect(rows[0].date >= rows[rows.length - 1].date).toBe(true)
  })

  it('does not invent votes for an MP with no recorded divisions', () => {
    const analysis = analyseMpVotes('mp-labor-28', 'Labor')
    expect(analysis?.voted).toBe(0)
    expect(getDivisionRows('mp-labor-28').every(row => row.vote === 'Absent')).toBe(true)
  })

  it('covers 149 of 150 MPs with at least one recorded division', () => {
    const withVotes = Object.values(records.votes).filter(encoded => /[AN]/.test(encoded))
    expect(Object.keys(records.votes)).toHaveLength(150)
    expect(withVotes).toHaveLength(149)
  })
})
