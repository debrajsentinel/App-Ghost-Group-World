import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { BriefcaseBusiness, MapPin, Search, X } from "lucide-react";
import { toast } from "sonner";
import { jobsQuery, type Job } from "@/lib/queries";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PageHero } from "@/components/site/Sections";
import { postJson } from "@/lib/api";
import { Reveal, SectionHead } from "@/components/site/Reveal";

const careerFamilies = [
  "Software Engineering","Cybersecurity","Cloud Infrastructure","Data Engineering","Artificial Intelligence","Machine Learning","Product Management","UX & Product Design","Architecture","Civil Engineering","Project Management","Quantity Surveying","Import Operations","Export Operations","International Trade","Supply Chain","Logistics","Procurement","Finance","Accounting","Investment Research","Business Analysis","Legal Operations","Risk Management","Compliance","Human Resources","Talent Acquisition","Learning & Development","Corporate Communications","Marketing","Sales","Client Partnerships","Technical Support","Electrical Engineering","Mechanical Engineering","Renewable Energy","Quality Assurance","Facilities Management","Research & Development","Business Strategy","Corporate Security"
];
const careerSectors = [
  "International Trade","Architecture & Design","Construction","Infrastructure","Technology","Cybersecurity","Cloud Services","Artificial Intelligence","Financial Services","Investment","Consulting","Manufacturing","Renewable Energy","Logistics","Supply Chain","Real Estate","Engineering","Telecommunications","Healthcare Technology","Education","Retail","Hospitality","Professional Services","Public Infrastructure","Research"
];

export const Route = createFileRoute("/careers")({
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
  loader: ({ context }) => context.queryClient.ensureQueryData(jobsQuery),
  component: Careers,
});

