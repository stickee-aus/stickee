import { EmptyState } from '@/components/ui/empty-state'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'

// Civic pillar scores previously rendered here from mock-civic-data.ts.
// Those figures are sample scores, not verified civic metrics, so this page
// now says that plainly. The mock module stays available for tests.

export default function ImpactPage() {
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Australia · Impact"
        title="Impact"
        summary="National civic indicators will appear here when a verified source is available."
      />
      <div className="mt-8">
        <EmptyState
          variant="no-data"
          title="No verified data available"
          description="Stickee does not yet have a sourced national civic score or pillar metrics, so no sample scores are shown."
        />
      </div>
    </PageShell>
  )
}
