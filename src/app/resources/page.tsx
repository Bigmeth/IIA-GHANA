"use client";
import PageHero from "@/components/PageHero";
import { Library, Download, ExternalLink, ArrowRight, FileText, Globe, BookOpen, Mail, Calendar, Newspaper } from "lucide-react";

const resourceCategories = [
  {
    icon: FileText, title: "Practice Guides",
    desc: "Authoritative supplemental guidance on specific aspects of internal auditing practice, produced by The IIA.",
    items: [
      "Coordinating Risk Management and Assurance",
      "Auditing Anti-Bribery and Anti-Corruption",
      "Evaluating Corporate Social Responsibility / Sustainability",
      "Internal Audit and the Second Line of Defence",
      "Practice Guide: Auditing Privacy Risks",
      "Assessing Organisational Governance in the Private Sector",
    ],
    bg: "var(--green-pale)", color: "var(--green-dark)",
  },
  {
    icon: BookOpen, title: "Global Internal Audit Standards",
    desc: "The mandatory framework governing the practice of internal auditing worldwide. Effective January 2025.",
    items: [
      "Global Internal Audit Standards (GIAS 2024) — Full Text",
      "GIAS Implementation Guide",
      "Comparison: GIAS 2024 vs Previous Standards",
      "IIA Code of Ethics — Full Text",
      "IPPF® Framework Overview",
      "Topical Requirements and Supplemental Guidance",
    ],
    bg: "var(--navy-pale)", color: "var(--navy)",
  },
  {
    icon: Library, title: "Research & Reports",
    desc: "In-depth studies, reports, and thought leadership on trends and developments in internal auditing.",
    items: [
      "Risk in Focus — Annual Global Survey",
      "AI and Internal Auditing: Practical Guide",
      "ESG Assurance: Emerging Considerations",
      "Internal Audit Talent Trends Report",
      "Common Body of Knowledge (CBOK) Study",
      "2024 IIA Global Annual Report",
    ],
    bg: "var(--green-pale)", color: "var(--green-dark)",
  },
];

const newsletters = [
  {
    edition: "10th Edition",
    label: "10",
    period: "2024",
    quarterly: false,
    featured: true,
    cover: "/newsletter-10.png",
    href: "/newsletter-10.pdf",
  },
  {
    edition: "9th Edition",
    label: "9",
    period: "2024",
    quarterly: false,
    featured: false,
    cover: "/newsletter-9.png",
    href: "/newsletter-9.pdf",
  },
  {
    edition: "8th Edition",
    label: "8",
    period: "2023",
    quarterly: false,
    featured: false,
    cover: "/newsletter-8.png",
    href: "/newsletter-8.pdf",
  },
  {
    edition: "7th Edition",
    label: "7",
    period: "2023",
    quarterly: false,
    featured: false,
    cover: "/newsletter-7.png",
    href: "/newsletter-7.pdf",
  },
];

