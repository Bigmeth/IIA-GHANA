"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Globe, ExternalLink, LogIn } from "lucide-react";

const navItems = [
  { label: "Membership",    href: "/membership" },
  { label: "Standards",     href: "/standards" },
  { label: "Certifications",href: "/certifications" },
  { label: "Learning",      href: "/learning" },
  { label: "Resources",     href: "/resources" },
  { label: "About Us",      href: "/about" },
];

const externalLinks = [
  { label: "IIA Global",             href: "https://www.theiia.org",                       icon: Globe },
  { label: "Internal Audit Foundation", href: "https://www.internalauditfoundation.org",   icon: ExternalLink },
  { label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org",        icon: ExternalLink },
];

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [externalOpen, setExternalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── Top utility bar ── */}
      <div className="bg-[var(--emerald)] hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-end items-center gap-8">
          {externalLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white/90 hover:text-white text-xs font-medium transition-colors"
            >
              <l.icon size={12} />
              {l.label}
            </a>
          ))}
        </div>
      </div>

      {/* ── Main navbar ── */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--navy)]/98 backdrop-blur-xl shadow-lg shadow-black/20"
            : "bg-[var(--navy)]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--emerald)] to-[var(--emerald-bright)] flex items-center justify-center shadow-md">
              <span className="text-white font-black text-xs tracking-tight">IIA</span>
            </div>
            <div>
              <div className="text-white font-bold text-base leading-none">
                IIA <span className="text-[var(--emerald-bright)]">Ghana</span>
              </div>
              <div className="text-white/40 text-[9px] uppercase tracking-widest mt-0.5">
                Institute of Internal Auditors
              </div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="nav-link text-white/75 hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: Global dropdown + Sign In */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <div className="relative">
              <button
                onClick={() => setExternalOpen(!externalOpen)}
                className="flex items-center gap-1.5 text-white/60 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <Globe size={14} />
                Global
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${externalOpen ? "rotate-180" : ""}`}
                />
              </button>

              {externalOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 bg-[var(--navy-mid)] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50">
                  {externalLinks.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setExternalOpen(false)}
                      className="flex items-center gap-3 px-4 py-3.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <l.icon size={14} className="text-[var(--emerald-bright)] flex-shrink-0" />
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/signin"
              className="flex items-center gap-2 bg-[var(--emerald)] hover:bg-[var(--emerald-light)] text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:shadow-md hover:shadow-emerald-500/30"
            >
              <LogIn size={14} />
              Sign In
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors ml-auto"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[var(--navy-mid)]">
            <div className="max-w-7xl mx-auto px-4 py-3 space-y-0.5">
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
            <div className="border-t border-white/10 px-4 py-3 space-y-0.5">
              {externalLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 hover:text-white px-4 py-3 rounded-xl text-sm transition-colors"
                >
                  <l.icon size={14} className="text-[var(--emerald-bright)]" />
                  {l.label}
                </a>
              ))}
            </div>
            <div className="border-t border-white/10 px-4 py-4">
              <Link
                href="/signin"
                className="flex items-center justify-center gap-2 bg-[var(--emerald)] text-white px-4 py-3 rounded-xl text-sm font-semibold w-full"
              >
                <LogIn size={14} />
                Sign In
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
