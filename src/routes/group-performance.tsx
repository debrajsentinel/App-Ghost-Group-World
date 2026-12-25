import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { settingsQuery, metricsOf } from "@/lib/queries";

export const Route = createFileRoute("/group-performance")({
  loader: ({ context: { queryClient } }) => queryClient.ensureQueryData(settingsQuery),
  head: () => ({ meta: [{ title: "Group Performance — The Ghost Group Of Companies" }, { name: "description", content: "Group performance reporting, operating indicators and governance." }] }),
  component: GroupPerformance,
});

function GroupPerformance() {
  const { data } = useSuspenseQuery(settingsQuery);
  const metrics = metricsOf(data.stats);
  const reportingAreas = [
    ["Commercial performance","Revenue, margin, pipeline quality and delivery against approved plans."],
    ["Portfolio development","Milestones, project stage gates, partner readiness and execution status."],
    ["People & capability","Workforce development, hiring progress, learning and organisational capacity."],
    ["Risk & governance","Material risks, control ownership, compliance actions and governance reviews."],
    ["Client & service","Client feedback, service quality, delivery commitments and issue resolution."],
    ["Responsible operations","Resource use, operational resilience and sustainability indicators."],
  ];
  return <main className="min-h-screen bg-[#f2f0ea] text-[#171a18]">
    <header className="bg-[#101411] px-6 pb-20 pt-36 text-[#eeeae2] lg:px-12"><div className="mx-auto max-w-[1440px]"><p className="text-[10px] uppercase tracking-[.32em] text-[#c7b58e]">Governance / Performance</p><h1 className="mt-6 max-w-5xl font-display text-6xl leading-[.94] tracking-[-.06em] sm:text-8xl">Group performance<br/><em className="font-serif font-light text-[#c7b58e]">at a glance.</em></h1><p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/55">A structured view of the indicators used to understand performance across the Group. Published figures are drawn from approved reporting data, with context and reporting periods.</p></div></header>
    <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#8b6f3f]">Published indicators</p><h2 className="mt-3 font-display text-4xl">Approved performance data</h2></div><p className="text-xs text-[#171a18]/45">Source: Group reporting settings</p></div>
      {metrics.length ? <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{metrics.map((m)=><article key={m.label} className="border border-[#171a18]/15 bg-white p-7"><p className="font-display text-4xl">{m.value}</p><p className="mt-3 text-xs uppercase tracking-[.12em] text-[#171a18]/55">{m.label}</p></article>)}</div> : <div className="mt-9 border border-dashed border-[#171a18]/25 bg-white/60 p-10"><p className="text-lg font-semibold">No performance figures have been published.</p><p className="mt-3 max-w-2xl text-sm leading-7 text-[#171a18]/60">The Group will publish a metric only after its owner, reporting period, calculation method and source have been reviewed. This page will not substitute estimates or illustrative numbers for verified results.</p></div>}
    </section>
    <section className="border-y border-[#171a18]/10 bg-white py-20"><div className="mx-auto max-w-[1440px] px-6 lg:px-12"><p className="text-[10px] uppercase tracking-[.25em] text-[#8b6f3f]">Performance framework</p><h2 className="mt-3 font-display text-4xl">Six lenses on Group execution.</h2><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{reportingAreas.map(([title,desc],i)=><article key={title} className="border border-[#171a18]/10 p-7"><span className="text-[10px] tracking-[.2em] text-[#8b6f3f]">0{i+1}</span><h3 className="mt-7 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-[#171a18]/60">{desc}</p></article>)}</div></div></section>
    <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12"><p className="max-w-3xl text-sm leading-7 text-[#171a18]/55">Performance information is presented with its reporting period and context. Where data is not approved for publication, the relevant indicator remains unpublished rather than being estimated.</p></section>
  </main>;
}
