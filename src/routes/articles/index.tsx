import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { Search } from "lucide-react";
import { articlesQuery } from "@/lib/queries";
import { ArticleCard, PageHero } from "@/components/site/Sections";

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
          <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-16 text-center">
            <h2 className="text-2xl font-semibold">The newsroom is being prepared</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              Official announcements and editorial articles will appear here after they are reviewed
              and published by the Group.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
