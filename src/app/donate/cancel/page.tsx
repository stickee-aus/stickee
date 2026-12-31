import type { Metadata } from 'next'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { LinkButton } from '@/components/LinkButton'

export const metadata: Metadata = {
  title: 'Donation cancelled — Stickee',
}

export default function DonateCancelPage() {
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Australia · Support"
        title="No payment was taken."
        summary="You can return to the donation page and choose another amount at any time."
      />
      <div className="mt-8">
        <LinkButton href="/donate">Back to donate</LinkButton>
      </div>
    </PageShell>
  )
}
