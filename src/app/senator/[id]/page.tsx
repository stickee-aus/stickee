import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SENATOR_INDEX, SENATOR_LIST_PROVENANCE, STATE_LABEL } from '@/data/senators'
import { senatePartyLabel, senatorPartyColor } from '@/lib/senate-directory'
import { analyseSenatorVotes, senateVotingProvenance } from '@/lib/senate-voting'
import { formatCivicDate } from '@/lib/civic-dates'
import { MPAvatar } from '@/components/MPAvatar'
import { SenatorVotingRecord } from '@/components/SenatorVotingRecord'
import { PageShell } from '@/components/ui/page-shell'
import { MetadataLine } from '@/components/ui/metadata-line'

const SENATOR_RESPONSIBILITIES = [
  'Represents a state or territory in the Senate',
  'Reviews and votes on legislation',
  'May sit on committees',
  'May ask questions in Parliament',
]

export default async function SenatorPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const senator = SENATOR_INDEX[id]
  if (!senator) notFound()

  const partyColor = senatorPartyColor(senator.party)
  const analysis = analyseSenatorVotes(senator.id, senator.party)
  const hasRecordedVotes = (analysis?.voted ?? 0) > 0
  const dataUpTo = senateVotingProvenance.dataUpTo ?? senateVotingProvenance.to

  return (
    <PageShell width="narrow">
      <Link
        href="/reps"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Your reps
      </Link>

      <div className="mb-4 flex items-start gap-5">
        <MPAvatar id={senator.id} name={senator.name} partyColor={partyColor} />
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{senator.name}</h1>
          <p className="flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground">
            <span>Senator for {STATE_LABEL[senator.state]}</span>
            <span>Senate</span>
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 border" style={{ backgroundColor: partyColor, borderColor: partyColor }} aria-hidden="true" />
            <span className="text-sm font-medium text-foreground">{senatePartyLabel(senator.party)}</span>
          </div>
        </div>
      </div>

      <MetadataLine
        source={SENATOR_LIST_PROVENANCE.source}
        publishedDate="17 December 2026"
        retrievedDate="31 December 2026"
        verification="verified"
        className="mb-8"
      />

      <section className="mb-6 border-b border-border pb-5">
        <h2 className="font-semibold text-foreground">What a senator can and cannot do</h2>
        <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
          {SENATOR_RESPONSIBILITIES.map(item => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true">·</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
          On their own, a senator cannot unilaterally pass or block legislation, direct a government
          department, or decide executive policy.
        </p>
      </section>

      <div className="mb-6">
        <MetadataLine
          source={
            hasRecordedVotes
              ? '48th Parliament Senate divisions, Parliament of Australia Hansard (via OpenAustralia)'
              : '48th Parliament Senate divisions, Parliament of Australia Hansard (via OpenAustralia), no recorded divisions for this senator'
          }
          retrievedDate={senateVotingProvenance.retrieved ? formatCivicDate(senateVotingProvenance.retrieved) : undefined}
          verification={hasRecordedVotes ? 'verified' : 'unverified'}
        />
        {dataUpTo && (
          <p className="mt-2 text-xs text-muted-foreground">
            Data up to {formatCivicDate(dataUpTo)}.
          </p>
        )}
      </div>

      <SenatorVotingRecord senatorId={senator.id} party={senator.party} />
    </PageShell>
  )
}
