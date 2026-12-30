-- Run once on a new Supabase project. Then apply v2.sql. Keep service keys on the server.
begin;
create table public.journeys (
 id uuid primary key references auth.users(id) on delete cascade,
 state jsonb not null check(jsonb_typeof(state) = 'object' and pg_column_size(state)<1000000)
);
alter table public.journeys enable row level security;
revoke all on public.journeys from anon, authenticated;
grant select,insert,update on public.journeys to authenticated;
create policy own_progress on public.journeys for all to authenticated
 using (id=(select auth.uid())) with check(id=(select auth.uid()));

create table public.feedback (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 category text not null check(category in ('Content','Bug','UI/UX','Feature','Other')),
 lesson varchar(12), rating smallint not null check(rating between 1 and 5),
 message text not null check(length(trim(message)) between 5 and 2000),
 email varchar(200), status text not null default 'open' check(status in ('open','resolved'))
);
alter table public.feedback enable row level security;
revoke all on public.feedback from anon,authenticated;
grant insert(category,lesson,rating,message,email) on public.feedback to anon, authenticated;
grant select,update(status) on public.feedback to authenticated;
create policy send_feedback on public.feedback for insert to anon, authenticated with check(status='open');
-- Set app_metadata.role via a trusted administrator only. Never use user_metadata.
create policy staff_view on public.feedback for select to authenticated
 using ((select auth.jwt())->'app_metadata'->>'role'='admin');
create policy staff_update on public.feedback for update to authenticated
 using ((select auth.jwt())->'app_metadata'->>'role'='admin')
 with check ((select auth.jwt())->'app_metadata'->>'role'='admin');

create table public.tutor_usage (
 id uuid references auth.users(id) on delete cascade,
 day date not null default current_date, used int not null default 1,
 primary key (id,day)
);
alter table public.tutor_usage enable row level security;
revoke all on public.tutor_usage from public,anon,authenticated;
create function public.take_tutor_credit() returns boolean
language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null then return false; end if;
 insert into public.tutor_usage as u(id) values(auth.uid())
 on conflict(id,day) do update set used=u.used+1 where u.used<10;
 return found;
end;
$$;
revoke all on function public.take_tutor_credit() from public,anon;
grant execute on function public.take_tutor_credit() to authenticated;
commit;

