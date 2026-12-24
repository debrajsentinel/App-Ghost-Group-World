import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { groupPlatforms, type GroupPlatform } from "@/lib/group-platform";

export const Route = createFileRoute("/inside-the-group/$division")({
  loader: ({ params }) => {
    const platform = groupPlatforms.find((item) => item.slug === params.division);
    if (!platform) throw notFound();
    return { platform };
  },
  head: ({ loaderData }) => ({ meta: [{ title: loaderData ? loaderData.platform.name + " — The Ghost Group" : "Group Platform" }] }),
  component: PlatformDetail,
});

function PlatformDetail() {
  const { platform } = Route.useLoaderData() as { platform: GroupPlatform };
  const index = groupPlatforms.findIndex((item) => item.slug === platform.slug);
  const next = groupPlatforms[(index + 1) % groupPlatforms.length]!;
  return <main className="min-h-screen bg-[#0b0c0d] text-[#e9e7e2]">
    <div className="relative flex min-h-[62vh] items-end overflow-hidden border-b border-white/10"><img src={platform.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40"/><div className="absolute inset-0 bg-gradient-to-r from-[#0b0c0d] via-[#0b0c0d]/75 to-transparent"/><div className="relative mx-auto w-full max-w-[1440px] px-6 pb-16 pt-36 lg:px-12"><Link to="/inside-the-group" className="inline-flex items-center gap-2 text-xs uppercase tracking-[.18em] text-white/55"><ArrowLeft className="h-4 w-4"/> All platforms</Link><p className="mt-12 text-[10px] uppercase tracking-[.3em] text-[#b7a27d]">{platform.number} / Group platform</p><h1 className="mt-5 max-w-4xl font-display text-5xl leading-[.98] tracking-[-.05em] sm:text-7xl">{platform.name}</h1><p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/60">{platform.short}</p></div></div>
    <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-12"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#b7a27d]">Mandate</p><h2 className="mt-4 font-display text-4xl">What this platform is built to do.</h2></div><p className="max-w-3xl text-lg leading-8 text-white/60">{platform.mandate}</p></section>
    <section className="border-y border-white/10 bg-[#111615] py-20"><div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-12"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#b7a27d]">Capabilities</p><h2 className="mt-4 font-display text-4xl">What the platform brings together.</h2></div><ul className="grid gap-3 sm:grid-cols-2">{platform.capabilities.map((item,i)=><li key={item} className="border border-white/10 p-6"><span className="text-[10px] tracking-[.2em] text-[#b7a27d]">0{i+1}</span><p className="mt-4 text-base leading-6 text-white/75">{item}</p></li>)}</ul></div></section>
    <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 lg:grid-cols-2 lg:px-12"><article><p className="text-[10px] uppercase tracking-[.25em] text-[#b7a27d]">Leverage point</p><h2 className="mt-4 font-display text-4xl">Where coordination creates value.</h2><p className="mt-5 text-base leading-8 text-white/55">{platform.leverage}</p></article><article className="border-l border-[#b7a27d]/40 pl-8"><p className="text-[10px] uppercase tracking-[.25em] text-[#b7a27d]">Operating model</p><h2 className="mt-4 font-display text-4xl">How the work is governed.</h2><p className="mt-5 text-base leading-8 text-white/55">{platform.operatingModel}</p></article></section>
    <section className="border-t border-white/10 px-6 py-14 lg:px-12"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6"><p className="text-sm text-white/45">Explore the next Group platform</p><Link to="/inside-the-group/$division" params={{division:next.slug}} className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs uppercase tracking-[.15em] hover:border-[#b7a27d]">{next.name}<ArrowRight className="h-4 w-4"/></Link></div></section>
  </main>;
}
