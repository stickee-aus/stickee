import Link from 'next/link'
import billsData from '@/data/bills.json'
import actsData from '@/data/acts.json'
import { formatCivicDate } from '@/lib/civic-dates'

interface BillRow {
  id: string
  title: string
  chambers: string[]
  firstDebated: string
  lastDebated: string
  divisionCount: number
  status: string
  sourceUrl: string
  actUrl: string | null
}

export function ParliamentLegislationLists() {
  const bills = billsData.bills as BillRow[]
  const billsUpTo = billsData.provenance.dataUpTo
  const actsUpTo = actsData.provenance.dataUpTo

  return (
    <div className="space-y-8">
      <section>
        <h2 className="font-semibold text-foreground">Bills debated in Parliament</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Derived from Hansard; not the official bills register.
        </p>
        {bills.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">No verified data available.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border border border-border bg-card">
            {bills.map(bill => (
              <li key={bill.id} className="px-3 py-3">
                <Link href={`/parliament/bills/${bill.id}`} className="text-sm font-medium text-foreground underline">
                  {bill.title}
                </Link>
                <p className="mt-1 text-xs text-muted-foreground">
                  {bill.chambers.join(', ')}
                  {', '}
                  {bill.status.startsWith('last debated') ? bill.status : bill.status}
                  {', '}
                  first debated {formatCivicDate(bill.firstDebated)}
                  {', '}
                  latest debate {formatCivicDate(bill.lastDebated)}
                  {', '}
                  {bill.divisionCount} {bill.divisionCount === 1 ? 'division' : 'divisions'}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  <a href={bill.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                    OpenAustralia debate
                  </a>
                  {bill.actUrl && (
                    <>
                      {', '}
                      <a href={bill.actUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                        Act
                      </a>
                    </>
                  )}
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
