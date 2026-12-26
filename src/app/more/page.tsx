import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/ui/page-shell'
import { MORE_NAV } from '@/lib/navigation'

export const metadata: Metadata = {
  title: 'More — Stickee',
  description: 'Issues, elections, Parliament, contact, about, donate, and account.',
}

export default function MorePage() {
  return (
    <PageShell width="narrow">
      <h1 className="text-2xl font-semibold text-foreground">More</h1>
      <div className="mt-4">
        {MORE_NAV.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-12 items-center justify-between gap-3 border-b border-border py-3 hover:bg-muted/60"
          >
            <span className="font-medium text-foreground">{item.label}</span>
            <span aria-hidden="true" className="text-lg leading-none text-muted-foreground">›</span>
          </Link>
        ))}
      </div>
    </PageShell>
  )
}
