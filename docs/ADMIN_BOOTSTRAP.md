# Admin portal bootstrap

The public /admin route uses Supabase Auth email/password sign-in. It does not provide public registration or let a browser account grant itself administrator access.

## Create the first administrator

1. In the Supabase Dashboard, open Authentication → Users for the ghost-group-world project.
2. Create the owner account with the intended administrator email and a strong, unique password. Complete any email confirmation required by the project.
3. Open SQL Editor and run the statement below after replacing the email placeholder with that exact account email:

```sql
insert into public.user_roles (user_id, role)
select u.id, 'admin'::public.app_role
from auth.users as u
where lower(u.email) = lower('REPLACE_WITH_ADMIN_EMAIL')
  and not exists (
    select 1
    from public.user_roles as r
    where r.user_id = u.id
      and r.role = 'admin'::public.app_role
  );
```

4. Open https://ghost-group-world.pages.dev/admin and sign in with that account.
5. The portal verifies the signed-in user's role against public.user_roles. Existing RLS policies remain the final database authorization boundary.

## Security notes

- Never put the Supabase service_role key or database password in frontend environment variables.
- Do not add a public sign-up flow or a client-side role editor.
- Remove administrator access by deleting that user's admin row from public.user_roles in the Supabase SQL Editor.
- Keep the user_roles table's own-row SELECT policy and the existing private.has_role(...) checks on content tables.
