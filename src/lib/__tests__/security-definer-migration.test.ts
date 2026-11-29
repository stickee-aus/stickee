import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const root = path.resolve(__dirname, '../../..')
const sql = readFileSync(path.join(root, 'supabase/migrations/032_restrict_security_definer_functions.sql'), 'utf8')
const code = sql.split('\n').filter(l => !l.trim().startsWith('--')).join('\n')

describe('032 restrict SECURITY DEFINER functions', () => {
  it('revokes the feed counters and handle_new_user from every API role', () => {
    for (const fn of ['increment_feed_count(text, text)', 'decrement_feed_count(text, text)']) {
      expect(code).toContain(`revoke execute on function public.${fn} from public, anon, authenticated;`)
    }
    expect(code).toContain('revoke execute on function public.handle_new_user() from public, anon, authenticated;')
  })

  it('keeps place_wallet_stake for authenticated only', () => {
    expect(code).toMatch(/revoke execute on function public\.place_wallet_stake\([^)]*\) from public, anon;/)
    expect(code).toMatch(/grant execute on function public\.place_wallet_stake\([^)]*\) to authenticated;/)
  })

  it('does not revoke is_app_admin, which RLS policies call', () => {
    expect(code).not.toMatch(/revoke[^;]*is_app_admin/)
  })

  it('makes the view security_invoker and pins search_path on the feed counters', () => {
    expect(code).toContain('security_invoker = true')
    expect(code).toContain('increment_feed_count(text, text) set search_path = public')
    expect(code).toContain('decrement_feed_count(text, text) set search_path = public')
  })

  it('is non-destructive', () => {
    expect(code).not.toMatch(/\bdrop\s+(table|function|view)\b|\bdelete\s+from\b|\btruncate\s+table\b/i)
  })
})
