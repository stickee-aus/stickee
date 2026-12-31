import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { SectionHeader } from '@/components/ui/section-header'

export const metadata: Metadata = {
  title: 'Start here — Stickee',
  description: 'A short guide to using Stickee to track representatives, follow issues, and take civic action.',
}

const workflows = [
  {
    title: 'Find your seat',
    body: 'Set your electorate and open the person who represents your area.',
    href: '/reps',
  },
  {
    title: 'Read an issue',
    body: 'Follow a sourced national issue and see who is responsible.',
    href: '/issues',
  },
  {
    title: 'Check a forecast',
    body: 'Use free-points forecasts. Stickee does not take real money.',
    href: '/markets',
  },
]

const habits = [
  'Read the source before the argument',
  'Watch one vote or bill each week',
  'Write to your representative in your own words',
]

export default function OnboardingPage() {
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Australia · Start here"
        title="Use Stickee in one clear loop."
        summary="Find who represents you, read a sourced issue, then take one action if it matters to you."
      />

      <ol className="mt-10 grid gap-4">
        {workflows.map((item, index) => (
          <li key={item.title}>
            <Link href={item.href} className="block border border-border bg-card p-5 hover:border-[var(--line-strong)]">
              <p className="text-micro-label">0{index + 1}</p>
              <h2 className="text-card-title mt-2">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                Open <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <section className="mt-12">
        <SectionHeader title="Three habits" />
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {habits.map(label => (
            <li key={label} className="py-4 text-body-copy">{label}</li>
          ))}
        </ul>
      </section>
    </PageShell>
  )
}
