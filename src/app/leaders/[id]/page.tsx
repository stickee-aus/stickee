import Link from 'next/link'
import { PageShell } from '@/components/ui/page-shell'
import { EmptyState } from '@/components/ui/empty-state'

export default function LeaderProfilePage() {
  return (
    <PageShell width="narrow">
      <EmptyState
        variant="unavailable"
        title="Not available yet"
        description="Community-nominated leader profiles aren’t available on Stickee yet. When this feature launches, every profile will be a real, verified person who has consented to public listing."
      />
      <p className="mt-6 text-center text-sm">
        <Link href="/reps" className="underline hover:text-foreground">Back to Your reps</Link>
      </p>
    </PageShell>
  )
}

export function generateStaticParams() {
  return []
}
