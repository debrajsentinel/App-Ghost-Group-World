import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  Globe2,
  LockKeyhole,
  MoveUpRight,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { groupPlatforms } from "@/lib/group-platform";



export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Ghost Group — Engineering Intelligence. Securing Tomorrow." },
      {
        name: "description",
        content:
          "The digital headquarters of The Ghost Group Of Companies: a global group building enduring enterprises across commerce, intelligence, infrastructure and capital.",
      },
      { property: "og:image", content: "/ghost-campus-hero.jpg" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="bg-[#0b0c0d] text-[#e9e7e2]">
      <section className="relative flex min-h-[92vh] items-end overflow-hidden border-b border-white/10">
        <img
          src="/ghost-campus-hero.jpg"
          alt="The Ghost Group headquarters exterior"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,12,13,.94)_0%,rgba(11,12,13,.62)_48%,rgba(11,12,13,.15)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(11,12,13,.95)_0%,transparent_56%)]" />
        <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-20 pt-40 lg:px-12">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-[11px] uppercase tracking-[.35em] text-[#b7a27d]"
          >
            THE GHOST GROUP OF COMPANIES · GLOBAL HEADQUARTERS
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-4xl font-display text-6xl font-medium leading-[.94] tracking-[-.06em] sm:text-7xl lg:text-[9.2rem]"
          >
            Built for the
            <br />
            <em className="font-serif font-light text-[#b7a27d]">long horizon.</em>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-10 flex max-w-2xl flex-col gap-8 border-l border-[#b7a27d] pl-5 sm:flex-row sm:items-end sm:gap-14"
          >
            <p className="max-w-md text-base leading-relaxed text-white/65">
              A global group building the systems, enterprises and institutions that move the world
              forward.
            </p>
            <Link
              to="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 text-sm uppercase tracking-[.2em] text-[#e2c99c]"
            >
              Explore the group <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] uppercase tracking-[.25em] text-white/40 lg:flex">
          <ArrowDownRight className="h-4 w-4 text-[#b7a27d]" /> Scroll to enter
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] border-b border-white/10 px-6 py-12 lg:px-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Trade & commerce", "Cross-border sourcing and commercial coordination."],
            ["Built environment", "Architecture, engineering and project development."],
            ["Technology & security", "Digital platforms, cloud and defensive security."],
            ["Finance & strategy", "Research, planning and disciplined decision support."],
          ].map(([label, detail]) => (
            <div key={label} className="border-l border-white/15 pl-5">
              <p className="font-display text-xl tracking-tight text-[#d8c6a0]">{label}</p>
              <p className="mt-2 text-xs leading-6 text-white/40">{detail}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 py-28 lg:px-12 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <p className="mb-5 text-[11px] uppercase tracking-[.3em] text-[#b7a27d]">
              01 / The mandate
            </p>
            <h2 className="max-w-md font-display text-4xl leading-[1.02] tracking-[-.04em] sm:text-6xl">
              The work is bigger than any one company.
            </h2>
          </div>
          <div className="max-w-2xl lg:pt-16">
            <p className="text-2xl font-light leading-relaxed text-white/78 sm:text-3xl">
              We bring together specialist businesses, shared intelligence and patient capital to
              build enduring value across borders.
            </p>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-white/45">
              The Group is designed as an operating system for ambition: focused divisions with the
              scale, standards and perspective to move from opportunity to institution.
            </p>
            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-3 border-b border-[#b7a27d] pb-3 text-sm uppercase tracking-[.2em] text-[#e2c99c]"
            >
              Our point of view <MoveUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#111315] py-28 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="mb-5 text-[11px] uppercase tracking-[.3em] text-[#b7a27d]">
                02 / The portfolio
              </p>
              <h2 className="font-display text-4xl tracking-[-.04em] sm:text-6xl">
                One group.
                <br />
                <span className="text-white/40">Many points of leverage.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/45">
              Explore each business vertical, its leverage points and the way its work is governed.
            </p>
          </div>
          <div className="grid border-t border-white/10 md:grid-cols-4">
            {groupPlatforms.slice(0, 4).map((platform) => (
              <Link
                to="/inside-the-group/$division"
                params={{ division: platform.slug }}
                key={platform.slug}
                className="group border-b border-white/10 p-6 pl-0 transition hover:bg-white/[.03] md:border-b-0 md:border-r md:p-8 md:pl-6 first:md:pl-0"
              >
                <span className="text-[10px] tracking-[.25em] text-[#b7a27d]">{platform.number}</span>
                <h3 className="mt-16 font-display text-2xl tracking-tight">{platform.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/45">{platform.short}</p>
                <ArrowRight className="mt-12 h-4 w-4 text-[#b7a27d] transition group-hover:translate-x-2" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 py-28 lg:px-12 lg:py-40">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_.75fr]">
          <div className="relative overflow-hidden">
            <img
              src="/ghost-boardroom.jpg"
              alt="The Ghost Group main boardroom"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0d]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 flex items-center gap-3 text-[10px] uppercase tracking-[.25em] text-white/70">
              <Building2 className="h-4 w-4 text-[#b7a27d]" /> The main boardroom · Level 04
            </div>
          </div>
          <div className="lg:pl-10">
            <p className="mb-5 text-[11px] uppercase tracking-[.3em] text-[#b7a27d]">
              03 / The headquarters
            </p>
            <h2 className="font-display text-4xl leading-[1.02] tracking-[-.04em] sm:text-6xl">
              Where the
              <br />
              <em className="font-serif font-light text-[#b7a27d]">important</em> happens.
            </h2>
            <p className="mt-8 text-base leading-relaxed text-white/55">
              A physical expression of how we work: precise, open, calm under pressure and built
              around the quality of the decision.
            </p>
            <Link
              to="/facilities"
              className="mt-10 inline-flex items-center gap-2 text-sm uppercase tracking-[.2em] text-[#e2c99c]"
            >
              Enter the headquarters <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#e7e2d8] py-28 text-[#111315] lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 pb-16 lg:px-12">
          <div className="grid gap-5 sm:grid-cols-2">
            <Link to="/inside-the-group" className="border border-[#111315]/15 p-7 transition hover:bg-[#111315] hover:text-white">
              <p className="text-[10px] uppercase tracking-[.2em] text-[#8b6f3f]">Inside the Group</p>
              <h3 className="mt-4 font-display text-3xl">Eight business platforms.</h3>
              <p className="mt-3 text-sm opacity-60">Explore each vertical, its capabilities and individual leverage points.</p>
              <ArrowRight className="mt-8 h-4 w-4"/>
            </Link>
            <Link to="/group-performance" className="border border-[#111315]/15 p-7 transition hover:bg-[#111315] hover:text-white">
              <p className="text-[10px] uppercase tracking-[.2em] text-[#8b6f3f]">Performance & governance</p>
              <h3 className="mt-4 font-display text-3xl">Group performance at a glance.</h3>
              <p className="mt-3 text-sm opacity-60">Review approved reporting indicators and the framework behind them.</p>
              <ArrowRight className="mt-8 h-4 w-4"/>
            </Link>
          </div>
        </div>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="mb-5 text-[11px] uppercase tracking-[.3em] text-[#8b6f3f]">
                04 / The next chapter
              </p>
              <h2 className="font-display text-4xl leading-[1.02] tracking-[-.04em] sm:text-6xl">
                Engineering intelligence.
                <br />
                <em className="font-serif font-light">Securing tomorrow.</em>
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Link
                to="/facilities"
                className="group border border-[#111315]/15 p-7 transition hover:bg-[#111315] hover:text-white"
              >
                <Sparkles className="h-5 w-5 text-[#8b6f3f]" />
                <h3 className="mt-14 text-xl font-medium">Research & Innovation</h3>
                <p className="mt-3 text-sm opacity-60">
                  Labs, applied intelligence and the ideas behind the next platform.
                </p>
                <ArrowRight className="mt-10 h-4 w-4 transition group-hover:translate-x-2" />
              </Link>
              <Link
                to="/leadership"
                className="group border border-[#111315]/15 p-7 transition hover:bg-[#111315] hover:text-white"
              >
                <Globe2 className="h-5 w-5 text-[#8b6f3f]" />
                <h3 className="mt-14 text-xl font-medium">People & leadership</h3>
                <p className="mt-3 text-sm opacity-60">
                  The people accountable for turning a long-term mandate into reality.
                </p>
                <ArrowRight className="mt-10 h-4 w-4 transition group-hover:translate-x-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 py-28 text-center lg:px-12 lg:py-40">
        <LockKeyhole className="mx-auto h-6 w-6 text-[#b7a27d]" />
        <p className="mt-6 text-[11px] uppercase tracking-[.3em] text-[#b7a27d]">
          A different environment
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl tracking-[-.04em] sm:text-6xl">
          The public headquarters is only the beginning.
        </h2>
        <p className="mx-auto mt-7 max-w-lg text-sm leading-relaxed text-white/45">
          Employee and executive spaces are architected separately, with access, systems and
          information governed for the people who need them.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="rounded-full bg-[#e9e7e2] px-6 py-3 text-sm font-medium text-[#111315]"
          >
            Start a conversation
          </Link>
          <Link
            to="/careers"
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium"
          >
            Join the Group
          </Link>
        </div>
      </section>
    </div>
  );
}
