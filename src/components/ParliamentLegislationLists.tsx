import billsData from '@/data/bills.json'
import actsData from '@/data/acts.json'
import { formatCivicDate } from '@/lib/civic-dates'

interface BillRow {
  id: string
  title: string
  chamber: string | null
  introduced: string | null
  sponsor: string | null
  stage: string | null
  lastUpdated: string | null
  url: string
}

export function ParliamentLegislationLists() {
  const bills = billsData.bills as BillRow[]
  const billsUpTo = billsData.provenance.dataUpTo
  const actsUpTo = actsData.provenance.dataUpTo

  return (
    <div className="space-y-8">
      <section>
        <h2 className="font-semibold text-foreground">Current bills</h2>
        {billsData.provenance.fetchStatus === 'blocked' || bills.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">
            No verified data available. The Parliament of Australia bills listing could not be retrieved.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-border border border-border bg-card">
            {bills.map(bill => (
              <li key={bill.id} className="px-3 py-3">
                <a href={bill.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-foreground underline">
                  {bill.title}
                </a>
                <p className="mt-1 text-xs text-muted-foreground">
                  {[bill.chamber, bill.stage, bill.sponsor, bill.introduced, bill.lastUpdated].filter(Boolean).join(', ')}
                </p>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-2 text-xs text-muted-foreground">
          {billsUpTo ? `Data up to ${formatCivicDate(billsUpTo)}. ` : ''}
          Retrieved {formatCivicDate(billsData.provenance.retrieved)}.
          {' '}
          Source: {billsData.provenance.source}.
        </p>
      </section>

      <section>
        <h2 className="font-semibold text-foreground">New Acts</h2>
        <ul className="mt-3 divide-y divide-border border border-border bg-card">
          {actsData.acts.slice(0, 20).map(act => (
            <li key={act.id} className="px-3 py-3">
              <a href={act.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-foreground underline">
                {act.title}
              </a>
              <p className="mt-1 text-xs text-muted-foreground">
                Registered {act.registeredAt ? formatCivicDate(act.registeredAt) : 'date not recorded'}
                {act.originatingBillUrl && (
                  <>
                    {', '}
                    <a href={act.originatingBillUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                      Originating bill
                    </a>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">
          {actsUpTo ? `Data up to ${formatCivicDate(actsUpTo)}. ` : ''}
          Retrieved {formatCivicDate(actsData.provenance.retrieved)}.
          {' '}
          Source: {actsData.provenance.source}. Licence: {actsData.provenance.licence}.
          {' '}
          Showing the 20 most recently registered Acts of {actsData.acts.length}.
        </p>
      </section>
    </div>
  )
}
