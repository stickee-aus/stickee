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
  {
    href: 'https://check.aec.gov.au/',
    title: 'Check your enrolment',
    body: 'Use the Australian Electoral Commission enrolment check to see whether you are enrolled and whether your details are current.',
  },
  {
    href: 'https://www.aec.gov.au/Voting/How_to_vote/',
    title: 'How to vote',
    body: 'The AEC explains how House of Representatives and Senate voting works, including formal and informal votes.',
  },
  {
    href: 'https://electorate.aec.gov.au/',
    title: 'Find your electorate',
    body: 'The AEC electorate finder is the official way to confirm which federal electorate you live in.',
  },
]

export default function ElectionsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Australia · Elections"
        title="Elections"
        summary="The practical steps for a federal election, with official links to the Australian Electoral Commission."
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
        <SectionHeader title="Official AEC steps" />
        <ul className="mt-4 space-y-4">
          {AEC_LINKS.map(item => (
            <li key={item.href} className="border border-border p-5">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-medium text-foreground underline"
              >
                {item.title}
              </a>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.body}</p>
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
