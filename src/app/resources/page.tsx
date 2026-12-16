"use client";
import PageHero from "@/components/PageHero";
import { Download, ExternalLink, ArrowRight, FileText, Globe, BookOpen, Mail, Calendar, Newspaper, Shield, TrendingUp, Cpu } from "lucide-react";

/*
  RESOURCES PAGE — content verified from iiaghana.com.gh homepage
  The original IIA Ghana site shows:
  - 5 topic areas: Audit Practice, Governance, Leadership, Risk, Technology
  - 4 specific resources (GTAG, DEI White Paper, GAIT Series, Practice Guide: Fraud)
  - Newsletters (7th–10th editions)
  - IIA Bookstore
  All items link to the IIA Global source (theiia.org) where applicable.
*/

/* ── 5 topic areas exactly as shown on original IIA Ghana site ── */
const topics = [
  {
    icon: FileText,
    title: "Audit Practice",
    desc: "Resources on internal audit methodologies, engagement planning, reporting, and quality assurance.",
    href: "https://www.theiia.org/en/resources/topics/audit-practice/",
    color: "var(--green-dark)",
    bg: "var(--green-pale)",
  },
  {
    icon: Shield,
    title: "Governance",
    desc: "Guidance on corporate governance, board oversight, and the internal audit function's role in governance.",
    href: "https://www.theiia.org/en/resources/topics/governance/",
    color: "var(--navy)",
    bg: "var(--navy-pale)",
  },
  {
    icon: TrendingUp,
    title: "Leadership",
    desc: "Resources for Chief Audit Executives and audit leaders on strategy, stakeholder management, and influence.",
    href: "https://www.theiia.org/en/resources/topics/leadership/",
    color: "var(--green-dark)",
    bg: "var(--green-pale)",
  },
  {
    icon: Globe,
    title: "Risk",
    desc: "Risk assessment, enterprise risk management, and risk-based audit planning resources and guidance.",
    href: "https://www.theiia.org/en/resources/topics/risk/",
    color: "var(--navy)",
    bg: "var(--navy-pale)",
  },
  {
    icon: Cpu,
    title: "Technology",
    desc: "Cybersecurity, data analytics, IT audit, cloud, and emerging technology guidance for internal auditors.",
    href: "https://www.theiia.org/en/resources/topics/technology/",
    color: "var(--green-dark)",
    bg: "var(--green-pale)",
  },
];

/* ── 4 specific resources confirmed on the original IIA Ghana homepage ── */
const featuredResources = [
  {
    type: "Global Technology Audit Guide",
    title: "GTAG: Auditing Cyber Incident Response and Recovery",
    desc: "A Global Technology Audit Guide providing internal auditors with guidance on auditing an organisation's cyber incident response and recovery capabilities.",
    href: "https://www.theiia.org/en/resources/",
    icon: Cpu,
  },
  {
    type: "Foundation White Paper",
    title: "DEI 101: Internal Audit's Invaluable Role in Creating a Sense of Belonging at Work",
    desc: "A white paper from the Internal Audit Foundation exploring how internal audit can support diversity, equity and inclusion in the workplace.",
    href: "https://www.theiia.org/en/internal-audit-foundation/",
    icon: Globe,
  },
  {
    type: "Research",
    title: "The GAIT Series",
    desc: "The Guide to the Assessment of IT Risk (GAIT) series provides methodology for identifying and assessing IT risks relevant to financial reporting.",
    href: "https://www.theiia.org/en/resources/",
    icon: TrendingUp,
  },
  {
    type: "Recommended Practice Guide",
    title: "Practice Guide: Internal Audit and Fraud, 2nd Edition",
    desc: "An authoritative practice guide providing internal auditors with guidance on fraud prevention, detection, and investigation.",
    href: "https://www.theiia.org/en/resources/",
    icon: Shield,
  },
];

/* ── Newsletters — verified from iiaghana.com.gh ── */
const newsletters = [
  { edition: "10th Edition", label: "10", period: "2024", featured: true,  cover: "/newsletter-10.png", href: "/newsletter-10.pdf" },
  { edition: "9th Edition",  label: "9",  period: "2024", featured: false, cover: "/newsletter-9.png",  href: "/newsletter-9.pdf"  },
  { edition: "8th Edition",  label: "8",  period: "2023", featured: false, cover: "/newsletter-8.png",  href: "/newsletter-8.pdf"  },
  { edition: "7th Edition",  label: "7",  period: "2023", featured: false, cover: "/newsletter-7.png",  href: "/newsletter-7.pdf"  },
];

