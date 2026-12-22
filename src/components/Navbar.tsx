"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Globe, ExternalLink, LogIn, ChevronRight, UserPlus, Star, RefreshCw, FileText, Shield, BookOpen, Award, Calendar, GraduationCap, LayoutDashboard } from "lucide-react";
import IIALogo from "@/components/IIALogo";
import { supabase } from "@/lib/supabase";

/* ── Membership dropdown ── */
const membershipDropdown = [
  { label: "Join IIA Ghana",        href: "/membership#join",     icon: UserPlus,  desc: "Apply for membership" },
  { label: "Member Benefits",       href: "/membership#benefits", icon: Star,      desc: "What you get as a member" },
  { label: "Renew Your Membership", href: "/membership#renew",    icon: RefreshCw, desc: "Renew your subscription" },
];

/* ── Standards dropdown ── */
const standardsDropdown = [
  { label: "Global Internal Audit Standards", href: "/standards",         icon: FileText, desc: "GIAS 2024 — 5 Domains, 15 Principles",           external: false },
  { label: "IPPF® Framework",                 href: "/standards#ippf",    icon: BookOpen, desc: "International Professional Practices Framework",  external: false },
  { label: "Code of Ethics",                  href: "/standards#ethics",  icon: Shield,   desc: "Mandatory for all IIA members",                   external: false },
  { label: "Topical Requirements",            href: "/standards#topical", icon: FileText, desc: "Mandatory guidance for specific risk areas",      external: false },
];

/* ── Certifications dropdown ── */
const certificationsDropdown = [
  { label: "CIA® — Certified Internal Auditor",  href: "/certifications",                                       icon: Award,       desc: "The only globally recognised internal audit certification", external: false },
  { label: "IAP™ — Internal Audit Practitioner", href: "/certifications",                                       icon: BookOpen,    desc: "Entry-level certification for new and student auditors",   external: false },
  { label: "CRMA® — Risk Management Assurance",  href: "/certifications",                                       icon: Shield,      desc: "Specialisation in risk management assurance",              external: false },
  { label: "Apply via IIA Global CCMS",          href: "https://www.theiia.org/en/certifications/access-ccms", icon: ExternalLink,desc: "Create an account and apply for your certification",        external: true  },
];

/* ── Learning dropdown ── */
const learningDropdown = [
  { label: "CPE Programmes",       href: "/learning",                                                                    icon: GraduationCap, desc: "Workshops, seminars and professional training",    external: false },
  { label: "CIA Exam Preparation", href: "/learning#cia-prep",                                                           icon: Award,         desc: "CIA Part 1 & 2 preparation by IIA Ghana",          external: false },
  { label: "Events & Training",    href: "/events",                                                                      icon: Calendar,      desc: "Upcoming conferences and training events",          external: false },
  { label: "IIA Global Learning",  href: "https://www.theiia.org/en/learning/",                                          icon: ExternalLink,  desc: "Online courses, on-demand and global conferences",   external: true  },
  { label: "CPE Requirements",     href: "https://www.theiia.org/en/learning/continuing-professional-education-cpe/",    icon: ExternalLink,  desc: "CIA & CRMA renewal CPE requirements",               external: true  },
];

/* ── Events dropdown ── */
const eventsDropdown = [
  { label: "All Events",              href: "/events",                                             icon: Calendar,    desc: "Conferences, forums and training events",           external: false },
  { label: "Past Events",             href: "/events#past",                                        icon: Calendar,    desc: "Completed IIA Ghana events and highlights",         external: false },
  { label: "IIA Global Events",       href: "https://www.theiia.org/en/learning/conferences/",    icon: ExternalLink,desc: "Global conferences and virtual events",              external: true  },
];

/* ── Resources dropdown ── */
const resourcesDropdown = [
  { label: "Resource Library",        href: "/resources",                                          icon: BookOpen,    desc: "Browse by topic — audit practice, risk, technology", external: false },
  { label: "IIA Ghana Newsletters",   href: "/resources#newsletters",                              icon: FileText,    desc: "Download editions 7–10 of the IIA Ghana Newsletter", external: false },
  { label: "IIA Bookstore",           href: "/resources#bookstore",                                icon: BookOpen,    desc: "Books, standards publications and study materials",  external: false },
  { label: "IIA Global Resources",    href: "https://www.theiia.org/en/resources/",               icon: ExternalLink,desc: "Full IIA Global resource library",                   external: true  },
];

const navItems = [
  { label: "About Us", href: "/about" },
];

