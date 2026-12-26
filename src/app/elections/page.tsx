import type { Metadata } from 'next'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { SectionHeader } from '@/components/ui/section-header'

export const metadata: Metadata = {
  title: 'Elections — Stickee',
  description:
    'Australian election basics: enrolment, how to vote, and how to find your electorate. Stickee is independent and not affiliated with the AEC.',
}

const AEC_LINKS = [
  { href: 'https://check.aec.gov.au/', title: 'Check your enrolment' },
  { href: 'https://www.aec.gov.au/Voting/How_to_vote/', title: 'How to vote' },
  { href: 'https://electorate.aec.gov.au/', title: 'Find your electorate' },
]

export default function ElectionsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Australia · Elections"
        title="Elections"
        summary="Federal election dates and official AEC links."
      />

      <section className="mt-8">
        <SectionHeader title="Next federal election" />
        <div className="mt-4 space-y-3 text-body-copy text-muted-foreground leading-relaxed">
          <p>
            No date has been set. The Australian Electoral Commission says the next federal election is due
            between August 2027 and May 2028. The Prime Minister chooses the date. The AEC does not set it.
          </p>
          <p>
            Source:{' '}
            <a
              href="https://aec.gov.au/media/2026/07-23.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              AEC, 23 July 2026
            </a>
            .
          </p>
        </div>
      </section>

      <section className="mt-10">
        <SectionHeader title="AEC links" />
        <ul className="mt-4">
          {AEC_LINKS.map(item => (
            <li key={item.href} className="border-b border-border">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-between gap-3 py-3 text-base font-medium text-foreground"
              >
                <span>{item.title}</span>
                <span aria-hidden="true" className="text-muted-foreground">›</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-border pt-6">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Stickee is independent and not affiliated with the Australian Electoral Commission. For enrolment,
          voting instructions, and electorate boundaries, use the AEC.
        </p>
      </section>
    </PageShell>
  )
}
