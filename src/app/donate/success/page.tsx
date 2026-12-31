import type { Metadata } from 'next'
import { CheckCircle2, Clock } from 'lucide-react'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { getStripeSecretKey } from '@/lib/stripe/config'
import {
  retrieveCheckoutSession,
  verifyDonationSession,
  type DonationVerification,
} from '@/lib/stripe/checkout'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { LinkButton } from '@/components/LinkButton'

export const metadata: Metadata = {
  title: 'Donation received — Stickee',
  description: 'Thank you for supporting Stickee.',
}

export const dynamic = 'force-dynamic'

async function verifyVisitor(sessionId: string | undefined): Promise<DonationVerification> {
  if (!sessionId) return { state: 'unverified' }

  const key = getStripeSecretKey()
  if (!key.ok) return { state: 'unverified' }

  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { state: 'unverified' }

  const session = await retrieveCheckoutSession(sessionId, key.key)
  return verifyDonationSession(session, user.id)
}

export default async function DonateSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>
}) {
  const params = await searchParams
  const sessionId = Array.isArray(params.session_id) ? params.session_id[0] : params.session_id
  const verification = await verifyVisitor(sessionId)

  const paid = verification.state === 'paid'
  const pending = verification.state === 'pending'
  const heading = paid
    ? 'Thank you for backing Stickee.'
    : pending
      ? 'Your donation is processing.'
      : 'Thanks for checking in.'
  const label = paid ? 'Donation received' : pending ? 'Payment processing' : 'Donation status'
  const body = paid
    ? 'Your support helps keep the data free, independent, and useful for Australians who want clearer accountability.'
    : pending
      ? 'Stripe has your payment details and is still confirming it. This can take a little while for some payment methods.'
      : 'We could not confirm a donation for this visit. If you just donated, Stripe will email you a receipt. Sign in with the account you donated from to see its status here.'

  return (
    <PageShell width="narrow">
      {paid ? (
        <CheckCircle2 className="h-7 w-7 text-[var(--status-positive)]" />
      ) : (
        <Clock className="h-7 w-7 text-muted-foreground" />
      )}
      <div className="mt-6">
        <PageHeader eyebrow={label} title={heading} summary={body} />
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <LinkButton href="/">Back to Home</LinkButton>
        <LinkButton href="/onboarding" variant="outline">Start here</LinkButton>
      </div>
    </PageShell>
  )
}
