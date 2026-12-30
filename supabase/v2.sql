-- Apply after schema.sql. Only the trusted server role writes credentials.
begin;
create table public.credentials (
 key text primary key default ('DJ-' || upper(gen_random_uuid()::text)),
 owner_id uuid not null references auth.users(id) on delete cascade,
 course int not null check(course between 0 and 14),
 title text not null,
 who text not null check(length(trim(who)) between 1 and 42),
 modules smallint not null check(modules>0),
 score smallint not null check(score between 80 and 100),
 date date not null default current_date,
 revoked boolean not null default false,
 unique(owner_id,course)
);
alter table public.credentials enable row level security;
revoke all on public.credentials from public,anon,authenticated;
grant select,insert on public.credentials to service_role;

create table public.public_profiles(
 id uuid primary key references auth.users(id) on delete cascade,
 name text not null check(length(trim(name)) between 1 and 42),
 repos jsonb not null check(jsonb_typeof(repos)='array' and jsonb_array_length(repos)<=15 and pg_column_size(repos)<4000)
);
alter table public.public_profiles enable row level security;
revoke all on public.public_profiles from public,anon,authenticated;
grant select on public.public_profiles to anon,authenticated;
grant insert,update,delete on public.public_profiles to authenticated;
create policy published on public.public_profiles for select using(true);
create policy my_public_profile on public.public_profiles for all to authenticated
 using(id=(select auth.uid())) with check(id=(select auth.uid()));
commit;

