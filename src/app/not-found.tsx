import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { EmptyState } from '@/components/ui/empty-state'
import { LinkButton } from '@/components/LinkButton'

export default function NotFound() {
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Australia · Stickee"
        title="This page is not in the record"
        summary="The address may be mistyped, or the page may have moved."
      />
      <div className="mt-8">
        <EmptyState
          variant="no-data"
          title="No page at this address"
          description="Return to the overview, or open Your reps, Parliament, or Elections from the menu."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <LinkButton href="/">Back to Home</LinkButton>
              <LinkButton href="/reps" variant="outline">Your reps</LinkButton>
            </div>
          }
        />
      </div>
    </PageShell>
  )
}
