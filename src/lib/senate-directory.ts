import type { MP } from '@/types'
import { SENATORS, STATE_LABEL, type SenatorRecord, type SenatorState } from '@/data/senators'

export interface SenateDirectoryMember extends MP {
  state: SenatorState | null
  officialParty: string
}

const STATE_ALIASES: Record<string, SenatorState> = {
  nsw: 'NSW',
  'new south wales': 'NSW',
  vic: 'VIC',
  victoria: 'VIC',
  qld: 'QLD',
  queensland: 'QLD',
  wa: 'WA',
  'western australia': 'WA',
  sa: 'SA',
  'south australia': 'SA',
  tas: 'TAS',
  tasmania: 'TAS',
  act: 'ACT',
  'australian capital territory': 'ACT',
  'the australian capital territory': 'ACT',
  nt: 'NT',
  'northern territory': 'NT',
  'the northern territory': 'NT',
}

export function resolveSenatorState(value: string | null | undefined): SenatorState | null {
  if (!value) return null
  return STATE_ALIASES[value.trim().toLowerCase()] ?? null
}

export function senatorForLabel(state: SenatorState | null, fallback: string): string {
  if (!state) return fallback
  return `Senator for ${STATE_LABEL[state]}`
}

export function fallbackSenateMembers(): SenateDirectoryMember[] {
  return SENATORS.map((senator, index) => toDirectoryMember(senator, index))
}

export function toDirectoryMember(senator: SenatorRecord, index: number): SenateDirectoryMember {
  return {
    id: senator.id,
    name: senator.name,
    party: senator.party,
    electorate: senator.state,
    seatIndex: index,
    stickeeScore: 0,
    state: senator.state,
    officialParty: senator.party,
  }
}

export function senateMembersFromLive(
  liveMembers: Array<{ id: string; name: string; party: string; electorate: string }>,
): SenateDirectoryMember[] {
  if (liveMembers.length === 0) return fallbackSenateMembers()

  return liveMembers.map((member, index) => {
    const matched = SENATORS.find(senator => senator.name.toLowerCase() === member.name.toLowerCase())
    const state = resolveSenatorState(member.electorate) ?? matched?.state ?? null
    return {
      id: matched?.id ?? member.id,
      name: member.name,
      party: member.party,
      electorate: state ?? member.electorate,
      seatIndex: index,
      stickeeScore: 0,
      state,
      officialParty: matched?.party ?? member.party,
    }
  })
}

export function senatePartyCounts(members: Array<{ party: string }>): Record<string, number> {
  return members.reduce<Record<string, number>>((counts, member) => {
    counts[member.party] = (counts[member.party] ?? 0) + 1
    return counts
  }, {})
}

export function senatePartyLabel(party: string): string {
  if (party === 'One Nation' || party === 'ONP' || party === "Pauline Hanson's One Nation" || party === "Pauline Hanson's One Nation Party") {
    return "Pauline Hanson's One Nation"
  }
  return party
}

export function senatorPartyColor(party: string): string {
  if (party === 'Australian Labor Party' || party === 'Labor') return '#E53935'
  if (party === 'Australian Greens' || party === 'Greens') return '#2E7D32'
  if (
    party === 'Liberal Party of Australia' ||
    party === 'The Nationals' ||
    party === 'Liberal National Party of Queensland' ||
    party === 'Country Liberal Party' ||
    party === 'Coalition'
  ) {
    return '#1565C0'
  }
  if (party === 'One Nation' || party === "Pauline Hanson's One Nation") return '#FF6F00'
  if (party === 'Independent') return '#EC407A'
  if (party === 'Jacqui Lambie Network') return '#7C3AED'
  if (party === 'United Australia Party') return '#F59E0B'
  if (party === "Australia's Voice") return '#14B8A6'
  return '#64748B'
}
