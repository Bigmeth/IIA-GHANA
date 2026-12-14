"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Globe, ExternalLink, LogIn, ChevronRight } from "lucide-react";

const navItems = [
  { label: "IIA Ghana",      href: "/" },
  { label: "Membership",     href: "/membership" },
  { label: "Standards",      href: "/standards" },
  { label: "Certifications", href: "/certifications" },
  { label: "Learning",       href: "/learning" },
  { label: "Resources",      href: "/resources" },
  { label: "About Us",       href: "/about" },
];

const externalLinks = [
  { label: "IIA Global Website",        href: "https://www.theiia.org",                  icon: Globe },
  { label: "Internal Audit Foundation", href: "https://www.internalauditfoundation.org", icon: ExternalLink },
  { label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org",      icon: ExternalLink },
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

  return (
    <div className="sticky top-0 z-50">
      {/* ── Thin green top strip ── */}
      <div style={{ background: "var(--green)", height: 3 }} />

      {/* ── Main navbar — deep navy ── */}
      <nav style={{
        background: scrolled ? "rgba(13,43,110,0.97)" : "var(--navy)",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: "1px solid rgba(91,191,62,0.15)",
        transition: "background 0.3s, box-shadow 0.3s",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.25)" : "none",
      }}>
        <div className="container flex items-center justify-between gap-6" style={{ height: 68 }}>

          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", flexShrink: 0 }}>
            {/* Logo mark — matches IIA globe style */}
            <div style={{
              width: 42, height: 42, borderRadius: 10, flexShrink: 0,
              background: "linear-gradient(135deg, var(--green-dark) 0%, var(--green-mid) 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 12px rgba(91,191,62,0.4)",
              border: "2px solid rgba(255,255,255,0.15)",
            }}>
              <span style={{ color: "white", fontWeight: 900, fontSize: "0.7rem", letterSpacing: "0.03em" }}>IIA</span>
            </div>
            <div>
              <div style={{ color: "white", fontWeight: 800, fontSize: "1rem", lineHeight: 1.1, letterSpacing: "-0.01em" }}>
                The Institute of
              </div>
              <div style={{ color: "var(--green)", fontWeight: 700, fontSize: "0.9rem", lineHeight: 1.1 }}>
                Internal Auditors
              </div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 1 }}>
                Ghana
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
            {navItems.slice(1).map((item) => (
              <Link key={item.label} href={item.href} className="nav-link-item"
                style={{ fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.01em" }}>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {/* Global dropdown */}
            <div style={{ position: "relative" }}>
              <button onClick={() => setGlobalOpen(!globalOpen)}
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
                  borderRadius: 14, minWidth: 240, overflow: "hidden",
                  boxShadow: "0 16px 48px rgba(0,0,0,0.35)",
                }}>
                  {externalLinks.map((l) => (
                    <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                      onClick={() => setGlobalOpen(false)}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px",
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
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu" className="lg:hidden"
            style={{ background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.25)",
              borderRadius: 8, padding: 8, cursor: "pointer", color: "white" }}>
            {mobileOpen ? <X size={18} strokeWidth={2.5} /> : <Menu size={18} strokeWidth={2.5} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div style={{ borderTop: "1px solid rgba(91,191,62,0.12)", background: "var(--navy-mid)" }}>
            <div className="container py-4 space-y-1">
              {navItems.slice(1).map((item) => (
                <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)}
                  style={{ display: "block", padding: "11px 14px", borderRadius: 10,
                    color: "rgba(255,255,255,0.78)", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none" }}>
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
              <div style={{ padding: "8px 0 4px" }}>
                <Link href="/signin" className="btn btn-md btn-green" style={{ width: "100%", justifyContent: "center" }}>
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
