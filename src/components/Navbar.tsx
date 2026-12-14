"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Globe, ExternalLink, LogIn, ChevronRight } from "lucide-react";

const navItems = [
  { label: "Membership",     href: "/membership" },
  { label: "Standards",      href: "/standards" },
  { label: "Certifications", href: "/certifications" },
  { label: "Learning",       href: "/learning" },
  { label: "Resources",      href: "/resources" },
  { label: "About Us",       href: "/about" },
];

const externalLinks = [
  { label: "IIA Global Website",        href: "https://www.theiia.org",                     icon: Globe },
  { label: "Internal Audit Foundation", href: "https://www.internalauditfoundation.org",    icon: ExternalLink },
  { label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org",         icon: ExternalLink },
];

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [globalOpen,   setGlobalOpen]   = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div className="sticky top-0 z-50">
      {/* ── Top utility strip ── */}
      <div style={{ background: "var(--emerald)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div className="container hidden md:flex items-center justify-end gap-6 py-2">
          {externalLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
              style={{ fontSize: "0.75rem", fontWeight: 500 }}
            >
              <l.icon size={11} strokeWidth={2} />
              {l.label}
            </a>
          ))}
        </div>
      </div>

      {/* ── Main nav bar ── */}
      <nav
        style={{
          background: scrolled ? "rgba(11,29,53,0.98)" : "var(--navy)",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          transition: "background 0.3s, box-shadow 0.3s",
          boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.25)" : "none",
        }}
      >
        <div className="container flex items-center justify-between gap-6" style={{ height: 64 }}>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg, var(--emerald-mid), var(--emerald-light))",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 10px rgba(0,180,114,0.35)",
            }}>
              <span style={{ color: "white", fontWeight: 800, fontSize: "0.7rem", letterSpacing: "0.02em" }}>IIA</span>
            </div>
            <div>
              <div style={{ color: "white", fontWeight: 700, fontSize: "0.9375rem", lineHeight: 1.2, letterSpacing: "-0.01em" }}>
                IIA <span style={{ color: "var(--emerald-light)" }}>Ghana</span>
              </div>
              <div style={{ color: "rgba(255,255,255,0.38)", fontSize: "0.625rem", letterSpacing: "0.09em", textTransform: "uppercase" }}>
                Institute of Internal Auditors
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="nav-link-item">
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            {/* Global dropdown */}
            <div className="relative">
              <button
                onClick={() => setGlobalOpen(!globalOpen)}
                className="flex items-center gap-1.5 nav-link-item"
              >
                <Globe size={13} strokeWidth={2} />
                Global
                <ChevronDown size={12} strokeWidth={2.5}
                  style={{ transition: "transform 0.2s", transform: globalOpen ? "rotate(180deg)" : "rotate(0)" }}
                />
              </button>
              {globalOpen && (
                <div style={{
                  position: "absolute", right: 0, top: "calc(100% + 8px)",
                  background: "var(--navy-mid)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 14, minWidth: 240, overflow: "hidden",
                  boxShadow: "0 16px 48px rgba(0,0,0,0.4)",
                }}>
                  {externalLinks.map((l) => (
                    <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                      onClick={() => setGlobalOpen(false)}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px",
                        color: "rgba(255,255,255,0.7)", fontSize: "0.8125rem", fontWeight: 500,
                        transition: "background 0.15s, color 0.15s", textDecoration: "none" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)"; (e.currentTarget as HTMLAnchorElement).style.color = "white"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.7)"; }}
                    >
                      <l.icon size={14} style={{ color: "var(--emerald-light)", flexShrink: 0 }} />
                      {l.label}
                      <ChevronRight size={12} style={{ marginLeft: "auto", opacity: 0.4 }} />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <Link href="/signin" className="btn btn-md btn-primary">
              <LogIn size={14} strokeWidth={2.5} />
              Sign In
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-white p-2"
            style={{ background: "rgba(255,255,255,0.07)", borderRadius: 8, border: "none", cursor: "pointer" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={18} strokeWidth={2.5} /> : <Menu size={18} strokeWidth={2.5} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", background: "var(--navy-mid)" }}>
            <div className="container py-4 space-y-1">
              {navItems.map((item) => (
                <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)}
                  style={{ display: "block", padding: "11px 14px", borderRadius: 10, color: "rgba(255,255,255,0.78)",
                    fontSize: "0.875rem", fontWeight: 500, textDecoration: "none", transition: "background 0.15s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.06)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
                >
                  {item.label}
                </Link>
              ))}
              <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.08)", margin: "8px 0" }} />
              {externalLinks.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10,
                    color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem", textDecoration: "none" }}
                >
                  <l.icon size={13} style={{ color: "var(--emerald-light)" }} />
                  {l.label}
                </a>
              ))}
              <div style={{ padding: "8px 0 4px" }}>
                <Link href="/signin" className="btn btn-md btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  <LogIn size={14} /> Sign In
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
