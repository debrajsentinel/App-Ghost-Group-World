# The Ghost Group Of Companies

Corporate website for The Ghost Group, with a React frontend, a separate Node.js API, and Supabase for identity and data.

## Architecture

- **Frontend:** React + TanStack Router + Vite, deployed as Cloudflare Workers Static Assets.
- **Backend:** Node.js HTTP API, deployed as a Render Web Service.
- **Identity and database:** Supabase Auth + PostgreSQL with Row Level Security.
- **Public forms:** submissions pass through the Render API and are inserted using the Supabase publishable key under the database's public insert policies.

The frontend and backend are separate deployables. The Render service exposes `/health`, `/api/health`, `/api/inquiries`, and `/api/applications`, and `/api/career-interests`.

## Environment variables

Frontend build variables:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_API_BASE_URL` — public base URL of the Render API.

Render backend variables:

- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- `FRONTEND_ORIGIN` — exact Cloudflare frontend origin (no wildcard).\n- `SMTP_USER` — optional sender override; defaults to the company Gmail mailbox.\n- `SMTP_APP_PASSWORD` — required Gmail App Password stored only in Render environment settings.\n- `APPLICATION_NOTIFY_TO` — optional private application notification recipient; defaults to the project owner inbox.

Never put a Supabase secret/service-role key in frontend variables. This backend does not require a service-role key.

## Local development

1. Install dependencies: `npm install`
2. Start the frontend: `npm run dev`
3. Start the API in another terminal: `npm run start:api`
4. Configure the frontend `VITE_API_BASE_URL=http://localhost:10000` and the backend Supabase variables locally.

## Deployment

- Cloudflare: `npm run build`, then `cf deploy ./dist`.
- Render: build command `npm install`; start command `npm start`; health check `/health`.

Job applications and career-pathway interest submissions are saved to Supabase before the notification email is attempted. Career-pathway interests are stored separately from approved job applications and are visible only in the admin inbox. Configure the three SMTP variables in Render to enable private email alerts. If SMTP is unavailable, the saved application remains visible in Admin → Applications; the public applicant never receives the administrator notification address. Never commit SMTP credentials or paste them into chat.\n\nThe Cloudflare GitHub Actions workflow expects repository secrets `CLOUDFLARE_API_TOKEN` and optionally `CLOUDFLARE_ACCOUNT_ID`, plus repository variables `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_API_BASE_URL`.

## Security

All exposed Supabase tables have RLS enabled. Public users can submit inquiries and applications; admin data operations must be authenticated and authorized by Supabase RLS. Public signup must never grant an admin role.
