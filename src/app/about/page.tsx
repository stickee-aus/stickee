import type { Metadata } from 'next'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { SectionHeader } from '@/components/ui/section-header'

export const metadata: Metadata = {
  title: 'About & neutrality — Stickee',
  description: 'How Stickee stays independent and does not tell Australians who to vote for.',
}

export default function AboutPage() {
  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Australia · About"
        title="About Stickee"
        summary="Stickee helps people follow Australian politics with sources. It does not tell you who to vote for."
      />

      <section className="mt-8">
        <SectionHeader title="How we stay neutral" />
        <div className="mt-4 space-y-4 text-body-copy text-muted-foreground leading-relaxed">
          <p>
            Stickee does not endorse parties, candidates, or a vote. Pages are written so a reader can see
            what happened, who is responsible, and where the information came from.
          </p>
          <p>
            When a fact is not verified, Stickee says so. Demo or sample material is labelled.
          </p>
          <p>
            Official election administration belongs to the Australian Electoral Commission. Stickee is
            independent and not affiliated with the AEC.
          </p>
          <p>
            This product incorporates data that is © Commonwealth of Australia (Australian Electoral Commission).
            The March 2025 federal electoral boundaries have been simplified for electorate lookup.
            The Australian Electoral Commission has not evaluated the altered data and gives no warranty
            about its accuracy, completeness, currency, or suitability.
          </p>
          <p>
            Postcode and locality mapping uses the AEC locality list, licensed under CC BY 4.0 where that
            licence applies to AEC website material.
          </p>
        </div>
      </section>
    </PageShell>
  )
}
