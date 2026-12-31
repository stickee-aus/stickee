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
      <Link href="/parliament" className="mb-6 inline-flex text-sm text-muted-foreground hover:text-foreground">
        Back to Parliament
      </Link>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">{bill.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Derived from Hansard; not the official bills register.
      </p>
      <p className="mt-3 text-sm text-foreground">{bill.status}</p>
      <p className="mt-2 text-xs text-muted-foreground">
        {bill.chambers.join(', ')}
        {', '}
        first debated {formatCivicDate(bill.firstDebated)}
        {', '}
        latest debate {formatCivicDate(bill.lastDebated)}
        {', '}
        {bill.divisionCount} {bill.divisionCount === 1 ? 'division' : 'divisions'}
      </p>
      <p className="mt-2 text-xs text-muted-foreground">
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
        <p className="mt-2 text-xs text-muted-foreground">
          Data up to {formatCivicDate(billsData.provenance.dataUpTo)}.
        </p>
      )}

      <section className="mt-8">
        <h2 className="font-semibold text-foreground">Divisions</h2>
        {bill.divisions.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">No division was recorded on this bill in the Hansard extract.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border border border-border bg-card">
            {bill.divisions.map(division => (
              <li key={`${division.chamber}-${division.id}`} className="px-3 py-3">
                <p className="text-xs tabular-nums text-muted-foreground">{formatCivicDate(division.date)}</p>
                <p className="mt-0.5 text-sm text-foreground">{division.chamber}</p>
                <p className="mt-1 text-xs tabular-nums text-muted-foreground">
                  {division.outcome} {division.ayes}–{division.noes}
                  {', '}
                  <a href={division.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                    Hansard
                  </a>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </PageShell>
  )
}
