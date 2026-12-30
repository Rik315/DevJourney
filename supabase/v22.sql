-- Run after v21.sql. Keep existing account progress and block anonymous Auth identities.
begin;
alter table public.journeys enable row level security;
revoke all on public.journeys from public,anon;
grant select,insert,update on public.journeys to authenticated;
drop policy if exists own_progress on public.journeys;
create policy own_progress on public.journeys for all to authenticated
 using (id=(select auth.uid()) and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false')
 with check (id=(select auth.uid()) and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false');
commit;
