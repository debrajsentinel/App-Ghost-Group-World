import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/site/Sections";
import { SectionHead } from "@/components/site/Reveal";
import { groupPlatforms } from "@/lib/group-platform";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About The Ghost Group Of Companies" },
      {
        name: "description",
        content:
          "A multi-sector group building enduring enterprises across commerce, finance, intelligence, infrastructure and energy.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="About the Group"
        title="Engineering intelligence. Securing tomorrow."
        intro="The Ghost Group Of Companies is a diversified enterprise group designed to compound capability across commerce, finance, technology, infrastructure and the industries that keep economies moving."
        image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=2000&q=80"
      />
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <SectionHead
            eyebrow="Our point of view"
            title="Build the system, not just the product."
            intro="We believe the most valuable companies are built at the intersections: where payments meet commerce, where cloud meets healthcare, and where infrastructure makes new markets possible."
          />
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              The Group brings together operators, engineers, investors, designers and domain
              specialists under one long-term platform. Our divisions retain the focus and
              accountability of specialist businesses while benefiting from shared intelligence,
              capital and infrastructure.
            </p>
            <p>
              Our work is organised around a simple test: does it make the underlying system more
              resilient, more useful and more open to possibility?
            </p>
          </div>
        </div>
        <div className="rounded-lg bg-timber p-8 text-parchment shadow-elegant">
          <p className="eyebrow mb-6">The Ghost standard</p>
          <ul className="space-y-6">
            {[
              "Think in decades, execute in quarters.",
              "Earn trust through clarity and delivery.",
              "Build for the people who use the system.",
              "Leave every institution stronger than you found it.",
            ].map((x) => (
              <li key={x} className="flex gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-brass" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-y bg-secondary/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow="The platform" title="Eight platforms. Shared conviction." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {groupPlatforms.map((platform) => (
              <Link
                key={platform.slug}
                to="/inside-the-group/$division"
                params={{ division: platform.slug }}
                className="rounded-lg border bg-card p-7 transition hover:border-brass"
              >
                <span className="eyebrow">{platform.number}</span>
                <h3 className="mt-4 text-xl font-bold">{platform.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{platform.short}</p>
              </Link>
            ))}
          </div>
          <Link
            to="/portfolio"
            className="mt-12 inline-flex items-center gap-2 font-semibold hover:text-brass"
          >
            Explore our portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
