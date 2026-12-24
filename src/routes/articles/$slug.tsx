import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { articleQuery } from "@/lib/queries";

export const Route = createFileRoute("/articles/$slug")({
  loader: async ({ context, params }) => {
    const a = await context.queryClient.ensureQueryData(articleQuery(params.slug));
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — The Ghost Group Newsroom` },
          { name: "description", content: loaderData.excerpt },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.excerpt },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
          ...(loaderData.cover_url
            ? [
                { property: "og:image", content: loaderData.cover_url },
                { name: "twitter:image", content: loaderData.cover_url },
              ]
            : []),
        ]
      : [{ title: "Article — The Ghost Group" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-44 text-center">
      <h1 className="text-4xl font-bold">Story not found</h1>
      <Link to="/articles" className="mt-6 inline-block text-brass">
        Back to Newsroom
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="px-6 pb-24 pt-44 text-center">This story couldn't load.</div>
  ),
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const { data: a } = useSuspenseQuery(articleQuery(slug));
  if (!a) return null;
  return (
    <article>
      <header className="arch-grid bg-timber pb-16 pt-40">
        <div className="mx-auto max-w-3xl px-6">
          <Link
            to="/articles"
            className="mb-8 inline-flex items-center gap-2 text-sm text-parchment/60 hover:text-brass"
          >
            <ArrowLeft className="h-4 w-4" /> Newsroom
          </Link>
          <p className="eyebrow mb-4">
            {a.category} · {a.reading_minutes} min read
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-parchment md:text-6xl">
            {a.title}
          </h1>
          <p className="mt-6 text-lg text-parchment/70">{a.excerpt}</p>
          <p className="mt-6 text-sm text-parchment/50">
            {a.author} ·{" "}
            {new Date(a.published_at).toLocaleDateString("en-GB", { dateStyle: "long" })}
          </p>
        </div>
      </header>
      {a.cover_url && (
        <img
          src={a.cover_url}
          alt=""
          loading="lazy"
          decoding="async"
          className="mx-auto -mt-px aspect-[21/9] w-full max-w-6xl object-cover"
        />
      )}
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-lg leading-[1.85] text-foreground/85">
        {(a.body ?? "").split(/\n\n+/).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <div className="flex flex-wrap gap-2 border-t pt-8">
          {a.tags.map((t) => (
            <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
