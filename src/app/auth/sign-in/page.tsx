import type { Metadata } from 'next'
import { getEnabledAuthProviders } from '@/lib/auth-providers'
import { normalizeReturnPath } from '@/lib/admin-auth'
import { SignInScreen } from './SignInScreen'

export const metadata: Metadata = {
  title: 'Sign in — Stickee',
  description: 'Follow your MPs, votes and elections.',
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; redirect?: string }>
}) {
  const params = await searchParams
  const providers = await getEnabledAuthProviders()
  const next = normalizeReturnPath(params.next ?? params.redirect ?? '', '')

  return <SignInScreen google={providers.google} apple={providers.apple} next={next} />
}
