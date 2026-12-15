"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Globe, ExternalLink, LogIn, ChevronRight } from "lucide-react";
import IIALogo from "@/components/IIALogo";

const navItems = [
  { label: "Membership",     href: "/membership" },
  { label: "Standards",      href: "/standards" },
  { label: "Certifications", href: "/certifications" },
  { label: "Learning",       href: "/learning" },
  { label: "Resources",      href: "/resources" },
  { label: "About Us",       href: "/about" },
];

const externalLinks = [
  { label: "Visit IIA Global Website",  href: "https://www.theiia.org",                   icon: Globe },
  { label: "Internal Audit Foundation", href: "https://www.theiia.org/en/internal-audit-foundation/",  icon: ExternalLink },
  { label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org",       icon: ExternalLink },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalOpen, setGlobalOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Close global dropdown when clicking outside
  useEffect(() => {
    const fn = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("#global-dropdown")) setGlobalOpen(false);
    };
    document.addEventListener("click", fn);
    return () => document.removeEventListener("click", fn);
  }, []);

  return (
    <div className="sticky top-0 z-50">
      {/* Green top strip */}
      <div style={{ background: "var(--green)", height: 3 }} />

      {/* Main navbar */}
      <nav style={{
        background: scrolled ? "rgba(13,43,110,0.97)" : "var(--navy)",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: "1px solid rgba(91,191,62,0.15)",
        transition: "background 0.3s, box-shadow 0.3s",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.25)" : "none",
      }}>
        <div className="container flex items-center justify-between gap-6" style={{ height: 68 }}>

          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
            <IIALogo variant="light" size="md" />
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="nav-link-item"
                style={{ fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.01em" }}>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {/* Global dropdown */}
            <div id="global-dropdown" style={{ position: "relative" }}>
              <button
                onClick={(e) => { e.stopPropagation(); setGlobalOpen(!globalOpen); }}
                style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
                  cursor: "pointer", color: "rgba(255,255,255,0.65)", fontSize: "0.8125rem", fontWeight: 500,
                  padding: "6px 10px", borderRadius: 8, transition: "color 0.15s, background 0.15s" }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.65)"; el.style.background = "transparent"; }}>
                <Globe size={13} strokeWidth={2} />
                Global
                <ChevronDown size={12} strokeWidth={2.5}
                  style={{ transition: "transform 0.2s", transform: globalOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>

              {globalOpen && (
                <div style={{
                  position: "absolute", right: 0, top: "calc(100% + 8px)",
                  background: "var(--navy-mid)", border: "1px solid rgba(91,191,62,0.2)",
                  borderRadius: 14, minWidth: 260, overflow: "hidden",
                  boxShadow: "0 16px 48px rgba(0,0,0,0.35)",
                }}>
                  {externalLinks.map((l) => (
                    <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                      onClick={() => setGlobalOpen(false)}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "13px 16px",
                        color: "rgba(255,255,255,0.7)", fontSize: "0.8125rem", fontWeight: 500,
                        transition: "background 0.15s, color 0.15s", textDecoration: "none" }}
                      onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "rgba(91,191,62,0.08)"; el.style.color = "white"; }}
                      onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "transparent"; el.style.color = "rgba(255,255,255,0.7)"; }}>
                      <l.icon size={14} style={{ color: "var(--green)", flexShrink: 0 }} />
                      {l.label}
                      <ChevronRight size={12} style={{ marginLeft: "auto", opacity: 0.4 }} />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <Link href="/signin" className="btn btn-md btn-green">
              <LogIn size={14} strokeWidth={2.5} /> Sign In
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" className="lg:hidden"
            style={{ background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.25)",
              borderRadius: 8, padding: 8, cursor: "pointer", color: "white" }}>
            {mobileOpen ? <X size={18} strokeWidth={2.5} /> : <Menu size={18} strokeWidth={2.5} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div style={{ borderTop: "1px solid rgba(91,191,62,0.12)", background: "var(--navy-mid)" }}>
            <div className="container" style={{ paddingTop: 12, paddingBottom: 12 }}>
              {navItems.map((item) => (
                <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)}
                  style={{ display: "block", padding: "12px 14px", borderRadius: 10,
                    color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600,
                    textDecoration: "none" }}>
                  {item.label}
                </Link>
              ))}
              <hr style={{ border: "none", borderTop: "1px solid rgba(91,191,62,0.12)", margin: "8px 0" }} />
              {externalLinks.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                    color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem", textDecoration: "none" }}>
                  <l.icon size={13} style={{ color: "var(--green)" }} /> {l.label}
                </a>
              ))}
              <div style={{ padding: "12px 0 8px" }}>
                <Link href="/signin" className="btn btn-md btn-green"
                  style={{ width: "100%", justifyContent: "center" }}
                  onClick={() => setMobileOpen(false)}>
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
