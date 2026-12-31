import { redirect } from 'next/navigation'

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; redirect?: string }>
}) {
  const params = await searchParams
  const next = params.next ?? params.redirect
  redirect(next ? `/auth/sign-in?next=${encodeURIComponent(next)}` : '/auth/sign-in')
}
