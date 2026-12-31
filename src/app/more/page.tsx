import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { MORE_NAV } from '@/lib/navigation'

export const metadata: Metadata = {
  title: 'More — Stickee',
  description: 'Issues, elections, Parliament, contact, about, donate, and account.',
}

export default function MorePage() {
  return (
    <PageShell width="narrow">
      <PageHeader eyebrow="Australia · Stickee" title="More" summary="The rest of the civic record, in one list." />
      <div className="mt-8">
        {MORE_NAV.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-14 items-center justify-between gap-3 border-b border-border py-4 hover:bg-muted/40"
          >
            <span className="font-heading text-xl text-foreground">{item.label}</span>
            <span aria-hidden="true" className="text-lg leading-none text-muted-foreground">›</span>
          </Link>
        ))}
      </div>
    </PageShell>
  )
}
