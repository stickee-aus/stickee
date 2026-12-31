import type { Metadata } from 'next'
import Link from 'next/link'
import { DonateAmountForm } from '@/components/DonateAmountForm'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { SectionHeader } from '@/components/ui/section-header'

export const metadata: Metadata = {
  title: 'Donate — Stickee',
  description: 'Help keep Stickee operational and fund civic tools for more Australians.',
}

const donationUrl = process.env.NEXT_PUBLIC_DONATION_URL || process.env.NEXT_PUBLIC_STRIPE_DONATION_LINK || ''

const areas = [
  { title: '$5 / month', body: 'Keeps basic hosting covered so the site stays online.' },
  { title: '$10 one-time', body: 'Helps maintain data updates across issues, MPs, and electorates.' },
  { title: '$25 one-time', body: 'Funds clearer onboarding, issue pages, and electorate guidance.' },
  { title: '$50 one-time', body: 'Supports moderation tools, reporting, and safer community features.' },
  { title: '$100 one-time', body: 'Helps expand Stickee into more seats and public data sources.' },
  { title: '$100 / month', body: 'Creates reliable runway for independent national coverage.' },
]

export default function DonatePage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Australia · Support"
        title="Keep this information free."
        summary="Stickee is independent. Donations keep the civic record public, with no paywall on essential information."
      />

      <section className="mt-10 grid gap-10 border-b border-border pb-12 lg:grid-cols-2 lg:items-start">
        <div className="space-y-4 text-body-copy leading-relaxed text-muted-foreground">
          <p>Stickee is built so Australians can see who represents them, how Parliament voted, and where a claim comes from.</p>
          <p>The core of that record stays free. Support pays for hosting, data updates, and the work of keeping pages sourced.</p>
          <p className="text-foreground">Thank you. Every donation helps keep the record available.</p>
        </div>
        <DonateAmountForm donationUrl={donationUrl} />
      </section>

      <section className="mt-12">
        <SectionHeader title="What support covers" />
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {areas.map(area => (
            <article key={area.title} className="border border-border bg-card p-5">
              <h2 className="text-card-title">{area.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 border-t border-border pt-8">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Payments are processed by Stripe. Stickee does not store card details.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/about" className="underline hover:text-foreground">How Stickee stays neutral</Link>
        </p>
      </section>
    </PageShell>
  )
}
