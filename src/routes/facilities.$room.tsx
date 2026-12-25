import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { headquartersRooms, type HeadquartersRoom } from "@/lib/group-platform";

export const Route = createFileRoute("/facilities/$room")({
  loader: ({ params }) => {
    const room = headquartersRooms.find((item) => item.slug === params.room);
    if (!room) throw notFound();
    return { room };
  },
  head: ({ loaderData }) => ({ meta: [{ title: loaderData ? loaderData.room.title + " — Headquarters | The Ghost Group" : "Headquarters Room" }] }),
  component: RoomDetail,
});

function RoomDetail() {
  const { room } = Route.useLoaderData() as { room: HeadquartersRoom };
  const index = headquartersRooms.findIndex((item) => item.slug === room.slug);
  const next = headquartersRooms[(index + 1) % headquartersRooms.length]!;
  return <main className="min-h-screen bg-[#0b0c0d] text-[#e9e7e2]">
    <header className="relative flex min-h-[58vh] items-end overflow-hidden border-b border-white/10"><img src={room.image} alt={room.title} className="absolute inset-0 h-full w-full object-cover opacity-45"/><div className="absolute inset-0 bg-gradient-to-r from-[#0b0c0d] via-[#0b0c0d]/75 to-transparent"/><div className="relative mx-auto w-full max-w-[1440px] px-6 pb-16 pt-36 lg:px-12"><Link to="/facilities" className="inline-flex items-center gap-2 text-xs uppercase tracking-[.18em] text-white/55"><ArrowLeft className="h-4 w-4"/> All headquarters spaces</Link><p className="mt-12 text-[10px] uppercase tracking-[.3em] text-[#b7a27d]">Room {room.no} / {room.category}</p><h1 className="mt-5 max-w-4xl font-display text-5xl leading-[.98] tracking-[-.05em] sm:text-7xl">{room.title}</h1><p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65">{room.intro}</p></div></header>
    <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-12"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#b7a27d]">Purpose & design intent</p><h2 className="mt-4 font-display text-4xl">A space with a clear role.</h2></div><div><p className="text-base leading-8 text-white/60">{room.purpose}</p><p className="mt-6 text-base leading-8 text-white/50">{room.details}</p></div></section>
    <section className="border-y border-white/10 bg-[#111615] py-20"><div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-12"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#b7a27d]">Room experience</p><h2 className="mt-4 font-display text-4xl">What the space brings together.</h2></div><ul className="grid gap-3 sm:grid-cols-2">{room.experience.map((item,i)=><li key={item} className="border border-white/10 p-6"><span className="text-[10px] tracking-[.2em] text-[#b7a27d]">0{i+1}</span><p className="mt-4 text-base leading-6 text-white/75">{item}</p></li>)}</ul></div></section>
    <section className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 py-14 lg:px-12"><Link to="/facilities" className="text-xs uppercase tracking-[.16em] text-white/50 hover:text-white">Back to all spaces</Link><Link to="/facilities/$room" params={{room:next.slug}} className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs uppercase tracking-[.15em] hover:border-[#b7a27d]">Next room · {next.title}<ArrowRight className="h-4 w-4"/></Link></section>
  </main>;
}
