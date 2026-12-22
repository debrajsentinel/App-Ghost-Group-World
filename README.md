# Ghost Group World

Build a heavy, ultra-premium, enterprise-grade corporate conglomerate website and full-stack Admin CMS for "The Ghost Group Of Companies" using React, Tailwind CSS, Framer Motion, and Supabase (PostgreSQL + Supabase Auth + Storage).



### 1. BRAND IDENTITY & VISUAL DESIGN

- **Aesthetic:** Executive heritage architectural luxury inspired by Google Corporate and Meta Newsroom/About, blended with dark timber (#1F1A17), brushed brass/gold (#C59B43), architectural stone (#4A4642), and warm parchment/ivory (#F3EFE6) highlights.

- **Typography:** 'Plus Jakarta Sans' for bold geometric display headings and 'Inter' for clean, readable editorial body copy.

- **UI Polish:** Glassmorphic sticky navigation bar, subtle architectural grid lines, high-contrast editorial cards, smooth scroll animations, responsive mobile design, and a bespoke geometric monogram SVG logo for The Ghost Group Of Companies.



### 2. PUBLIC WEBSITE PAGES & SECTIONS (All driven dynamically from Supabase database)

1. **Home / Overview (`/`):**

   - Full-bleed executive hero section with bold headline ("Architecting the Future Across Global Industries"), subheadline, live key metrics bar, and CTAs ("Explore Divisions" & "Careers").

   - **Global Industry Ecosystems (Portfolio Grid):** Interactive filterable showcase covering all core verticals: E-Commerce & Retail Tech, Global Finance & FinTech, Artificial Intelligence & Cloud, Infrastructure & Real Estate, Logistics & Supply Chain, Healthcare & Bio-Tech, and Clean Energy. Each card opens a detailed case-study modal/drawer with high-resolution visuals and impact metrics.

   - **High-Profile Flagship Projects ("Hi-Fi Ventures"):** Editorial showcase of 4+ major global initiatives with interactive previews, technology stack/sector tags, and executive summaries.

   - **Leadership & Board of Directors Preview:** Clean executive grid highlighting the CEO and international C-suite / Board members.

   - **Newsroom & Editorial Articles:** Google/Meta-style editorial grid with category filters, reading time, cover images, and full article reader view.

   - **Corporate Contact & Executive Desk:** Official contact section displaying `theghostcompany.pvt.ltd@gmail.com`, executive line `+91 8536943389`, and headquarters `Singapore · London · Dubai`, plus an interactive corporate inquiry form saved to Supabase.



2. **About & Leadership (`/leadership`):**

   - Full Board of Directors & Executive Leadership directory.

   - Dedicated spotlight badge and top placement for the active **CEO** (automatically dynamically highlighted based on whichever member is marked `is_ceo = true` in the database).

   - Detailed executive bio modals on click.



3. **Portfolio & Industries (`/portfolio`):**

   - Deep-dive Google/Meta-inspired showcase of all conglomerate divisions, flagship projects, gallery visuals, and quarterly insights.



4. **Newsroom & Articles (`/articles`):**

   - Full editorial blog/news portal with featured stories, high-resolution photography, search, and individual article pages (`/articles/:slug`).



5. **Careers & Internships (`/careers`):**

   - Dedicated Meta/Google-style Careers portal for **New Internships** and **New Staff / Entry-to-Mid Level Roles** (excluding senior executive/C-suite officer roles from public job listings).

   - Filter by Department, Role Type (Internship / Full-Time Staff), and Location (Remote / Hybrid / On-site).

   - Built-in **"Apply Now" modal** where applicants submit Name, Email, Phone, Role, Portfolio/LinkedIn URL, and Cover Note directly into Supabase.



### 3. FULL-STACK ADMIN PANEL (`/admin`) — NO-CODE CONTENT MANAGEMENT

- Protected by Supabase Auth (`/admin/login` with email & password).

- Clean sidebar dashboard allowing the owner to update the live website without touching code:

  1. **Board & Leadership Manager:**

     - Add new Board Members / C-Suite Officers, edit details, upload/paste high-profile portrait photo URLs, reorder, or delete members.

     - **"Elect / Appoint as CEO" One-Click Action:** A prominent toggle/button on any member that sets them as the active CEO (`is_ceo = true`, automatically unsetting the previous CEO) and immediately updates the CEO spotlight and leadership hierarchy on the main website.

  2. **Industries & Hi-Fi Projects Manager:** Add, edit, feature, or delete industry divisions and flagship projects with cover images and metrics.

  3. **Articles & Media Manager:** Create, edit, publish/unpublish, or delete rich editorial articles with cover images and tags.

  4. **Careers & Applications Manager:**

     - Post, edit, or close **Internship** and **Staff** job openings (restrict role level options to Internship, Associate, Specialist, and Manager—no C-suite/Officer levels).

     - View and manage incoming candidate applications (mark status: New, Shortlisted, Interview, Hired, Rejected).

  5. **Company Settings:** Edit official contact email, phone number, hero headlines, and key stats live.



### 4. PRE-POPULATED INITIAL DATABASE CONTENT (SEED DATA)

Seed the Supabase tables on first load with rich, realistic, executive-grade data and high-resolution Unsplash corporate/editorial photography:

- **Board of Directors & Leadership:**

  1. **Debraj Dutta** — **Chief Executive Officer (CEO) & Chairman** (`is_ceo = true`), Email: `debrajdutta200dr@gmail.com`, Phone: `+91 8536943389`, Bio: Visionary founder and Chief Executive Officer leading The Ghost Group Of Companies across global e-commerce, finance, AI, and multi-sector ventures.

  2. **Henrik Lindqvist** (Swedish) — **Chief Financial Officer (CFO)** (`is_ceo = false`), Former European investment banking director overseeing global capital allocation, M&A, and FinTech governance.

  3. **Elena Rostova** (Estonian/European) — **Chief Technology Officer (CTO)** (`is_ceo = false`), Cloud infrastructure and enterprise AI architect leading digital ecosystems and platform engineering.

  4. **Marcus Vance** (American) — **Chief Operating Officer (COO)** (`is_ceo = false`), Global supply-chain, e-commerce logistics, and cross-border operations executive.

  5. **Claire Beaumont** (French) — **Independent Board Director – Global Strategy & ESG** (`is_ceo = false`).

  6. **Kenji Takahashi** (Japanese) — **Board Director – FinTech & Quantitative Systems** (`is_ceo = false`).

- **4 High-Profile Flagship Projects:**

  1. *GhostPay Global* (Next-Gen Cross-Border FinTech & Treasury Network)

  2. *AetherCart Enterprise* (AI-Driven Omnichannel E-Commerce Ecosystem)

  3. *Obsidian Cloud & Core AI* (Sovereign Enterprise Compute & Automation)

  4. *Vanguard Meridian Logistics* (Autonomous Smart Warehousing & Trade Corridor)

- **3 Editorial Articles** with realistic corporate insights and high-resolution architectural/tech photography.

- **4 Open Career Positions** (strictly Internships & Staff roles—e.g., *Software Engineering Intern*, *Financial Analyst Intern*, *E-Commerce Operations Associate*, *UI/UX Product Designer*).

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f6f05d6a-0be8-4e49-80d0-a53fdfff7e78).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
