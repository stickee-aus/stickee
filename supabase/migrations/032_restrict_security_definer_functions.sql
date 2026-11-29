-- 032: restrict SECURITY DEFINER functions that anon/authenticated could call
-- through /rest/v1/rpc, and make feed_reaction_counts respect the caller's RLS.
-- Applied to the live project as two migrations: restrict_security_definer_functions
-- and handle_new_user_grant_auth_admin (both included below, in order).
--
-- Usage checked in the repo first:
--   increment_feed_count / decrement_feed_count: server only, service role
--     (src/app/api/feed/react/route.ts)  -> revoked from public, anon, authenticated
--   handle_new_user: trigger only (on_auth_user_created) -> revoked from API roles
--   place_wallet_stake: called by the browser as a signed-in user
--     (src/hooks/usePredictionWallet.ts); checks auth.uid() internally
--     -> authenticated only
--   is_app_admin: NOT changed. It is called inside RLS policies, and anon has
--     SELECT on tables whose policies call it, so revoking EXECUTE would make
--     those reads fail with "permission denied for function".

alter function public.increment_feed_count(text, text) set search_path = public;
alter function public.decrement_feed_count(text, text) set search_path = public;
revoke execute on function public.increment_feed_count(text, text) from public, anon, authenticated;
revoke execute on function public.decrement_feed_count(text, text) from public, anon, authenticated;

revoke execute on function public.handle_new_user() from public, anon, authenticated;
-- Signups run as supabase_auth_admin. Postgres only checks EXECUTE on a trigger
-- function when the trigger is created, but keep the grant so signup cannot
-- break if that ever changes.
grant execute on function public.handle_new_user() to supabase_auth_admin;

revoke execute on function public.place_wallet_stake(text, text, text, text, integer, integer) from public, anon;
grant execute on function public.place_wallet_stake(text, text, text, text, integer, integer) to authenticated;

-- feed_reactions has an "Anyone can read reactions" policy, so the view still
-- returns the same rows to everyone. The app does not query this view today.
alter view public.feed_reaction_counts set (security_invoker = true);
revoke insert, update, delete, truncate, references, trigger on public.feed_reaction_counts from anon, authenticated;
