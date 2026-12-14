"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Globe, ExternalLink, LogIn } from "lucide-react";

const navItems = [
  { label: "Membership", href: "/membership" },
  { label: "Standards", href: "/standards" },
  { label: "Certifications", href: "/certifications" },
  { label: "Learning", href: "/learning" },
  { label: "Resources", href: "/resources" },
  { label: "About Us", href: "/about" },
];

const externalLinks = [
  { label: "Visit IIA Global Website", href: "https://www.theiia.org", icon: Globe },
  { label: "Internal Audit Foundation", href: "https://www.internalauditfoundation.org", icon: ExternalLink },
  { label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org", icon: ExternalLink },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [externalOpen, setExternalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--navy)]/95 backdrop-blur-xl shadow-2xl shadow-black/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      {/* Top bar */}
      <div className="bg-[var(--emerald)] py-1.5 px-6 flex justify-end gap-6 text-xs text-white/90 font-medium -mt-5 mb-2 hidden md:flex">
        {externalLinks.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <l.icon size={11} />
            {l.label}
          </a>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--emerald)] to-[var(--emerald-bright)] flex items-center justify-center shadow-lg group-hover:shadow-emerald-500/40 transition-shadow">
            <span className="text-white font-bold text-sm leading-none">IIA</span>
          </div>
          <div className="hidden sm:block">
            <div className="text-white font-bold text-lg leading-tight tracking-tight">
              IIA <span className="text-[var(--emerald-bright)]">Ghana</span>
            </div>
            <div className="text-white/50 text-[10px] uppercase tracking-widest leading-tight">
              Institute of Internal Auditors
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="nav-link text-white/80 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/5"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setExternalOpen(!externalOpen)}
              className="flex items-center gap-1.5 text-white/70 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <Globe size={15} />
              Global
              <ChevronDown size={13} className={`transition-transform ${externalOpen ? "rotate-180" : ""}`} />
            </button>
            {externalOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-[var(--navy-mid)] border border-white/10 rounded-xl shadow-2xl overflow-hidden">
                {externalLinks.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <l.icon size={14} className="text-[var(--emerald-bright)]" />
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <a
            href="/signin"
            className="flex items-center gap-2 bg-[var(--emerald)] hover:bg-[var(--emerald-light)] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:shadow-lg hover:shadow-emerald-500/30"
          >
            <LogIn size={15} />
            Sign In
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-4 bg-[var(--navy-mid)] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block text-white/80 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl text-sm font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="border-t border-white/10 px-4 py-3 space-y-1">
            {externalLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/60 hover:text-white px-4 py-2.5 rounded-xl text-sm transition-colors"
              >
                <l.icon size={14} className="text-[var(--emerald-bright)]" />
                {l.label}
              </a>
            ))}
          </div>
          <div className="border-t border-white/10 px-4 py-3">
            <a
              href="/signin"
              className="flex items-center justify-center gap-2 bg-[var(--emerald)] hover:bg-[var(--emerald-light)] text-white px-4 py-3 rounded-xl text-sm font-semibold transition-colors w-full"
            >
              <LogIn size={15} />
              Sign In
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
