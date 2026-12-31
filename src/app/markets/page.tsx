import { PageShell } from '@/components/ui/page-shell'
import { StickeeForecastList } from '@/components/StickeeForecastList'
import { OutsideMarketList } from '@/components/OutsideMarketList'
import { getStickeeForecasts } from '@/lib/stickee-forecasts'
import { getOutsideMarketEvents } from '@/lib/outside-markets'

export default async function MarketsPage() {
  const [stickee, outside] = await Promise.all([
    getStickeeForecasts(),
    getOutsideMarketEvents(),
  ])
  const liveCount = stickee.forecasts.filter(item => item.source === 'database').length

  return (
    <PageShell>
      <div className="border-b border-border pb-6">
        <p className="text-micro-label">Australia · Forecasts</p>
        <h1 className="text-page-title mt-2">Markets</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Free points only. Points have no cash value. No real money.
          {liveCount === 0 ? ' No Stickee predictions are recorded yet.' : ` ${liveCount} live Stickee markets.`}
        </p>
      </div>

      <section className="mt-8">
        <h2 className="text-section-title">Stickee forecasts</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Questions tied to the NSW election on 13 March 2027, the federal election window, and bills still before Parliament.
        </p>
        <div className="mt-6">
          <StickeeForecastList forecasts={stickee.forecasts} showMarketsLink={false} />
        </div>
      </section>

      <div className="mt-12">
        <OutsideMarketList events={outside.events} fetchedAt={outside.fetchedAt} error={outside.error} />
      </div>
    </PageShell>
  )
}
