import type { Metadata } from 'next'
import { EmptyState } from '@/components/ui/empty-state'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'

export const metadata: Metadata = {
  title: 'Simulator · Stickee',
  robots: { index: false, follow: false },
}

// The simulator previously ran sample scenarios and sample civic scores.
// Those fixtures remain in the codebase for tests, and are not shown as real outcomes.

export default function SimulatorPage() {
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Australia · Simulator"
        title="Simulator"
        summary="Scenario simulation is not published until it can use verified inputs."
      />
      <div className="mt-8">
        <EmptyState
          variant="unavailable"
          title="No verified simulation is available"
          description="Stickee does not show sample scenarios or sample civic scores as if they were real results."
        />
      </div>
    </PageShell>
  )
}
