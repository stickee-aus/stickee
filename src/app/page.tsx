import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/ui/page-shell'
import { SectionHeader } from '@/components/ui/section-header'
import { ArticleCard } from '@/components/ui/article-card'
import { PostcodeForm } from '@/components/PostcodeForm'
import { ObjectivesProgressCard } from '@/components/ObjectivesProgressCard'

export const metadata: Metadata = {
  title: 'Stickee — Australian politics, made clear',
  description:
    'Enter your postcode to see who represents you, how they voted, and what is on your next ballot. Stickee does not tell you who to vote for.',
}

const DOORS = [
  { href: '/reps', title: 'Your reps', summary: 'See who represents your area.', cta: 'See your reps' },
  { href: '/markets', title: 'Markets', summary: 'Free-points forecasts. No real money.', cta: 'Open Markets' },
  { href: '/issues', title: 'Issues', summary: 'Read sourced national issues.', cta: 'Browse issues' },
  { href: '/elections', title: 'Elections', summary: 'Enrolment, voting, and electorate links.', cta: 'Election basics' },
]

export default function HomePage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border">
        <div className="stagger-in mx-auto max-w-3xl px-(--layout-gutter) pt-(--hero-pad-top) pb-(--hero-pad-bottom)">
          <h1 className="font-heading text-[clamp(1.85rem,1.4rem+2vw,2.75rem)] font-semibold tracking-tight text-foreground">
            See who represents you.
          </h1>
          <p className="text-lead mt-3 max-w-(--layout-measure) text-muted-foreground">
            Stickee doesn&rsquo;t tell you who to vote for.
          </p>
          <div className="mt-5">
            <PostcodeForm />
          </div>
        </div>
      </section>

      <PageShell>
        <div className="space-y-(--section-gap)">
          <ObjectivesProgressCard />
          <section>
            <SectionHeader title="Pages" />
            <div className="mt-4 grid gap-(--card-gap) md:grid-cols-2">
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
            <p className="mt-4 text-sm text-muted-foreground">
              <Link href="/objectives" className="underline">Objectives</Link>
            </p>
          </section>
        </div>
      </PageShell>
    </div>
  )
}
