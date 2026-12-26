'use client'

import Link from 'next/link'
import { OBJECTIVES } from '@/lib/objectives'
import { useObjectives } from '@/hooks/useObjectives'
import { usePlayWallet } from '@/hooks/usePlayWallet'
import { PageShell } from '@/components/ui/page-shell'
import { RollingNumber } from '@/components/RollingNumber'

export default function ObjectivesPage() {
  const { completed, done, total } = useObjectives()
  const { balance, hydrated } = usePlayWallet()

  return (
    <PageShell>
      <h1 className="text-2xl font-semibold text-foreground">Objectives</h1>
      <div className="mt-4 flex items-center justify-between border-b border-border pb-3">
        <p className="tabular-nums text-sm text-foreground">{done} of {total} complete</p>
        <p className="text-right text-sm font-semibold text-foreground">
          <RollingNumber value={hydrated ? balance : null} suffix=" pts" />
        </p>
      </div>

      <div className="mt-2">
        {OBJECTIVES.map(objective => {
          const doneItem = completed.includes(objective.id)
          return (
            <Link
              key={objective.id}
              href={objective.href}
              className="flex min-h-14 items-center justify-between gap-3 border-b border-border py-3 hover:bg-muted/60"
            >
              <div className="min-w-0">
                <h2 className="font-semibold text-foreground">{objective.title}</h2>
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
