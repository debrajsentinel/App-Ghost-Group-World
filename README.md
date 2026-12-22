# Ghost Group World

Corporate website and administration CMS for The Ghost Group Of Companies.

## Technology

- React 19 and TanStack Start
- TypeScript and Vite
- Supabase PostgreSQL and Supabase Auth
- Row Level Security (RLS) for database authorization

## Supabase configuration

Create a local `.env` from `.env.example` and provide the project URL and publishable key.

The browser may use only the Supabase publishable key. Never place a Supabase secret key, legacy service-role key, database password, or other privileged credential in a `VITE_*` variable or client-side code.

The initial database schema is managed by Supabase migrations. All exposed public tables have RLS enabled. Admin access is assigned through a trusted administrative process; public sign-up must never be allowed to grant itself the admin role.

## Local development

```sh
npm install
npm run dev
```

## Planned deployment topology

- Frontend: Cloudflare Workers with Workers Static Assets.
- Application/server runtime: Render.
- Identity and database: the owner's Supabase project.

Deployment configuration will be documented after the Cloudflare and Render build targets have been validated.
