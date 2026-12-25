import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PageHero } from "@/components/site/Sections";
import { postJson } from "@/lib/api";
import { careerRoleCatalogQuery, globalRecruitmentMarketsQuery, jobsQuery, type CareerRole, type Job } from "@/lib/queries";
import { Reveal, SectionHead } from "@/components/site/Reveal";

export const Route = createFileRoute("/careers")({
  loader: ({ context: { queryClient } }) => queryClient.ensureQueryData(jobsQuery),
  head: () => ({
    meta: [
      { title: "Careers — The Ghost Group Of Companies" },
      {
        name: "description",
        content:
          "Build enduring enterprises with a global team across technology, finance, operations and design.",
      },
      { property: "og:title", content: "Careers — The Ghost Group Of Companies" },
      { property: "og:description", content: "Find your next opportunity at The Ghost Group." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Careers,
});

function Careers() {
  const { data: jobs } = useSuspenseQuery(jobsQuery);
  const { data: careerRoles } = useSuspenseQuery(careerRoleCatalogQuery);
  const { data: markets } = useSuspenseQuery(globalRecruitmentMarketsQuery);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [pathwayQuery, setPathwayQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedPathway, setSelectedPathway] = useState<CareerRole | null>(null);
  const [marketQuery, setMarketQuery] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(pathwayQuery.trim().toLowerCase());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [pathwayQuery]);

  const eligibleCareerRoles = useMemo(() => careerRoles.filter((role) => {
    const level = role.seniority_level.trim().toLowerCase();
    const title = role.role_title.trim().toLowerCase();
    const allowedLevel = level === "management" || level === "mid-level" || level === "mid level" || level === "associate" || level === "low-level";
    const seniorLeadershipTitle = /\b(ceo|cto|coo|cfo|chro|ciso|chief|president|vice president|executive|executive director|director general|managing director|general manager|director|department head|wing head|head of)\\b/i.test(title);
    return allowedLevel && !seniorLeadershipTitle;
  }), [careerRoles]);

  const filteredPathways = useMemo(() => {
    if (!debouncedQuery) return eligibleCareerRoles;
    return eligibleCareerRoles.filter((role) =>
      [role.role_title, role.department, role.wing, role.seniority_level, role.location]
        .join(" ")
        .toLowerCase()
        .includes(debouncedQuery),
    );
  }, [eligibleCareerRoles, debouncedQuery]);

  const filteredMarkets = useMemo(() => {
    const q = marketQuery.trim().toLowerCase();
    if (!q) return markets;
    return markets.filter((market) => [market.market_name, market.country_name, market.currency_code].join(" ").toLowerCase().includes(q));
  }, [markets, marketQuery]);

  const approvedTarget = markets.reduce((total, market) => total + market.approved_positions_min, 0);
  const pageSize = 12;
  const pageCount = Math.max(1, Math.ceil(filteredPathways.length / pageSize));
  const careerPathways = filteredPathways.slice((page - 1) * pageSize, page * pageSize);


  return (
    <>
      <PageHero
        eyebrow="People & Culture"
        title="Build what should last."
        intro="Join a team of operators, engineers, designers and strategists building enduring enterprises across global industries."
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=2000&q=80&auto=format&fit=crop"
      />
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="eyebrow">Recruitment</p><h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">Current opportunities.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">Only roles published and marked open in the recruitment system appear here. Each listing includes a direct application flow.</p></div>
          <span className="text-xs text-muted-foreground">{jobs.length} active {jobs.length === 1 ? "role" : "roles"}</span>
        </div>
        {jobs.length ? <div className="mt-8 grid gap-4 md:grid-cols-2">{jobs.map((job)=><article key={job.id} className="rounded-lg border bg-card p-6"><div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-[.12em] text-muted-foreground"><span>{job.department}</span><span>·</span><span>{job.level}</span><span>·</span><span>{job.location_type}</span></div><h3 className="mt-4 text-xl font-semibold">{job.title}</h3><p className="mt-2 text-xs text-muted-foreground">{job.location} · {job.role_type}</p><p className="mt-4 line-clamp-4 text-sm leading-6 text-muted-foreground">{job.description}</p><button type="button" onClick={()=>setSelectedJob(job)} className="mt-6 rounded-full bg-timber px-5 py-3 text-xs font-semibold uppercase tracking-[.12em] text-parchment">Apply for this role</button></article>)}</div> : <div className="mt-8 border border-dashed border-border p-8"><p className="font-semibold">No active vacancies are currently published.</p><p className="mt-2 text-sm leading-6 text-muted-foreground">You can still explore the career pathways below and register interest for future opportunities.</p></div>}
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Global recruitment · approved allocation</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">117 recruitment markets.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">The Group's recruitment approval register lists a minimum target of 1,500 positions for each market, limited to Mid-level, Associate and Low-level roles. These are approved recruitment allocations—not a count of individually published, currently open jobs.</p>
          </div>
          <div className="min-w-40 border-l pl-5">
            <p className="text-3xl font-semibold">{markets.length}</p>
            <p className="text-xs text-muted-foreground">Published markets</p>
          </div>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="border bg-card p-5"><p className="text-2xl font-semibold">{approvedTarget.toLocaleString("en-IN")}+</p><p className="mt-1 text-xs text-muted-foreground">Minimum approved recruitment target across markets</p></div>
          <div className="border bg-card p-5"><p className="text-2xl font-semibold">Mid-level</p><p className="mt-1 text-xs text-muted-foreground">Approved level</p></div>
          <div className="border bg-card p-5"><p className="text-2xl font-semibold">Associate</p><p className="mt-1 text-xs text-muted-foreground">Approved level</p></div>
          <div className="border bg-card p-5"><p className="text-2xl font-semibold">Low-level</p><p className="mt-1 text-xs text-muted-foreground">Approved level</p></div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-sm font-semibold">Market register</p><p className="mt-1 text-xs text-muted-foreground">Currency codes are shown per market. Salary research is pending; no salary offer is implied.</p></div>
          <input value={marketQuery} onChange={(e) => setMarketQuery(e.target.value)} placeholder="Search country or currency" aria-label="Search recruitment markets" className="h-11 w-full max-w-sm border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMarkets.map((market) => <article key={market.id} className="border bg-card p-4">
            <div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{market.market_name}</h3><p className="mt-1 text-xs text-muted-foreground">{market.country_name}</p></div><span className="border px-2 py-1 text-[10px] font-semibold tracking-wide">{market.currency_code}</span></div>
            <p className="mt-4 text-lg font-semibold">{market.approved_positions_min.toLocaleString("en-IN")}+ <span className="text-xs font-normal text-muted-foreground">approved target</span></p>
            <p className="mt-1 text-xs text-muted-foreground">{market.approved_levels.join(" · ")}</p>
            <p className="mt-3 text-[10px] uppercase tracking-[.12em] text-[#806d4c]">Salary research pending</p>
          </article>)}
        </div>
        {filteredMarkets.length === 0 && <p className="mt-4 border border-dashed p-6 text-center text-sm text-muted-foreground">No markets match this search.</p>}
        <p className="mt-5 text-xs leading-5 text-muted-foreground">Revised approval register dated 25 December 2026 (Ref: TGG/GRA/2026/1225-01). Individual job openings, work locations, compensation bands and application windows will be published only after role-level verification. The market target does not create an individual vacancy.</p>
      </section>
      <section className="border-y bg-[#f4f1eb] py-20 text-[#171a18]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="eyebrow">Careers · planned role catalogue</p>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-bold tracking-tight md:text-5xl">Explore approved-level career pathways.</h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-[#171a18]/65">Browse Mid-level, Associate and Low-level planning profiles across departments and Group wings. CEO, CTO, directors, general managers and other senior leadership positions are excluded. These are planning profiles—not live vacancies. You may register interest for future consideration.</p>
              <p className="mt-4 text-[10px] uppercase tracking-[.18em] text-[#806d4c]">{eligibleCareerRoles.length.toLocaleString("en-IN")} eligible role profiles · three approved levels</p>
              <label className="mt-8 flex items-center gap-3 border border-[#171a18]/20 bg-white px-4">
                <Search className="h-4 w-4 text-[#806d4c]" />
                <input value={pathwayQuery} onChange={(e)=>setPathwayQuery(e.target.value)} placeholder="Search title, department, wing or level" className="h-12 w-full bg-transparent text-sm outline-none" aria-label="Search planned roles"/>
              </label>
            </div>
            <div>
              <div className="mb-4 flex items-center justify-between"><p className="text-[10px] uppercase tracking-[.2em] text-[#806d4c]">Role catalogue</p><span className="text-xs text-[#171a18]/45">{filteredPathways.length.toLocaleString("en-IN")} matches · page {page} of {pageCount}</span></div>
              <div className="grid gap-2 sm:grid-cols-2">
                {careerPathways.map((role)=> <article key={role.id} className="border border-[#171a18]/10 bg-white p-4">
                  <p className="text-sm font-semibold">{role.role_title}</p>
                  <p className="mt-1 text-xs text-[#171a18]/55">{role.department} · {role.wing}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[.12em] text-[#806d4c]">{role.seniority_level.toLowerCase() === "management" ? "Mid-level" : role.seniority_level} · Planned role profile</p>
                  <p className="mt-3 text-xs font-medium">{role.salary_min_inr > 0 && role.salary_max_inr > 0 ? `Indicative estimate: ₹${(role.salary_min_inr / 100000).toFixed(0)}L–₹${(role.salary_max_inr / 100000).toFixed(0)}L / year` : "Compensation research pending"}</p>
                  <button type="button" onClick={()=>setSelectedPathway(role)} className="mt-4 border-b border-[#806d4c] pb-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#806d4c]">Register interest</button>
                </article>)}
              </div>
              {careerPathways.length===0 && <p className="border border-dashed border-[#171a18]/25 p-8 text-center text-sm text-[#171a18]/55">No role profiles match this search.</p>}
              {filteredPathways.length > pageSize && (
                <nav className="mt-5 flex items-center justify-between gap-3" aria-label="Career role catalogue pages">
                  <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} className="border border-[#171a18]/20 px-4 py-2 text-xs disabled:opacity-40">Previous</button>
                  <span className="text-xs text-[#171a18]/55">Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filteredPathways.length)} of {filteredPathways.length}</span>
                  <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount} className="border border-[#171a18]/20 px-4 py-2 text-xs disabled:opacity-40">Next</button>
                </nav>
              )}
              <p className="mt-4 text-[10px] leading-5 text-[#171a18]/45">Salary figures are indicative planning estimates, not offers or guaranteed compensation. Registering interest is not a formal job application and does not guarantee a vacancy or response.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="arch-grid bg-timber py-24 text-parchment">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <p className="eyebrow mb-4">How we work</p>
            <h2 className="max-w-2xl text-4xl font-bold md:text-5xl">
              International by design. Human at the centre.
            </h2>
          </div>
          <div className="space-y-5 text-sm leading-relaxed text-parchment/70">
            <p>
              Our teams collaborate across time zones and disciplines, with a bias toward clear
              writing, direct feedback and thoughtful execution.
            </p>
            <p>
              Every role includes structured onboarding, learning support and opportunities to work
              across the Group’s business portfolio.
            </p>
          </div>
        </div>
      </section>
      <CareerInterestDialog role={selectedPathway} onClose={() => setSelectedPathway(null)} />
      <JobApplicationDialog job={selectedJob} onClose={() => setSelectedJob(null)} />
    </>
  );
}

function JobApplicationDialog({ job, onClose }: { job: Job | null; onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!job) return;
    setBusy(true);
    const f = new FormData(e.currentTarget);
    try {
      await postJson("/api/applications", {
        job_id: job.id,
        role: job.title,
        name: String(f.get("name") ?? ""),
        email: String(f.get("email") ?? ""),
        phone: String(f.get("phone") ?? ""),
        portfolio_url: String(f.get("portfolio_url") ?? ""),
        cover_note: String(f.get("cover_note") ?? ""),
      });
      toast.success("Your application has been submitted.");
      onClose();
    } catch {
      toast.error("We couldn't submit your application. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Dialog open={!!job} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl">
        <div className="flex items-start justify-between gap-4"><div><p className="eyebrow">Job application</p><DialogTitle className="mt-2 text-2xl">{job?.title}</DialogTitle><DialogDescription className="mt-2">Submit your details for this published vacancy. Your information will be reviewed by the recruitment team.</DialogDescription></div><button type="button" onClick={onClose} aria-label="Close application form"><X className="h-5 w-5"/></button></div>
        <form onSubmit={submit} className="mt-5 space-y-4"><div className="grid gap-4 sm:grid-cols-2"><Input name="name" placeholder="Full name" required aria-label="Full name"/><Input name="email" type="email" placeholder="Email address" required aria-label="Email address"/></div><Input name="phone" placeholder="Phone number" required aria-label="Phone number"/><Input name="portfolio_url" type="url" placeholder="Portfolio or LinkedIn URL" aria-label="Portfolio or LinkedIn URL"/><Textarea name="cover_note" placeholder="Tell us how your experience relates to this role" rows={5} required aria-label="Cover note"/><p className="text-xs leading-5 text-muted-foreground">By submitting, you confirm that the information is accurate and may be used to assess this application. Do not include sensitive personal information.</p><button disabled={busy} className="w-full rounded-full bg-timber py-3 font-semibold text-parchment disabled:opacity-60">{busy ? "Submitting…" : "Submit application"}</button></form>
      </DialogContent>
    </Dialog>
  );
}

function CareerInterestDialog({ role, onClose }: { role: CareerRole | null; onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!role) return;
    setBusy(true);
    const f = new FormData(e.currentTarget);
    try {
      await postJson("/api/career-interests", {
        career_path: `${role.role_title} — ${role.department} — ${role.wing} — ${role.seniority_level}`,
        name: String(f.get("name") ?? ""),
        email: String(f.get("email") ?? ""),
        phone: String(f.get("phone") ?? ""),
        portfolio_url: String(f.get("portfolio_url") ?? ""),
        cover_note: String(f.get("cover_note") ?? ""),
      });
      toast.success("Your career interest has been received.");
      onClose();
    } catch {
      toast.error("We couldn't submit your interest. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Dialog open={!!role} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Planned role · career interest</p>
            <DialogTitle className="mt-2 text-2xl">Register your interest</DialogTitle>
            <DialogDescription className="mt-2">
              This is an expression of interest in a planned role profile—not an application to an approved, currently advertised vacancy.
            </DialogDescription>
          </div>
          <button type="button" onClick={onClose} aria-label="Close career interest form">
            <X className="h-5 w-5" />
          </button>
        </div>
        {role && <div className="mt-5 border border-border bg-secondary/40 p-4">
          <p className="font-semibold">{role.role_title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{role.department} · {role.wing} · {role.seniority_level}</p>
          <p className="mt-2 text-xs text-muted-foreground">{role.salary_min_inr > 0 && role.salary_max_inr > 0 ? `Indicative estimate: ₹${(role.salary_min_inr / 100000).toFixed(0)}L–₹${(role.salary_max_inr / 100000).toFixed(0)}L annually` : "Compensation research pending"}</p>
        </div>}
        <form onSubmit={submit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input name="name" placeholder="Full name" required aria-label="Full name" />
            <Input name="email" type="email" placeholder="Email address" required aria-label="Email address" />
          </div>
          <Input name="phone" placeholder="Phone number" required aria-label="Phone number" />
          <Input name="portfolio_url" type="url" placeholder="Portfolio or LinkedIn URL" aria-label="Portfolio or LinkedIn URL" />
          <Textarea name="cover_note" placeholder="Tell us about your experience and interests" rows={5} required aria-label="Career interest note" />
          <p className="text-xs leading-5 text-muted-foreground">Submitting this form does not create a formal job application, promise an interview, or guarantee employment. Your details will be stored for recruitment-interest review.</p>
          <button disabled={busy || !role} className="w-full rounded-full bg-timber py-3 font-semibold text-parchment disabled:opacity-60">
            {busy ? "Submitting…" : "Send career interest"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
