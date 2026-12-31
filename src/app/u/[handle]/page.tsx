import Link from 'next/link'
import { PageShell } from '@/components/ui/page-shell'
import { EmptyState } from '@/components/ui/empty-state'

// Public profiles previously rendered sample people and sample feed posts.
// Those fixtures stay in the codebase for tests and are not shown as real people.

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params

  return (
    <PageShell width="narrow">
      <EmptyState
        variant="unavailable"
        title="Public profiles are not available"
        description={`Stickee does not show a sample profile for @${handle}. No verified public profile record is available.`}
      />
      <p className="mt-6 text-center text-sm">
        <Link href="/reps" className="underline hover:text-foreground">Back to Your reps</Link>
      </p>
    </PageShell>
  )
}
