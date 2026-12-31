import records from '@/data/senate-voting-records.json'
import { SENATORS } from '@/data/senators'
import type { RecordedVote } from '@/lib/mp-voting'

export interface SenateDivisionRow {
  id: string
  date: string
  title: string
  ayes: number
  noes: number
  outcome: string
  url: string
  vote: RecordedVote
}

export interface SenateVotingAnalysis {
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

export const senateVotingProvenance = records.provenance

export function getSenateDivisionRows(senatorId: string): SenateDivisionRow[] {
  const encoded = records.votes[senatorId as keyof typeof records.votes]
  if (!encoded) return []
  return records.divisions
    .map((division, index) => ({
      ...division,
      vote: VOTE_LABEL[encoded[index] ?? '-'] ?? 'Absent',
    }))
    .reverse()
}

export function analyseSenatorVotes(senatorId: string, party: string): SenateVotingAnalysis | null {
  const encoded = records.votes[senatorId as keyof typeof records.votes]
  if (!encoded) return null

  const aye = [...encoded].filter(vote => vote === 'A').length
  const no = [...encoded].filter(vote => vote === 'N').length
  const voted = aye + no
  const divisionCount = records.divisions.length
  const peers = SENATORS.filter(senator => senator.party === party && senator.id !== senatorId)

  let partyLineAligned = 0
  let crossFloor = 0
  let partyLineComparable = 0

  if (party !== 'Independent' && peers.length > 0) {
    for (let index = 0; index < divisionCount; index += 1) {
      const vote = encoded[index]
      if (vote !== 'A' && vote !== 'N') continue
      let peerAye = 0
      let peerNo = 0
      for (const peer of peers) {
        const peerVote = records.votes[peer.id as keyof typeof records.votes]?.[index]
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