const externalLinks = [
  { label: "Visit IIA Global Website",  href: "https://www.theiia.org",                                icon: Globe        },
  { label: "Internal Audit Foundation", href: "https://www.theiia.org/en/internal-audit-foundation/", icon: ExternalLink },
  { label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org",                   icon: ExternalLink },
];

/* ── Reusable dropdown item renderer ── */
function DropdownItem({
  label, href, icon: Icon, desc, external,
  onClose,
}: {
  label: string; href: string; icon: React.ElementType;
  desc: string; external: boolean; onClose: () => void;
}) {
  const inner = (
    <>
      <div style={{ width: 34, height: 34, borderRadius: 9, background: "rgba(91,191,62,0.12)",
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon size={16} strokeWidth={2} style={{ color: "var(--green-mid)" }} />
      </div>
      <div>
        <div style={{ color: external ? "var(--green-mid)" : "white",
          fontSize: "0.875rem", fontWeight: 600 }}>{label}</div>
        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem", marginTop: 1 }}>{desc}</div>
      </div>
      <ChevronRight size={13} style={{ marginLeft: "auto", color: "rgba(255,255,255,0.3)" }} />
    </>
  );

  const baseStyle: React.CSSProperties = {
    display: "flex", alignItems: "center", gap: 12, padding: "13px 16px",
    textDecoration: "none", transition: "background 0.15s",
    borderTop: external ? "1px solid rgba(255,255,255,0.06)" : "none",
  };

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClose}
        style={baseStyle}
        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(91,191,62,0.08)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClose} style={baseStyle}
      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(91,191,62,0.08)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
      {inner}
    </Link>
  );
}

