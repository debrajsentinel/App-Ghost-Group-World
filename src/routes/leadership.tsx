import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Building2, ShieldCheck } from "lucide-react";

type Profile = { name:string; country:string; role:string; focus:string; image:string; venture:string; bio:string; };
const executives: Profile[] = [
  {
    "name": "Alexander Sterling",
    "country": "United Kingdom",
    "role": "Group Chief Executive Officer",
    "focus": "Enterprise strategy",
    "image": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=85",
    "venture": "Sterling Meridian Holdings",
    "bio": "Illustrative international executive profile representing leadership capability in enterprise strategy."
  },
  {
    "name": "Charlotte Beaumont",
    "country": "France",
    "role": "Group Chief Operating Officer",
    "focus": "Global operations",
    "image": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&q=85",
    "venture": "Beaumont Operations House",
    "bio": "Illustrative international executive profile representing leadership capability in global operations."
  },
  {
    "name": "Sebastian Keller",
    "country": "Germany",
    "role": "Group Chief Financial Officer",
    "focus": "Finance & capital",
    "image": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&q=85",
    "venture": "Keller Capital Atelier",
    "bio": "Illustrative international executive profile representing leadership capability in finance & capital."
  },
  {
    "name": "Victoria Hayes",
    "country": "United States",
    "role": "Group Chief Technology Officer",
    "focus": "Digital platforms",
    "image": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=85",
    "venture": "Hayes Technology Ventures",
    "bio": "Illustrative international executive profile representing leadership capability in digital platforms."
  },
  {
    "name": "Oliver Laurent",
    "country": "France",
    "role": "Chief Investment Officer",
    "focus": "Investment strategy",
    "image": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&q=85",
    "venture": "Laurent Strategic Partners",
    "bio": "Illustrative international executive profile representing leadership capability in investment strategy."
  },
  {
    "name": "Amelia Fischer",
    "country": "Switzerland",
    "role": "Chief People Officer",
    "focus": "Talent & culture",
    "image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=85",
    "venture": "Fischer People Collective",
    "bio": "Illustrative international executive profile representing leadership capability in talent & culture."
  },
  {
    "name": "Nathaniel Brooks",
    "country": "United States",
    "role": "Chief Legal Officer",
    "focus": "Legal & governance",
    "image": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=85",
    "venture": "Brooks Legal Group",
    "bio": "Illustrative international executive profile representing leadership capability in legal & governance."
  },
  {
    "name": "Isabella Romano",
    "country": "Italy",
    "role": "Chief Communications Officer",
    "focus": "Corporate affairs",
    "image": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=85",
    "venture": "Romano Communications Studio",
    "bio": "Illustrative international executive profile representing leadership capability in corporate affairs."
  },
  {
    "name": "William Chen",
    "country": "Singapore",
    "role": "Chief Information Security Officer",
    "focus": "Cybersecurity & resilience",
    "image": "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=900&q=85",
    "venture": "Chen Digital Trust",
    "bio": "Illustrative international executive profile representing leadership capability in cybersecurity & resilience."
  },
  {
    "name": "Sofia Andersen",
    "country": "Denmark",
    "role": "Chief Sustainability Officer",
    "focus": "Sustainability",
    "image": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=85",
    "venture": "Andersen Impact Works",
    "bio": "Illustrative international executive profile representing leadership capability in sustainability."
  },
  {
    "name": "Theodore Clarke",
    "country": "Australia",
    "role": "Chief Strategy Officer",
    "focus": "Group development",
    "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=85",
    "venture": "Clarke Strategy Partners",
    "bio": "Illustrative international executive profile representing leadership capability in group development."
  },
  {
    "name": "Camila Duarte",
    "country": "Brazil",
    "role": "Chief Marketing Officer",
    "focus": "Brand & growth",
    "image": "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=900&q=85",
    "venture": "Duarte Creative Holdings",
    "bio": "Illustrative international executive profile representing leadership capability in brand & growth."
  },
  {
    "name": "Henry Morgan",
    "country": "United Kingdom",
    "role": "Chief Commercial Officer",
    "focus": "Commercial partnerships",
    "image": "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=900&q=85",
    "venture": "Morgan Trade Collective",
    "bio": "Illustrative international executive profile representing leadership capability in commercial partnerships."
  },
  {
    "name": "Elena Petrova",
    "country": "Bulgaria",
    "role": "Chief Risk Officer",
    "focus": "Enterprise risk",
    "image": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=900&q=85",
    "venture": "Petrova Risk Advisory",
    "bio": "Illustrative international executive profile representing leadership capability in enterprise risk."
  },
  {
    "name": "Matteo Ricci",
    "country": "Italy",
    "role": "Managing Director, Architecture",
    "focus": "Architecture & design",
    "image": "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=900&q=85",
    "venture": "Ricci Atelier Group",
    "bio": "Illustrative international executive profile representing leadership capability in architecture & design."
  },
  {
    "name": "Grace Mitchell",
    "country": "Canada",
    "role": "Managing Director, Infrastructure",
    "focus": "Infrastructure projects",
    "image": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=900&q=85",
    "venture": "Mitchell Infrastructure",
    "bio": "Illustrative international executive profile representing leadership capability in infrastructure projects."
  },
  {
    "name": "Lucas Schneider",
    "country": "Germany",
    "role": "Managing Director, Engineering",
    "focus": "Technical services",
    "image": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=85",
    "venture": "Schneider Engineering House",
    "bio": "Illustrative international executive profile representing leadership capability in technical services."
  },
  {
    "name": "Ava Thompson",
    "country": "New Zealand",
    "role": "Managing Director, International Trade",
    "focus": "Import-export",
    "image": "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=900&q=85",
    "venture": "Thompson Global Commerce",
    "bio": "Illustrative international executive profile representing leadership capability in import-export."
  },
  {
    "name": "Gabriel Costa",
    "country": "Portugal",
    "role": "Managing Director, Logistics",
    "focus": "Supply chain & logistics",
    "image": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=85",
    "venture": "Costa Logistics Partners",
    "bio": "Illustrative international executive profile representing leadership capability in supply chain & logistics."
  },
  {
    "name": "Mia Johansson",
    "country": "Sweden",
    "role": "Chief Research Officer",
    "focus": "Research & innovation",
    "image": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&q=85",
    "venture": "Johansson Research Studio",
    "bio": "Illustrative international executive profile representing leadership capability in research & innovation."
  },
  {
    "name": "Ethan Walker",
    "country": "United States",
    "role": "Chief Data Officer",
    "focus": "Data & analytics",
    "image": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&q=85",
    "venture": "Walker Data Systems",
    "bio": "Illustrative international executive profile representing leadership capability in data & analytics."
  },
  {
    "name": "Nora Williams",
    "country": "Ireland",
    "role": "Chief Procurement Officer",
    "focus": "Procurement",
    "image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=85",
    "venture": "Williams Procurement House",
    "bio": "Illustrative international executive profile representing leadership capability in procurement."
  },
  {
    "name": "Julian Moreau",
    "country": "Belgium",
    "role": "Chief Audit Executive",
    "focus": "Internal audit",
    "image": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=85",
    "venture": "Moreau Assurance Partners",
    "bio": "Illustrative international executive profile representing leadership capability in internal audit."
  },
  {
    "name": "Layla Haddad",
    "country": "United Arab Emirates",
    "role": "Chief Client Officer",
    "focus": "Client partnerships",
    "image": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=85",
    "venture": "Haddad Enterprise Advisory",
    "bio": "Illustrative international executive profile representing leadership capability in client partnerships."
  }
];
const board = [
  [
    "Eleanor Whitmore",
    "United Kingdom",
    "Board Chair · Governance",
    "Whitmore Global Advisory"
  ],
  [
    "James Laurent",
    "France",
    "Deputy Chair · Strategy",
    "Laurent Capital Concepts"
  ],
  [
    "Olivia Hartmann",
    "Germany",
    "Director · Finance",
    "Hartmann Financial House"
  ],
  [
    "Isabella Rossi",
    "Italy",
    "Director · International Trade",
    "Rossi Global Commerce"
  ],
  [
    "Amara Okafor",
    "Nigeria",
    "Director · People & Culture",
    "Okafor Enterprise Studio"
  ],
  [
    "Mei Tanaka",
    "Japan",
    "Director · Technology",
    "Tanaka Future Systems"
  ],
  [
    "Sofia Lindström",
    "Sweden",
    "Director · Sustainability",
    "Lindström Impact Ventures"
  ],
  [
    "Lucas Bennett",
    "United States",
    "Director · Infrastructure",
    "Bennett Infrastructure Partners"
  ],
  [
    "Gabriel Costa",
    "Portugal",
    "Director · Architecture",
    "Costa Atelier Group"
  ],
  [
    "Nabil Al-Farsi",
    "United Arab Emirates",
    "Director · Risk & Compliance",
    "Al-Farsi Risk Advisory"
  ],
  [
    "Alexander Novak",
    "Czech Republic",
    "Director · Engineering",
    "Novak Engineering Collective"
  ],
  [
    "Carlos Silva",
    "Brazil",
    "Director · Communications",
    "Silva Communications House"
  ],
  [
    "Thomas Müller",
    "Switzerland",
    "Director · Audit",
    "Müller Assurance Partners"
  ],
  [
    "Charles O'Connor",
    "Ireland",
    "Director · Research & Innovation",
    "O'Connor Research Works"
  ]
] as const;
const boardImages = [
  "photo-1500648767791-00dcc994a43e",
  "photo-1580489944761-15a19d654956",
  "photo-1519085360753-af0119f7cbe7",
  "photo-1551836022-d5d88e9218df",
  "photo-1560250097-0b93528c311a",
  "photo-1573496359142-b8d87734a5a2",
  "photo-1506794778202-cad84cf45f1d",
  "photo-1534528741775-53994a69daeb",
  "photo-1507591064344-4c6ce005b128",
  "photo-1544005313-94ddf0286df2",
  "photo-1507003211169-0a1dd7228f2d",
  "photo-1598550874175-4d0ef436c909",
  "photo-1568602471122-7832951cc4c5",
  "photo-1535713875002-d1d0cf377fde"
];

