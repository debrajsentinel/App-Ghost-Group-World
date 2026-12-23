import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Building2, ShieldCheck } from "lucide-react";

type Profile = { name:string; country:string; role:string; focus:string; image:string; venture:string; bio:string; };
const executives: Profile[] = [
  {
    "name": "Alexander Sterling",
    "country": "United Kingdom",
    "role": "Group Chief Executive Officer",
    "focus": "Group strategy",
    "image": "https://i.pravatar.cc/900?img=11",
    "venture": "Sterling Meridian Holdings",
    "bio": "Illustrative international leadership profile for group strategy. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Charlotte Beaumont",
    "country": "France",
    "role": "Group Chief Operating Officer",
    "focus": "Global operations",
    "image": "https://i.pravatar.cc/900?img=12",
    "venture": "Beaumont Operations House",
    "bio": "Illustrative international leadership profile for global operations. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Sebastian Keller",
    "country": "Germany",
    "role": "Group Chief Financial Officer",
    "focus": "Finance & capital",
    "image": "https://i.pravatar.cc/900?img=13",
    "venture": "Keller Capital Atelier",
    "bio": "Illustrative international leadership profile for finance & capital. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Victoria Hayes",
    "country": "United States",
    "role": "Group Chief Technology Officer",
    "focus": "Digital platforms",
    "image": "https://i.pravatar.cc/900?img=14",
    "venture": "Hayes Technology Ventures",
    "bio": "Illustrative international leadership profile for digital platforms. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Oliver Laurent",
    "country": "France",
    "role": "Chief Investment Officer",
    "focus": "Investment strategy",
    "image": "https://i.pravatar.cc/900?img=15",
    "venture": "Laurent Strategic Partners",
    "bio": "Illustrative international leadership profile for investment strategy. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Amelia Fischer",
    "country": "Switzerland",
    "role": "Chief People Officer",
    "focus": "Talent & culture",
    "image": "https://i.pravatar.cc/900?img=16",
    "venture": "Fischer People Collective",
    "bio": "Illustrative international leadership profile for talent & culture. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Nathaniel Brooks",
    "country": "United States",
    "role": "Chief Legal Officer",
    "focus": "Legal & governance",
    "image": "https://i.pravatar.cc/900?img=17",
    "venture": "Brooks Legal Group",
    "bio": "Illustrative international leadership profile for legal & governance. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Isabella Romano",
    "country": "Italy",
    "role": "Chief Communications Officer",
    "focus": "Corporate affairs",
    "image": "https://i.pravatar.cc/900?img=18",
    "venture": "Romano Communications Studio",
    "bio": "Illustrative international leadership profile for corporate affairs. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "William Chen",
    "country": "Singapore",
    "role": "Chief Information Security Officer",
    "focus": "Cybersecurity & resilience",
    "image": "https://i.pravatar.cc/900?img=19",
    "venture": "Chen Digital Trust",
    "bio": "Illustrative international leadership profile for cybersecurity & resilience. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Sofia Andersen",
    "country": "Denmark",
    "role": "Chief Sustainability Officer",
    "focus": "Sustainability",
    "image": "https://i.pravatar.cc/900?img=20",
    "venture": "Andersen Impact Works",
    "bio": "Illustrative international leadership profile for sustainability. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Theodore Clarke",
    "country": "Australia",
    "role": "Chief Strategy Officer",
    "focus": "Group development",
    "image": "https://i.pravatar.cc/900?img=21",
    "venture": "Clarke Strategy Partners",
    "bio": "Illustrative international leadership profile for group development. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Camila Duarte",
    "country": "Brazil",
    "role": "Chief Marketing Officer",
    "focus": "Brand & growth",
    "image": "https://i.pravatar.cc/900?img=22",
    "venture": "Duarte Creative Holdings",
    "bio": "Illustrative international leadership profile for brand & growth. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Henry Morgan",
    "country": "United Kingdom",
    "role": "Chief Commercial Officer",
    "focus": "Commercial partnerships",
    "image": "https://i.pravatar.cc/900?img=23",
    "venture": "Morgan Trade Collective",
    "bio": "Illustrative international leadership profile for commercial partnerships. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Elena Petrova",
    "country": "Bulgaria",
    "role": "Chief Risk Officer",
    "focus": "Enterprise risk",
    "image": "https://i.pravatar.cc/900?img=24",
    "venture": "Petrova Risk Advisory",
    "bio": "Illustrative international leadership profile for enterprise risk. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Matteo Ricci",
    "country": "Italy",
    "role": "Managing Director · India Wing",
    "focus": "India regional operations",
    "image": "https://i.pravatar.cc/900?img=25",
    "venture": "Ricci India Ventures",
    "bio": "Illustrative international leadership profile for india regional operations. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Grace Mitchell",
    "country": "Canada",
    "role": "Managing Director · Dubai & UAE Wing",
    "focus": "Middle East regional operations",
    "image": "https://i.pravatar.cc/900?img=26",
    "venture": "Mitchell Gulf Partners",
    "bio": "Illustrative international leadership profile for middle east regional operations. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Lucas Schneider",
    "country": "Germany",
    "role": "Managing Director · Europe Wing",
    "focus": "European operations",
    "image": "https://i.pravatar.cc/900?img=27",
    "venture": "Schneider Europe Group",
    "bio": "Illustrative international leadership profile for european operations. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Ava Thompson",
    "country": "New Zealand",
    "role": "Managing Director · Asia-Pacific Wing",
    "focus": "Asia-Pacific operations",
    "image": "https://i.pravatar.cc/900?img=28",
    "venture": "Thompson Pacific Holdings",
    "bio": "Illustrative international leadership profile for asia-pacific operations. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Gabriel Costa",
    "country": "Portugal",
    "role": "Managing Director · Africa Wing",
    "focus": "African regional partnerships",
    "image": "https://i.pravatar.cc/900?img=29",
    "venture": "Costa Africa Trade",
    "bio": "Illustrative international leadership profile for african regional partnerships. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Mia Johansson",
    "country": "Sweden",
    "role": "Chief Research & Innovation Officer",
    "focus": "Research & innovation",
    "image": "https://i.pravatar.cc/900?img=30",
    "venture": "Johansson Research Studio",
    "bio": "Illustrative international leadership profile for research & innovation. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Ethan Walker",
    "country": "United States",
    "role": "Chief Data & Analytics Officer",
    "focus": "Data & analytics",
    "image": "https://i.pravatar.cc/900?img=31",
    "venture": "Walker Data Systems",
    "bio": "Illustrative international leadership profile for data & analytics. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Nora Williams",
    "country": "Ireland",
    "role": "Chief Procurement Officer",
    "focus": "Procurement & sourcing",
    "image": "https://i.pravatar.cc/900?img=32",
    "venture": "Williams Procurement House",
    "bio": "Illustrative international leadership profile for procurement & sourcing. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Julian Moreau",
    "country": "Belgium",
    "role": "Chief Audit & Assurance Officer",
    "focus": "Internal audit",
    "image": "https://i.pravatar.cc/900?img=33",
    "venture": "Moreau Assurance Partners",
    "bio": "Illustrative international leadership profile for internal audit. This fictional role demonstrates the proposed executive structure of the Group."
  },
  {
    "name": "Layla Haddad",
    "country": "United Arab Emirates",
    "role": "Chief Client & Partnerships Officer",
    "focus": "Client partnerships",
    "image": "https://i.pravatar.cc/900?img=34",
    "venture": "Haddad Enterprise Advisory",
    "bio": "Illustrative international leadership profile for client partnerships. This fictional role demonstrates the proposed executive structure of the Group."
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
  "https://i.pravatar.cc/320?img=41",
  "https://i.pravatar.cc/320?img=42",
  "https://i.pravatar.cc/320?img=43",
  "https://i.pravatar.cc/320?img=44",
  "https://i.pravatar.cc/320?img=45",
  "https://i.pravatar.cc/320?img=46",
  "https://i.pravatar.cc/320?img=47",
  "https://i.pravatar.cc/320?img=48",
  "https://i.pravatar.cc/320?img=49",
  "https://i.pravatar.cc/320?img=50",
  "https://i.pravatar.cc/320?img=51",
  "https://i.pravatar.cc/320?img=52",
  "https://i.pravatar.cc/320?img=53",
  "https://i.pravatar.cc/320?img=54"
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
   <div className="relative mx-auto max-w-[1440px]"><p className="text-[10px] uppercase tracking-[.35em] text-[#c5ad80]">Leadership · governance · stewardship</p><h1 className="mt-7 max-w-5xl font-display text-6xl leading-[.94] tracking-[-.06em] sm:text-8xl">Clarity of purpose.<br/><em className="font-serif font-light text-[#c5ad80]">Strength of direction.</em></h1><p className="mt-9 max-w-2xl text-lg leading-relaxed text-white/55">A leadership and governance concept showing the roles, capabilities and perspectives that can guide a diversified international group.</p><p className="mt-5 text-[9px] uppercase tracking-[.2em] text-white/35">Fictional international leadership concept · names and portraits are illustrative</p></div>
  </section>
  <section className="mx-auto max-w-[1440px] px-6 pb-10 lg:px-12">
   <article className="grid overflow-hidden border border-[#c5ad80]/25 bg-[#171a18] md:grid-cols-[.9fr_1.1fr]">
    <div className="relative min-h-[360px]"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3NDfdpPtX4NGVzkUsi6Y9wjEI9J/f539057b-eb27-4fb9-8611-b3856471b729.webp" alt="Debraj Dutta, Founder and CEO of The Ghost Group Of Companies" className="absolute inset-0 h-full w-full object-cover object-center"/></div>
    <div className="flex flex-col justify-center p-8 md:p-14"><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">Founder’s office · 00</p><h2 className="mt-5 font-display text-4xl tracking-[-.04em] sm:text-5xl">Debraj Dutta</h2><p className="mt-3 text-xs uppercase tracking-[.2em] text-[#c5ad80]">Founder & Chief Executive Officer</p><p className="mt-7 max-w-xl text-sm leading-7 text-white/55">Founder profile for The Ghost Group Of Companies. The Group’s vision is to bring diverse business capabilities together through innovation, disciplined execution and long-term thinking.</p><p className="mt-8 text-[9px] uppercase tracking-[.18em] text-white/30">Founder portrait supplied for this corporate demonstration website.</p></div>
   </article>
  </section>
  <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
   <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">01 / Executive leadership</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">The executive office.</h2></div><p className="max-w-md text-sm leading-7 text-white/45">24 fictional international executive profiles, including India, Dubai & UAE, Europe, Asia-Pacific and Africa wing leadership alongside Group-level CXO roles.</p></div>
   <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{executives.map((person,i)=><article key={person.name} className="group overflow-hidden border border-white/10 bg-[#171a18] transition hover:-translate-y-1 hover:border-[#c5ad80]/50"><div className="relative overflow-hidden"><img src={person.image} alt="Illustrative fictional executive portrait" loading="lazy" className="aspect-[4/4.2] w-full object-cover object-center grayscale-[15%] transition duration-700 group-hover:scale-[1.03]"/><span className="absolute bottom-3 left-3 bg-black/70 px-3 py-1 text-[8px] uppercase tracking-[.2em] text-[#e3d1ae]">Concept profile {String(i+1).padStart(2,"0")}</span></div><div className="p-6"><h3 className="font-display text-2xl">{person.name}</h3><p className="mt-1 text-[9px] uppercase tracking-[.15em] text-white/35">{person.country}</p><p className="mt-2 text-xs font-medium text-[#c5ad80]">{person.role}</p><p className="mt-3 text-[10px] uppercase tracking-[.16em] text-white/35">{person.focus}</p><p className="mt-4 text-sm leading-6 text-white/45">{person.bio}</p><p className="mt-4 border-t border-white/10 pt-3 text-[10px] leading-5 text-[#c5ad80]/80">Illustrative venture · {person.venture}</p></div></article>)}</div>
  </section>
  <section className="border-y border-white/10 bg-[#171a18] py-24">
   <div className="mx-auto max-w-[1440px] px-6 lg:px-12"><div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">02 / Board of directors</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">Independent perspective.<br/>Collective responsibility.</h2></div><p className="max-w-md text-sm leading-7 text-white/45">A 14-seat fictional international board concept with six women and eight men, representing governance, finance, trade, technology, infrastructure and innovation.</p></div>
    <div className="mb-8 grid gap-4 sm:grid-cols-3"><div className="border border-white/10 p-5"><ShieldCheck className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 text-3xl font-display">14</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Illustrative board seats · 6 women</p></div><div className="border border-white/10 p-5"><Building2 className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 text-3xl font-display">06 / 08</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Women / Men</p><p className="mt-2 text-[9px] leading-4 text-white/30">Six women and eight men across 14 illustrative board seats.</p></div><div className="border border-white/10 p-5"><ArrowUpRight className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 text-3xl font-display">Independent</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Governance mindset</p></div></div>
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{board.map((member,i)=><article key={member[0]} className="flex items-center gap-4 border border-white/10 bg-[#101211] p-4"><img src={boardImages[i]} alt="Illustrative fictional board portrait" loading="lazy" className="h-20 w-20 shrink-0 rounded-sm object-cover grayscale-[15%]"/><div className="min-w-0"><p className="text-[8px] uppercase tracking-[.2em] text-[#c5ad80]">Board seat {String(i+1).padStart(2,"0")}</p><h3 className="mt-1 font-display text-lg">{member[0]}</h3><p className="mt-1 text-xs leading-5 text-white/55">{member[1]}</p><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-white/30">Focus · {member[2]}</p><p className="mt-2 text-[9px] leading-4 text-[#c5ad80]/75">Concept affiliation · {member[3]}</p></div></article>)}</div>
    <p className="mt-8 border-l border-[#c5ad80]/50 pl-4 text-xs leading-6 text-white/40">All names, portraits, nationalities, titles and venture affiliations are fictional demonstration content. No person shown is represented as an actual director or owner of a real-world company. Venture names are invented solely for this design concept.</p>
   </div>
  </section>
  <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12"><div className="grid gap-10 lg:grid-cols-[1fr_.8fr]"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">03 / Governance principles</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">Trust is built into the structure.</h2></div><div className="space-y-5 text-sm leading-7 text-white/50"><p>Clear accountability, careful risk oversight and transparent decision records are the foundation of effective governance.</p><p>The final board composition, biographies, committee structure and executive appointments should be replaced with approved company information before this concept is presented as an official corporate record.</p><Link to="/careers" className="inline-flex items-center gap-2 border-b border-[#c5ad80] pb-2 text-xs uppercase tracking-[.16em] text-[#e0c99d]">Explore careers <ArrowRight className="h-4 w-4"/></Link></div></div></section>
 </main>;
}
