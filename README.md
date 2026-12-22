# The Ghost Group Of Companies

Corporate website for The Ghost Group, with a React frontend, a separate Node.js API, and Supabase for identity and data.

## Architecture

- **Frontend:** React + TanStack Router + Vite, deployed as Cloudflare Workers Static Assets.
- **Backend:** Node.js HTTP API, deployed as a Render Web Service.
- **Identity and database:** Supabase Auth + PostgreSQL with Row Level Security.
- **Public forms:** submissions pass through the Render API and are inserted using the Supabase publishable key under the database's public insert policies.

The frontend and backend are separate deployables. The Render service exposes `/health`, `/api/health`, `/api/inquiries`, and `/api/applications`.

## Environment variables

Frontend build variables:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_API_BASE_URL` — public base URL of the Render API.

Render backend variables:

- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- `FRONTEND_ORIGIN` — exact Cloudflare frontend origin (no wildcard).

Never put a Supabase secret/service-role key in frontend variables. This backend does not require a service-role key.

## Local development

1. Install dependencies: `npm install`
2. Start the frontend: `npm run dev`
3. Start the API in another terminal: `npm run start:api`
4. Configure the frontend `VITE_API_BASE_URL=http://localhost:10000` and the backend Supabase variables locally.

## Deployment

- Cloudflare: `npm run build`, then `cf deploy ./dist`.
- Render: build command `npm install`; start command `npm start`; health check `/health`.

The Cloudflare GitHub Actions workflow expects repository secrets `CLOUDFLARE_API_TOKEN` and optionally `CLOUDFLARE_ACCOUNT_ID`, plus repository variables `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_API_BASE_URL`.

## Security

All exposed Supabase tables have RLS enabled. Public users can submit inquiries and applications; admin data operations must be authenticated and authorized by Supabase RLS. Public signup must never grant an admin role.
