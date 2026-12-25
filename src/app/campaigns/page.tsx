import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { SectionHeader } from '@/components/ui/section-header'

export const metadata: Metadata = {
  title: 'Contact your rep — Stickee',
  description: 'Write to your representative in your own words. Stickee does not supply a party line or a campaign slogan.',
}

export default function CampaignsPage() {
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Australia · Contact"
        title="Contact your rep"
        summary="If an issue matters to you, you can write to the person who represents your area. Use your own words."
      />

      <section className="mt-8">
        <SectionHeader title="A simple way to write" />
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-body-copy text-muted-foreground leading-relaxed">
          <li>Find your representative from your postcode or the Your reps page.</li>
          <li>Say who you are, where you live, and what you want them to know.</li>
          <li>Stickee can help you open an email. It cannot confirm that an office reads or replies.</li>
        </ol>
      </section>

      <section className="mt-8 flex flex-wrap gap-3">
        <Link href="/reps" className="inline-flex min-h-11 items-center border border-foreground px-4 text-sm font-medium text-foreground">
          Find your reps
        </Link>
        <Link href="/issues" className="inline-flex min-h-11 items-center border border-border px-4 text-sm text-foreground">
          Browse issues
        </Link>
      </section>

      <section className="mt-10 border-t border-border pt-6">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Stickee does not run petition drives or tell you what to ask for.{' '}
          <Link href="/about" className="underline hover:text-foreground">
            How we stay neutral
          </Link>
        </p>
      </section>
    </PageShell>
  )
}
