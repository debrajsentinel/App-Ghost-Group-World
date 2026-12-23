create table if not exists public.career_interests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  career_path text not null,
  portfolio_url text,
  cover_note text not null,
  status text not null default 'New' check (status in ('New','Reviewing','Shortlisted','Interview','Closed')),
  created_at timestamptz not null default now()
);

alter table public.career_interests enable row level security;
grant insert on public.career_interests to anon, authenticated;
grant select, update, delete on public.career_interests to authenticated;

drop policy if exists "public submit career interests" on public.career_interests;
create policy "public submit career interests"
  on public.career_interests for insert to anon with check (true);

drop policy if exists "authenticated submit career interests" on public.career_interests;
create policy "authenticated submit career interests"
  on public.career_interests for insert to authenticated with check (true);

drop policy if exists "admin read career interests" on public.career_interests;
create policy "admin read career interests"
  on public.career_interests for select to authenticated
  using ((select private.has_role((select auth.uid()), 'admin'::app_role)));

drop policy if exists "admin update career interests" on public.career_interests;
create policy "admin update career interests"
  on public.career_interests for update to authenticated
  using ((select private.has_role((select auth.uid()), 'admin'::app_role)))
  with check ((select private.has_role((select auth.uid()), 'admin'::app_role)));

drop policy if exists "admin delete career interests" on public.career_interests;
create policy "admin delete career interests"
  on public.career_interests for delete to authenticated
  using ((select private.has_role((select auth.uid()), 'admin'::app_role)));
