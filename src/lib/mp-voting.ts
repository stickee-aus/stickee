import records from '@/data/mp-voting-records.json'
import { FARRER_MEMBER_PROVENANCE, MPs } from '@/lib/mock-data'

export type RecordedVote = 'Aye' | 'No' | 'Absent'

export interface DivisionRecord {
  id: string
  date: string
  title: string
  ayes: number
  noes: number
  outcome: string
  url: string
}

export interface MpDivisionRow extends DivisionRecord {
  vote: RecordedVote
}

export interface MpVotingAnalysis {
  divisionCount: number
  voted: number
  aye: number
  no: number
  absent: number
  attendanceRate: number
  partyLineAligned: number
  crossFloor: number
  partyLineComparable: number
  partyLineKind: 'party' | 'independent' | 'sole-member'
}

const VOTE_LABEL: Record<string, RecordedVote> = {
  A: 'Aye',
  N: 'No',
  '-': 'Absent',
}

export const votingProvenance = records.provenance

const VOTE_FROM: Record<string, string> = {
  'mp-coalition-18': FARRER_MEMBER_PROVENANCE.swornIn,
}

function inVoteWindow(mpId: string, date: string) {
  const from = VOTE_FROM[mpId]
  return !from || date >= from
}

export function getDivisionRows(mpId: string): MpDivisionRow[] {
  const encoded = records.votes[mpId as keyof typeof records.votes]
  if (!encoded) return []
  return records.divisions
    .map((division, index) => ({
      ...division,
      vote: VOTE_LABEL[encoded[index] ?? '-'] ?? 'Absent',
    }))
    .filter(division => inVoteWindow(mpId, division.date))
    .reverse()
}

export function analyseMpVotes(mpId: string, party: string): MpVotingAnalysis | null {
  const encoded = records.votes[mpId as keyof typeof records.votes]
  if (!encoded) return null

  const windowIndexes = records.divisions
    .map((division, index) => ({ division, index }))
    .filter(item => inVoteWindow(mpId, item.division.date))

  const aye = windowIndexes.filter(item => encoded[item.index] === 'A').length
  const no = windowIndexes.filter(item => encoded[item.index] === 'N').length
  const voted = aye + no
  const divisionCount = windowIndexes.length
  const peers = MPs.filter(mp => mp.party === party && mp.id !== mpId)

  let partyLineAligned = 0
  let crossFloor = 0
  let partyLineComparable = 0

  if (party !== 'Independent' && peers.length > 0) {
    for (const item of windowIndexes) {
      const vote = encoded[item.index]
      if (vote !== 'A' && vote !== 'N') continue
      let peerAye = 0
      let peerNo = 0
      for (const peer of peers) {
        const peerVote = records.votes[peer.id as keyof typeof records.votes]?.[item.index]
        if (peerVote === 'A') peerAye += 1
        if (peerVote === 'N') peerNo += 1
      }
      if (peerAye === peerNo) continue
      partyLineComparable += 1
      const partyVote = peerAye > peerNo ? 'A' : 'N'
      if (vote === partyVote) partyLineAligned += 1
      else crossFloor += 1
    }
  }

  return {
    divisionCount,
    voted,
    aye,
    no,
    absent: divisionCount - voted,
    attendanceRate: divisionCount === 0 ? 0 : voted / divisionCount,
    partyLineAligned,
    crossFloor,
    partyLineComparable,
    partyLineKind: party === 'Independent' ? 'independent' : peers.length === 0 ? 'sole-member' : 'party',
  }
}

export function formatDivisionDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatPercent(rate: number): string {
  return `${(rate * 100).toFixed(1)}%`
}
