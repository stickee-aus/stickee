'use client'

import Link from 'next/link'
import { OBJECTIVES } from '@/lib/objectives'
import { useObjectives } from '@/hooks/useObjectives'
import { usePlayWallet } from '@/hooks/usePlayWallet'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { RollingNumber } from '@/components/RollingNumber'

export default function ObjectivesPage() {
  const { completed, done, total } = useObjectives()
  const { balance, hydrated } = usePlayWallet()

  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Australia · Account"
        title="Objectives"
        summary="Civic tasks that award free play points. Stickee does not tell you who to vote for."
        metric={{ value: <RollingNumber value={hydrated ? balance : null} suffix=" pts" />, label: 'Balance' }}
      />
      <p className="mt-6 tabular-nums text-sm text-foreground">{done} of {total} complete</p>
      <div className="mt-4">
        {OBJECTIVES.map(objective => {
          const doneItem = completed.includes(objective.id)
          return (
            <Link
              key={objective.id}
              href={objective.href}
              className="flex min-h-16 items-center justify-between gap-3 border-b border-border py-4 hover:bg-muted/40"
            >
              <div className="min-w-0">
                <h2 className="text-card-title">{objective.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{objective.detail}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="tabular-nums text-sm text-muted-foreground">{doneItem ? 'Done' : `+${objective.points}`}</span>
                <span aria-hidden="true" className="text-muted-foreground">›</span>
              </div>
            </Link>
          )
        })}
      </div>
    </PageShell>
  )
}
