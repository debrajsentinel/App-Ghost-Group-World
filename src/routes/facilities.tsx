import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  BellRing,
  ChevronRight,
  DoorOpen,
  Globe2,
  Lightbulb,
  Radio,
  ShieldCheck,
  Users,
  Wifi,
} from "lucide-react";

const spaces = [
  {
    no: "01",
    title: "The Main Boardroom",
    type: "Decision environment",
    image: "/ghost-boardroom.jpg",
    body: "A room designed for clarity: one table, one shared view and the discipline to make decisions that hold up beyond the quarter.",
  },
  {
    no: "02",
    title: "Operations Control Centre",
    type: "Always-on intelligence",
    image: "/ghost-control-room.jpg",
    body: "A live view across the Group's markets, platforms and critical systems—calmly monitored by the people closest to the signal.",
  },
  {
    no: "03",
    title: "Research & Innovation Centre",
    type: "Future systems",
    image: "/ghost-innovation-lab.jpg",
    body: "The lab where prototypes become capabilities: applied AI, infrastructure experiments and new ways to make complex systems useful.",
  },
  {
    no: "04",
    title: "Chairman’s Office & Guest Lounge",
    type: "Private hospitality",
    image: "/ghost-executive-lounge.jpg",
    body: "A quieter layer of the headquarters for conversations that need time, context and a little distance from the noise.",
  },
];

const regions = [
  { name: "Europe", status: "Nominal", load: 68, color: "#9dc9a5" },
  { name: "Middle East", status: "Nominal", load: 54, color: "#9dc9a5" },
  { name: "South Asia", status: "Elevated", load: 82, color: "#d6b477" },
  { name: "East Asia", status: "Nominal", load: 61, color: "#9dc9a5" },
  { name: "Americas", status: "Nominal", load: 47, color: "#9dc9a5" },
];

const signals = [
  [
    "08:42",
    "GhostPay settlement rail",
    "South Asia",
    "Monitoring",
    "A temporary latency increase is being observed across two corridors.",
  ],
  [
    "08:31",
    "Obsidian compute cluster",
    "Europe",
    "Resolved",
    "Capacity automatically rebalanced. No client impact recorded.",
  ],
  [
    "08:18",
    "Vanguard Meridian hub",
    "Americas",
    "Nominal",
    "Inbound volume is tracking 6% ahead of the operating plan.",
  ],
];

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Corporate Headquarters — The Ghost Group" },
      {
        name: "description",
        content:
          "Step inside the illustrative corporate headquarters of The Ghost Group Of Companies.",
      },
    ],
  }),
  component: Facilities,
});

