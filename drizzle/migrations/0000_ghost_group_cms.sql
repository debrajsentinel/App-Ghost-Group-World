create type public.app_role as enum ('admin');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

-- first account becomes admin
create or replace function public.grant_first_admin()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  end if;
  return new;
end $$;
create trigger on_auth_user_created_admin after insert on auth.users for each row execute function public.grant_first_admin();

create or replace function public.admin_exists()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where role = 'admin')
$$;
grant execute on function public.admin_exists() to anon, authenticated;

-- content tables
create table public.leaders (
  id uuid primary key default gen_random_uuid(),
  name text not null, title text not null, nationality text, email text, phone text,
  bio text not null default '', photo_url text, is_ceo boolean not null default false,
  is_board boolean not null default true, sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create unique index one_ceo on public.leaders (is_ceo) where is_ceo;

create table public.divisions (
  id uuid primary key default gen_random_uuid(),
  name text not null, category text not null, summary text not null default '',
  description text not null default '', cover_url text, metrics jsonb not null default '[]',
  featured boolean not null default false, sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null, tagline text not null default '', summary text not null default '',
  sector text not null default '', tags text[] not null default '{}', cover_url text,
  metrics jsonb not null default '[]', featured boolean not null default true,
  sort_order int not null default 0, created_at timestamptz not null default now()
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique, title text not null, excerpt text not null default '',
  body text not null default '', category text not null default 'Corporate',
  cover_url text, tags text[] not null default '{}', author text not null default 'Ghost Group Newsroom',
  reading_minutes int not null default 5, published boolean not null default false,
  published_at timestamptz not null default now(), created_at timestamptz not null default now()
);
create index articles_pub on public.articles (published, published_at desc);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null, department text not null,
  role_type text not null check (role_type in ('Internship','Full-Time Staff')),
  level text not null check (level in ('Internship','Associate','Specialist','Manager')),
  location_type text not null check (location_type in ('Remote','Hybrid','On-site')),
  location text not null default '', description text not null default '',
  is_open boolean not null default true, created_at timestamptz not null default now()
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs(id) on delete set null,
  name text not null, email text not null, phone text not null default '', role text not null default '',
  portfolio_url text not null default '', cover_note text not null default '',
  status text not null default 'New' check (status in ('New','Shortlisted','Interview','Hired','Rejected')),
  created_at timestamptz not null default now()
);
create index applications_job on public.applications (job_id);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, company text not null default '',
  subject text not null default '', message text not null,
  created_at timestamptz not null default now()
);

create table public.settings (
  id int primary key default 1 check (id = 1),
  contact_email text not null, contact_phone text not null,
  hero_headline text not null, hero_subheadline text not null,
  stats jsonb not null default '[]', address text not null default ''
);

-- grants
grant select on public.leaders, public.divisions, public.projects, public.articles, public.jobs, public.settings to anon, authenticated;
grant insert on public.applications, public.inquiries to anon, authenticated;
grant insert, update, delete on public.leaders, public.divisions, public.projects, public.articles, public.jobs, public.settings to authenticated;
grant select, update, delete on public.applications, public.inquiries to authenticated;
grant all on public.leaders, public.divisions, public.projects, public.articles, public.jobs, public.settings, public.applications, public.inquiries to service_role;

alter table public.leaders enable row level security;
alter table public.divisions enable row level security;
alter table public.projects enable row level security;
alter table public.articles enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;
alter table public.inquiries enable row level security;
alter table public.settings enable row level security;

-- public reads
create policy "public read" on public.leaders for select to anon using (true);
create policy "public read" on public.divisions for select to anon using (true);
create policy "public read" on public.projects for select to anon using (true);
create policy "public read" on public.settings for select to anon using (true);
create policy "public read" on public.articles for select to anon using (published);
create policy "public read" on public.jobs for select to anon using (is_open);
create policy "auth read" on public.leaders for select to authenticated using (true);
create policy "auth read" on public.divisions for select to authenticated using (true);
create policy "auth read" on public.projects for select to authenticated using (true);
create policy "auth read" on public.settings for select to authenticated using (true);
create policy "auth read" on public.articles for select to authenticated using (published or (select public.has_role((select auth.uid()), 'admin')));
create policy "auth read" on public.jobs for select to authenticated using (is_open or (select public.has_role((select auth.uid()), 'admin')));

