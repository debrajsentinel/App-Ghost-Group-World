import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { divisionsQuery, projectsQuery, settingsQuery, metricsOf } from "@/lib/queries";
import { DivisionsGrid, PageHero, ProjectsShowcase } from "@/components/site/Sections";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { groupPlatforms } from "@/lib/group-platform";

const divisionConcepts = [
  ["International Trade & Import–Export","Cross-border sourcing, trade coordination, distribution and commercial partnerships.","https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1200&q=85&auto=format&fit=crop"],
  ["Architecture & Built Environment","Architectural thinking, spatial planning, design coordination and project delivery.","https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=85&auto=format&fit=crop"],
  ["Technical & Engineering Services","Technical consulting, engineering support, systems integration and quality-led delivery.","https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=85&auto=format&fit=crop"],
  ["Technology & Cybersecurity","Digital platforms, secure infrastructure, automation and technology advisory.","https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=85&auto=format&fit=crop"],
  ["Infrastructure & Project Development","Project planning, delivery partnerships and infrastructure-oriented services.","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=85&auto=format&fit=crop"],
  ["Finance & Investment Research","Commercial analysis, financial planning and investment research capabilities.","https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=85&auto=format&fit=crop"],
  ["Energy & Sustainability","Energy transition concepts, resource efficiency and sustainability-oriented projects.","https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=85&auto=format&fit=crop"],
  ["Business & Strategic Advisory","Business transformation, market research and cross-sector strategic support.","https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=85&auto=format&fit=crop"],
];
const projectConcepts = [
  ["Trade programme design","International trade · delivery capability","Trade operations require supplier qualification, clear documentation, logistics coordination and accountable counterparties.","https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1400&q=85&auto=format&fit=crop"],
  ["Built-environment delivery","Architecture · design capability","Architecture and project delivery bring together design intent, engineering coordination and long-term performance.","https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1400&q=85&auto=format&fit=crop"],
  ["Secure digital systems","Technology · systems capability","Secure digital services depend on resilient architecture, controlled access, automation and operational assurance.","https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=85&auto=format&fit=crop"],
  ["Infrastructure development","Infrastructure · project capability","Project development combines feasibility, partner coordination, programme controls and accountable delivery.","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=85&auto=format&fit=crop"],
];

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio & Industries — The Ghost Group Of Companies" },
      {
        name: "description",
        content: "Explore the Group's industry divisions and flagship ventures.",
      },
      { property: "og:title", content: "Portfolio & Industries — The Ghost Group" },
      {
        property: "og:description",
        content: "Divisions, flagship projects and quarterly insights.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context: { queryClient: q } }) =>
    Promise.all([
      q.ensureQueryData(divisionsQuery),
      q.ensureQueryData(projectsQuery),
      q.ensureQueryData(settingsQuery),
    ]),
  component: Portfolio,
});

function EmptyState({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-12 text-center">
      <p className="font-semibold">{title}</p>
      <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">{detail}</p>
    </div>
  );
}

function Portfolio() {
  const { data: divisions } = useSuspenseQuery(divisionsQuery);
  const { data: projects } = useSuspenseQuery(projectsQuery);
  const { data: s } = useSuspenseQuery(settingsQuery);
  const metrics = metricsOf(s.stats);
  const gallery = groupPlatforms;
  return (
    <>
      <PageHero
        eyebrow="Portfolio & Industries"
        title="An ecosystem of enduring enterprises."
        intro="Explore the business divisions and ventures that make up The Ghost Group."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=80&auto=format&fit=crop"
      />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHead eyebrow="Divisions" title="Industry verticals" />
        {divisions.length ? (
          <DivisionsGrid divisions={divisions} />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {divisionConcepts.map(([name,description,image],i)=><article key={name} className="group overflow-hidden border bg-card">
              <img src={image} alt="Illustrative industry visual" loading="lazy" className="aspect-[5/4] w-full object-cover transition duration-700 group-hover:scale-[1.03]"/>
              <div className="p-5"><p className="eyebrow">Concept division {String(i+1).padStart(2,"0")}</p><h3 className="mt-3 font-display text-xl font-bold">{name}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p></div>
            </article>)}
          </div>
        )}
      </section>
      <section className="arch-grid bg-timber py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead light eyebrow="Project delivery" title="Capabilities that move projects forward" />
          {projects.length ? (
            <ProjectsShowcase projects={projects} />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {projectConcepts.map(([name,sector,description,image],i)=><article key={name} className="grid overflow-hidden border border-white/10 bg-white/[.025] sm:grid-cols-[.9fr_1.1fr]">
                <img src={image} alt="Illustrative project visual" loading="lazy" className="h-full min-h-56 w-full object-cover"/>
                <div className="p-6"><p className="text-[9px] uppercase tracking-[.2em] text-[#c7b58e]">Concept venture {String(i+1).padStart(2,"0")}</p><p className="mt-3 text-[10px] uppercase tracking-[.16em] text-white/35">{sector}</p><h3 className="mt-3 font-display text-2xl">{name}</h3><p className="mt-4 text-sm leading-6 text-white/45">{description}</p></div>
              </article>)}
            </div>
          )}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHead eyebrow="Gallery" title="Inside the Group" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((platform, i) => (
            <Reveal key={platform.slug} delay={i * 0.04}>
              <a href={`/inside-the-group/${platform.slug}`} className="group block overflow-hidden border bg-card">
                <img src={platform.image} alt={platform.name} loading="lazy" className="aspect-[5/4] w-full object-cover transition duration-700 group-hover:scale-[1.03]"/>
                <div className="p-4"><p className="eyebrow">{platform.number} / Group platform</p><h3 className="mt-2 font-semibold">{platform.name}</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">{platform.short}</p></div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="border-t bg-secondary/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow="Performance & governance" title="Group performance at a glance" />
          {metrics.length ? (
            <div className="grid gap-6 md:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.label} className="rounded-lg border bg-card p-8">
                  <p className="font-display text-4xl font-bold">{m.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{m.label}</p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Performance figures are not published"
              detail="The Group publishes only approved figures with a defined reporting period and source."
            />
          )}
          <a href="/group-performance" className="mt-8 inline-flex items-center gap-2 border-b border-brass pb-2 text-sm font-semibold">Open the full performance framework <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <section className="border-y border-[#c7b58e]/20 bg-[#121512] py-24 text-[#eeeae2]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div><p className="eyebrow text-[#c7b58e]">Recognition & standards</p><h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">A standard worth recognising.</h2><p className="mt-5 max-w-md text-sm leading-7 text-white/50">A record of independently verifiable honours, professional standards and industry acknowledgements.</p></div>
            <div className="flex min-h-64 items-center border border-[#c7b58e]/20 bg-white/[.025] p-8">
              <div><p className="text-[10px] uppercase tracking-[.2em] text-[#c7b58e]">Recognition register</p><h3 className="mt-5 font-display text-2xl">Verified honours and certifications.</h3><p className="mt-3 max-w-xl text-sm leading-7 text-white/45">Public recognition records will be added with the awarding organisation, award title, year and supporting evidence. No unverified awards or endorsements are presented as achievements.</p></div>
            </div>      </div>
          </div>
          
        </div>
      </section>
    </>
  );
}
