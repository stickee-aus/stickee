'use client'

import Link from 'next/link'
import { OBJECTIVES } from '@/lib/objectives'
import { useObjectives } from '@/hooks/useObjectives'
import { usePlayWallet } from '@/hooks/usePlayWallet'
import { PageShell } from '@/components/ui/page-shell'

export default function ObjectivesPage() {
  const { completed, done, total } = useObjectives()
  const { balance, hydrated } = usePlayWallet()

  return (
    <PageShell>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Objectives</p>
      <h1 className="mt-1 text-2xl font-semibold text-foreground">Explore, then earn play points</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Complete these steps to learn how Australian politics works. Points have no cash value. Stickee doesn&rsquo;t tell you who to vote for.
      </p>
      <div className="mt-4 flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
        <p className="text-sm text-foreground">{done} of {total} complete</p>
        <p className="text-sm font-semibold text-foreground">{hydrated ? `${balance} pts` : '—'}</p>
      </div>

      <div className="mt-4 space-y-3">
        {OBJECTIVES.map(objective => {
          const doneItem = completed.includes(objective.id)
          return (
            <article key={objective.id} className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-foreground">{objective.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{objective.detail}</p>
                </div>
                <span className={`rounded-md px-2 py-1 text-xs font-semibold ${doneItem ? 'bg-[var(--status-positive)] text-white' : 'bg-muted text-muted-foreground'}`}>
                  {doneItem ? 'Done' : `+${objective.points}`}
                </span>
              </div>
              {!doneItem && (
                <Link
                  href={objective.href}
                  className="mt-3 inline-flex min-h-11 items-center rounded-md bg-[var(--civic-accent)] px-4 text-sm font-semibold text-white"
                >
                  {objective.cta}
                </Link>
              )}
            </article>
          )
        })}
      </div>
    </PageShell>
  )
}
