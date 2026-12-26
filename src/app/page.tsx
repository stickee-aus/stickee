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
      <section className="border-b border-border bg-card">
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
          <section>
            <div className="flex items-end justify-between gap-3">
              <SectionHeader title="Featured markets" />
              <Link href="/markets" className="text-sm font-medium text-foreground underline">All markets</Link>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {PLAY_MARKETS.slice(0, 3).map(market => (
                <Link key={market.id} href="/markets" className="rounded-md border border-border bg-card p-4 hover:border-[var(--line-strong)]">
                  <p className="text-xs text-muted-foreground">{market.category}</p>
                  <h2 className="mt-2 text-sm font-semibold leading-snug text-foreground">{market.question}</h2>
                  <p className="tabular-nums mt-3 text-2xl font-semibold text-foreground">{market.probability}%</p>
                  <div className="mt-3 flex gap-2">
                    <span className="inline-flex min-h-9 flex-1 items-center justify-center rounded-md bg-[#E6F8F1] text-sm font-semibold text-[#047857]">Yes</span>
                    <span className="inline-flex min-h-9 flex-1 items-center justify-center rounded-md bg-[#FDECEC] text-sm font-semibold text-[#B42318]">No</span>
                  </div>
                  <p className="tabular-nums mt-3 text-xs text-muted-foreground">Sample pool {market.pool.toLocaleString('en-AU')} pts</p>
                </Link>
              ))}
            </div>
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
