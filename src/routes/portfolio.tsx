import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { divisionsQuery, projectsQuery, settingsQuery, metricsOf } from "@/lib/queries";
import { DivisionsGrid, PageHero, ProjectsShowcase } from "@/components/site/Sections";
import { Reveal, SectionHead } from "@/components/site/Reveal";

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
  const gallery = [...divisions, ...projects].filter((x) => !!x.cover_url);
  return (
    <>
      <PageHero
        eyebrow="Portfolio & Industries"
        title="An ecosystem of enduring enterprises."
        intro="Explore the business divisions and ventures that make up The Ghost Group."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=80"
      />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHead eyebrow="Divisions" title="Industry verticals" />
        {divisions.length ? (
          <DivisionsGrid divisions={divisions} />
        ) : (
          <EmptyState
            title="Division profiles are being prepared"
            detail="Verified business divisions will appear here once the company team adds them through the Admin Portal."
          />
        )}
      </section>
      <section className="arch-grid bg-timber py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead light eyebrow="Flagship Projects" title="Selected Ventures" />
          {projects.length ? (
            <ProjectsShowcase projects={projects} />
          ) : (
            <EmptyState
              title="Project portfolio coming soon"
              detail="Flagship projects will be displayed here after their details are reviewed and published."
            />
          )}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHead eyebrow="Gallery" title="Inside the Group" />
        {gallery.length ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.slice(0, 8).map((x, i) => (
              <Reveal
                key={x.id}
                delay={i * 0.04}
                className={i % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""}
              >
                <img
                  src={x.cover_url ?? ""}
                  alt={x.name}
                  loading="lazy"
                  className="h-full min-h-36 w-full rounded-lg object-cover"
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Gallery updates are in progress"
            detail="Project and division imagery will appear here as verified assets are added."
          />
        )}
      </section>
      <section className="border-t bg-secondary/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow="Quarterly Insights" title="Group performance at a glance" />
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
              title="Performance metrics are not published yet"
              detail="Only approved, verified figures will be displayed. Add metrics in Admin Portal → Site settings."
            />
          )}
        </div>
      </section>
      <section className="border-y border-[#c7b58e]/20 bg-[#121512] py-24 text-[#eeeae2]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div><p className="eyebrow text-[#c7b58e]">Recognition & standards</p><h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">A standard worth recognising.</h2><p className="mt-5 max-w-md text-sm leading-7 text-white/50">A premium awards and recognition gallery concept, ready for verified honours, certifications and industry acknowledgements to be added.</p></div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["01","Corporate governance","Governance and accountability recognition","Verification pending"],
                ["02","Technical excellence","Engineering and digital capability recognition","Verification pending"],
                ["03","Responsible enterprise","Sustainability and responsible business recognition","Verification pending"],
                ["04","Client experience","Service quality and partnership recognition","Verification pending"],
              ].map(([no,title,desc,status])=><article key={no} className="border border-[#c7b58e]/20 bg-white/[.025] p-6"><div className="flex items-center justify-between"><span className="font-display text-3xl text-[#c7b58e]/70">{no}</span><span className="text-[8px] uppercase tracking-[.18em] text-[#c7b58e]">{status}</span></div><h3 className="mt-8 font-display text-xl">{title}</h3><p className="mt-2 text-xs leading-6 text-white/45">{desc}</p></article>)}
            </div>
          </div>
          <p className="mt-8 text-[10px] uppercase tracking-[.16em] text-white/30">No awards, certifications or third-party endorsements are claimed in this demonstration.</p>
        </div>
      </section>
    </>
  );
}
