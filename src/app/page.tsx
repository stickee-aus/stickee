import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/ui/page-shell'
import { SectionHeader } from '@/components/ui/section-header'
import { ArticleCard } from '@/components/ui/article-card'
import { PostcodeForm } from '@/components/PostcodeForm'

export const metadata: Metadata = {
  title: 'Stickee — Australian politics, made clear',
  description:
    'Enter your postcode to see who represents you, how they voted, and what is on your next ballot. Stickee does not tell you who to vote for.',
}

const DOORS = [
  {
    href: '/reps',
    title: 'Your reps',
    summary: 'See who represents your area, and open their public record.',
    cta: 'See your reps',
  },
  {
    href: '/issues',
    title: 'Issues',
    summary: 'Read what is happening, who is responsible, and the sources behind each issue.',
    cta: 'Browse issues',
  },
  {
    href: '/elections',
    title: 'Elections',
    summary: 'Check enrolment, how to vote, and how to find your electorate.',
    cta: 'Election basics',
  },
]

export default function HomePage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border">
        <div className="mx-auto max-w-3xl px-(--layout-gutter) pt-(--hero-pad-top) pb-(--hero-pad-bottom)">
          <p className="text-micro-label mb-4">Australia, in plain English</p>
          <h1 className="font-heading text-[clamp(2.25rem,1.5rem+3.25vw,4rem)] leading-[1.05] font-semibold tracking-tight text-foreground">
            See who represents you.
          </h1>
          <p className="text-lead mt-6 max-w-(--layout-measure) text-muted-foreground">
            Enter your postcode to see who represents you, how they voted on issues you care about,
            and what&rsquo;s on your next ballot. Every fact is sourced. Stickee doesn&rsquo;t tell you who to vote for.
          </p>
          <div className="mt-8">
            <PostcodeForm />
          </div>
        </div>
      </section>

      <PageShell>
        <div className="space-y-(--section-gap)">
        <section>
          <SectionHeader title="Where to go next" description="Three starting points." />
          <div className="mt-6 grid gap-(--card-gap) md:grid-cols-3">
            {DOORS.map(door => (
              <ArticleCard
                key={door.href}
                href={door.href}
                title={door.title}
                summary={door.summary}
                action={
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground">
                    {door.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                }
              />
            ))}
          </div>
        </section>
        </div>
      </PageShell>
    </div>
  )
}
