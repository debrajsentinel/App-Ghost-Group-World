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
import { jobsQuery, type Job } from "@/lib/queries";
import { Reveal, SectionHead } from "@/components/site/Reveal";

const careerFamilies = [
  "Software Engineering","Cybersecurity","Cloud Infrastructure","Data Engineering","Artificial Intelligence","Machine Learning","Product Management","UX & Product Design","Architecture","Civil Engineering","Project Management","Quantity Surveying","Import Operations","Export Operations","International Trade","Supply Chain","Logistics","Procurement","Finance","Accounting","Investment Research","Business Analysis","Legal Operations","Risk Management","Compliance","Human Resources","Talent Acquisition","Learning & Development","Corporate Communications","Marketing","Sales","Client Partnerships","Technical Support","Electrical Engineering","Mechanical Engineering","Renewable Energy","Quality Assurance","Facilities Management","Research & Development","Business Strategy","Corporate Security"
];
const careerSectors = [
  "International Trade","Architecture & Design","Construction","Infrastructure","Technology","Cybersecurity","Cloud Services","Artificial Intelligence","Financial Services","Investment","Consulting","Manufacturing","Renewable Energy","Logistics","Supply Chain","Real Estate","Engineering","Telecommunications","Healthcare Technology","Education","Retail","Hospitality","Professional Services","Public Infrastructure","Research"
];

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
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [pathwayQuery, setPathwayQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(pathwayQuery.trim().toLowerCase());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [pathwayQuery]);
  const allCareerPathways = useMemo(
    () =>
      careerFamilies.flatMap((family) =>
        careerSectors.map((sector) => ({
          title: `${family} · ${sector}`,
          family,
          sector,
        })),
      ),
    [],
  );
  const filteredPathways = useMemo(
    () =>
      debouncedQuery
        ? allCareerPathways.filter((path) =>
            path.title.toLowerCase().includes(debouncedQuery),
          )
        : allCareerPathways,
    [allCareerPathways, debouncedQuery],
  );
  const pageSize = 12;
  const pageCount = Math.max(1, Math.ceil(filteredPathways.length / pageSize));
  const careerPathways = filteredPathways.slice((page - 1) * pageSize, page * pageSize);
  const [selectedPathway, setSelectedPathway] = useState<string | null>(null);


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
      <section className="border-y bg-[#f4f1eb] py-20 text-[#171a18]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="eyebrow">Careers · opportunities & talent network</p>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-bold tracking-tight md:text-5xl">1,025 ways to explore a career.</h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-[#171a18]/65">Explore career pathways across the Group’s business areas. Current vacancies are listed separately above; if a suitable role is not open, you can register your interest in the talent network.</p>
              <p className="mt-4 text-[10px] uppercase tracking-[.18em] text-[#806d4c]">41 professional families × 25 sectors = 1,025 pathways</p>
              <label className="mt-8 flex items-center gap-3 border border-[#171a18]/20 bg-white px-4">
                <Search className="h-4 w-4 text-[#806d4c]" />
                <input value={pathwayQuery} onChange={(e)=>setPathwayQuery(e.target.value)} placeholder="Search a career path or sector" className="h-12 w-full bg-transparent text-sm outline-none" aria-label="Search career pathways"/>
              </label>
            </div>
            <div>
              <div className="mb-4 flex items-center justify-between"><p className="text-[10px] uppercase tracking-[.2em] text-[#806d4c]">Pathway explorer</p><span className="text-xs text-[#171a18]/45">{filteredPathways.length} matches · page {page} of {pageCount}</span></div>
              <div className="grid gap-2 sm:grid-cols-2">
                {careerPathways.map((path)=> <div key={path.title} className="border border-[#171a18]/10 bg-white p-4"><p className="text-sm font-semibold">{path.family}</p><p className="mt-1 text-xs text-[#171a18]/50">{path.sector}</p><button onClick={()=>setSelectedPathway(path.title)} className="mt-4 border-b border-[#806d4c] pb-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#806d4c]">Express interest</button></div>)}
              </div>
              {careerPathways.length===0 && <p className="border border-dashed border-[#171a18]/25 p-8 text-center text-sm text-[#171a18]/55">No pathways match this search.</p>}
              {filteredPathways.length > pageSize && (
                <nav className="mt-5 flex items-center justify-between gap-3" aria-label="Career pathway pages">
                  <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} className="border border-[#171a18]/20 px-4 py-2 text-xs disabled:opacity-40">Previous</button>
                  <span className="text-xs text-[#171a18]/55">Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filteredPathways.length)} of {filteredPathways.length}</span>
                  <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount} className="border border-[#171a18]/20 px-4 py-2 text-xs disabled:opacity-40">Next</button>
                </nav>
              )}
              <p className="mt-4 text-[10px] leading-5 text-[#171a18]/45">Pathways are talent-network categories, not advertised vacancies. A pathway submission records interest and does not represent a job offer or guarantee of employment.</p>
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
      <CareerInterestDialog pathway={selectedPathway} onClose={() => setSelectedPathway(null)} />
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

function CareerInterestDialog({ pathway, onClose }: { pathway: string | null; onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pathway) return;
    setBusy(true);
    const f = new FormData(e.currentTarget);
    try {
      await postJson("/api/career-interests", {
        career_path: pathway,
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
    <Dialog open={!!pathway} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Career pathway interest</p>
            <DialogTitle className="mt-2 text-2xl">Register your interest</DialogTitle>
            <DialogDescription className="mt-2">
              This is an expression of interest, not an application to a currently advertised vacancy.
            </DialogDescription>
          </div>
          <button onClick={onClose} aria-label="Close career interest form">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-5 border border-border bg-secondary/40 p-3 text-sm font-medium">{pathway}</p>
        <form onSubmit={submit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input name="name" placeholder="Full name" required aria-label="Full name" />
            <Input name="email" type="email" placeholder="Email address" required aria-label="Email address" />
          </div>
          <Input name="phone" placeholder="Phone number" required aria-label="Phone number" />
          <Input name="portfolio_url" type="url" placeholder="Portfolio or LinkedIn URL" aria-label="Portfolio or LinkedIn URL" />
          <Textarea name="cover_note" placeholder="Tell us about your experience and interests" rows={5} required aria-label="Career interest note" />
          <button disabled={busy} className="w-full rounded-full bg-timber py-3 font-semibold text-parchment disabled:opacity-60">
            {busy ? "Submitting…" : "Send career interest"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
