import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const NAV = [
  { to: "/", label: "Overview" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/inside-the-group", label: "Inside the Group" },
  { to: "/group-performance", label: "Performance" },
  { to: "/facilities", label: "Headquarters" },
  { to: "/leadership", label: "Leadership" },
  { to: "/articles", label: "Newsroom" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteChrome({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (path.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <Header path={path} />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function Header({ path }: { path: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-brass/20 bg-timber/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" aria-label="The Ghost Group Of Companies home">
          <Logo light />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="text-sm font-medium text-parchment/70 transition-colors hover:text-parchment data-[status=active]:text-brass"
            >
              {n.label}
            </Link>
          ))}
          <Link to="/sign-in" className="text-sm font-medium text-parchment/80 transition-colors hover:text-brass">Sign In</Link>
          <Link to="/sign-up" className="rounded-full bg-brass-gradient px-5 py-2.5 text-sm font-semibold text-timber-deep">Sign Up</Link>
        </nav>
        <button
          className="text-parchment md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 px-6 pb-6 md:hidden">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="py-3 font-display text-lg text-parchment">
              {n.label}
            </Link>
          ))}
          <div className="mt-3 flex gap-3 border-t border-parchment/10 pt-4">
            <Link to="/sign-in" className="rounded-full border border-parchment/30 px-5 py-2.5 text-sm text-parchment">Sign In</Link>
            <Link to="/sign-up" className="rounded-full bg-brass-gradient px-5 py-2.5 text-sm font-semibold text-timber-deep">Sign Up</Link>
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="arch-grid bg-timber-deep text-parchment/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            A multi-sector conglomerate building enduring enterprises across commerce, finance,
            intelligence, infrastructure and energy.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">Company</p>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-brass">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Governance</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/leadership" className="hover:text-brass">
                Board of Directors
              </Link>
            </li>
            <li>
              <Link to="/group-performance" className="hover:text-brass">
                Group Performance
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-brass">
                Staff Portal
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-parchment/10">
        <p className="mx-auto max-w-7xl px-6 py-6 text-xs">
          © {new Date().getFullYear()} The Ghost Group Of Companies. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
