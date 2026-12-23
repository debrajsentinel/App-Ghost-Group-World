import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { Search } from "lucide-react";
import { articlesQuery } from "@/lib/queries";
import { ArticleCard, PageHero } from "@/components/site/Sections";

const editorialConcepts = [
 {category:"Perspective",title:"Building a diversified group with a long-term point of view",excerpt:"A practical look at how distinct business lines can share standards, governance and a common operating philosophy.",image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=85",read:"6 min read"},
 {category:"Technology",title:"The next operating model is connected by design",excerpt:"Why modern organisations increasingly think in systems: secure platforms, useful data and clear ownership.",image:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=85",read:"5 min read"},
 {category:"Trade & Infrastructure",title:"The quiet architecture behind international trade",excerpt:"From documentation to logistics, reliable trade depends on coordination across many specialised disciplines.",image:"https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1000&q=85",read:"7 min read"},
 {category:"Built Environment",title:"Designing places that work beyond the first impression",excerpt:"A considered perspective on architecture, usability, materials and the long life of the built environment.",image:"https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000&q=85",read:"4 min read"},
 {category:"People & Culture",title:"The value of clear standards in a growing organisation",excerpt:"How thoughtful onboarding, communication and professional development help teams work with confidence.",image:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&q=85",read:"5 min read"},
 {category:"Governance",title:"Trust is a system, not a slogan",excerpt:"A primer on accountability, risk awareness and the everyday practices that support responsible business.",image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&q=85",read:"6 min read"},
];

export const Route = createFileRoute("/articles/")({
  validateSearch: z.object({ q: z.string().optional(), cat: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Newsroom — The Ghost Group Of Companies" },
      {
        name: "description",
        content: "News, insights and editorial stories from The Ghost Group Of Companies.",
      },
      { property: "og:title", content: "Newsroom — The Ghost Group" },
      { property: "og:description", content: "Stories and insights from across the Group." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  component: Articles,
});

function Articles() {
  const { data } = useSuspenseQuery(articlesQuery);
  const { q = "", cat = "All" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const cats = ["All", ...Array.from(new Set(data.map((a) => a.category)))];
  const list = data.filter(
    (a) =>
      (cat === "All" || a.category === cat) &&
      (a.title + a.excerpt).toLowerCase().includes(q.toLowerCase()),
  );
  const [featured, ...rest] = list;
  return (
    <>
      <PageHero
        eyebrow="Newsroom & Articles"
        title="Stories from the Group."
        intro="Announcements, editorial updates and insights from across the Group."
      />
      <section className="mx-auto max-w-7xl px-6 py-16">
        {data.length ? (
          <>
            <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                {cats.map((c) => (
                  <button
                    key={c}
                    onClick={() =>
                      navigate({
                        to: ".",
                        search: { q: q || undefined, cat: c === "All" ? undefined : c },
                      })
                    }
                    className={
                      "rounded-full border px-4 py-2 text-sm " +
                      (cat === c
                        ? "border-timber bg-timber text-parchment"
                        : "text-muted-foreground")
                    }
                  >
                    {c}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 rounded-full border bg-card px-4 py-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) =>
                    navigate({
                      to: ".",
                      search: {
                        q: e.target.value || undefined,
                        cat: cat === "All" ? undefined : cat,
                      },
                      replace: true,
                    })
                  }
                  placeholder="Search stories"
                  className="bg-transparent text-sm outline-hidden"
                  aria-label="Search stories"
                />
              </label>
            </div>
            {featured ? (
              <>
                <div className="mb-16">
                  <ArticleCard a={featured} big />
                </div>
                <div className="grid gap-10 md:grid-cols-3">
                  {rest.map((a) => (
                    <ArticleCard key={a.id} a={a} />
                  ))}
                </div>
              </>
            ) : (
              <p className="rounded-lg border border-dashed p-10 text-center text-muted-foreground">
                No stories match your search. Clear the search or choose another category.
              </p>
            )}
          </>
        ) : (
          <div>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">Editorial desk · demonstration collection</p><h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">Ideas shaping the way we work.</h2></div><p className="max-w-md text-xs leading-6 text-muted-foreground">These sample editorial features demonstrate the newsroom format. They are not company announcements or reports of events that have occurred.</p></div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {editorialConcepts.map((story,i)=><article key={story.title} className="group overflow-hidden border bg-card">
                <div className="relative overflow-hidden"><img src={story.image} alt="Editorial concept visual" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03]"/><span className="absolute left-4 top-4 bg-black/70 px-3 py-1 text-[9px] uppercase tracking-[.16em] text-white">Concept feature {String(i+1).padStart(2,"0")}</span></div>
                <div className="p-6"><p className="eyebrow">{story.category} · {story.read}</p><h3 className="mt-3 font-display text-2xl font-bold leading-tight">{story.title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{story.excerpt}</p></div>
              </article>)}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
