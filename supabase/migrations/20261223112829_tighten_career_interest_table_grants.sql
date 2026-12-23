revoke all on table public.career_interests from anon;
grant insert on table public.career_interests to anon;
revoke all on table public.career_interests from authenticated;
grant insert, select, update, delete on table public.career_interests to authenticated;
