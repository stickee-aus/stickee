export interface Objective {
  id: string
  title: string
  detail: string
  points: number
  href: string
  cta: string
}

export const OBJECTIVES: Objective[] = [
  {
    id: 'find-electorate',
    title: 'Find your electorate and federal MP',
    detail: 'Enter your postcode and confirm the electorate that matches where you live.',
    points: 100,
    href: '/',
    cta: 'Look up postcode',
  },
  {
    id: 'check-mp-vote',
    title: 'Check how your MP voted on an issue',
    detail: 'Open an issue or your representative’s page and look for the voting record.',
    points: 100,
    href: '/issues',
    cta: 'Open issues',
  },
  {
    id: 'explore-issues',
    title: 'Explore 2 national issues',
    detail: 'Read two issue pages and check the source notes on each.',
    points: 150,
    href: '/issues',
    cta: 'Browse issues',
  },
  {
    id: 'election-info',
    title: 'Check election and AEC enrolment info',
    detail: 'Open the Elections page and follow the official AEC links if you need them.',
    points: 100,
    href: '/elections',
    cta: 'Open Elections',
  },
  {
    id: 'first-prediction',
    title: 'Make your first play-points prediction',
    detail: 'Use free points on a sample market. Points have no cash value.',
    points: 100,
    href: '/markets',
    cta: 'Open Markets',
  },
  {
    id: 'draft-message',
    title: 'Draft a message to your representative',
    detail: 'Open Contact your rep and start a message in your own words.',
    points: 150,
    href: '/campaigns',
    cta: 'Contact your rep',
  },
]

export const OBJECTIVES_KEY = 'stickee:objectives'
export const ISSUE_VISITS_KEY = 'stickee:issue-visits'

export function readCompletedObjectives(): string[] {
  try {
    const raw = localStorage.getItem(OBJECTIVES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as string[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeCompletedObjectives(ids: string[]) {
  try {
    localStorage.setItem(OBJECTIVES_KEY, JSON.stringify(ids))
    window.dispatchEvent(new Event('stickee:objectives'))
  } catch {
    /* ignore */
  }
}

export function readIssueVisits(): string[] {
  try {
    const raw = localStorage.getItem(ISSUE_VISITS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as string[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function recordIssueVisit(id: string) {
  const visits = new Set(readIssueVisits())
  visits.add(id)
  try {
    localStorage.setItem(ISSUE_VISITS_KEY, JSON.stringify([...visits]))
  } catch {
    /* ignore */
  }
  return visits.size
}
