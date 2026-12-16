"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Globe, ExternalLink, LogIn, ChevronRight, UserPlus, Star, RefreshCw, FileText, Shield, BookOpen, Award, Zap, Users } from "lucide-react";
import IIALogo from "@/components/IIALogo";

/* â”€â”€ Membership dropdown â”€â”€ */
const membershipDropdown = [
  { label: "Join IIA Ghana",        href: "/membership#join",     icon: UserPlus,  desc: "Apply for membership" },
  { label: "Member Benefits",       href: "/membership#benefits", icon: Star,      desc: "What you get as a member" },
  { label: "Renew Your Membership", href: "/membership#renew",    icon: RefreshCw, desc: "Renew your subscription" },
];

/* â”€â”€ Standards dropdown â”€â”€ */
const standardsDropdown = [
  { label: "Global Internal Audit Standards",  href: "/standards",           icon: FileText,  desc: "GIAS 2024 â€” 5 Domains, 15 Principles" },
  { label: "IPPFÂ® Framework",                  href: "/standards#ippf",      icon: BookOpen,  desc: "International Professional Practices Framework" },
  { label: "Code of Ethics",                   href: "/standards#ethics",    icon: Shield,    desc: "Mandatory for all IIA members" },
  { label: "Topical Requirements",             href: "/standards#topical",   icon: FileText,  desc: "Mandatory guidance for specific risk areas" },
];

/* â”€â”€ Certifications dropdown â”€â”€ */
const certificationsDropdown = [
  { label: "CIAÂ® â€” Certified Internal Auditor",  href: "/certifications",                      icon: Award,       desc: "The only globally recognised internal audit certification", external: false },
  { label: "IAPâ„¢ â€” Internal Audit Practitioner", href: "/certifications",                      icon: BookOpen,    desc: "Entry-level certification for new and student auditors",   external: false },
  { label: "CRMAÂ® â€” Risk Management Assurance",  href: "/certifications",                      icon: Shield,      desc: "Specialisation in risk management assurance",              external: false },
  { label: "Apply via IIA Global CCMS",          href: "https://www.theiia.org/en/certifications/access-ccms",   icon: ExternalLink,desc: "Create an account and apply for your certification",        external: true  },
];

const navItems = [
  { label: "Learning",       href: "/learning"       },
  { label: "Events",         href: "/events"         },
  { label: "Resources",      href: "/resources"      },
  { label: "About Us",       href: "/about"          },
];

