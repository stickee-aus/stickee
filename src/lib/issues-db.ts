import { createServerSupabaseClient } from '@/lib/supabase-server'
import {
  mapIssueMarketRecord,
  mapIssueMarketRecordToPredictionMarket,
  type IssueMarketRecord,
  type IssueWithStats,
  type IssuesDataSource,
} from '@/lib/issues-data'
import type { IssueMarket, PredictionMarket } from '@/lib/mock-market-data'

interface DBIssueRow {
  id: string
  title: string
  summary: string
  content: string
  what_is_happening: string
  who_supports: string
  who_opposes: string
  status: 'active' | 'passed' | 'rejected'
  mp_yes_count: number
  mp_no_count: number
  mp_abstain_count: number
  source_url: string | null
  updated_at: string
}

const ISSUE_ROW_COLUMNS =
  'id, title, summary, content, what_is_happening, who_supports, who_opposes, status, mp_yes_count, mp_no_count, mp_abstain_count, source_url, updated_at'

function mapIssueRow(row: DBIssueRow): IssueWithStats {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary,
    content: row.content,
    whatIsHappening: row.what_is_happening,
    whoSupports: row.who_supports,
    whoOpposes: row.who_opposes,
    status: row.status,
    voteSummary: {
      yes: row.mp_yes_count ?? 0,
      no: row.mp_no_count ?? 0,
      abstain: row.mp_abstain_count ?? 0,
    },
    updatedAt: row.updated_at,
    sourceUrl: row.source_url,
  }
}

export async function getIssuesPageData(): Promise<{
  issues: IssueWithStats[]
  markets: Record<string, IssueMarket>
  /** 'database' only when the issues below are real Supabase rows. An empty list is still database data. */
  source: IssuesDataSource
}> {
  try {
    const supabase = await createServerSupabaseClient()
    const [issuesRes, marketsRes] = await Promise.all([
      supabase
        .from('issues')
        .select(ISSUE_ROW_COLUMNS)
        .eq('is_test_fixture', false)
        .order('updated_at', { ascending: false }),
      supabase
        .from('issue_markets')
        .select('issue_id, question, category, status, probability, total_participants, resolves_by, yes_change, yes_volume, no_volume, yes_history')
        .eq('is_test_fixture', false),
    ])

    if (issuesRes.error || marketsRes.error) {
      return { issues: [], markets: {}, source: 'unavailable' }
    }

    const issueRows = (issuesRes.data ?? []) as DBIssueRow[]
    const marketRows = (marketsRes.data ?? []) as IssueMarketRecord[]

    return {
      issues: issueRows.map(mapIssueRow),
      markets: Object.fromEntries(
        marketRows.map(row => [row.issue_id, mapIssueMarketRecord(row)])
      ),
      source: 'database',
    }
  } catch {
    return { issues: [], markets: {}, source: 'unavailable' }
  }
}

export async function getIssueDetailData(issueId: string): Promise<{
  issue: IssueWithStats
  market: PredictionMarket | null
  source: 'database'
} | { unavailable: true } | null> {
  try {
    const supabase = await createServerSupabaseClient()
    const [issueRes, marketRes] = await Promise.all([
      supabase
        .from('issues')
        .select(ISSUE_ROW_COLUMNS)
        .eq('id', issueId)
        .eq('is_test_fixture', false)
        .maybeSingle(),
      supabase
        .from('issue_markets')
        .select('issue_id, question, category, status, probability, total_participants, resolves_by, yes_change, yes_volume, no_volume, yes_history, resolution_source')
        .eq('issue_id', issueId)
        .eq('is_test_fixture', false)
        .maybeSingle(),
    ])

    if (issueRes.error || marketRes.error) return { unavailable: true }

    if (issueRes.data) {
      return {
        issue: mapIssueRow(issueRes.data as DBIssueRow),
        market: marketRes.data ? mapIssueMarketRecordToPredictionMarket(marketRes.data as IssueMarketRecord) : null,
        source: 'database',
      }
    }

    return null
  } catch {
    return { unavailable: true }
  }
}