/* ── External links — verified working ── */
const externalResources = [
  { icon: Globe,    label: "IIA Global Resource Library",   href: "https://www.theiia.org/en/resources/",                   desc: "The complete IIA Global resource library — standards, practice guides, research and tools." },
  { icon: BookOpen, label: "Internal Auditor Magazine",     href: "https://internalauditor.theiia.org",                     desc: "The IIA's flagship publication covering trends, insights, and best practices." },
  { icon: FileText, label: "Internal Audit Foundation",     href: "https://www.theiia.org/en/internal-audit-foundation/",   desc: "Research and educational initiatives supporting the internal audit profession." },
  { icon: Globe,    label: "AFIIA — African Federation",    href: "https://www.theiia.org/en/about-us/",                    desc: "The African Federation of Institutes of Internal Auditors — IIA Africa." },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        label="Resources"
        title="Explore Our"
        highlight="Resources"
        description="Learn about The IIA by exploring resources across audit practice, governance, leadership, risk, and technology."
      />

      {/* ── Topic Areas ── */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 52px" }}>
            <span className="eyebrow">Browse by Topic</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Explore Resources by{" "}
              <span className="text-gradient-green">Topic</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem", lineHeight: 1.75 }}>
              IIA Ghana gives members access to the full IIA Global resource library.
              Browse resources by topic area — all links go to the official IIA Global site.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {topics.map(({ icon: Icon, title, desc, href, color, bg }) => (
              <a key={title} href={href} target="_blank" rel="noopener noreferrer"
                style={{ textDecoration: "none" }}>
                <div className="card reveal tilt-card"
                  style={{ padding: "32px 28px", height: "100%",
                    display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: bg,
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={22} strokeWidth={1.75} style={{ color }} />
                  </div>
                  <div>
                    <div style={{ color: "var(--navy)", fontWeight: 700, fontSize: "1rem",
                      marginBottom: 8 }}>{title}</div>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem",
                      lineHeight: 1.72 }}>{desc}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: "auto",
                    color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600 }}>
                    Explore on IIA Global <ExternalLink size={13} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Resources ── */}
      <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 52px" }}>
            <span className="eyebrow">Featured Resources</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              IIA <span className="text-gradient-green">Publications</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem", lineHeight: 1.75 }}>
              The following resources are featured on the IIA Ghana website.
              Full access is available through IIA Global membership.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
            className="stagger-parent lg-grid-2col">
            {featuredResources.map(({ type, title, desc, href, icon: Icon }) => (
              <a key={title} href={href} target="_blank" rel="noopener noreferrer"
                className="card reveal" style={{ padding: "28px", textDecoration: "none",
                  display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--navy-pale)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={20} strokeWidth={1.75} style={{ color: "var(--navy)" }} />
                  </div>
                  <div>
                    <span style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.08em",
                      textTransform: "uppercase", color: "var(--green-dark)",
                      background: "var(--green-pale)", padding: "2px 8px", borderRadius: 100,
                      display: "inline-block", marginBottom: 8 }}>{type}</span>
                    <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
                      lineHeight: 1.4, marginBottom: 8 }}>{title}</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem",
                      lineHeight: 1.7 }}>{desc}</p>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: "auto",
                  paddingTop: 14, borderTop: "1px solid var(--border-soft)",
                  color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600 }}>
                  View on IIA Global <ExternalLink size={12} />
                </div>
              </a>
            ))}
          </div>

          <div className="reveal" style={{ marginTop: 32, textAlign: "center" }}>
            <a href="https://www.theiia.org/en/resources/"
              target="_blank" rel="noopener noreferrer"
              className="btn btn-md btn-navy">
              Browse Full Resource Library on IIA Global <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ── Newsletters ── */}
      <section id="newsletters" style={{ background: "var(--navy)", paddingTop: 96, paddingBottom: 96, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: "radial-gradient(circle,rgba(91,191,62,1) 1px,transparent 1px)",
          backgroundSize: "36px 36px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: -120, right: -120, width: 500, height: 500,
          background: "radial-gradient(circle,rgba(91,191,62,0.08) 0%,transparent 70%)",
          pointerEvents: "none" }} />

        <div className="container" style={{ position: "relative" }}>
          <div className="reveal" style={{ display: "flex", alignItems: "flex-end",
            justifyContent: "space-between", flexWrap: "wrap", gap: 20, marginBottom: 52 }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.25)",
                borderRadius: 100, padding: "5px 14px", marginBottom: 16 }}>
                <Newspaper size={12} strokeWidth={2} style={{ color: "var(--green-mid)" }} />
                <span style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600,
                  letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  IIA Ghana Newsletters
                </span>
              </div>
              <h2 className="display-md" style={{ color: "white", marginBottom: 12 }}>
                News & <span style={{ background: "linear-gradient(135deg,var(--green-mid),var(--green))",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text" }}>Newsletters</span>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9375rem",
                lineHeight: 1.7, maxWidth: 480 }}>
                Download all available editions of the IIA Ghana Newsletter — packed with
                industry insights, member spotlights, CPE updates, and the latest in
                internal auditing across Ghana and Africa.
              </p>
            </div>
            <a href="mailto:info@iiaghana.com.gh?subject=Newsletter%20Subscription"
              className="btn btn-md btn-green" style={{ flexShrink: 0 }}>
              <Mail size={15} /> Subscribe for Updates
            </a>
          </div>

          {/* Featured latest edition */}
          {newsletters.filter(n => n.featured).map(n => (
            <div key={n.edition} className="reveal newsletter-featured-grid" style={{
              background: "linear-gradient(135deg, rgba(91,191,62,0.15) 0%, rgba(13,43,110,0.4) 100%)",
              border: "2px solid rgba(91,191,62,0.4)", borderRadius: 24,
              padding: "36px 40px", marginBottom: 32,
              display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 32, alignItems: "center",
            }}>
              <div style={{ position: "relative" as const }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.cover} alt={`IIA Ghana Newsletter ${n.edition}`}
                  style={{ width: 120, height: 170, objectFit: "cover", borderRadius: 12,
                    boxShadow: "0 12px 32px rgba(0,0,0,0.4)", display: "block" }} />
                <div style={{ position: "absolute" as const, top: -8, right: -8,
                  background: "var(--green)", borderRadius: 100, padding: "4px 10px",
                  boxShadow: "0 4px 12px rgba(91,191,62,0.5)" }}>
                  <span style={{ color: "white", fontSize: "0.65rem", fontWeight: 800,
                    letterSpacing: "0.06em", textTransform: "uppercase" }}>Latest</span>
                </div>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <Calendar size={13} strokeWidth={2} style={{ color: "var(--green-mid)" }} />
                  <span style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600 }}>{n.period}</span>
                </div>
                <h3 style={{ fontWeight: 800, fontSize: "1.375rem", color: "white",
                  letterSpacing: "-0.02em", marginBottom: 8 }}>
                  IIA Ghana Newsletter — {n.edition}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", lineHeight: 1.7 }}>
                  The latest edition of the IIA Ghana Newsletter. Download the PDF to read
                  industry insights, member updates, CPE news, and professional development highlights.
                </p>
              </div>
              <a href={n.href} download
                className="btn btn-lg btn-green" style={{ flexShrink: 0, whiteSpace: "nowrap" }}>
                <Download size={16} strokeWidth={2} /> Download PDF
              </a>
            </div>
          ))}

          {/* Other editions */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}
            className="stagger-parent lg-grid-2col">
            {newsletters.filter(n => !n.featured).map(n => (
              <div key={n.edition} className="reveal" style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16, padding: "24px",
                display: "flex", alignItems: "center", gap: 20,
                transition: "background 0.2s, border-color 0.2s",
              }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(91,191,62,0.08)"; el.style.borderColor = "rgba(91,191,62,0.3)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,0.04)"; el.style.borderColor = "rgba(255,255,255,0.08)"; }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.cover} alt={`IIA Ghana Newsletter ${n.edition}`}
                  style={{ width: 64, height: 90, objectFit: "cover", borderRadius: 8,
                    flexShrink: 0, boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    <Calendar size={11} strokeWidth={2} style={{ color: "rgba(255,255,255,0.35)" }} />
                    <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.6875rem" }}>{n.period}</span>
                  </div>
                  <div style={{ color: "white", fontWeight: 700, fontSize: "0.9rem", marginBottom: 12 }}>
                    IIA Ghana Newsletter<br />{n.edition}
                  </div>
                  <a href={n.href} download className="btn btn-sm btn-green" style={{ display: "inline-flex" }}>
                    <Download size={13} /> Download PDF
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Subscribe banner */}
          <div className="reveal" style={{ marginTop: 48, background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(91,191,62,0.2)", borderRadius: 20,
            padding: "32px 36px", display: "flex", alignItems: "center",
            justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(91,191,62,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Mail size={22} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
              </div>
              <div>
                <div style={{ color: "white", fontWeight: 700, fontSize: "1rem", marginBottom: 4 }}>
                  Never miss an edition
                </div>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem", lineHeight: 1.5 }}>
                  Subscribe to receive the IIA Ghana Newsletter directly in your inbox.
                </p>
              </div>
            </div>
            <a href="mailto:info@iiaghana.com.gh?subject=Newsletter%20Subscription"
              className="btn btn-md btn-green" style={{ flexShrink: 0 }}>
              <Mail size={15} /> Subscribe Now
            </a>
          </div>
        </div>
      </section>

      {/* ── IIA Bookstore ── */}
      <section id="bookstore" style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal lg-grid-2col" style={{
            background: "var(--navy)", borderRadius: 24,
            overflow: "hidden", padding: "52px 48px",
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center",
          }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.25)",
                borderRadius: 100, padding: "5px 14px", marginBottom: 20 }}>
                <BookOpen size={12} strokeWidth={2} style={{ color: "var(--green-mid)" }} />
                <span style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600,
                  letterSpacing: "0.08em", textTransform: "uppercase" }}>IIA Bookstore</span>
              </div>
              <h2 className="display-md" style={{ color: "white", marginBottom: 16 }}>
                Shop the IIA{" "}
                <span style={{ background: "linear-gradient(135deg,var(--green-mid),var(--green))",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text" }}>Bookstore</span>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.78, marginBottom: 28,
                fontSize: "0.9375rem" }}>
                Browse the official IIA Global Bookstore for the latest books, practice guides,
                standards publications, CIA study materials, and professional development
                resources for internal auditors worldwide.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
                {[
                  "CIA® exam preparation books and study guides",
                  "Global Internal Audit Standards — The Redbook™",
                  "Practice guides and technical references",
                  "Risk management and governance titles",
                  "Digital and print formats available",
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%",
                      background: "var(--green)", flexShrink: 0 }} />
                    <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem" }}>{item}</span>
                  </div>
                ))}
              </div>
              <a href="https://www.theiia.org/en/resources/bookstore/"
                target="_blank" rel="noopener noreferrer"
                className="btn btn-lg btn-green">
                Visit IIA Bookstore <ExternalLink size={16} />
              </a>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { title: "CIA Learning System",              sub: "Exam Prep",        color: "var(--green)" },
                { title: "Global Internal Audit Standards",  sub: "GIAS 2024",        color: "rgba(255,255,255,0.08)" },
                { title: "Internal Audit in Practice",       sub: "Professional Guide",color: "rgba(91,191,62,0.15)" },
                { title: "Risk-Based Auditing",              sub: "Methodology",      color: "rgba(255,255,255,0.05)" },
              ].map(({ title, sub, color }) => (
                <a key={title} href="https://www.theiia.org/en/resources/bookstore/"
                  target="_blank" rel="noopener noreferrer"
                  style={{ background: color, borderRadius: 14, padding: "20px 16px",
                    border: "1px solid rgba(255,255,255,0.1)", textDecoration: "none",
                    display: "flex", flexDirection: "column" as const, gap: 8,
                    transition: "transform 0.2s, border-color 0.2s", cursor: "pointer" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.transform = "translateY(-3px)"; el.style.borderColor = "rgba(91,191,62,0.4)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.transform = "translateY(0)"; el.style.borderColor = "rgba(255,255,255,0.1)"; }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8,
                    background: "rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <BookOpen size={16} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                  </div>
                  <div style={{ color: "white", fontWeight: 700, fontSize: "0.8125rem",
                    lineHeight: 1.4 }}>{title}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem",
                    fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>{sub}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── External links ── */}
      <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 480, margin: "0 auto 48px" }}>
            <span className="eyebrow">External Resources</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Global <span className="text-gradient-green">Links</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}
            className="stagger-parent lg-grid-2col">
            {externalResources.map(({ icon: Icon, label, href, desc }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="card reveal" style={{ padding: "28px", textDecoration: "none",
                  display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--navy-pale)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={20} strokeWidth={1.75} style={{ color: "var(--navy)" }} />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                    <span style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>{label}</span>
                    <ExternalLink size={13} strokeWidth={2} style={{ color: "var(--text-muted)" }} />
                  </div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.7 }}>{desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Member CTA ── */}
      <section style={{ background: "white", paddingTop: 72, paddingBottom: 72 }}>
        <div className="container">
          <div className="reveal" style={{ background: "var(--navy)", borderRadius: 24,
            padding: "52px 48px", textAlign: "center", maxWidth: 700, margin: "0 auto" }}>
            <h2 style={{ color: "white", fontWeight: 700, fontSize: "1.75rem", marginBottom: 14 }}>
              Members Get Full Access
            </h2>
            <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.78, marginBottom: 28 }}>
              IIA Ghana members receive access to the complete IIA Global resource library,
              including all practice guides, research reports, standards, and exclusive
              member tools. Become a member to unlock full access.
            </p>
            <a href="/membership" className="btn btn-lg btn-green">
              Join IIA Ghana <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
