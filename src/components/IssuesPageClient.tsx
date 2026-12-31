'use client'

import { useState } from 'react'
import type { IssueMarket } from '@/lib/mock-market-data'
import type { IssueWithStats, IssuesDataSource } from '@/lib/issues-data'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { RecordRow } from '@/components/ui/record-row'
import { UnderlineTabs, type UnderlineTabItem } from '@/components/ui/underline-tabs'
import { EmptyState } from '@/components/ui/empty-state'

type StatusFilter = 'all' | 'active' | 'passed' | 'rejected'

const STATUS_TABS: UnderlineTabItem[] = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'passed', label: 'Passed' },
  { id: 'rejected', label: 'Rejected' },
]

const STATUS_CONFIG: Record<IssueWithStats['status'], { label: string }> = {
  active: { label: 'Active' },
  passed: { label: 'Passed' },
  rejected: { label: 'Rejected' },
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })
  } catch {
    return iso
  }
}

function IssueRow({
  issue,
  source,
}: {
  issue: IssueWithStats
  hasForecast?: boolean
  source: IssuesDataSource
}) {
  const config = STATUS_CONFIG[issue.status]

  const metaParts: string[] = []
  if (source === 'database' && issue.updatedAt) metaParts.push(`Updated ${formatDate(issue.updatedAt)}`)

  return (
    <RecordRow
      href={`/issue/${issue.id}`}
      label={issue.title}
      summary={issue.summary}
      meta={metaParts.length > 0 ? metaParts.join(' · ') : undefined}
      status={
        <span className="text-sm text-muted-foreground">
          {config.label}
        </span>
      }
    />
  )
}

export function IssuesPageClient({
  issues,
  markets,
  source,
}: {
  issues: IssueWithStats[]
  markets: Record<string, IssueMarket>
  source: IssuesDataSource
}) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  const filtered = issues.filter(issue => statusFilter === 'all' || issue.status === statusFilter)

  return (
    <PageShell>
      <PageHeader
        eyebrow="Australia · Issues"
        title="Issues"
        summary="What major problems is Australia dealing with, and why do they matter?"
        metadata={{ verification: source === 'database' ? 'verified' : 'unverified' }}
        metric={{ value: issues.length, label: 'Issues tracked' }}
      />

      <div className="mt-8">
        <UnderlineTabs items={STATUS_TABS} value={statusFilter} onChange={value => setStatusFilter(value as StatusFilter)} />
      </div>

      <div className="mt-2">
        {source === 'unavailable' ? (
          <EmptyState
            variant="unavailable"
            title="Issues could not be loaded"
            description="Stickee could not read the issues record. No sample issues are shown in its place."
          />
        ) : issues.length === 0 ? (
          <EmptyState
            variant="no-data"
            title="No verified issues are available"
            description="No verified data available."
          />
        ) : filtered.length === 0 ? (
          <EmptyState title="No issues match this filter" description="Try a different status filter." />
        ) : (
          <div role="list">
            {filtered.map(issue => (
              <div role="listitem" key={issue.id}>
                <IssueRow issue={issue} hasForecast={!!markets[issue.id]} source={source} />
              </div>
            ))}
          </div>
        )}
      </div>
    </PageShell>
  )
}