export const Route = createFileRoute("/leadership")({
 head:()=>({meta:[
  {title:"Leadership & Board — The Ghost Group Of Companies"},
  {name:"description",content:"Explore the illustrative executive leadership and board governance model for The Ghost Group."},
  {property:"og:title",content:"Leadership & Board — The Ghost Group"},
  {property:"og:description",content:"An editorial concept for executive leadership and board governance."},
  {property:"og:type",content:"website"}
 ]}),
 component:Leadership
});

function Leadership(){
 return <main className="bg-[#101211] text-[#eeeae2]">
  <section className="relative overflow-hidden border-b border-white/10 px-6 pb-24 pt-36 lg:px-12">
   <div className="absolute inset-0 opacity-20" style={{backgroundImage:"url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=80)",backgroundPosition:"center",backgroundSize:"cover"}}/>
   <div className="absolute inset-0 bg-gradient-to-r from-[#101211] via-[#101211]/90 to-[#101211]/55"/>
   <div className="relative mx-auto max-w-[1440px]"><p className="text-[10px] uppercase tracking-[.35em] text-[#c5ad80]">Leadership · governance · stewardship</p><h1 className="mt-7 max-w-5xl font-display text-6xl leading-[.94] tracking-[-.06em] sm:text-8xl">Clarity of purpose.<br/><em className="font-serif font-light text-[#c5ad80]">Strength of direction.</em></h1><p className="mt-9 max-w-2xl text-lg leading-relaxed text-white/55">A leadership and governance concept showing the roles, capabilities and perspectives that can guide a diversified international group.</p><p className="mt-5 text-[9px] uppercase tracking-[.2em] text-white/35">Illustrative demo profiles · names and portraits are fictional placeholders</p></div>
  </section>
  <section className="mx-auto max-w-[1440px] px-6 pb-10 lg:px-12">
   <article className="grid overflow-hidden border border-[#c5ad80]/25 bg-[#171a18] md:grid-cols-[.9fr_1.1fr]">
    <div className="relative min-h-[360px]"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3NDfdpPtX4NGVzkUsi6Y9wjEI9J/f539057b-eb27-4fb9-8611-b3856471b729.webp" alt="Debraj Dutta, Founder and CEO of The Ghost Group Of Companies" className="absolute inset-0 h-full w-full object-cover object-center"/></div>
    <div className="flex flex-col justify-center p-8 md:p-14"><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">Founder’s office · 00</p><h2 className="mt-5 font-display text-4xl tracking-[-.04em] sm:text-5xl">Debraj Dutta</h2><p className="mt-3 text-xs uppercase tracking-[.2em] text-[#c5ad80]">Founder & Chief Executive Officer</p><p className="mt-7 max-w-xl text-sm leading-7 text-white/55">Founder profile for The Ghost Group Of Companies. The Group’s vision is to bring diverse business capabilities together through innovation, disciplined execution and long-term thinking.</p><p className="mt-8 text-[9px] uppercase tracking-[.18em] text-white/30">Founder portrait supplied for this corporate demonstration website.</p></div>
   </article>
  </section>
  <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
   <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">01 / Executive leadership</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">The executive office.</h2></div><p className="max-w-md text-sm leading-7 text-white/45">24 fictional international executive profiles spanning strategy, finance, technology, risk, trade, architecture, engineering and operating divisions.</p></div>
   <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{executives.map((person,i)=><article key={person.name} className="group overflow-hidden border border-white/10 bg-[#171a18] transition hover:-translate-y-1 hover:border-[#c5ad80]/50"><div className="relative overflow-hidden"><img src={person.image} alt="Illustrative executive portrait" loading="lazy" className="aspect-[4/4.2] w-full object-cover object-center grayscale-[15%] transition duration-700 group-hover:scale-[1.03]"/><span className="absolute bottom-3 left-3 bg-black/70 px-3 py-1 text-[8px] uppercase tracking-[.2em] text-[#e3d1ae]">Concept profile {String(i+1).padStart(2,"0")}</span></div><div className="p-6"><h3 className="font-display text-2xl">{person.name}</h3><p className="mt-1 text-[9px] uppercase tracking-[.15em] text-white/35">{person.country}</p><p className="mt-2 text-xs font-medium text-[#c5ad80]">{person.role}</p><p className="mt-3 text-[10px] uppercase tracking-[.16em] text-white/35">{person.focus}</p><p className="mt-4 text-sm leading-6 text-white/45">{person.bio}</p><p className="mt-4 border-t border-white/10 pt-3 text-[10px] leading-5 text-[#c5ad80]/80">Illustrative venture · {person.venture}</p></div></article>)}</div>
  </section>
  <section className="border-y border-white/10 bg-[#171a18] py-24">
   <div className="mx-auto max-w-[1440px] px-6 lg:px-12"><div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">02 / Board of directors</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">Independent perspective.<br/>Collective responsibility.</h2></div><p className="max-w-md text-sm leading-7 text-white/45">A 14-seat fictional international board concept with six women and eight men, representing a range of governance and sector perspectives.</p></div>
    <div className="mb-8 grid gap-4 sm:grid-cols-3"><div className="border border-white/10 p-5"><ShieldCheck className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 text-3xl font-display">14</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Illustrative board seats · 6 women</p></div><div className="border border-white/10 p-5"><Building2 className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 text-3xl font-display">Multi-sector</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Experience areas</p></div><div className="border border-white/10 p-5"><ArrowUpRight className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 text-3xl font-display">Independent</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Governance mindset</p></div></div>
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{board.map((member,i)=><article key={member[0]} className="flex items-center gap-4 border border-white/10 bg-[#101211] p-4"><img src={`https://images.unsplash.com/${boardImages[i]}?w=240&h=240&fit=crop&crop=faces&q=80`} alt="Illustrative board portrait" loading="lazy" className="h-20 w-20 shrink-0 rounded-sm object-cover grayscale-[15%]"/><div className="min-w-0"><p className="text-[8px] uppercase tracking-[.2em] text-[#c5ad80]">Board seat {String(i+1).padStart(2,"0")}</p><h3 className="mt-1 font-display text-lg">{member[0]}</h3><p className="mt-1 text-xs leading-5 text-white/55">{member[1]}</p><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-white/30">Focus · {member[2]}</p><p className="mt-2 text-[9px] leading-4 text-[#c5ad80]/75">Concept affiliation · {member[3]}</p></div></article>)}</div>
    <p className="mt-8 border-l border-[#c5ad80]/50 pl-4 text-xs leading-6 text-white/40">All names, portraits, nationalities, titles and venture affiliations are fictional demonstration content. No person shown is represented as an actual director or owner of a real-world company. Venture names are invented solely for this design concept.</p>
   </div>
  </section>
  <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12"><div className="grid gap-10 lg:grid-cols-[1fr_.8fr]"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">03 / Governance principles</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">Trust is built into the structure.</h2></div><div className="space-y-5 text-sm leading-7 text-white/50"><p>Clear accountability, careful risk oversight and transparent decision records are the foundation of effective governance.</p><p>The final board composition, biographies, committee structure and executive appointments should be replaced with approved company information before this concept is presented as an official corporate record.</p><Link to="/careers" className="inline-flex items-center gap-2 border-b border-[#c5ad80] pb-2 text-xs uppercase tracking-[.16em] text-[#e0c99d]">Explore careers <ArrowRight className="h-4 w-4"/></Link></div></div></section>
 </main>;
}
