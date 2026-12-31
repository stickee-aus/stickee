import { LeaderboardGrid } from '@/components/LeaderboardGrid'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'

export default function LeaderboardPage() {
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Australia · Forecasts"
        title="Predictor rankings"
        summary="Real rankings, computed from resolved predictions, are not shown until that data exists."
      />
      <div className="mt-8">
        <LeaderboardGrid />
      </div>
    </PageShell>
  )
}
