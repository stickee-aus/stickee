import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MPIndex, PARTY_COLORS } from '@/lib/mock-data'
import { MPAvatar } from '@/components/MPAvatar'
import { getMpPortrait } from '@/lib/mp-portraits'
import { PageShell } from '@/components/ui/page-shell'
import { MetadataLine } from '@/components/ui/metadata-line'
import { ArrowLeft } from 'lucide-react'
import { MpVotingRecord } from '@/components/MpVotingRecord'
import { analyseMpVotes, formatDivisionDate, votingProvenance } from '@/lib/mp-voting'
import { formatCivicDate } from '@/lib/civic-dates'
import { FARRER_MEMBER_PROVENANCE } from '@/lib/mock-data'

const FEDERAL_MP_RESPONSIBILITIES = [
  'Represents an electorate in the House of Representatives',
  'Votes on legislation',
  'May sit on committees',
  'May ask questions in Parliament',
  'May introduce a private member’s bill',
]

export default async function MPPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const mp = MPIndex[id]
  if (!mp) notFound()

  const partyColor = PARTY_COLORS[mp.party] ?? '#999'
  const portrait = getMpPortrait(mp.id)
  const voting = analyseMpVotes(mp.id, mp.party)
  const hasRecordedVotes = Boolean(voting && voting.voted > 0)

  return (
    <PageShell width="narrow">
      <Link
        href="/reps"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Your reps
      </Link>

      <div className="mb-6 flex items-start gap-5 border-b border-border pb-8">
        <MPAvatar id={mp.id} name={mp.name} partyColor={partyColor} size={88} />
        <div className="flex-1">
          <p className="text-micro-label">House of Representatives</p>
          <h1 className="text-page-title mt-2">{mp.name}</h1>
          <p className="mt-2 text-lead text-muted-foreground">{mp.electorate}</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 border" style={{ backgroundColor: partyColor, borderColor: partyColor }} aria-hidden="true" />
            <span className="text-sm font-medium text-foreground">{mp.party}</span>
          </div>
        </div>
      </div>

      <MetadataLine
        source={
          hasRecordedVotes
            ? '48th Parliament House divisions, Parliament of Australia Hansard (via OpenAustralia)'
            : '48th Parliament House divisions, Parliament of Australia Hansard (via OpenAustralia), no recorded divisions for this MP'
        }
        publishedDate={
          votingProvenance.from && votingProvenance.to
            ? `${formatDivisionDate(votingProvenance.from)} – ${formatDivisionDate(votingProvenance.to)}`
            : undefined
        }
        retrievedDate={votingProvenance.retrieved ? formatCivicDate(votingProvenance.retrieved) : undefined}
        verification={hasRecordedVotes ? 'verified' : 'unverified'}
        className="mb-3"
      />
      {(votingProvenance.dataUpTo ?? votingProvenance.to) && (
        <p className="mb-3 text-sm text-muted-foreground">
          Data up to {formatCivicDate(votingProvenance.dataUpTo ?? votingProvenance.to)}.
        </p>
      )}
      {mp.electorate === 'Farrer' && (
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          Member for Farrer since the {formatCivicDate(FARRER_MEMBER_PROVENANCE.elected)} by-election.
          Declared elected {formatCivicDate(FARRER_MEMBER_PROVENANCE.declared)}.
          Sworn in {formatCivicDate(FARRER_MEMBER_PROVENANCE.swornIn)}.
          {' '}
          Sources:{' '}
          {FARRER_MEMBER_PROVENANCE.sources.map((source, index) => (
            <span key={source.url}>
              {index > 0 ? '; ' : ''}
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                {source.label}
              </a>
            </span>
          ))}
          . House divisions before {formatCivicDate(FARRER_MEMBER_PROVENANCE.swornIn)} belong to the previous member, {FARRER_MEMBER_PROVENANCE.previousMember}, and are not shown here.
        </p>
      )}
      {portrait && (
        <p className="mb-8 text-sm text-muted-foreground">
          Portrait:{' '}
          <a href={portrait.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
            {portrait.source}
          </a>
        </p>
      )}

      <section className="mb-8 border-b border-border pb-8">
        <h2 className="text-section-title">What a Federal MP can and cannot do</h2>
        <ul className="mt-4 space-y-2 text-body-copy text-muted-foreground">
          {FEDERAL_MP_RESPONSIBILITIES.map(item => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true">·</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
          On their own, an MP cannot unilaterally pass or block legislation, direct a government
          department, or decide executive policy. Some MPs also hold a ministerial or shadow
          portfolio — Stickee does not yet verify or display that role for individual MPs.
        </p>
      </section>

      <MpVotingRecord mpId={mp.id} party={mp.party} />
    </PageShell>
  )
}
