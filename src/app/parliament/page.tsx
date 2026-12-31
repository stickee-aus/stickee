import type { Metadata } from 'next'
import { ParliamentExperienceClient } from '@/components/ParliamentExperienceClient'
import { getParliamentDBData } from '@/lib/parliament-db'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { ParliamentLegislationLists } from '@/components/ParliamentLegislationLists'

export const metadata: Metadata = {
  title: 'Parliament — Stickee',
  description: 'What Federal Parliament is doing right now — real bills, real votes, and who represents you.',
  openGraph: {
    title: 'Australian Parliament — Stickee',
    description: 'What Federal Parliament is doing right now — real bills, real votes, and who represents you.',
    type: 'website',
  },
}

export default async function ParliamentPage() {
  // Load real parliamentary records. An empty database is shown as empty, not as sample bills.
  const dbData = await getParliamentDBData().catch(() => null)
  const isLive = !!dbData

  return (
    <PageShell>
      <PageHeader
        eyebrow="Australia · Government"
        title="Parliament"
        summary="What is Federal Parliament doing right now, and who represents you there?"
        metadata={{
          source: isLive
            ? 'TheyVoteForYou · Parliament of Australia'
            : 'Hansard-derived bills list; member database unavailable in this environment',
          verification: isLive ? 'verified' : 'unverified',
        }}
        metric={{ value: dbData?.members.length ?? 0, label: 'MPs tracked' }}
      />

      {/* Government vs Parliament — always visible, never collapsed */}
      <p className="mt-6 text-sm text-muted-foreground">
        Government is broader than Parliament. Executive government, including the Prime Minister, Cabinet, and departments, is not covered on this page.
      </p>

      <div className="mt-8">
        <ParliamentLegislationLists />
      </div>

      <div className="mt-8">
        <ParliamentExperienceClient
          members={dbData?.members}
          memberIndex={dbData?.memberIndex}
          memberStates={dbData?.memberStates}
          electorateMPMap={dbData?.electorateMPMap}
          bills={dbData?.bills}
          voteMatrix={dbData?.voteMatrix}
        />
      </div>
    </PageShell>
  )
}
