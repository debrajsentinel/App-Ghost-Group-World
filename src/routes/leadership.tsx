import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Building2, Scale, Users } from "lucide-react";

const boardResponsibilities = [
  ["01","Chair of the Board","Governance, board effectiveness and strategic oversight."],
  ["02","Deputy Chair","Board coordination, succession and committee alignment."],
  ["03","Finance & Audit Director","Financial controls, reporting integrity and audit oversight."],
  ["04","Risk & Compliance Director","Enterprise risk, compliance obligations and control assurance."],
  ["05","Technology & Security Director","Technology governance, information security and resilience."],
  ["06","International Trade Director","Trade governance, counterparties and cross-border operating risk."],
  ["07","Infrastructure Director","Project governance, capital delivery and asset oversight."],
  ["08","Architecture & Design Director","Design quality, professional standards and built-environment oversight."],
  ["09","People & Culture Director","Workforce governance, leadership development and workplace standards."],
  ["10","Sustainability Director","Environmental performance, responsible operations and reporting."],
  ["11","Legal & Governance Director","Legal oversight, corporate governance and policy assurance."],
  ["12","Strategy Director","Portfolio direction, strategic planning and performance review."],
  ["13","Research & Innovation Director","Research priorities, innovation governance and technical assurance."],
  ["14","Client & Partnerships Director","Client stewardship, partnership standards and service quality."],
  ["15","Regional Operations Director","Regional coordination, local accountability and operating consistency."],
] as const;

export const Route = createFileRoute("/leadership")({
  head: () => ({ meta: [
    { title: "Leadership & Governance — The Ghost Group Of Companies" },
    { name: "description", content: "Meet the Group founder and explore the governance responsibilities that guide the organisation." },
    { property: "og:title", content: "Leadership & Governance — The Ghost Group" },
    { property: "og:type", content: "website" },
  ]}),
  component: Leadership,
});

function Leadership() {
  return <main className="bg-[#101211] text-[#eeeae2]">
    <section className="relative overflow-hidden border-b border-white/10 px-6 pb-24 pt-36 lg:px-12">
      <div className="absolute inset-0 opacity-20" style={{backgroundImage:"url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=80)",backgroundPosition:"center",backgroundSize:"cover"}}/>
      <div className="absolute inset-0 bg-gradient-to-r from-[#101211] via-[#101211]/90 to-[#101211]/55"/>
      <div className="relative mx-auto max-w-[1440px]"><p className="text-[10px] uppercase tracking-[.35em] text-[#c5ad80]">Leadership · governance · stewardship</p><h1 className="mt-7 max-w-5xl font-display text-6xl leading-[.94] tracking-[-.06em] sm:text-8xl">Clarity of purpose.<br/><em className="font-serif font-light text-[#c5ad80]">Strength of direction.</em></h1><p className="mt-9 max-w-2xl text-lg leading-relaxed text-white/55">Leadership sets direction. Governance establishes accountability, protects the organisation and supports sound decisions across every business platform.</p></div>
    </section>
    <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-10 lg:px-12">
      <article className="grid overflow-hidden border border-[#c5ad80]/25 bg-[#171a18] md:grid-cols-[.9fr_1.1fr]">
        <div className="relative min-h-[360px]"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3NDfdpPtX4NGVzkUsi6Y9wjEI9J/f539057b-eb27-4fb9-8611-b3856471b729.webp" alt="Debraj Dutta" className="absolute inset-0 h-full w-full object-cover object-center"/></div>
        <div className="flex flex-col justify-center p-8 md:p-14"><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">Founder’s office</p><h2 className="mt-5 font-display text-4xl tracking-[-.04em] sm:text-5xl">Debraj Dutta</h2><p className="mt-3 text-xs uppercase tracking-[.2em] text-[#c5ad80]">Founder & Chief Executive Officer</p><p className="mt-7 max-w-xl text-sm leading-7 text-white/55">The founder’s office is responsible for the Group’s long-term direction, the development of its business platforms and the standards that guide its work.</p></div>
      </article>
    </section>
    <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
      <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_.8fr]"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">01 / Board framework</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">Fifteen areas of oversight.</h2></div><p className="max-w-xl text-sm leading-7 text-white/45">The board framework defines the responsibilities required for effective oversight across a diversified group. Individual director names, biographies and portraits are published only after appointments are formally confirmed.</p></div>
      <div className="mb-8 grid gap-4 sm:grid-cols-3"><div className="border border-white/10 p-5"><ShieldCheck className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 font-display text-3xl">15</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Governance responsibilities</p></div><div className="border border-white/10 p-5"><Building2 className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 font-display text-3xl">Group-wide</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Oversight scope</p></div><div className="border border-white/10 p-5"><Scale className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 font-display text-3xl">Accountable</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Decision framework</p></div></div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{boardResponsibilities.map(([no,title,description])=><article key={no} className="border border-white/10 bg-[#171a18] p-6"><span className="text-[10px] uppercase tracking-[.2em] text-[#c5ad80]">Board responsibility {no}</span><h3 className="mt-5 font-display text-xl">{title}</h3><p className="mt-3 text-sm leading-6 text-white/45">{description}</p></article>)}</div>
    </section>
    <section className="border-y border-white/10 bg-[#171a18] py-20"><div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-[1fr_1fr] lg:px-12"><div><Users className="h-6 w-6 text-[#c5ad80]"/><p className="mt-6 text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">02 / Executive leadership</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-5xl">Clear ownership. Defined mandates.</h2></div><div className="space-y-5 text-sm leading-7 text-white/50"><p>Executive appointments are organised around the responsibilities needed to lead the Group’s platforms and shared functions: operations, finance, technology, legal, people, commercial development, research and regional coordination.</p><p>Only confirmed appointments and approved biographies should appear as named executive profiles. This keeps the leadership record accurate and protects the integrity of the Group’s public information.</p><Link to="/inside-the-group" className="inline-flex items-center gap-2 border-b border-[#c5ad80] pb-2 text-xs uppercase tracking-[.16em] text-[#e0c99d]">Explore the Group platforms <ArrowRight className="h-4 w-4"/></Link></div></div></section>
    <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12"><div className="grid gap-10 lg:grid-cols-[1fr_.8fr]"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">03 / Governance principles</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">Trust is built into the structure.</h2></div><div className="space-y-5 text-sm leading-7 text-white/50"><p>Clear accountability, careful risk oversight and transparent decision records are the foundation of effective governance.</p><p>Board composition, committee mandates and executive appointments should be reviewed against the Group’s legal structure and applicable requirements before publication.</p><Link to="/group-performance" className="inline-flex items-center gap-2 border-b border-[#c5ad80] pb-2 text-xs uppercase tracking-[.16em] text-[#e0c99d]">View Group performance <ArrowRight className="h-4 w-4"/></Link></div></div></section>
  </main>;
}
