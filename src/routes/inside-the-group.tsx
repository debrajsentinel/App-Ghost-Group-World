import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MoveUpRight } from "lucide-react";
import { groupPlatforms } from "@/lib/group-platform";

export const Route = createFileRoute("/inside-the-group")({
  head: () => ({ meta: [{ title: "Inside the Group — The Ghost Group Of Companies" }, { name: "description", content: "Explore the Group's business platforms, capabilities and operating model." }] }),
  component: InsideTheGroup,
});

function InsideTheGroup() {
  return <main className="bg-[#0b0c0d] text-[#e9e7e2]">
    <header className="border-b border-white/10 px-6 pb-20 pt-36 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[10px] uppercase tracking-[.32em] text-[#b7a27d]">The Group · Operating platforms</p>
        <h1 className="mt-6 max-w-5xl font-display text-6xl leading-[.94] tracking-[-.06em] sm:text-8xl">Inside the<br/><em className="font-serif font-light text-[#b7a27d]">Group.</em></h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/55">A connected platform of specialist capabilities. Each vertical has a defined mandate, a distinct set of services and a clear role in creating value across the wider Group.</p>
      </div>
    </header>
    <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12">
      <div className="mb-10 flex items-end justify-between gap-6"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#b7a27d]">01 — 08 / Business verticals</p><h2 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">Distinct disciplines. Shared standards.</h2></div><span className="hidden text-xs text-white/35 md:block">Select a platform to explore</span></div>
      <div className="grid gap-5 md:grid-cols-2">
        {groupPlatforms.map((p)=><Link key={p.slug} to="/inside-the-group/$division" params={{division:p.slug}} className="group grid overflow-hidden border border-white/10 bg-[#111315] transition hover:border-[#b7a27d]/60 sm:grid-cols-[.85fr_1.15fr]">
          <div className="relative min-h-56 overflow-hidden"><img src={p.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"/><span className="absolute left-4 top-4 bg-black/65 px-3 py-1 text-[10px] tracking-[.2em] text-[#e2c99c]">{p.number}</span></div>
          <div className="flex flex-col p-6 sm:p-8"><p className="text-[9px] uppercase tracking-[.24em] text-[#b7a27d]">Operating platform</p><h3 className="mt-3 font-display text-2xl leading-tight">{p.name}</h3><p className="mt-3 text-sm leading-6 text-white/45">{p.short}</p><span className="mt-auto inline-flex items-center gap-2 pt-8 text-[10px] uppercase tracking-[.2em] text-[#e2c99c]">Explore platform <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/></span></div>
        </Link>)}
      </div>
    </section>
    <section className="border-y border-white/10 bg-[#111615] py-20"><div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-12"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#b7a27d]">Shared operating principles</p><h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">One standard across every platform.</h2></div><div className="grid gap-4 sm:grid-cols-2">{[["Accountability","Named owners, clear decisions and measurable deliverables."],["Risk discipline","Defined scope, review gates and documented controls."],["Client focus","Understand the requirement before proposing a solution."],["Connected capability","Bring the right specialist disciplines together when a mandate requires it."]].map(([a,b])=><article key={a} className="border border-white/10 p-6"><h3 className="text-lg">{a}</h3><p className="mt-2 text-sm leading-6 text-white/45">{b}</p></article>)}</div></div></section>
    <section className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 py-16 lg:px-12"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#b7a27d]">Next</p><h2 className="mt-3 font-display text-3xl">Explore performance and reporting.</h2></div><Link to="/group-performance" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs uppercase tracking-[.16em] hover:border-[#b7a27d]">Group performance <MoveUpRight className="h-4 w-4"/></Link></section>
  </main>;
}
