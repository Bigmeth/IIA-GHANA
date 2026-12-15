"use client";
import PageHero from "@/components/PageHero";
import { Library, Download, ExternalLink, ArrowRight, FileText, Globe, BookOpen } from "lucide-react";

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

const externalResources = [
  { icon: Globe, label: "IIA Global Website",        href: "https://www.theiia.org",                   desc: "Access the full global IIA resource library, standards, and guidance." },
  { icon: BookOpen, label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org",    desc: "The IIA's flagship publication covering trends, insights, and best practices." },
  { icon: Library,  label: "Internal Audit Foundation", href: "https://www.internalauditfoundation.org", desc: "Research and educational initiatives supporting the profession." },
  { icon: FileText, label: "AFIIA — African Federation", href: "https://www.theiia.org",               desc: "The African Federation of Institutes of Internal Auditors." },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        label="Resources"
        title="Your Audit"
        highlight="Toolkit"
        description="Access practice guides, global standards, research papers, and tools to support your internal audit work."
      />

      {/* Resource categories */}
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
                style={{ padding: "36px", display: "grid", gridTemplateColumns: "240px 1fr", gap: 36, alignItems: "start" }}
              >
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
                        cursor: "pointer", transition: "background 0.15s" }}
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

      {/* External resources */}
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

      {/* Member CTA */}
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