const externalLinks = [
  { label: "Visit IIA Global Website",  href: "https://www.theiia.org",                                icon: Globe },
  { label: "Internal Audit Foundation", href: "https://www.theiia.org/en/internal-audit-foundation/", icon: ExternalLink },
  { label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org",                   icon: ExternalLink },
];

export default function Navbar() {
  const [scrolled,         setScrolled]         = useState(false);
  const [mobileOpen,       setMobileOpen]       = useState(false);
  const [globalOpen,       setGlobalOpen]       = useState(false);
  const [membershipOpen,   setMembershipOpen]   = useState(false);
  const [standardsOpen,    setStandardsOpen]    = useState(false);
  const [certsOpen,        setCertsOpen]        = useState(false);
  const [mobileMembership, setMobileMembership] = useState(false);
  const [mobileStandards,  setMobileStandards]  = useState(false);
  const [mobileCerts,      setMobileCerts]      = useState(false);

  const membershipRef = useRef<HTMLDivElement>(null);
  const standardsRef  = useRef<HTMLDivElement>(null);
  const certsRef      = useRef<HTMLDivElement>(null);
  const globalRef     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* Close dropdowns on outside click */
  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (membershipRef.current && !membershipRef.current.contains(e.target as Node)) setMembershipOpen(false);
      if (standardsRef.current  && !standardsRef.current.contains(e.target as Node))  setStandardsOpen(false);
      if (certsRef.current      && !certsRef.current.contains(e.target as Node))       setCertsOpen(false);
      if (globalRef.current     && !globalRef.current.contains(e.target as Node))     setGlobalOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const dropdownStyle: React.CSSProperties = {
    position: "absolute", top: "calc(100% + 10px)", left: 0,
    background: "var(--navy-mid)",
    border: "1px solid rgba(91,191,62,0.2)",
    borderRadius: 16, overflow: "hidden",
    boxShadow: "0 16px 48px rgba(0,0,0,0.4)",
    minWidth: 300, zIndex: 100,
  };

  const dropdownBtnStyle = (open: boolean): React.CSSProperties => ({
    display: "flex", alignItems: "center", gap: 5,
    background: "none", border: "none", cursor: "pointer",
    color: open ? "white" : "rgba(255,255,255,0.75)",
    fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.01em",
    padding: "6px 12px", borderRadius: 8,
    transition: "color 0.15s, background 0.15s",
    backgroundColor: open ? "rgba(255,255,255,0.08)" : "transparent",
  });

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

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">

            {/* â”€â”€ Membership dropdown â”€â”€ */}
            <div ref={membershipRef} style={{ position: "relative" }}>
              <button
                onClick={() => { setMembershipOpen(!membershipOpen); setStandardsOpen(false); }}
                style={dropdownBtnStyle(membershipOpen)}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!membershipOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.75)"; el.style.background = "transparent"; } }}
              >
                Membership
                <ChevronDown size={13} strokeWidth={2.5}
                  style={{ transition: "transform 0.2s", transform: membershipOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>

              {membershipOpen && (
                <div style={dropdownStyle}>
                  <div style={{ padding: "12px 16px 10px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem",
                      fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Membership</div>
                  </div>
                  {membershipDropdown.map(({ label, href, icon: Icon, desc }) => (
                    <Link key={label} href={href} onClick={() => setMembershipOpen(false)}
                      style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px",
                        textDecoration: "none", transition: "background 0.15s" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(91,191,62,0.08)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
                      <div style={{ width: 34, height: 34, borderRadius: 9, background: "rgba(91,191,62,0.12)",
                        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Icon size={16} strokeWidth={2} style={{ color: "var(--green-mid)" }} />
                      </div>
                      <div>
                        <div style={{ color: "white", fontSize: "0.875rem", fontWeight: 600 }}>{label}</div>
                        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem", marginTop: 1 }}>{desc}</div>
                      </div>
                      <ChevronRight size={13} style={{ marginLeft: "auto", color: "rgba(255,255,255,0.3)" }} />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* â”€â”€ Standards dropdown â”€â”€ */}
            <div ref={standardsRef} style={{ position: "relative" }}>
              <button
                onClick={() => { setStandardsOpen(!standardsOpen); setMembershipOpen(false); }}
                style={dropdownBtnStyle(standardsOpen)}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!standardsOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.75)"; el.style.background = "transparent"; } }}
              >
                Standards
                <ChevronDown size={13} strokeWidth={2.5}
                  style={{ transition: "transform 0.2s", transform: standardsOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>

              {standardsOpen && (
                <div style={dropdownStyle}>
                  <div style={{ padding: "12px 16px 10px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem",
                      fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Standards</div>
                  </div>
                  {standardsDropdown.map(({ label, href, icon: Icon, desc }) => (
                    <Link key={label} href={href} onClick={() => setStandardsOpen(false)}
                      style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px",
                        textDecoration: "none", transition: "background 0.15s" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(91,191,62,0.08)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
                      <div style={{ width: 34, height: 34, borderRadius: 9, background: "rgba(91,191,62,0.12)",
                        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Icon size={16} strokeWidth={2} style={{ color: "var(--green-mid)" }} />
                      </div>
                      <div>
                        <div style={{ color: "white", fontSize: "0.875rem", fontWeight: 600 }}>{label}</div>
                        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem", marginTop: 1 }}>{desc}</div>
                      </div>
                      <ChevronRight size={13} style={{ marginLeft: "auto", color: "rgba(255,255,255,0.3)" }} />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* â”€â”€ Certifications dropdown â”€â”€ */}
            <div ref={certsRef} style={{ position: "relative" }}>
              <button
                onClick={() => { setCertsOpen(!certsOpen); setMembershipOpen(false); setStandardsOpen(false); }}
                style={dropdownBtnStyle(certsOpen)}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!certsOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.75)"; el.style.background = "transparent"; } }}
              >
                Certifications
                <ChevronDown size={13} strokeWidth={2.5}
                  style={{ transition: "transform 0.2s", transform: certsOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>

              {certsOpen && (
                <div style={dropdownStyle}>
                  <div style={{ padding: "12px 16px 10px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem",
                      fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Certifications</div>
                  </div>
                  {certificationsDropdown.map(({ label, href, icon: Icon, desc, external }) => (
                    external ? (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                        onClick={() => setCertsOpen(false)}
                        style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px",
                          textDecoration: "none", transition: "background 0.15s",
                          borderTop: "1px solid rgba(255,255,255,0.06)" }}
                        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(91,191,62,0.08)"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
                        <div style={{ width: 34, height: 34, borderRadius: 9, background: "rgba(91,191,62,0.12)",
                          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Icon size={16} strokeWidth={2} style={{ color: "var(--green-mid)" }} />
                        </div>
                        <div>
                          <div style={{ color: "var(--green-mid)", fontSize: "0.875rem", fontWeight: 600 }}>{label}</div>
                          <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem", marginTop: 1 }}>{desc}</div>
                        </div>
                        <ChevronRight size={13} style={{ marginLeft: "auto", color: "rgba(255,255,255,0.3)" }} />
                      </a>
                    ) : (
                      <Link key={label} href={href} onClick={() => setCertsOpen(false)}
                        style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px",
                          textDecoration: "none", transition: "background 0.15s" }}
                        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(91,191,62,0.08)"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
                        <div style={{ width: 34, height: 34, borderRadius: 9, background: "rgba(91,191,62,0.12)",
                          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Icon size={16} strokeWidth={2} style={{ color: "var(--green-mid)" }} />
                        </div>
                        <div>
                          <div style={{ color: "white", fontSize: "0.875rem", fontWeight: 600 }}>{label}</div>
                          <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem", marginTop: 1 }}>{desc}</div>
                        </div>
                        <ChevronRight size={13} style={{ marginLeft: "auto", color: "rgba(255,255,255,0.3)" }} />
                      </Link>
                    )
                  ))}
                </div>
              )}
            </div>

            {/* â”€â”€ Other nav links â”€â”€ */}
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
            <div ref={globalRef} style={{ position: "relative" }}>
              <button
                onClick={() => setGlobalOpen(!globalOpen)}
                style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
                  cursor: "pointer", color: "rgba(255,255,255,0.65)", fontSize: "0.8125rem", fontWeight: 500,
                  padding: "6px 10px", borderRadius: 8, transition: "color 0.15s, background 0.15s" }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!globalOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.65)"; el.style.background = "transparent"; } }}
              >
                <Globe size={13} strokeWidth={2} />
                Global
                <ChevronDown size={12} strokeWidth={2.5}
                  style={{ transition: "transform 0.2s", transform: globalOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>

              {globalOpen && (
                <div style={{ ...dropdownStyle, left: "auto", right: 0, minWidth: 280 }}>
                  <div style={{ padding: "12px 16px 10px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem",
                      fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Global Links</div>
                  </div>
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

        {/* â”€â”€ Mobile drawer â”€â”€ */}
        {mobileOpen && (
          <div style={{ borderTop: "1px solid rgba(91,191,62,0.12)", background: "var(--navy-mid)" }}>
            <div className="container" style={{ paddingTop: 12, paddingBottom: 12 }}>

              {/* Membership accordion */}
              <button onClick={() => setMobileMembership(!mobileMembership)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", padding: "12px 14px", borderRadius: 10, background: "none", border: "none",
                  color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" }}>
                Membership
                <ChevronDown size={15} strokeWidth={2.5}
                  style={{ transition: "transform 0.2s", transform: mobileMembership ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {mobileMembership && (
                <div style={{ marginLeft: 14, marginBottom: 4 }}>
                  {membershipDropdown.map(({ label, href, icon: Icon }) => (
                    <Link key={label} href={href}
                      onClick={() => { setMobileOpen(false); setMobileMembership(false); }}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                        borderRadius: 8, color: "rgba(255,255,255,0.65)", fontSize: "0.875rem",
                        textDecoration: "none" }}>
                      <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} />
                      {label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Standards accordion */}
              <button onClick={() => setMobileStandards(!mobileStandards)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", padding: "12px 14px", borderRadius: 10, background: "none", border: "none",
                  color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" }}>
                Standards
                <ChevronDown size={15} strokeWidth={2.5}
                  style={{ transition: "transform 0.2s", transform: mobileStandards ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {mobileStandards && (
                <div style={{ marginLeft: 14, marginBottom: 4 }}>
                  {standardsDropdown.map(({ label, href, icon: Icon }) => (
                    <Link key={label} href={href}
                      onClick={() => { setMobileOpen(false); setMobileStandards(false); }}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                        borderRadius: 8, color: "rgba(255,255,255,0.65)", fontSize: "0.875rem",
                        textDecoration: "none" }}>
                      <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} />
                      {label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Certifications accordion */}
              <button onClick={() => setMobileCerts(!mobileCerts)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", padding: "12px 14px", borderRadius: 10, background: "none", border: "none",
                  color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" }}>
                Certifications
                <ChevronDown size={15} strokeWidth={2.5}
                  style={{ transition: "transform 0.2s", transform: mobileCerts ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {mobileCerts && (
                <div style={{ marginLeft: 14, marginBottom: 4 }}>
                  {certificationsDropdown.map(({ label, href, icon: Icon, external }) => (
                    external ? (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                        onClick={() => { setMobileOpen(false); setMobileCerts(false); }}
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                          borderRadius: 8, color: "var(--green-mid)", fontSize: "0.875rem",
                          textDecoration: "none" }}>
                        <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} />
                        {label}
                      </a>
                    ) : (
                      <Link key={label} href={href}
                        onClick={() => { setMobileOpen(false); setMobileCerts(false); }}
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                          borderRadius: 8, color: "rgba(255,255,255,0.65)", fontSize: "0.875rem",
                          textDecoration: "none" }}>
                        <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} />
                        {label}
                      </Link>
                    )
                  ))}
                </div>
              )}

              {/* Other nav links */}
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