function Careers() {
  const { data: jobs } = useSuspenseQuery(jobsQuery);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [location, setLocation] = useState("All");
  const [pathwayQuery, setPathwayQuery] = useState("");
  const careerPathways = useMemo(() => {
    if (!pathwayQuery.trim()) {
      return careerFamilies.slice(0, 12).map((family, index) => ({
        title: `${family} · ${careerSectors[index]}`,
        family,
        sector: careerSectors[index],
      }));
    }
    return careerFamilies
      .flatMap((family) =>
        careerSectors.map((sector) => ({
          title: `${family} · ${sector}`,
          family,
          sector,
        })),
      )
      .filter((path) => path.title.toLowerCase().includes(pathwayQuery.toLowerCase()))
      .slice(0, 12);
  }, [pathwayQuery]);
  const [selected, setSelected] = useState<Job | null>(null);
  const [selectedPathway, setSelectedPathway] = useState<string | null>(null);
  const filtered = useMemo(
    () =>
      jobs.filter((job) => {
        const matchesQuery = `${job.title} ${job.department} ${job.location}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return (
          matchesQuery &&
          (type === "All" || job.role_type === type) &&
          (location === "All" || job.location_type === location)
        );
      }),
    [jobs, location, query, type],
  );

  return (
    <>
      <PageHero
        eyebrow="People & Culture"
        title="Build what should last."
        intro="Join a team of operators, engineers, designers and strategists building enduring enterprises across global industries."
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=2000&q=80"
      />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHead
          eyebrow="Open roles"
          title="Find your place in the Group."
          intro="We hire for curiosity, judgement and the willingness to take responsibility. Current openings are limited to internships and staff roles."
        />
        <div className="mb-10 grid gap-3 rounded-lg border bg-card p-4 md:grid-cols-[1.5fr_1fr_1fr]">
          <label className="flex items-center gap-3 rounded-md border bg-background px-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles, teams or locations"
              className="h-10 w-full bg-transparent text-sm outline-none"
              aria-label="Search open roles"
            />
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm"
            aria-label="Filter by role type"
          >
            <option>All</option>
            <option>Internship</option>
            <option>Full-Time Staff</option>
          </select>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm"
            aria-label="Filter by work location"
          >
            <option>All</option>
            <option>Remote</option>
            <option>Hybrid</option>
            <option>On-site</option>
          </select>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.05}>
              <JobCard job={job} onApply={() => setSelected(job)} />
            </Reveal>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground">
            {jobs.length === 0 ? (
              <>
                <h3 className="text-xl font-semibold text-foreground">No current openings</h3>
                <p className="mx-auto mt-2 max-w-xl text-sm">
                  There are no active vacancies at the moment. New opportunities will be listed here
                  when they are officially approved.
                </p>
              </>
            ) : (
              <p>No roles match those filters. Try a broader search.</p>
            )}
          </div>
        )}
      </section>
      <section className="border-y bg-[#f4f1eb] py-20 text-[#171a18]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="eyebrow">Career pathways · concept directory</p>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-bold tracking-tight md:text-5xl">1,025 ways to explore a career.</h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-[#171a18]/65">Explore a demonstration library of role-and-sector combinations across the Group's proposed business areas. These are career pathways, not advertised vacancies. Apply only to approved openings listed above.</p>
              <p className="mt-4 text-[10px] uppercase tracking-[.18em] text-[#806d4c]">41 professional families × 25 sectors = 1,025 pathways</p>
              <label className="mt-8 flex items-center gap-3 border border-[#171a18]/20 bg-white px-4">
                <Search className="h-4 w-4 text-[#806d4c]" />
                <input value={pathwayQuery} onChange={(e)=>setPathwayQuery(e.target.value)} placeholder="Search a career path or sector" className="h-12 w-full bg-transparent text-sm outline-none" aria-label="Search career pathways"/>
              </label>
            </div>
            <div>
              <div className="mb-4 flex items-center justify-between"><p className="text-[10px] uppercase tracking-[.2em] text-[#806d4c]">Pathway explorer</p><span className="text-xs text-[#171a18]/45">{careerPathways.length} shown</span></div>
              <div className="grid gap-2 sm:grid-cols-2">
                {careerPathways.map((path)=> <div key={path.title} className="border border-[#171a18]/10 bg-white p-4"><p className="text-sm font-semibold">{path.family}</p><p className="mt-1 text-xs text-[#171a18]/50">{path.sector}</p><button onClick={()=>setSelectedPathway(path.title)} className="mt-4 border-b border-[#806d4c] pb-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#806d4c]">Express interest</button></div>)}
              </div>
              {careerPathways.length===0 && <p className="border border-dashed border-[#171a18]/25 p-8 text-center text-sm text-[#171a18]/55">No pathways match this search.</p>}
              <p className="mt-4 text-[10px] leading-5 text-[#171a18]/45">This catalogue is illustrative and does not represent current headcount, approved requisitions or guaranteed employment opportunities.</p>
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
      <ApplicationDialog job={selected} onClose={() => setSelected(null)} />
      <CareerInterestDialog pathway={selectedPathway} onClose={() => setSelectedPathway(null)} />
    </>
  );
}

function JobCard({ job, onApply }: { job: Job; onApply: () => void }) {
  return (
    <article className="group rounded-lg border bg-card p-7 transition hover:-translate-y-1 hover:border-brass hover:shadow-elegant">
      <div className="flex items-start justify-between gap-4">
        <div className="rounded-md bg-secondary p-3 text-brass">
          <BriefcaseBusiness className="h-5 w-5" />
        </div>
        <span className="eyebrow text-[10px]">{job.level}</span>
      </div>
      <h3 className="mt-6 text-2xl font-bold">{job.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {job.department} · {job.role_type}
      </p>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{job.description}</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5">
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-4 w-4 text-brass" />
          {job.location} · {job.location_type}
        </span>
        <button
          onClick={onApply}
          className="rounded-full bg-timber px-5 py-2.5 text-sm font-semibold text-parchment transition hover:bg-stone"
        >
          Apply now
        </button>
      </div>
    </article>
  );
}

function ApplicationDialog({ job, onClose }: { job: Job | null; onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!job) return;
    setBusy(true);
    const f = new FormData(e.currentTarget);
    try {
      await postJson("/api/applications", {
        job_id: job.id,
        name: String(f.get("name") ?? ""),
        email: String(f.get("email") ?? ""),
        phone: String(f.get("phone") ?? ""),
        role: job.title,
        portfolio_url: String(f.get("portfolio_url") ?? ""),
        cover_note: String(f.get("cover_note") ?? ""),
      });
      toast.success("Application received. Our People team will be in touch.");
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
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Career application</p>
            <DialogTitle className="mt-2 text-2xl">{job?.title}</DialogTitle>
            <DialogDescription className="mt-2">
              Share a few details with our People team.
            </DialogDescription>
          </div>
          <button onClick={onClose} aria-label="Close application dialog">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input name="name" placeholder="Full name" required aria-label="Full name" />
            <Input
              name="email"
              type="email"
              placeholder="Email address"
              required
              aria-label="Email address"
            />
          </div>
          <Input name="phone" placeholder="Phone number" required aria-label="Phone number" />
          <Input
            name="portfolio_url"
            type="url"
            placeholder="Portfolio or LinkedIn URL"
            aria-label="Portfolio or LinkedIn URL"
          />
          <Textarea
            name="cover_note"
            placeholder="Tell us why this role interests you"
            rows={6}
            required
            aria-label="Cover note"
          />
          <button
            disabled={busy}
            className="w-full rounded-full bg-timber py-3 font-semibold text-parchment disabled:opacity-60"
          >
            {busy ? "Submitting…" : "Submit application"}
          </button>
        </form>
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
