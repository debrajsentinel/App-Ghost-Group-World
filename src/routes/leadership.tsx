import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { leadersQuery } from "@/lib/queries";
import { LeaderGrid, PageHero } from "@/components/site/Sections";

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { title: "Leadership & Board of Directors — The Ghost Group Of Companies" },
      {
        name: "description",
        content:
          "Meet the executive leadership and Board of Directors of The Ghost Group Of Companies.",
      },
      { property: "og:title", content: "Leadership & Board — The Ghost Group" },
      {
        property: "og:description",
        content: "The executive leadership and board guiding the Group.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(leadersQuery),
  component: Leadership,
});

function Leadership() {
  const { data } = useSuspenseQuery(leadersQuery);
  return (
    <>
      <PageHero
        eyebrow="About & Leadership"
        title="Leadership built for permanence."
        intro="Meet the people entrusted with the Group's strategy, operations and governance."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=2000&q=80"
      />
      <section className="mx-auto max-w-7xl px-6 py-24">
        {data.length ? (
          <LeaderGrid leaders={data} />
        ) : (
          <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-16 text-center">
            <h2 className="text-2xl font-semibold">Leadership profiles are being prepared</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              Verified executive and board profiles will be published here after the company
              confirms the names, roles and biographies.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
