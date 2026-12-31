import type { Metadata } from 'next'
import { connection } from 'next/server'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/ui/page-shell'
import { SectionHeader } from '@/components/ui/section-header'
import { ArticleCard } from '@/components/ui/article-card'
import { PostcodeForm } from '@/components/PostcodeForm'
import { ObjectivesProgressCard } from '@/components/ObjectivesProgressCard'
import { StickeeForecastList } from '@/components/StickeeForecastList'
import { OutsideMarketList } from '@/components/OutsideMarketList'
import { getStickeeForecasts } from '@/lib/stickee-forecasts'
import { getOddsSnapshot } from '@/lib/odds-snapshot'
import { MarketCountdown } from '@/components/MarketCountdown'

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

export default async function HomePage() {
  await connection()
  const stickee = await getStickeeForecasts()
  const outside = getOddsSnapshot()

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
              <SectionHeader
                title="Stickee forecasts"
                description="Free-points predictions from Stickee. No real money. Questions without a recorded prediction say so."
              />
              <Link href="/markets" className="shrink-0 text-sm font-medium text-foreground underline">All markets</Link>
            </div>
            <div className="mt-6">
              <StickeeForecastList forecasts={stickee.forecasts} limit={3} />
            </div>
          </section>
          <MarketCountdown />
          <OutsideMarketList
            events={outside.events.slice(0, 2)}
            capturedAt={outside.capturedAt}
            error={outside.events.length === 0 ? 'No Australian Polymarket snapshot is available.' : null}
          />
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
