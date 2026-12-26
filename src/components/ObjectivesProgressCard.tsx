'use client'

import Link from 'next/link'
import { OBJECTIVES } from '@/lib/objectives'
import { useObjectives } from '@/hooks/useObjectives'
import { usePlayWallet } from '@/hooks/usePlayWallet'
import { RollingNumber } from '@/components/RollingNumber'

export function ObjectivesProgressCard() {
  const { done, total, completed } = useObjectives()
  const { balance, hydrated } = usePlayWallet()
  const pct = Math.round((done / total) * 100)
  const next = OBJECTIVES.find(item => !completed.includes(item.id))

  return (
    <section className="border-b border-border pb-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Objectives</p>
          <h2 className="tabular-nums mt-1 text-lg font-semibold text-foreground">{done} of {total} complete</h2>
        </div>
        <p className="text-right text-sm font-medium text-foreground">
          <RollingNumber value={hydrated ? balance : null} suffix=" pts" />
        </p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-md bg-muted">
        <div className="h-full bg-[var(--status-positive)]" style={{ width: `${pct}%` }} />
      </div>
      {next ? (
        <Link href={next.href} className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-[var(--civic-accent)]">
          Next: {next.title}
        </Link>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">All current objectives are complete.</p>
      )}
    </section>
  )
}