-- admin writes
do $$
declare t text;
begin
  foreach t in array array['leaders','divisions','projects','articles','jobs','settings'] loop
    execute format('create policy "admin insert" on public.%I for insert to authenticated with check ((select public.has_role((select auth.uid()), ''admin'')))', t);
    execute format('create policy "admin update" on public.%I for update to authenticated using ((select public.has_role((select auth.uid()), ''admin'')))', t);
    execute format('create policy "admin delete" on public.%I for delete to authenticated using ((select public.has_role((select auth.uid()), ''admin'')))', t);
  end loop;
  foreach t in array array['applications','inquiries'] loop
    execute format('create policy "anyone submits" on public.%I for insert to anon with check (true)', t);
    execute format('create policy "auth submits" on public.%I for insert to authenticated with check (true)', t);
    execute format('create policy "admin read" on public.%I for select to authenticated using ((select public.has_role((select auth.uid()), ''admin'')))', t);
    execute format('create policy "admin update" on public.%I for update to authenticated using ((select public.has_role((select auth.uid()), ''admin'')))', t);
    execute format('create policy "admin delete" on public.%I for delete to authenticated using ((select public.has_role((select auth.uid()), ''admin'')))', t);
  end loop;
end $$;

-- appoint CEO atomically
create or replace function public.appoint_ceo(_leader_id uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.has_role(auth.uid(), 'admin') then raise exception 'not allowed'; end if;
  update public.leaders set is_ceo = false where is_ceo and id <> _leader_id;
  update public.leaders set is_ceo = true where id = _leader_id;
end $$;
revoke execute on function public.appoint_ceo(uuid) from public, anon;
grant execute on function public.appoint_ceo(uuid) to authenticated;

-- seed
insert into public.settings (contact_email, contact_phone, hero_headline, hero_subheadline, stats, address) values
('theghostcompany.pvt.ltd@gmail.com', '+91 8536943389', 'Architecting the Future Across Global Industries',
 'The Ghost Group Of Companies builds and operates category-defining enterprises across commerce, finance, intelligence, infrastructure and energy — engineered for the next century.',
 '[{"label":"Operating Divisions","value":"7"},{"label":"Markets Served","value":"42"},{"label":"Enterprise Clients","value":"1,200+"},{"label":"Annual Transaction Volume","value":"$18.4B"}]',
 'The Ghost Group Headquarters · Singapore · London · Dubai');

insert into public.leaders (name, title, nationality, email, phone, bio, photo_url, is_ceo, sort_order) values
('Debraj Dutta','Chief Executive Officer (CEO) & Chairman','Indian','debrajdutta200dr@gmail.com','+91 8536943389','Visionary founder and Chief Executive Officer leading The Ghost Group Of Companies across global e-commerce, finance, AI, and multi-sector ventures.','https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&q=80',true,0),
('Henrik Lindqvist','Chief Financial Officer (CFO)','Swedish',null,null,'Former European investment banking director overseeing global capital allocation, M&A, and FinTech governance.','https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&q=80',false,1),
('Elena Rostova','Chief Technology Officer (CTO)','Estonian',null,null,'Cloud infrastructure and enterprise AI architect leading digital ecosystems and platform engineering.','https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=80',false,2),
('Marcus Vance','Chief Operating Officer (COO)','American',null,null,'Global supply-chain, e-commerce logistics, and cross-border operations executive.','https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80',false,3),
('Claire Beaumont','Independent Board Director – Global Strategy & ESG','French',null,null,'Strategy and sustainability leader guiding the Group''s long-term ESG commitments, governance standards and international expansion.','https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&q=80',false,4),
('Kenji Takahashi','Board Director – FinTech & Quantitative Systems','Japanese',null,null,'Quantitative systems pioneer advising on algorithmic finance, risk modelling and next-generation payment rails.','https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=80',false,5);

insert into public.divisions (name, category, summary, description, cover_url, metrics, featured, sort_order) values
('Ghost Commerce','E-Commerce & Retail Tech','Omnichannel retail platforms powering merchants in 30+ countries.','Ghost Commerce builds the storefronts, marketplaces and fulfilment intelligence behind modern retail — from headless checkout to AI-driven merchandising.','https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1600&q=80','[{"label":"GMV","value":"$6.2B"},{"label":"Merchants","value":"48K"},{"label":"Conversion Lift","value":"+31%"}]',true,0),
('Ghost Capital','Global Finance & FinTech','Treasury, payments and capital markets infrastructure.','Regulated financial technology spanning cross-border payments, institutional treasury and private capital allocation.','https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&q=80','[{"label":"AUM","value":"$4.1B"},{"label":"Corridors","value":"64"},{"label":"Settlement","value":"<3s"}]',true,1),
('Obsidian Labs','Artificial Intelligence & Cloud','Sovereign compute and applied enterprise AI.','Obsidian Labs operates sovereign cloud regions and trains domain models that automate decision-making for regulated enterprises.','https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80','[{"label":"Compute","value":"220 MW"},{"label":"Models Live","value":"140"},{"label":"Uptime","value":"99.995%"}]',true,2),
('Ghost Estates','Infrastructure & Real Estate','Landmark commercial districts and smart infrastructure.','Development and stewardship of Grade-A commercial towers, mixed-use districts and digital-first civic infrastructure.','https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80','[{"label":"Portfolio","value":"14M sq ft"},{"label":"Cities","value":"11"},{"label":"LEED Platinum","value":"82%"}]',false,3),
('Vanguard Meridian','Logistics & Supply Chain','Autonomous warehousing and trade corridors.','End-to-end logistics with robotic fulfilment centres, bonded trade corridors and predictive freight orchestration.','https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1600&q=80','[{"label":"Hubs","value":"36"},{"label":"Parcels / day","value":"2.4M"},{"label":"On-time","value":"98.7%"}]',false,4),
('Ghost Bio','Healthcare & Bio-Tech','Diagnostics, genomics and clinical AI.','Translational research and clinical-grade AI bringing earlier diagnosis and precision therapeutics to emerging markets.','https://images.unsplash.com/photo-1579154204601-01588f351e67?w=1600&q=80','[{"label":"Clinical Partners","value":"320"},{"label":"Patents","value":"58"},{"label":"Trials","value":"19"}]',false,5),
('Ghost Energy','Clean Energy','Utility-scale solar, storage and green hydrogen.','Renewable generation and grid-scale storage assets accelerating the transition to a net-zero industrial base.','https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80','[{"label":"Capacity","value":"3.8 GW"},{"label":"CO₂ Avoided","value":"5.1 Mt"},{"label":"Storage","value":"1.2 GWh"}]',false,6);

insert into public.projects (name, tagline, summary, sector, tags, cover_url, metrics, sort_order) values
('GhostPay Global','Next-Gen Cross-Border FinTech & Treasury Network','A real-time settlement network linking banks, merchants and treasuries across 64 corridors with programmable compliance and instant FX.','Global Finance & FinTech','{"Real-time Settlement","ISO 20022","Programmable Compliance","FX"}','https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80','[{"label":"Annual Volume","value":"$11.2B"},{"label":"Corridors","value":"64"}]',0),
('AetherCart Enterprise','AI-Driven Omnichannel E-Commerce Ecosystem','Headless commerce with AI merchandising, demand forecasting and unified inventory across web, marketplace and physical retail.','E-Commerce & Retail Tech','{"Headless Commerce","Generative AI","Forecasting","Omnichannel"}','https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1600&q=80','[{"label":"Brands","value":"2,300"},{"label":"Conversion","value":"+31%"}]',1),
('Obsidian Cloud & Core AI','Sovereign Enterprise Compute & Automation','Sovereign cloud regions and domain-tuned foundation models delivering automation for regulated industries with full data residency.','Artificial Intelligence & Cloud','{"Sovereign Cloud","LLMs","GPU Clusters","Data Residency"}','https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80','[{"label":"Compute","value":"220 MW"},{"label":"Enterprises","value":"410"}]',2),
('Vanguard Meridian Logistics','Autonomous Smart Warehousing & Trade Corridor','Robotic fulfilment hubs and a digitised bonded trade corridor reducing cross-border transit times by up to 40%.','Logistics & Supply Chain','{"Robotics","Digital Twins","Bonded Corridors","IoT"}','https://images.unsplash.com/photo-1553413077-190dd305871c?w=1600&q=80','[{"label":"Transit Reduction","value":"40%"},{"label":"Hubs","value":"36"}]',3);

insert into public.articles (slug, title, excerpt, body, category, cover_url, tags, reading_minutes, published, published_at) values
('sovereign-ai-next-decade','Why Sovereign AI Will Define the Next Decade of Enterprise','Data residency, compute independence and domain models are reshaping how regulated industries adopt intelligence.',
E'Across finance, healthcare and government, a quiet shift is underway. Enterprises no longer ask whether to adopt artificial intelligence — they ask where their intelligence lives, who controls it, and under which jurisdiction it operates.\n\nAt Obsidian Labs, our sovereign cloud regions were designed around a simple principle: the institution that owns the data should own the model. This means compute located in-country, model weights governed by the client, and audit trails that regulators can read.\n\nThe result is adoption at a pace we have not seen before. In the past four quarters, 410 enterprises have moved production workloads onto Obsidian, with median time-to-deployment falling from nine months to seven weeks.\n\nThe next decade will belong to organisations that treat intelligence as infrastructure — owned, governed and built to last.',
'Technology','https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=1600&q=80','{"AI","Cloud","Strategy"}',6,true,now() - interval '3 days'),
('ghostpay-64-corridors','GhostPay Global Expands to 64 Payment Corridors','Our cross-border treasury network now settles in under three seconds across six continents.',
E'GhostPay Global has completed its expansion to 64 live payment corridors, connecting banks, marketplaces and corporate treasuries across Europe, the Middle East, Africa, Asia-Pacific and the Americas.\n\nBuilt on ISO 20022 messaging and programmable compliance, the network now processes more than $11 billion in annualised volume with median settlement under three seconds.\n\n"Money should move at the speed of information," said Henrik Lindqvist, Chief Financial Officer. "GhostPay is how global businesses finally get there."\n\nThe next phase introduces embedded FX hedging and real-time liquidity pooling for enterprise clients.',
'Finance','https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1600&q=80','{"FinTech","Payments","Expansion"}',4,true,now() - interval '10 days'),
('architecture-of-permanence','The Architecture of Permanence: Building Institutions That Last','A letter from the Chairman on long-term thinking, stewardship and the Group''s next century.',
E'Great institutions are built the way great buildings are: with foundations deeper than anyone sees, and with the patience to let them set.\n\nThe Ghost Group Of Companies was founded on the belief that commerce, finance, intelligence and infrastructure are not separate industries but one interconnected system. When we build in one, we strengthen all.\n\nOur commitment for the coming decade is threefold: invest in people before platforms, design for resilience over speed, and measure success in generations rather than quarters.\n\nTo our partners, clients and colleagues around the world — thank you for building with us.\n\n— Debraj Dutta, Chief Executive Officer & Chairman',
'Leadership','https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1600&q=80','{"Leadership","Vision"}',5,true,now() - interval '18 days');

insert into public.jobs (title, department, role_type, level, location_type, location, description) values
('Software Engineering Intern','Engineering','Internship','Internship','Hybrid','Bengaluru, India','Join the Obsidian platform team building distributed services and developer tooling. You will ship production code, pair with senior engineers and own a project end to end over 12 weeks.'),
('Financial Analyst Intern','Finance','Internship','Internship','On-site','Kolkata, India','Support Ghost Capital''s investment and treasury teams with financial modelling, market research and portfolio reporting.'),
('E-Commerce Operations Associate','Operations','Full-Time Staff','Associate','On-site','Mumbai, India','Coordinate merchant onboarding, catalogue quality and fulfilment SLAs across AetherCart Enterprise clients.'),
('UI/UX Product Designer','Design','Full-Time Staff','Specialist','Remote','Remote — Global','Design clear, elegant product experiences across our commerce and fintech platforms, from research to high-fidelity prototypes.');