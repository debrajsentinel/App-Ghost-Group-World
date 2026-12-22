import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Crown, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  metricsOf,
  type Article,
  type Division,
  type Leader,
  type Project,
  type Settings,
} from "@/lib/queries";
import { Reveal, SectionHead } from "./Reveal";
import { postJson } from "@/lib/api";

export function MetricRow({ metrics, light }: { metrics: unknown; light?: boolean }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {metricsOf(metrics).map((m) => (
        <div key={m.label} className="border-l border-brass/40 pl-3">
          <p
            className={`font-display text-2xl font-bold ${light ? "text-parchment" : "text-foreground"}`}
          >
            {m.value}
          </p>
          <p className={`text-xs ${light ? "text-parchment/60" : "text-muted-foreground"}`}>
            {m.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export function DivisionsGrid({ divisions }: { divisions: Division[] }) {
  const cats = ["All", ...Array.from(new Set(divisions.map((d) => d.category)))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Division | null>(null);
  const list = cat === "All" ? divisions : divisions.filter((d) => d.category === cat);
  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              cat === c
                ? "border-timber bg-timber text-parchment"
                : "border-border text-muted-foreground hover:border-timber"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((d) => (
            <motion.button
              layout
              key={d.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={() => setOpen(d)}
              className="group relative overflow-hidden rounded-lg bg-timber text-left shadow-elegant"
            >
              <img
                src={d.cover_url ?? ""}
                alt={d.name}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-50"
              />
              <div className="absolute inset-0 bg-linear-to-t from-timber-deep via-timber-deep/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="eyebrow mb-2">{d.category}</p>
                <h3 className="text-2xl font-bold text-parchment">{d.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-parchment/70">{d.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brass">
                  View case study <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent className="w-full overflow-y-auto border-brass/20 bg-timber p-0 text-parchment sm:max-w-xl">
          {open && (
            <>
              <img src={open.cover_url ?? ""} alt="" className="aspect-video w-full object-cover" />
              <div className="space-y-6 p-8">
                <p className="eyebrow">{open.category}</p>
                <SheetTitle className="font-display text-3xl font-bold text-parchment">
                  {open.name}
                </SheetTitle>
                <SheetDescription className="text-base leading-relaxed text-parchment/75">
                  {open.description || open.summary}
                </SheetDescription>
                <div className="border-t border-parchment/10 pt-6">
                  <p className="eyebrow mb-4">Impact Metrics</p>
                  <MetricRow metrics={open.metrics} light />
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}

export function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const p = projects[active];
  if (!p) return null;
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
      <ol className="space-y-2">
        {projects.map((x, i) => (
          <li key={x.id}>
            <button
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`w-full border-l-2 py-5 pl-6 text-left transition ${i === active ? "border-brass" : "border-parchment/10 opacity-50 hover:opacity-80"}`}
            >
              <span className="eyebrow">
                0{i + 1} · {x.sector}
              </span>
              <span className="mt-1 block font-display text-2xl font-bold text-parchment">
                {x.name}
              </span>
              <span className="block text-sm text-parchment/60">{x.tagline}</span>
            </button>
          </li>
        ))}
      </ol>
      <AnimatePresence mode="wait">
        <motion.article
          key={p.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45 }}
          className="overflow-hidden rounded-lg border border-parchment/10 bg-timber"
        >
          <img
            src={p.cover_url ?? ""}
            alt={p.name}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="space-y-6 p-8">
            <p className="leading-relaxed text-parchment/80">{p.summary}</p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-brass/30 px-3 py-1 text-xs text-brass-light"
                >
                  {t}
                </span>
              ))}
            </div>
            <MetricRow metrics={p.metrics} light />
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}

export function LeaderGrid({ leaders, limit }: { leaders: Leader[]; limit?: number }) {
  const [open, setOpen] = useState<Leader | null>(null);
  const ceo = leaders.find((l) => l.is_ceo);
  const rest = leaders.filter((l) => !l.is_ceo).slice(0, limit);
  return (
    <>
      {ceo && (
        <Reveal>
          <button
            onClick={() => setOpen(ceo)}
            className="group mb-10 grid w-full overflow-hidden rounded-lg bg-timber text-left shadow-elegant md:grid-cols-[2fr_3fr]"
          >
            <img
              src={ceo.photo_url ?? ""}
              alt={ceo.name}
              className="aspect-[4/5] h-full w-full object-cover md:aspect-auto"
            />
            <div className="arch-grid flex flex-col justify-center p-10 md:p-14">
              <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-brass-gradient px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-timber-deep">
                <Crown className="h-3.5 w-3.5" /> Chief Executive Spotlight
              </span>
              <h3 className="text-4xl font-bold text-parchment md:text-5xl">{ceo.name}</h3>
              <p className="mt-2 text-lg text-brass">{ceo.title}</p>
              <p className="mt-6 max-w-xl leading-relaxed text-parchment/75">{ceo.bio}</p>
              <span className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-parchment">
                Read full profile <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        </Reveal>
      )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((l, i) => (
          <Reveal key={l.id} delay={i * 0.06}>
            <button onClick={() => setOpen(l)} className="group w-full text-left">
              <div className="overflow-hidden rounded-lg bg-muted">
                <img
                  src={l.photo_url ?? ""}
                  alt={l.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <h3 className="mt-4 text-xl font-bold">{l.name}</h3>
              <p className="text-sm text-muted-foreground">{l.title}</p>
              {l.nationality && <p className="eyebrow mt-2 text-[10px]">{l.nationality}</p>}
            </button>
          </Reveal>
        ))}
      </div>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-3xl overflow-hidden p-0">
          {open && (
            <div className="grid md:grid-cols-2">
              <img
                src={open.photo_url ?? ""}
                alt={open.name}
                className="h-full max-h-[520px] w-full object-cover"
              />
              <div className="space-y-4 p-8">
                {open.is_ceo && <span className="eyebrow">Chief Executive Officer</span>}
                <DialogTitle className="font-display text-3xl font-bold">{open.name}</DialogTitle>
                <p className="font-medium text-brass">{open.title}</p>
                <DialogDescription className="leading-relaxed">{open.bio}</DialogDescription>
                <div className="space-y-2 border-t pt-4 text-sm">
                  {open.email && (
                    <a
                      href={`mailto:${open.email}`}
                      className="flex items-center gap-2 hover:text-brass"
                    >
                      <Mail className="h-4 w-4" />
                      {open.email}
                    </a>
                  )}
                  {open.phone && (
                    <a
                      href={`tel:${open.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 hover:text-brass"
                    >
                      <Phone className="h-4 w-4" />
                      {open.phone}
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export function ArticleCard({ a, big }: { a: Article; big?: boolean }) {
  return (
    <Link to="/articles/$slug" params={{ slug: a.slug }} className="group block">
      <div className="overflow-hidden rounded-lg bg-muted">
        <img
          src={a.cover_url ?? ""}
          alt=""
          loading="lazy"
          className={`w-full object-cover transition duration-700 group-hover:scale-105 ${big ? "aspect-[16/9]" : "aspect-[3/2]"}`}
        />
      </div>
      <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="eyebrow text-[10px]">{a.category}</span>
        <span>·</span>
        <span>
          {new Date(a.published_at).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
        <span>·</span>
        <span>{a.reading_minutes} min read</span>
      </div>
      <h3
        className={`mt-3 font-bold leading-tight group-hover:text-stone ${big ? "text-3xl md:text-4xl" : "text-xl"}`}
      >
        {a.title}
      </h3>
      <p className="mt-3 line-clamp-2 text-muted-foreground">{a.excerpt}</p>
    </Link>
  );
}

export function ContactSection({ settings }: { settings: Settings }) {
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setBusy(true);
    try {
      await postJson("/api/inquiries", {
        name: String(f.get("name") ?? ""),
        email: String(f.get("email") ?? ""),
        company: String(f.get("company") ?? ""),
        subject: String(f.get("subject") ?? ""),
        message: String(f.get("message") ?? ""),
      });
      form.reset();
      toast.success("Inquiry received. The Executive Desk will be in touch.");
    } catch {
      toast.error("We couldn't send your inquiry. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section id="contact" className="arch-grid scroll-mt-20 bg-timber py-28">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
        <div>
          <SectionHead
            light
            eyebrow="Corporate Contact"
            title="The Executive Desk"
            intro="For partnerships, investment, media and enterprise inquiries, reach the Office of the Chief Executive directly."
          />
          <div className="space-y-6">
            {settings.contact_email && (
              <a
                href={`mailto:${settings.contact_email}`}
                className="flex items-center gap-4 rounded-lg border border-parchment/10 p-5 transition hover:border-brass"
              >
                <Mail className="h-6 w-6 text-brass" />
                <span>
                  <span className="block text-xs text-parchment/50">CEO Direct Desk</span>
                  <span className="font-display text-lg font-semibold text-parchment break-all">
                    {settings.contact_email}
                  </span>
                </span>
              </a>
            )}
            {settings.contact_phone && (
              <a
                href={`tel:${settings.contact_phone.replace(/\s/g, "")}`}
                className="flex items-center gap-4 rounded-lg border border-parchment/10 p-5 transition hover:border-brass"
              >
                <Phone className="h-6 w-6 text-brass" />
                <span>
                  <span className="block text-xs text-parchment/50">Executive Line</span>
                  <span className="font-display text-lg font-semibold text-parchment">
                    {settings.contact_phone}
                  </span>
                </span>
              </a>
            )}
            {settings.address && <p className="text-sm text-parchment/50">{settings.address}</p>}
          </div>
        </div>
        <form onSubmit={submit} className="space-y-4 rounded-lg bg-card p-8 shadow-elegant">
          <h3 className="text-2xl font-bold">Corporate Inquiry</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input name="name" placeholder="Full name" required aria-label="Full name" />
            <Input
              name="email"
              type="email"
              placeholder="Work email"
              required
              aria-label="Work email"
            />
          </div>
          <Input name="company" placeholder="Organisation" aria-label="Organisation" />
          <Input name="subject" placeholder="Subject" aria-label="Subject" />
          <Textarea
            name="message"
            placeholder="How can we help?"
            rows={5}
            required
            aria-label="Message"
          />
          <button
            disabled={busy}
            className="w-full rounded-full bg-timber py-3 font-semibold text-parchment transition hover:bg-stone disabled:opacity-60"
          >
            {busy ? "Sending…" : "Submit Inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
}) {
  return (
    <section className="arch-grid relative overflow-hidden bg-timber pb-24 pt-44">
      {image && (
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-b from-timber-deep/40 to-timber" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="max-w-4xl text-5xl font-extrabold text-parchment md:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-parchment/70">{intro}</p>
        </Reveal>
      </div>
    </section>
  );
}
