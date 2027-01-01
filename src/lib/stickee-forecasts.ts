import billsData from '@/data/bills.json'
import { brisbaneToday } from '@/lib/market-freshness'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export interface StickeeForecast {
  id: string
  question: string
  category: string
  resolvesBy: string
  probability: number | null
  participants: number | null
  source: 'database' | 'awaiting-predictions'
  isNew?: boolean
}

interface BillRow {
  id: string
  title: string
  status: string
  firstDebated: string
  lastDebated: string
}

interface MarketRow {
  issue_id: string
  question: string
  category: string
  probability: number | string
  total_participants: number
  resolves_by: string
  status: string
}

const EVENT_QUESTIONS: StickeeForecast[] = [
  {
    id: 'nsw-election-2027-winner',
    question: 'Which party will win the most seats at the NSW election on 13 March 2027?',
    category: 'Elections',
    resolvesBy: '13 March 2027',
    probability: null,
    participants: null,
    source: 'awaiting-predictions',
  },
  {
    id: 'federal-election-window',
    question: 'Will the next federal election be held between August 2027 and May 2028?',
    category: 'Elections',
    resolvesBy: 'May 2028',
    probability: null,
    participants: null,
    source: 'awaiting-predictions',
  },
]

function daysSince(isoDate: string, now = new Date()): number {
  const today = brisbaneToday(now)
  const start = Date.parse(`${isoDate}T00:00:00+10:00`)
  const end = Date.parse(`${today}T00:00:00+10:00`)
  return Math.round((end - start) / 86400000)
}

export function billQuestionsFromRepo(now = new Date()): StickeeForecast[] {
  const open = (billsData.bills as BillRow[])
    .filter(bill => !bill.status.toLowerCase().startsWith('passed'))
    .sort((a, b) => b.lastDebated.localeCompare(a.lastDebated))

  const fresh = open.filter(bill => {
    const age = daysSince(bill.firstDebated, now)
    return age >= 0 && age < 7
  })
  const recent = open.slice(0, 5)
  const seen = new Set<string>()
  const selected = [...fresh, ...recent].filter(bill => {
    if (seen.has(bill.id)) return false
    seen.add(bill.id)
    return true
  })

  return selected.map(bill => {
    const age = daysSince(bill.firstDebated, now)
    return {
      id: `bill-${bill.id}`,
      question: `Will ${bill.title} pass Parliament?`,
      category: 'Bills',
      resolvesBy: bill.status,
      probability: null,
      participants: null,
      source: 'awaiting-predictions' as const,
      isNew: age >= 0 && age < 7,
    }
  })
}

function liveBillQuestions(): StickeeForecast[] {
  return billQuestionsFromRepo()
}

function toNumber(value: number | string | null | undefined): number | null {
  const parsed = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

export async function getStickeeForecasts(): Promise<{
  forecasts: StickeeForecast[]
  source: 'database' | 'unavailable'
}> {
  const slate = [...EVENT_QUESTIONS, ...liveBillQuestions()]
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key || !url.startsWith('http')) {
    return { forecasts: slate, source: 'unavailable' }
  }

  try {
    const supabase = await createServerSupabaseClient()
    const { data, error } = await supabase
      .from('issue_markets')
      .select('issue_id, question, category, probability, total_participants, resolves_by, status')
      .eq('is_test_fixture', false)
      .eq('status', 'active')
      .order('updated_at', { ascending: false })

    if (error || !data) {
      return { forecasts: slate, source: 'unavailable' }
    }

    const live = (data as MarketRow[]).map(row => ({
      id: row.issue_id,
      question: row.question,
      category: row.category,
      resolvesBy: row.resolves_by,
      probability: toNumber(row.probability),
      participants: row.total_participants,
      source: 'database' as const,
    }))

    const liveQuestions = new Set(live.map(item => item.question.toLowerCase()))
    const awaiting = slate.filter(item => !liveQuestions.has(item.question.toLowerCase()))
    return { forecasts: [...live, ...awaiting], source: 'database' }
  } catch {
    return { forecasts: slate, source: 'unavailable' }
  }
}
