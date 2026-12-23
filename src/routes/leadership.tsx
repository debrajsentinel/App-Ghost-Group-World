import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Building2, ShieldCheck } from "lucide-react";

type Profile = { name:string; role:string; focus:string; image:string; bio:string; };
const executives: Profile[] = [
 {name:"Adrian Vale",role:"Group Chief Executive Officer",focus:"Group strategy & enterprise development",image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=85",bio:"A concept profile representing the executive role responsible for long-term direction, portfolio priorities and organisational performance."},
 {name:"Maya Sen",role:"Group Chief Operating Officer",focus:"Operations & transformation",image:"https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&q=85",bio:"A concept profile for the executive who translates strategy into operating discipline, service standards and cross-business coordination."},
 {name:"Ethan Cole",role:"Group Chief Financial Officer",focus:"Finance, capital & commercial governance",image:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&q=85",bio:"A concept profile for financial stewardship, planning, reporting discipline and responsible capital allocation."},
 {name:"Anika Rao",role:"Chief Technology & Digital Officer",focus:"Technology, data & digital platforms",image:"https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=85",bio:"A concept profile for technology strategy, digital architecture, information security and platform development."},
 {name:"Lucas Bennett",role:"Chief Investment Officer",focus:"Investments & portfolio strategy",image:"https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&q=85",bio:"A concept profile for evaluating opportunities, portfolio balance and disciplined investment review."},
 {name:"Sofia Laurent",role:"Chief People & Culture Officer",focus:"Talent, culture & organisational development",image:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=85",bio:"A concept profile for talent strategy, leadership development, workplace culture and employee experience."},
 {name:"Noah Williams",role:"Chief Legal & Risk Officer",focus:"Legal affairs, risk & compliance",image:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=85",bio:"A concept profile for legal oversight, enterprise risk, policy and responsible governance."},
 {name:"Priya Mukherjee",role:"Managing Director, Trade & Infrastructure",focus:"Import-export, logistics & infrastructure",image:"https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=900&q=85",bio:"A concept profile for international trade, infrastructure partnerships and operational delivery."},
 {name:"Oliver Grant",role:"Managing Director, Architecture & Design",focus:"Architecture, property & design",image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=85",bio:"A concept profile for built-environment strategy, design quality and project delivery."},
 {name:"Zara Khan",role:"Chief Communications Officer",focus:"Corporate affairs & communications",image:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=85",bio:"A concept profile for corporate narrative, stakeholder engagement and communications standards."},
 {name:"Daniel Kim",role:"Chief Information Security Officer",focus:"Cybersecurity & resilience",image:"https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=900&q=85",bio:"A concept profile for security governance, resilience planning and protection of business information."},
 {name:"Isabella Moreau",role:"Managing Director, Technical Services",focus:"Engineering & technical services",image:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=85",bio:"A concept profile for technical delivery, engineering services and quality assurance."},
];
const board = [
 ["Helena Brooks","Board Chair · Governance & stewardship","Corporate governance","Brooks & Vale Advisory"],
 ["Rohan Mehta","Deputy Chair · Strategy & investments","Portfolio oversight","Mehta Capital Partners"],
 ["Marcus Reed","Non-Executive Director · Finance","Audit & capital","Reed Financial Group"],
 ["Nadia Farouk","Non-Executive Director · Risk","Risk & compliance","Farouk Risk Advisory"],
 ["Victor Chen","Non-Executive Director · Technology","Digital transformation","Asterion Digital Systems"],
 ["Amara Okafor","Non-Executive Director · People","People & culture","Okafor People Studio"],
 ["James Whitmore","Non-Executive Director · Infrastructure","Infrastructure","Whitmore Infrastructure Group"],
 ["Kavya Iyer","Non-Executive Director · Trade","International commerce","Iyer Global Trade"],
 ["Gabriel Costa","Non-Executive Director · Architecture","Built environment","Costa Atelier"],
 ["Mei Tan","Non-Executive Director · Sustainability","Responsible growth","Tan Sustainable Ventures"],
 ["Samuel Price","Non-Executive Director · Legal","Legal affairs","Price Legal Advisory"],
 ["Aisha Rahman","Non-Executive Director · Communications","Stakeholder relations","Rahman Communications House"],
 ["Elias Petrov","Non-Executive Director · Innovation","Research & development","Petrov Research Labs"],
 ["Arjun Kapoor","Non-Executive Director · Operations","Operational excellence","Kapoor Operations Group"],
 ["Charles Dubois","Non-Executive Director · Audit","Audit committee","Dubois Audit Partners"],
] as const;
const boardImages = [
 "photo-1500648767791-00dcc994a43e","photo-1580489944761-15a19d654956","photo-1519085360753-af0119f7cbe7","photo-1573496359142-b8d87734a5a2","photo-1506794778202-cad84cf45f1d",
 "photo-1534528741775-53994a69daeb","photo-1560250097-0b93528c311a","photo-1544005313-94ddf0286df2","photo-1507003211169-0a1dd7228f2d","photo-1598550874175-4d0ef436c909",
 "photo-1507591064344-4c6ce005b128","photo-1551836022-d5d88e9218df","photo-1568602471122-7832951cc4c5","photo-1535713875002-d1d0cf377fde","photo-1521119989659-a83eee488004"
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
  <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
   <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">01 / Executive leadership</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">The executive office.</h2></div><p className="max-w-md text-sm leading-7 text-white/45">A sample leadership structure spanning enterprise strategy, finance, technology, people, legal affairs and operating divisions.</p></div>
   <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{executives.map((person,i)=><article key={person.name} className="group overflow-hidden border border-white/10 bg-[#171a18] transition hover:-translate-y-1 hover:border-[#c5ad80]/50"><div className="relative overflow-hidden"><img src={person.image} alt="Illustrative executive portrait" loading="lazy" className="aspect-[4/4.2] w-full object-cover object-center grayscale-[15%] transition duration-700 group-hover:scale-[1.03]"/><span className="absolute bottom-3 left-3 bg-black/70 px-3 py-1 text-[8px] uppercase tracking-[.2em] text-[#e3d1ae]">Concept profile {String(i+1).padStart(2,"0")}</span></div><div className="p-6"><h3 className="font-display text-2xl">{person.name}</h3><p className="mt-2 text-xs font-medium text-[#c5ad80]">{person.role}</p><p className="mt-3 text-[10px] uppercase tracking-[.16em] text-white/35">{person.focus}</p><p className="mt-5 text-sm leading-6 text-white/45">{person.bio}</p></div></article>)}</div>
  </section>
  <section className="border-y border-white/10 bg-[#171a18] py-24">
   <div className="mx-auto max-w-[1440px] px-6 lg:px-12"><div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">02 / Board of directors</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">Independent perspective.<br/>Collective responsibility.</h2></div><p className="max-w-md text-sm leading-7 text-white/45">A 15-seat illustrative board model showing the breadth of experience represented across the Group's governance agenda.</p></div>
    <div className="mb-8 grid gap-4 sm:grid-cols-3"><div className="border border-white/10 p-5"><ShieldCheck className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 text-3xl font-display">15</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Illustrative board seats</p></div><div className="border border-white/10 p-5"><Building2 className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 text-3xl font-display">Multi-sector</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Experience areas</p></div><div className="border border-white/10 p-5"><ArrowUpRight className="h-5 w-5 text-[#c5ad80]"/><p className="mt-5 text-3xl font-display">Independent</p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-white/40">Governance mindset</p></div></div>
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{board.map((member,i)=><article key={member[0]} className="flex items-center gap-4 border border-white/10 bg-[#101211] p-4"><img src={`https://images.unsplash.com/${boardImages[i]}?w=240&h=240&fit=crop&crop=faces&q=80`} alt="Illustrative board portrait" loading="lazy" className="h-20 w-20 shrink-0 rounded-sm object-cover grayscale-[15%]"/><div className="min-w-0"><p className="text-[8px] uppercase tracking-[.2em] text-[#c5ad80]">Board seat {String(i+1).padStart(2,"0")}</p><h3 className="mt-1 font-display text-lg">{member[0]}</h3><p className="mt-1 text-xs leading-5 text-white/55">{member[1]}</p><p className="mt-1 text-[9px] uppercase tracking-[.13em] text-white/30">Focus · {member[2]}</p><p className="mt-2 text-[9px] leading-4 text-[#c5ad80]/75">Concept affiliation · {member[3]}</p></div></article>)}</div>
    <p className="mt-8 border-l border-[#c5ad80]/50 pl-4 text-xs leading-6 text-white/40">These names, portraits, titles and committee assignments are fictional demonstration content. They do not identify actual directors, employees, investors or affiliated businesses.</p>
   </div>
  </section>
  <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12"><div className="grid gap-10 lg:grid-cols-[1fr_.8fr]"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#c5ad80]">03 / Governance principles</p><h2 className="mt-4 font-display text-4xl tracking-[-.04em] sm:text-6xl">Trust is built into the structure.</h2></div><div className="space-y-5 text-sm leading-7 text-white/50"><p>Clear accountability, careful risk oversight and transparent decision records are the foundation of effective governance.</p><p>The final board composition, biographies, committee structure and executive appointments should be replaced with approved company information before this concept is presented as an official corporate record.</p><Link to="/careers" className="inline-flex items-center gap-2 border-b border-[#c5ad80] pb-2 text-xs uppercase tracking-[.16em] text-[#e0c99d]">Explore careers <ArrowRight className="h-4 w-4"/></Link></div></div></section>
 </main>;
}
