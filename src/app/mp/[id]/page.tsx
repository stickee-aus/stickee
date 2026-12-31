import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MPIndex, PARTY_COLORS } from '@/lib/mock-data'
import { MPAvatar } from '@/components/MPAvatar'
import { getMpPortrait } from '@/lib/mp-portraits'
import { PageShell } from '@/components/ui/page-shell'
import { MetadataLine } from '@/components/ui/metadata-line'
import { ArrowLeft, Users } from 'lucide-react'
import { MpVotingRecord } from '@/components/MpVotingRecord'
import { analyseMpVotes, formatDivisionDate, votingProvenance } from '@/lib/mp-voting'
import { formatCivicDate } from '@/lib/civic-dates'
import { FARRER_MEMBER_PROVENANCE } from '@/lib/mock-data'

// A per-MP "Stickee Score" used to be shown here, described as reflecting
// how consistently the MP votes with the majority. It has been removed: the
// underlying calculation used a fixed per-party assumption applied to a
// small set of illustrative issues, not this MP's actual recorded votes,
// even though real vote data is already synced from TheyVoteForYou into
// member_votes. See docs/MP_SCORE_METHODOLOGY_REQUIREMENTS.md for what a
// legitimate replacement needs before this is reintroduced (behind
// NEXT_PUBLIC_MP_SCORE_ENABLED).
//
// Voting analysis and voting history on this page are computed from the
// committed 48th Parliament House division dataset in
// src/data/mp-voting-records.json, parsed from OpenAustralia's Hansard XML.
// Votes are never inferred from party membership.

// Generic, role-based responsibility statement — never a claim about what
// this specific MP does beyond their identity fields. No portfolio,
// ministerial, or department responsibility is implied unless verified from
// a real source (none exists for any MP today).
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
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Your reps
      </Link>

      {/* Profile header */}
      <div className="mb-4 flex items-start gap-5">
        {/* Avatar */}
        <MPAvatar id={mp.id} name={mp.name} partyColor={partyColor} />

        <div className="flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{mp.name}</h1>
              <p className="flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground">
                <span>{mp.electorate}</span>
                <span>House of Representatives</span>
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2">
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
        <p className="mb-3 text-xs text-muted-foreground">
          Data up to {formatCivicDate(votingProvenance.dataUpTo ?? votingProvenance.to)}.
        </p>
      )}
      {mp.electorate === 'Farrer' && (
        <p className="mb-6 text-xs leading-relaxed text-muted-foreground">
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
        <p className="mb-8 text-xs text-muted-foreground">
          Portrait:{' '}
          <a href={portrait.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
            {portrait.source}
          </a>
        </p>
      )}

      {/* What this MP can and cannot do — generic, role-based, not a per-MP claim */}
      <section className="mb-6 border-b border-border pb-5">
        <div className="flex items-center gap-2 mb-3">
          <Users className="h-4 w-4 text-muted-foreground" />
          <h2 className="font-semibold text-foreground">What a Federal MP can and cannot do</h2>
        </div>
        <ul className="space-y-1.5 text-sm text-muted-foreground mb-3">
          {FEDERAL_MP_RESPONSIBILITIES.map(item => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true">·</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground leading-relaxed border-t border-border pt-3">
          On their own, an MP cannot unilaterally pass or block legislation, direct a government
          department, or decide executive policy. Some MPs also hold a ministerial or shadow
          portfolio — Stickee does not yet verify or display that role for individual MPs.
        </p>
      </section>

      <MpVotingRecord mpId={mp.id} party={mp.party} />
    </PageShell>
  )
}