function Facilities() {
  const [spaceFilter, setSpaceFilter] = useState("All spaces");
  const [selectedSpace, setSelectedSpace] = useState<(typeof spaces)[number] | null>(null);
  const filters = ["All spaces", "Decision", "Intelligence", "Research", "Hospitality"];
  const visibleSpaces = spaces.filter((space) => {
    if (spaceFilter === "All spaces") return true;
    const searchable = `${space.type} ${space.title}`.toLowerCase();
    return searchable.includes(spaceFilter.toLowerCase());
  });

  return (
    <div className="bg-[#0b0c0d] text-[#e9e7e2]">
      <header className="border-b border-white/10 px-6 pb-20 pt-40 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <p className="mb-6 text-[11px] uppercase tracking-[.35em] text-[#b7a27d]">
            Corporate headquarters · illustrative environments
          </p>
          <h1 className="max-w-5xl font-display text-6xl leading-[.92] tracking-[-.06em] sm:text-8xl">
            The rooms behind
            <br />
            <em className="font-serif font-light text-[#b7a27d]">the work.</em>
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-white/55">
            A digital tour of the spaces where strategy, operations, research and relationships come
            together. These are illustrative representations, not verified photographs of actual
            facilities.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-6">
          <p className="text-[10px] uppercase tracking-[.24em] text-white/40">
            Explore by environment
          </p>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSpaceFilter(filter)}
                className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[.14em] transition ${spaceFilter === filter ? "border-[#b7a27d] bg-[#b7a27d]/10 text-[#e2c99c]" : "border-white/10 text-white/40 hover:border-white/30"}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-20">
          {visibleSpaces.map((space, i) => (
            <article
              key={space.no}
              className="grid items-center gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20"
            >
              <div className={i % 2 ? "lg:order-2" : ""}>
                <p className="text-[10px] tracking-[.3em] text-[#b7a27d]">
                  {space.no} · {space.type}
                </p>
                <h2 className="mt-5 max-w-md font-display text-4xl leading-[1] tracking-[-.04em] sm:text-6xl">
                  {space.title}
                </h2>
                <p className="mt-7 max-w-md text-base leading-relaxed text-white/50">
                  {space.body}
                </p>
                <button
                  onClick={() => setSelectedSpace(space)}
                  className="mt-9 flex items-center gap-3 text-xs uppercase tracking-[.22em] text-[#e2c99c]"
                >
                  Open room brief <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className={i % 2 ? "lg:order-1" : ""}>
                <img
                  src={space.image}
                  alt={space.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </article>
          ))}
        </div>
        {visibleSpaces.length === 0 && (
          <p className="border border-dashed border-white/15 p-10 text-center text-sm text-white/45">
            No room matches this filter.
          </p>
        )}
        {selectedSpace && (
          <div className="mt-14 grid gap-8 border border-[#b7a27d]/30 bg-[#b7a27d]/[.06] p-6 sm:p-8 lg:grid-cols-[.45fr_1fr] lg:items-center">
            <img
              src={selectedSpace.image}
              alt={selectedSpace.title}
              className="aspect-[16/9] w-full object-cover"
            />
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-[10px] uppercase tracking-[.25em] text-[#d6b477]">
                  Selected room · {selectedSpace.no}
                </p>
                <button
                  onClick={() => setSelectedSpace(null)}
                  className="text-[10px] uppercase tracking-[.18em] text-white/40 hover:text-white"
                >
                  Close
                </button>
              </div>
              <h3 className="mt-4 font-display text-3xl tracking-[-.03em]">
                {selectedSpace.title}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/55">
                {selectedSpace.body}
              </p>
              <div className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[.2em] text-[#9dc9a5]">
                <Wifi className="h-3.5 w-3.5" /> Access protocol · executive preview
              </div>
            </div>
          </div>
        )}
      </section>
      <ControlCentre />
      <section className="border-y border-white/10 bg-[#111315] py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p className="mb-12 text-[11px] uppercase tracking-[.3em] text-[#b7a27d]">
            The headquarters programme
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [DoorOpen, "Executive offices", "A quiet, connected layer for leadership."],
              [
                Radio,
                "International conference centre",
                "A bridge between teams, markets and time zones.",
              ],
              [Lightbulb, "Technology laboratory", "A space to test what comes next."],
              [Users, "People & culture", "Places designed for belonging and exchange."],
            ].map(([Icon, title, text]) => {
              const I = Icon as typeof DoorOpen;
              return (
                <div key={title as string} className="border border-white/10 p-6">
                  <I className="h-5 w-5 text-[#b7a27d]" />
                  <h3 className="mt-12 text-lg">{title as string}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/40">{text as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 py-24 text-center lg:px-12">
        <p className="text-[11px] uppercase tracking-[.3em] text-[#b7a27d]">Continue the tour</p>
        <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl tracking-[-.04em] sm:text-6xl">
          From the rooms to the people.
        </h2>
        <Link
          to="/leadership"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#e9e7e2] px-6 py-3 text-sm font-medium text-[#111315]"
        >
          Meet leadership <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}

function ControlCentre() {
  const [activeRegion, setActiveRegion] = useState("All regions");
  const [activeSignal, setActiveSignal] = useState<(typeof signals)[number] | null>(null);
  const [acknowledgedSignal, setAcknowledgedSignal] = useState<string | null>(null);
  const [pulse, setPulse] = useState(99.94);
  const [lastUpdate, setLastUpdate] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPulse((value) =>
        Number(Math.min(99.99, Math.max(99.9, value + (Math.random() - 0.46) * 0.01)).toFixed(2)),
      );
      setLastUpdate((value) => value + 1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const filteredSignals = useMemo(
    () =>
      activeRegion === "All regions"
        ? signals
        : signals.filter((signal) => signal[2] === activeRegion),
    [activeRegion],
  );

  return (
    <section className="border-y border-white/10 bg-[#0f1716] py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 flex items-center gap-2 text-[11px] uppercase tracking-[.3em] text-[#b7a27d]">
              <Radio className="h-3.5 w-3.5" /> 02 / Operations control centre
            </p>
            <h2 className="font-display text-4xl tracking-[-.04em] sm:text-6xl">
              The Group, in <span className="text-[#9dc9a5]">signal.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-[#9dc9a5]/25 bg-[#9dc9a5]/[.06] px-4 py-2 text-[10px] uppercase tracking-[.2em] text-[#9dc9a5]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9dc9a5] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9dc9a5]" />
            </span>{" "}
            Live systems pulse · updated {lastUpdate === 0 ? "now" : `${lastUpdate * 5}s ago`}
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <div className="border border-white/10 bg-[#0b0e0e] p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="border border-white/10 p-5">
                <div className="flex items-center justify-between text-white/40">
                  <Activity className="h-4 w-4" />
                  <span className="text-[9px] uppercase tracking-[.2em]">Availability</span>
                </div>
                <p className="mt-8 font-display text-4xl text-[#9dc9a5]">{pulse}%</p>
                <p className="mt-2 text-xs text-white/35">Across critical systems</p>
              </div>
              <div className="border border-white/10 p-5">
                <div className="flex items-center justify-between text-white/40">
                  <Globe2 className="h-4 w-4" />
                  <span className="text-[9px] uppercase tracking-[.2em]">Markets</span>
                </div>
                <p className="mt-8 font-display text-4xl">42</p>
                <p className="mt-2 text-xs text-white/35">Connected today</p>
              </div>
              <div className="border border-white/10 p-5">
                <div className="flex items-center justify-between text-white/40">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="text-[9px] uppercase tracking-[.2em]">Posture</span>
                </div>
                <p className="mt-8 font-display text-4xl text-[#9dc9a5]">Clear</p>
                <p className="mt-2 text-xs text-white/35">No critical incidents</p>
              </div>
            </div>
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[.24em] text-white/45">
                  Regional operating load
                </p>
                <div className="flex flex-wrap gap-2">
                  {["All regions", ...regions.map((region) => region.name)].map((region) => (
                    <button
                      key={region}
                      onClick={() => setActiveRegion(region)}
                      className={`rounded-full border px-3 py-1 text-[10px] transition ${activeRegion === region ? "border-[#b7a27d] bg-[#b7a27d]/10 text-[#e2c99c]" : "border-white/10 text-white/40 hover:border-white/30"}`}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {regions
                  .filter(
                    (region) => activeRegion === "All regions" || region.name === activeRegion,
                  )
                  .map((region) => (
                    <div
                      key={region.name}
                      className="grid grid-cols-[105px_1fr_55px] items-center gap-3"
                    >
                      <span className="text-xs text-white/55">{region.name}</span>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${region.load}%`, backgroundColor: region.color }}
                        />
                      </div>
                      <span className="text-right text-[10px] text-white/40">{region.load}%</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
          <div className="border border-white/10 bg-[#0b0e0e] p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[.24em] text-white/45">
                Executive signal feed
              </p>
              <BellRing className="h-4 w-4 text-[#b7a27d]" />
            </div>
            <div className="space-y-1">
              {filteredSignals.map((signal) => (
                <button
                  key={`${signal[0]}-${signal[1]}`}
                  onClick={() => setActiveSignal(signal)}
                  className="group flex w-full items-start gap-4 border-t border-white/10 py-5 text-left transition hover:bg-white/[.03]"
                >
                  <span className="pt-1 text-[10px] text-white/30">{signal[0]}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-white/80">{signal[1]}</span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[.16em] text-white/35">
                      {signal[2]} ·{" "}
                      <span
                        className={signal[3] === "Monitoring" ? "text-[#d6b477]" : "text-[#9dc9a5]"}
                      >
                        {signal[3]}
                      </span>
                    </span>
                  </span>
                  <ChevronRight className="mt-1 h-4 w-4 text-white/20 transition group-hover:translate-x-1 group-hover:text-[#b7a27d]" />
                </button>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-[10px] uppercase tracking-[.2em] text-white/35">
              <Wifi className="h-3.5 w-3.5 text-[#9dc9a5]" /> Secure executive channel
            </div>
          </div>
        </div>
        {activeSignal && (
          <div className="mt-5 flex flex-wrap items-start justify-between gap-5 border border-[#d6b477]/30 bg-[#d6b477]/[.06] p-5">
            <div>
              <p className="text-[10px] uppercase tracking-[.2em] text-[#d6b477]">
                Selected signal · {activeSignal[0]}
              </p>
              <h3 className="mt-2 text-lg">{activeSignal[1]}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/50">
                {activeSignal[4]}
              </p>
              {acknowledgedSignal === activeSignal[1] && (
                <p className="mt-4 text-[10px] uppercase tracking-[.18em] text-[#9dc9a5]">
                  Signal acknowledged by Executive Desk
                </p>
              )}
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => activeSignal[1] && setAcknowledgedSignal(activeSignal[1])}
                className="text-[10px] uppercase tracking-[.18em] text-[#d6b477] hover:text-white"
              >
                Acknowledge
              </button>
              <button
                onClick={() => setActiveSignal(null)}
                className="text-[10px] uppercase tracking-[.18em] text-white/45 hover:text-white"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