export default function Navbar() {
  const [scrolled,         setScrolled]         = useState(false);
  const [mobileOpen,       setMobileOpen]       = useState(false);
  const [globalOpen,       setGlobalOpen]       = useState(false);
  const [membershipOpen,   setMembershipOpen]   = useState(false);
  const [standardsOpen,    setStandardsOpen]    = useState(false);
  const [certsOpen,        setCertsOpen]        = useState(false);
  const [learningOpen,     setLearningOpen]     = useState(false);
  const [eventsOpen,       setEventsOpen]       = useState(false);
  const [resourcesOpen,    setResourcesOpen]    = useState(false);
  const [mobileMembership, setMobileMembership] = useState(false);
  const [mobileStandards,  setMobileStandards]  = useState(false);
  const [mobileCerts,      setMobileCerts]      = useState(false);
  const [mobileLearning,   setMobileLearning]   = useState(false);
  const [mobileEvents,     setMobileEvents]     = useState(false);
  const [mobileResources,  setMobileResources]  = useState(false);
  const [isLoggedIn,       setIsLoggedIn]       = useState(false);
  const [memberName,       setMemberName]       = useState("");

  const membershipRef = useRef<HTMLDivElement>(null);
  const standardsRef  = useRef<HTMLDivElement>(null);
  const certsRef      = useRef<HTMLDivElement>(null);
  const learningRef   = useRef<HTMLDivElement>(null);
  const eventsRef     = useRef<HTMLDivElement>(null);
  const resourcesRef  = useRef<HTMLDivElement>(null);
  const globalRef     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        const meta = session.user.user_metadata;
        // Only show My Portal for members, not staff
        if (meta?.role === "member") {
          setIsLoggedIn(true);
          setMemberName(meta?.first_name || "");
        }
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      if (session) {
        const meta = session.user.user_metadata;
        if (meta?.role === "member") {
          setIsLoggedIn(true);
          setMemberName(meta?.first_name || "");
        } else {
          setIsLoggedIn(false);
          setMemberName("");
        }
      } else {
        setIsLoggedIn(false);
        setMemberName("");
      }
    });

    return () => {
      window.removeEventListener("scroll", fn);
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (membershipRef.current && !membershipRef.current.contains(e.target as Node)) setMembershipOpen(false);
      if (standardsRef.current  && !standardsRef.current.contains(e.target as Node))  setStandardsOpen(false);
      if (certsRef.current      && !certsRef.current.contains(e.target as Node))       setCertsOpen(false);
      if (learningRef.current   && !learningRef.current.contains(e.target as Node))    setLearningOpen(false);
      if (eventsRef.current     && !eventsRef.current.contains(e.target as Node))      setEventsOpen(false);
      if (resourcesRef.current  && !resourcesRef.current.contains(e.target as Node))   setResourcesOpen(false);
      if (globalRef.current     && !globalRef.current.contains(e.target as Node))      setGlobalOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const closeAll = () => {
    setMembershipOpen(false); setStandardsOpen(false);
    setCertsOpen(false); setLearningOpen(false);
    setEventsOpen(false); setResourcesOpen(false);
  };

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

  const dropdownHeader = (label: string) => (
    <div style={{ padding: "12px 16px 10px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem",
        fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>{label}</div>
    </div>
  );

  return (
    <div className="sticky top-0 z-50">
      <div style={{ background: "var(--green)", height: 3 }} />

      <nav style={{
        background: scrolled ? "rgba(13,43,110,0.97)" : "var(--navy)",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: "1px solid rgba(91,191,62,0.15)",
        transition: "background 0.3s, box-shadow 0.3s",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.25)" : "none",
      }}>
        <div className="container flex items-center justify-between gap-6" style={{ height: 68 }}>

          <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
            <IIALogo variant="light" size="md" />
          </Link>

          {/* ── Desktop nav ── */}
          <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">

            {/* Membership */}
            <div ref={membershipRef} style={{ position: "relative" }}>
              <button onClick={() => { setMembershipOpen(!membershipOpen); setStandardsOpen(false); setCertsOpen(false); setLearningOpen(false); }}
                style={dropdownBtnStyle(membershipOpen)}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!membershipOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.75)"; el.style.background = "transparent"; } }}>
                Membership
                <ChevronDown size={13} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: membershipOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {membershipOpen && (
                <div style={dropdownStyle}>
                  {dropdownHeader("Membership")}
                  {membershipDropdown.map(d => <DropdownItem key={d.label} {...d} external={false} onClose={() => setMembershipOpen(false)} />)}
                </div>
              )}
            </div>

            {/* Standards */}
            <div ref={standardsRef} style={{ position: "relative" }}>
              <button onClick={() => { setStandardsOpen(!standardsOpen); setMembershipOpen(false); setCertsOpen(false); setLearningOpen(false); }}
                style={dropdownBtnStyle(standardsOpen)}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!standardsOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.75)"; el.style.background = "transparent"; } }}>
                Standards
                <ChevronDown size={13} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: standardsOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {standardsOpen && (
                <div style={dropdownStyle}>
                  {dropdownHeader("Standards")}
                  {standardsDropdown.map(d => <DropdownItem key={d.label} {...d} onClose={() => setStandardsOpen(false)} />)}
                </div>
              )}
            </div>

            {/* Certifications */}
            <div ref={certsRef} style={{ position: "relative" }}>
              <button onClick={() => { setCertsOpen(!certsOpen); setMembershipOpen(false); setStandardsOpen(false); setLearningOpen(false); }}
                style={dropdownBtnStyle(certsOpen)}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!certsOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.75)"; el.style.background = "transparent"; } }}>
                Certifications
                <ChevronDown size={13} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: certsOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {certsOpen && (
                <div style={dropdownStyle}>
                  {dropdownHeader("Certifications")}
                  {certificationsDropdown.map(d => <DropdownItem key={d.label} {...d} onClose={() => setCertsOpen(false)} />)}
                </div>
              )}
            </div>

            {/* Learning */}
            <div ref={learningRef} style={{ position: "relative" }}>
              <button onClick={() => { setLearningOpen(!learningOpen); setMembershipOpen(false); setStandardsOpen(false); setCertsOpen(false); setEventsOpen(false); setResourcesOpen(false); }}
                style={dropdownBtnStyle(learningOpen)}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!learningOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.75)"; el.style.background = "transparent"; } }}>
                Learning
                <ChevronDown size={13} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: learningOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {learningOpen && (
                <div style={dropdownStyle}>
                  {dropdownHeader("Learning & CPE")}
                  {learningDropdown.map(d => <DropdownItem key={d.label} {...d} onClose={() => setLearningOpen(false)} />)}
                </div>
              )}
            </div>

            {/* Events */}
            <div ref={eventsRef} style={{ position: "relative" }}>
              <button onClick={() => { setEventsOpen(!eventsOpen); setMembershipOpen(false); setStandardsOpen(false); setCertsOpen(false); setLearningOpen(false); setResourcesOpen(false); }}
                style={dropdownBtnStyle(eventsOpen)}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!eventsOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.75)"; el.style.background = "transparent"; } }}>
                Events
                <ChevronDown size={13} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: eventsOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {eventsOpen && (
                <div style={dropdownStyle}>
                  {dropdownHeader("Events & Training")}
                  {eventsDropdown.map(d => <DropdownItem key={d.label} {...d} onClose={() => setEventsOpen(false)} />)}
                </div>
              )}
            </div>

            {/* Resources */}
            <div ref={resourcesRef} style={{ position: "relative" }}>
              <button onClick={() => { setResourcesOpen(!resourcesOpen); setMembershipOpen(false); setStandardsOpen(false); setCertsOpen(false); setLearningOpen(false); setEventsOpen(false); }}
                style={dropdownBtnStyle(resourcesOpen)}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!resourcesOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.75)"; el.style.background = "transparent"; } }}>
                Resources
                <ChevronDown size={13} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: resourcesOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {resourcesOpen && (
                <div style={dropdownStyle}>
                  {dropdownHeader("Resources")}
                  {resourcesDropdown.map(d => <DropdownItem key={d.label} {...d} onClose={() => setResourcesOpen(false)} />)}
                </div>
              )}
            </div>

            {/* Other nav links */}
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="nav-link-item"
                style={{ fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.01em" }}>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <div ref={globalRef} style={{ position: "relative" }}>
              <button onClick={() => setGlobalOpen(!globalOpen)}
                style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
                  cursor: "pointer", color: "rgba(255,255,255,0.65)", fontSize: "0.8125rem", fontWeight: 500,
                  padding: "6px 10px", borderRadius: 8, transition: "color 0.15s, background 0.15s" }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.color = "white"; el.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!globalOpen) { const el = e.currentTarget; el.style.color = "rgba(255,255,255,0.65)"; el.style.background = "transparent"; } }}>
                <Globe size={13} strokeWidth={2} /> Global
                <ChevronDown size={12} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: globalOpen ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {globalOpen && (
                <div style={{ ...dropdownStyle, left: "auto", right: 0, minWidth: 280 }}>
                  {dropdownHeader("Global Links")}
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
            {isLoggedIn ? (
              <Link href="/portal" className="btn btn-md btn-green">
                <LayoutDashboard size={14} strokeWidth={2.5} />
                {memberName ? memberName : "My Portal"}
              </Link>
            ) : (
              <Link href="/signin" className="btn btn-md btn-green">
                <LogIn size={14} strokeWidth={2.5} /> Sign In
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" className="lg:hidden"
            style={{ background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.25)",
              borderRadius: 8, padding: 8, cursor: "pointer", color: "white" }}>
            {mobileOpen ? <X size={18} strokeWidth={2.5} /> : <Menu size={18} strokeWidth={2.5} />}
          </button>
        </div>

        {/* ── Mobile drawer ── */}
        {mobileOpen && (
          <div style={{ borderTop: "1px solid rgba(91,191,62,0.12)", background: "var(--navy-mid)" }}>
            <div className="container" style={{ paddingTop: 12, paddingBottom: 12 }}>

              {/* Membership */}
              <button onClick={() => setMobileMembership(!mobileMembership)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", padding: "12px 14px", borderRadius: 10, background: "none", border: "none",
                  color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" }}>
                Membership
                <ChevronDown size={15} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: mobileMembership ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {mobileMembership && (
                <div style={{ marginLeft: 14, marginBottom: 4 }}>
                  {membershipDropdown.map(({ label, href, icon: Icon }) => (
                    <Link key={label} href={href} onClick={() => { setMobileOpen(false); setMobileMembership(false); }}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                        borderRadius: 8, color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", textDecoration: "none" }}>
                      <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} /> {label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Standards */}
              <button onClick={() => setMobileStandards(!mobileStandards)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", padding: "12px 14px", borderRadius: 10, background: "none", border: "none",
                  color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" }}>
                Standards
                <ChevronDown size={15} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: mobileStandards ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {mobileStandards && (
                <div style={{ marginLeft: 14, marginBottom: 4 }}>
                  {standardsDropdown.map(({ label, href, icon: Icon }) => (
                    <Link key={label} href={href} onClick={() => { setMobileOpen(false); setMobileStandards(false); }}
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                        borderRadius: 8, color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", textDecoration: "none" }}>
                      <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} /> {label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Certifications */}
              <button onClick={() => setMobileCerts(!mobileCerts)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", padding: "12px 14px", borderRadius: 10, background: "none", border: "none",
                  color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" }}>
                Certifications
                <ChevronDown size={15} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: mobileCerts ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {mobileCerts && (
                <div style={{ marginLeft: 14, marginBottom: 4 }}>
                  {certificationsDropdown.map(({ label, href, icon: Icon, external }) => (
                    external ? (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                        onClick={() => { setMobileOpen(false); setMobileCerts(false); }}
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                          borderRadius: 8, color: "var(--green-mid)", fontSize: "0.875rem", textDecoration: "none" }}>
                        <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} /> {label}
                      </a>
                    ) : (
                      <Link key={label} href={href} onClick={() => { setMobileOpen(false); setMobileCerts(false); }}
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                          borderRadius: 8, color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", textDecoration: "none" }}>
                        <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} /> {label}
                      </Link>
                    )
                  ))}
                </div>
              )}

              {/* Learning */}
              <button onClick={() => setMobileLearning(!mobileLearning)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", padding: "12px 14px", borderRadius: 10, background: "none", border: "none",
                  color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" }}>
                Learning
                <ChevronDown size={15} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: mobileLearning ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {mobileLearning && (
                <div style={{ marginLeft: 14, marginBottom: 4 }}>
                  {learningDropdown.map(({ label, href, icon: Icon, external }) => (
                    external ? (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                        onClick={() => { setMobileOpen(false); setMobileLearning(false); }}
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                          borderRadius: 8, color: "var(--green-mid)", fontSize: "0.875rem", textDecoration: "none" }}>
                        <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} /> {label}
                      </a>
                    ) : (
                      <Link key={label} href={href} onClick={() => { setMobileOpen(false); setMobileLearning(false); }}
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                          borderRadius: 8, color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", textDecoration: "none" }}>
                        <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} /> {label}
                      </Link>
                    )
                  ))}
                </div>
              )}

              {/* Events */}
              <button onClick={() => setMobileEvents(!mobileEvents)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", padding: "12px 14px", borderRadius: 10, background: "none", border: "none",
                  color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" }}>
                Events
                <ChevronDown size={15} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: mobileEvents ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {mobileEvents && (
                <div style={{ marginLeft: 14, marginBottom: 4 }}>
                  {eventsDropdown.map(({ label, href, icon: Icon, external }) => (
                    external ? (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                        onClick={() => { setMobileOpen(false); setMobileEvents(false); }}
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                          borderRadius: 8, color: "var(--green-mid)", fontSize: "0.875rem", textDecoration: "none" }}>
                        <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} /> {label}
                      </a>
                    ) : (
                      <Link key={label} href={href} onClick={() => { setMobileOpen(false); setMobileEvents(false); }}
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                          borderRadius: 8, color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", textDecoration: "none" }}>
                        <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} /> {label}
                      </Link>
                    )
                  ))}
                </div>
              )}

              {/* Resources */}
              <button onClick={() => setMobileResources(!mobileResources)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", padding: "12px 14px", borderRadius: 10, background: "none", border: "none",
                  color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" }}>
                Resources
                <ChevronDown size={15} strokeWidth={2.5} style={{ transition: "transform 0.2s", transform: mobileResources ? "rotate(180deg)" : "rotate(0)" }} />
              </button>
              {mobileResources && (
                <div style={{ marginLeft: 14, marginBottom: 4 }}>
                  {resourcesDropdown.map(({ label, href, icon: Icon, external }) => (
                    external ? (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                        onClick={() => { setMobileOpen(false); setMobileResources(false); }}
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                          borderRadius: 8, color: "var(--green-mid)", fontSize: "0.875rem", textDecoration: "none" }}>
                        <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} /> {label}
                      </a>
                    ) : (
                      <Link key={label} href={href} onClick={() => { setMobileOpen(false); setMobileResources(false); }}
                        style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                          borderRadius: 8, color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", textDecoration: "none" }}>
                        <Icon size={14} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} /> {label}
                      </Link>
                    )
                  ))}
                </div>
              )}

              {/* Plain nav links */}
              {navItems.map((item) => (
                <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)}
                  style={{ display: "block", padding: "12px 14px", borderRadius: 10,
                    color: "rgba(255,255,255,0.78)", fontSize: "0.9rem", fontWeight: 600, textDecoration: "none" }}>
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
                {isLoggedIn ? (
                  <Link href="/portal" className="btn btn-md btn-green"
                    style={{ width: "100%", justifyContent: "center" }}
                    onClick={() => setMobileOpen(false)}>
                    <LayoutDashboard size={14} /> {memberName ? memberName : "My Portal"}
                  </Link>
                ) : (
                  <Link href="/signin" className="btn btn-md btn-green"
                    style={{ width: "100%", justifyContent: "center" }}
                    onClick={() => setMobileOpen(false)}>
                    <LogIn size={14} /> Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