const externalResources = [
  { icon: Globe,    label: "IIA Global Website",        href: "https://www.theiia.org",                                  desc: "Access the full global IIA resource library, standards, and guidance." },
  { icon: BookOpen, label: "Internal Auditor Magazine",  href: "https://internalauditor.theiia.org",                      desc: "The IIA's flagship publication covering trends, insights, and best practices." },
  { icon: Library,  label: "Internal Audit Foundation",  href: "https://www.internalauditfoundation.org",                 desc: "Research and educational initiatives supporting the profession." },
  { icon: FileText, label: "AFIIA — African Federation", href: "https://www.theiia.org/en/affiliates/",                   desc: "The African Federation of Institutes of Internal Auditors." },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        label="Resources"
        title="Your Audit"
        highlight="Toolkit"
        description="Access practice guides, global standards, research papers, newsletters, and tools to support your internal audit work."
      />

      {/* ── Resource categories ── */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 52px" }}>
            <span className="eyebrow">Resource Library</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              IIA Ghana <span className="text-gradient-green">Resources</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem" }}>
              As an IIA Ghana member, you get access to the full IIA Global resource library
              plus locally relevant guidance and tools.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {resourceCategories.map(({ icon: Icon, title, desc, items, bg, color }) => (
              <div key={title} className="card reveal resource-card-inner"
                style={{ padding: "36px", display: "grid", gridTemplateColumns: "240px 1fr", gap: 36, alignItems: "start" }}>
                <div>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: bg,
                    display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                    <Icon size={24} strokeWidth={1.75} style={{ color }} />
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: "1.125rem", color: "var(--navy)", marginBottom: 10 }}>{title}</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: 20 }}>{desc}</p>
                  <button className="btn btn-sm btn-outline-green">
                    Browse All <ArrowRight size={13} />
                  </button>
                </div>
                <div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {items.map((item) => (
                      <div key={item} style={{ display: "flex", alignItems: "center", gap: 8,
                        padding: "10px 14px", background: "var(--green-tint)",
                        borderRadius: 10, border: "1px solid var(--border-soft)",
                        cursor: "pointer", transition: "background 0.15s, border-color 0.15s" }}
                        onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = "var(--green-pale)"; el.style.borderColor = "var(--green)"; }}
                        onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = "var(--green-tint)"; el.style.borderColor = "var(--border-soft)"; }}>
                        <Download size={13} strokeWidth={2} style={{ color: "var(--green-dark)", flexShrink: 0 }} />
                        <span style={{ fontSize: "0.8125rem", color: "var(--navy)", lineHeight: 1.4 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          NEWSLETTERS SECTION
      ══════════════════════════════════════ */}
      <section style={{ background: "var(--navy-pale)", paddingTop: 96, paddingBottom: 96, position: "relative", overflow: "hidden" }}>
        {/* Background dot pattern */}
        <div style={{ position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: "radial-gradient(circle,rgba(91,191,62,1) 1px,transparent 1px)",
          backgroundSize: "36px 36px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: -120, right: -120, width: 500, height: 500,
          background: "radial-gradient(circle,rgba(91,191,62,0.08) 0%,transparent 70%)", pointerEvents: "none" }} />

        <div className="container" style={{ position: "relative" }}>

          {/* Section header */}
          <div className="reveal" style={{ display: "flex", alignItems: "flex-end",
            justifyContent: "space-between", flexWrap: "wrap", gap: 20, marginBottom: 52 }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.25)",
                borderRadius: 100, padding: "5px 14px", marginBottom: 16 }}>
                <Newspaper size={12} strokeWidth={2} style={{ color: "var(--green-mid)" }} />
                <span style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  IIA Ghana Newsletters
                </span>
              </div>
              <h2 className="display-md" style={{ color: "white", marginBottom: 12 }}>
                Stay Informed, Stay{" "}
                <span style={{ background: "linear-gradient(135deg,var(--green-mid),var(--green))",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Ahead
                </span>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9375rem", lineHeight: 1.7, maxWidth: 480 }}>
                Download all editions of the IIA Ghana Newsletter — packed with industry insights,
                member spotlights, CPE updates, and the latest in internal auditing across Ghana and Africa.
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10,
              padding: "12px 20px", background: "rgba(91,191,62,0.1)",
              border: "1px solid rgba(91,191,62,0.2)", borderRadius: 12 }}>
              <Mail size={16} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
              <div>
                <div style={{ color: "white", fontWeight: 700, fontSize: "0.8125rem" }}>Subscribe for Updates</div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem" }}>Get new editions in your inbox</div>
              </div>
            </div>
          </div>

          {/* Featured latest edition */}
          {newsletters.filter(n => n.featured).map(n => (
            <div key={n.edition} className="reveal newsletter-featured-grid" style={{
              background: "linear-gradient(135deg, rgba(91,191,62,0.15) 0%, rgba(13,43,110,0.4) 100%)",
              border: "2px solid rgba(91,191,62,0.4)", borderRadius: 24,
              padding: "36px 40px", marginBottom: 32,
              display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 32, alignItems: "center",
            }}>
              {/* Cover image */}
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

              {/* Info */}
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
                  The latest edition of the IIA Ghana Newsletter. Download the PDF to read industry insights,
                  member updates, CPE news, and professional development highlights.
                </p>
              </div>

              {/* Download button */}
              <a href={n.href} download
                className="btn btn-lg btn-green" style={{ flexShrink: 0, whiteSpace: "nowrap" }}>
                <Download size={16} strokeWidth={2} /> Download PDF
              </a>
            </div>
          ))}

          {/* All other editions grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}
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

                {/* Cover thumbnail */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.cover} alt={`IIA Ghana Newsletter ${n.edition}`}
                  style={{ width: 64, height: 90, objectFit: "cover", borderRadius: 8,
                    flexShrink: 0, boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }} />

                {/* Info */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    <Calendar size={11} strokeWidth={2} style={{ color: "rgba(255,255,255,0.35)" }} />
                    <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.6875rem" }}>{n.period}</span>
                    {n.quarterly && (
                      <span style={{ marginLeft: 4, padding: "2px 8px", background: "rgba(91,191,62,0.15)",
                        borderRadius: 100, color: "var(--green-mid)", fontSize: "0.6rem", fontWeight: 700,
                        letterSpacing: "0.06em", textTransform: "uppercase" }}>Quarterly</span>
                    )}
                  </div>
                  <div style={{ color: "white", fontWeight: 700, fontSize: "0.9rem", marginBottom: 12 }}>
                    IIA Ghana Newsletter<br />{n.edition}
                  </div>
                  <a href={n.href} download
                    className="btn btn-sm btn-green" style={{ display: "inline-flex" }}>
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
                  Subscribe to receive the IIA Ghana Newsletter directly in your inbox as soon as it's published.
                </p>
              </div>
            </div>
            <a href="mailto:info@iiaghana.com.gh?subject=Newsletter Subscription"
              className="btn btn-md btn-green" style={{ flexShrink: 0 }}>
              <Mail size={15} /> Subscribe Now
            </a>
          </div>
        </div>
      </section>

      {/* ── IIA Bookstore ── */}
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal lg-grid-2col" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48,
            alignItems: "center", background: "white", borderRadius: 24, overflow: "hidden", padding: "52px 48px", border: "1px solid var(--border)", boxShadow: "0 4px 24px rgba(13,43,110,0.08)",
          }}>
            {/* Left */}
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
                background: "var(--green-pale)", border: "1px solid var(--green)", borderRadius: 100, padding: "5px 14px", marginBottom: 20 }}>
                <BookOpen size={12} strokeWidth={2} style={{ color: "var(--green-mid)" }} />
                <span style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600,
                  letterSpacing: "0.08em", textTransform: "uppercase" }}>IIA Bookstore</span>
              </div>
              <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 16 }}>Shop the IIA{" "}
                <span style={{ background: "linear-gradient(135deg,var(--green-mid),var(--green))",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Bookstore
                </span>
              </h2>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 28, fontSize: "0.9375rem" }}>
                Browse the official IIA Global Bookstore for the latest books, practice guides,
                standards publications, study materials, and professional development resources
                for internal auditors worldwide.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
                {[
                  "CIA® exam preparation books and study guides",
                  "Global Internal Audit Standards publications",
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

            {/* Right — decorative book grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { title: "CIA Learning System", sub: "Exam Prep", color: "var(--green)", textColor: "white" },
                { title: "Global Internal Audit Standards", sub: "GIAS 2024", color: "rgba(255,255,255,0.08)", textColor: "white" },
                { title: "Internal Audit in Practice", sub: "Professional Guide", color: "rgba(91,191,62,0.15)", textColor: "white" },
                { title: "Risk-Based Auditing", sub: "Methodology", color: "rgba(255,255,255,0.05)", textColor: "white" },
              ].map(({ title, sub, color, textColor }) => (
                <a key={title}
                  href="https://www.theiia.org/en/resources/bookstore/"
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    background: color, borderRadius: 14, padding: "20px 16px",
                    border: "1px solid rgba(255,255,255,0.1)", textDecoration: "none",
                    display: "flex", flexDirection: "column", gap: 8,
                    transition: "transform 0.2s, border-color 0.2s", cursor: "pointer",
                  }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.transform = "translateY(-3px)"; el.style.borderColor = "rgba(91,191,62,0.4)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.transform = "translateY(0)"; el.style.borderColor = "rgba(255,255,255,0.1)"; }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8,
                    background: "rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <BookOpen size={16} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                  </div>
                  <div style={{ color: textColor, fontWeight: 700, fontSize: "0.8125rem",
                    lineHeight: 1.4 }}>{title}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem",
                    fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>{sub}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── External resources ── */}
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
              including all practice guides, research reports, and exclusive member tools.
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


