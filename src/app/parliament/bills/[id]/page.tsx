import Link from 'next/link'
import { notFound } from 'next/navigation'
import billsData from '@/data/bills.json'
import { formatCivicDate } from '@/lib/civic-dates'
import { PageShell } from '@/components/ui/page-shell'

interface BillDivision {
  id: string
  chamber: string
  date: string
  title: string
  ayes: number
  noes: number
  outcome: string
  url: string
}

interface BillRecord {
  id: string
  title: string
  chambers: string[]
  firstDebated: string
  lastDebated: string
  divisionCount: number
  status: string
  sourceUrl: string
  actTitle: string | null
  actUrl: string | null
  divisions: BillDivision[]
}

export default async function BillPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const bill = (billsData.bills as BillRecord[]).find(item => item.id === id)
  if (!bill) notFound()

  return (
    <PageShell width="narrow">
      <Link href="/parliament" className="mb-8 inline-flex text-sm text-muted-foreground hover:text-foreground">
        Back to Parliament
      </Link>
      <p className="text-micro-label">Parliament · Bill</p>
      <h1 className="text-page-title mt-3">{bill.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Derived from Hansard; not the official bills register.
      </p>
      <p className="mt-4 text-body-copy text-foreground">{bill.status}</p>
      <p className="mt-3 text-sm text-muted-foreground">
        {bill.chambers.join(', ')}
        {', '}
        first debated {formatCivicDate(bill.firstDebated)}
        {', '}
        latest debate {formatCivicDate(bill.lastDebated)}
        {', '}
        {bill.divisionCount} {bill.divisionCount === 1 ? 'division' : 'divisions'}
      </p>
      <p className="mt-3 text-sm text-muted-foreground">
        <a href={bill.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
          OpenAustralia debate
        </a>
        {bill.actUrl && bill.actTitle && (
          <>
            {', '}
            <a href={bill.actUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
              {bill.actTitle}
            </a>
          </>
        )}
      </p>
      {billsData.provenance.dataUpTo && (
        <p className="mt-3 text-sm text-muted-foreground">
          Data up to {formatCivicDate(billsData.provenance.dataUpTo)}.
        </p>
      )}

      <section className="mt-10">
        <h2 className="text-section-title">Divisions</h2>
        {bill.divisions.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">No division was recorded on this bill in the Hansard extract.</p>
        ) : (
          <div className="mt-4 overflow-x-auto border border-border bg-card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Chamber</th>
                  <th>Result</th>
                  <th>Hansard</th>
                </tr>
              </thead>
              <tbody>
                {bill.divisions.map(division => (
                  <tr key={`${division.chamber}-${division.id}`}>
                    <td className="tabular-nums">{formatCivicDate(division.date)}</td>
                    <td>{division.chamber}</td>
                    <td className="tabular-nums">{division.outcome} {division.ayes}–{division.noes}</td>
                    <td>
                      <a href={division.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                        Hansard
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </PageShell>
  )
}
