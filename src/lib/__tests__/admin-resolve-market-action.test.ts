import { beforeEach, describe, expect, it, vi } from 'vitest'

const rpc = vi.fn(async () => ({ error: null }))
const adminRpc = vi.fn(async () => ({ error: null }))

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
vi.mock('@/lib/supabase-server', () => ({
  createServerSupabaseClient: async () => ({ rpc }),
}))
vi.mock('@/lib/supabase-admin', () => ({
  createAdminSupabaseClient: () => ({ rpc: adminRpc }),
}))
vi.mock('@/app/admin/_lib/guard', () => ({
  requireAdminUserId: vi.fn(async () => 'admin-user-id'),
}))

function form(values: Record<string, string>) {
  const f = new FormData()
  for (const [k, v] of Object.entries(values)) f.set(k, v)
  return f
}

describe('resolveMarketAction', () => {
  beforeEach(() => {
    rpc.mockClear()
    adminRpc.mockClear()
  })

  it('calls resolve_market with the signed-in admin session, not the service-role client', async () => {
    const { resolveMarketAction } = await import('@/app/admin/markets/actions')
    await resolveMarketAction(form({ issueId: 'issue-1', outcome: 'yes', resolutionSource: 'Hansard 1 Jan' }))
    expect(rpc).toHaveBeenCalledWith('resolve_market', {
      p_issue_id: 'issue-1',
      p_outcome: 'yes',
      p_resolution_source: 'Hansard 1 Jan',
    })
    expect(adminRpc).not.toHaveBeenCalled()
  })

  it('rejects bad input before any RPC', async () => {
    const { resolveMarketAction } = await import('@/app/admin/markets/actions')
    await expect(resolveMarketAction(form({ issueId: '', outcome: 'yes', resolutionSource: 'x' }))).rejects.toThrow()
    await expect(resolveMarketAction(form({ issueId: 'a', outcome: 'maybe', resolutionSource: 'x' }))).rejects.toThrow()
    await expect(resolveMarketAction(form({ issueId: 'a', outcome: 'yes', resolutionSource: ' ' }))).rejects.toThrow()
    expect(rpc).not.toHaveBeenCalled()
  })

  it('surfaces a database error', async () => {
    rpc.mockResolvedValueOnce({ error: { message: 'Admin access required' } } as never)
    const { resolveMarketAction } = await import('@/app/admin/markets/actions')
    await expect(
      resolveMarketAction(form({ issueId: 'a', outcome: 'no', resolutionSource: 'x' })),
    ).rejects.toThrow('Resolution failed: Admin access required')
  })
})
