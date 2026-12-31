import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/ui/page-shell'
import { SectionHeader } from '@/components/ui/section-header'
import { ArticleCard } from '@/components/ui/article-card'
import { PostcodeForm } from '@/components/PostcodeForm'
import { ObjectivesProgressCard } from '@/components/ObjectivesProgressCard'
import { PLAY_MARKETS } from '@/lib/play-markets'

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
          <p className="text-micro-label">Australia · Civic record</p>
          <h1 className="font-heading text-display mt-4">
            See who represents you.
          </h1>
          <p className="text-lead mt-4 max-w-(--layout-measure) text-muted-foreground">
            Stickee doesn&rsquo;t tell you who to vote for.
          </p>
          <div className="mt-8">
            <PostcodeForm />
          </div>
        </div>
      </section>

      <PageShell>
        <div className="space-y-(--section-gap)">
          <section>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeader title="Featured markets" description="Sample free-points forecasts. Not live odds." />
              <Link href="/markets" className="shrink-0 text-sm font-medium text-foreground underline">All markets</Link>
            </div>
            <ol className="mt-6 divide-y divide-border border-y border-border">
              {PLAY_MARKETS.slice(0, 3).map((market, index) => (
                <li key={market.id}>
                  <Link href="/markets" className="grid gap-3 py-6 md:grid-cols-[1fr_auto] md:items-end">
                    <div>
                      <p className="text-micro-label">{String(index + 1).padStart(2, '0')} · {market.category}</p>
                      <h2 className="text-card-title mt-2">{market.question}</h2>
                      <p className="mt-2 text-sm text-muted-foreground">Sample pool {market.pool.toLocaleString('en-AU')} pts</p>
                    </div>
                    <p className="tabular-nums font-heading text-4xl text-foreground">{market.probability}%</p>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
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
