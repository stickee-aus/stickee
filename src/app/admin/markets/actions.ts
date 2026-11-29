'use server'

import 'server-only'

import { revalidatePath } from 'next/cache'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { requireAdminUserId } from '../_lib/guard'

/**
 * Resolves a market yes/no/void. All authorization, idempotency, and the
 * actual settlement math live in the resolve_market() SQL function
 * (migration 017) — this action is just a thin, admin-gated wrapper that
 * calls it and re-renders the page. requireAdminUserId() here is a second,
 * redundant check on top of resolve_market()'s own is_app_admin() check —
 * deliberately so: a non-admin should never even reach the RPC call.
 */
export async function resolveMarketAction(formData: FormData) {
  await requireAdminUserId()

  const issueId = String(formData.get('issueId') ?? '')
  const outcome = String(formData.get('outcome') ?? '')
  const resolutionSource = String(formData.get('resolutionSource') ?? '').trim().slice(0, 500)

  if (!issueId) throw new Error('Missing market id.')
  if (!['yes', 'no', 'void'].includes(outcome)) throw new Error('Invalid outcome.')
  if (!resolutionSource) throw new Error('A resolution source is required (what evidence supports this outcome?).')

  // Must be the signed-in admin's own session, not the service-role client:
  // resolve_market() reads auth.uid() and checks is_app_admin() itself, and a
  // service-role JWT carries no user, so it is always rejected with
  // "Authentication required". The function is granted to `authenticated`
  // only (service role is intentionally not the caller).
  const supabase = await createServerSupabaseClient()
  const { error } = await supabase.rpc('resolve_market', {
    p_issue_id: issueId,
    p_outcome: outcome,
    p_resolution_source: resolutionSource,
  })

  if (error) throw new Error(`Resolution failed: ${error.message}`)

  revalidatePath('/admin/markets')
}
