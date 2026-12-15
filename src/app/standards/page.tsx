"use client";
import PageHero from "@/components/PageHero";
import { FileText, ArrowRight, CheckCircle, Download, Shield, BookOpen } from "lucide-react";

const standards = [
  {
    code: "GIAS 2024",
    title: "Global Internal Audit Standards™",
    effective: "Effective January 9, 2025",
    description: "Released by The IIA in January 2024 and effective from January 2025, the new Global Internal Audit Standards (GIAS) represent the most significant update to internal audit standards in decades. The GIAS replaces the previous International Standards for the Professional Practice of Internal Auditing.",
    domains: [
      "Domain I — Purpose of Internal Auditing",
      "Domain II — Ethics and Professionalism",
      "Domain III — Governing the Internal Audit Function",
      "Domain IV — Managing the Internal Audit Function",
      "Domain V — Performing Internal Audit Services",
    ],
    featured: true,
  },
  {
    code: "IPPF®",
    title: "International Professional Practices Framework",
    effective: "Ongoing — parent framework",
    description: "The IPPF is the authoritative guidance framework produced by The IIA for internal audit practitioners worldwide. It encompasses mandatory and recommended guidance to help internal auditors add value to their organisations.",
    domains: [
      "Global Internal Audit Standards (GIAS)",
      "IIA Code of Ethics",
      "Topical Requirements",
      "Implementation Guides",
      "Supplemental Guidance",
    ],
    featured: false,
  },
  {
    code: "Code of Ethics",
    title: "IIA Code of Ethics",
    effective: "Mandatory for all IIA members",
    description: "The IIA Code of Ethics states the principles and expectations governing the behavior of individuals and organisations in the conduct of internal auditing. It describes the minimum requirements for conduct and behavioural expectations rather than specific activities.",
    domains: [
      "Integrity — perform work with honesty and responsibility",
      "Objectivity — make balanced assessments; avoid conflicts of interest",
      "Confidentiality — respect the value and ownership of information",
      "Competency — apply knowledge, skills and experience needed",
    ],
    featured: false,
  },
];

export default function StandardsPage() {
  return (
    <>
      <PageHero
        label="Standards"
        title="Setting the Bar for"
        highlight="Excellence"
        description="Access the Global Internal Audit Standards and frameworks that define world-class internal audit practice."
      />

      {/* Intro */}
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 60 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}
            className="lg-grid-2col">
            <div className="reveal from-left">
              <span className="eyebrow">Why Standards Matter</span>
              <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 20 }}>
                Standards Define the{" "}
                <span className="text-gradient-green">Profession</span>
              </h2>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 16 }}>
                The Global Internal Audit Standards provide the framework for internal audit
                activities. They guide the conduct of internal auditing and serve as a basis
                for evaluating internal audit performance globally.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 24 }}>
                IIA Ghana, as a full affiliate of IIA Global, has adopted the new Global
                Internal Audit Standards effective January 2025 and actively promotes their
                implementation across all member organisations in Ghana.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "Provides a basis for evaluating internal audit performance",
                  "Fosters improved organisational processes and operations",
                  "Establishes the basis for consistency across the profession",
                  "Supports accountability and professionalism",
                ].map((p) => (
                  <div key={p} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <CheckCircle size={15} strokeWidth={2.5} style={{ color: "var(--green-dark)", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.65 }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal from-right stagger-parent"
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { icon: FileText, label: "GIAS 2024",        sub: "New Standards",        bg: "var(--green)",    color: "white" },
                { icon: Shield,   label: "Code of Ethics",   sub: "Mandatory Guidance",   bg: "var(--navy)",     color: "white" },
                { icon: BookOpen, label: "IPPF®",            sub: "Practice Framework",   bg: "var(--green-pale)", color: "var(--navy)" },
                { icon: Download, label: "Free Download",    sub: "For IIA Members",      bg: "var(--navy-pale)", color: "var(--navy)" },
              ].map(({ icon: Icon, label, sub, bg, color }) => (
                <div key={label} className="reveal tilt-card"
                  style={{ background: bg, borderRadius: 16, padding: "24px 20px" }}>
                  <Icon size={22} strokeWidth={1.75}
                    style={{ color: bg === "var(--green)" || bg === "var(--navy)" ? "rgba(255,255,255,0.8)" : "var(--navy)", marginBottom: 12 }} />
                  <div style={{ color, fontWeight: 700, fontSize: "0.9375rem" }}>{label}</div>
                  <div style={{ color: bg === "var(--green)" || bg === "var(--navy)" ? "rgba(255,255,255,0.55)" : "var(--text-muted)", fontSize: "0.8125rem", marginTop: 4 }}>{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Standards cards */}
      <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {standards.map((s) => (
              <div key={s.code} className="reveal tilt-card standards-card-inner"
                style={{
                  background: s.featured ? "var(--navy)" : "white",
                  border: s.featured ? "2px solid var(--green)" : "1px solid var(--border)",
                  borderRadius: 20, padding: "36px",
                  display: "grid", gridTemplateColumns: "200px 1fr",
                  gap: 36, alignItems: "start",
                }}
              >
                <div>
                  <div style={{ width: 52, height: 52, borderRadius: 14, marginBottom: 16,
                    background: s.featured ? "var(--green)" : "var(--green-pale)",
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <FileText size={24} strokeWidth={1.75}
                      style={{ color: s.featured ? "white" : "var(--green-dark)" }} />
                  </div>
                  <div style={{ fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-0.02em",
                    color: s.featured ? "white" : "var(--navy)", marginBottom: 6 }}>{s.code}</div>
                  <div style={{ fontSize: "0.75rem", fontWeight: 600, padding: "4px 8px",
                    borderRadius: 6, background: s.featured ? "rgba(91,191,62,0.15)" : "var(--green-pale)",
                    color: s.featured ? "var(--green-mid)" : "var(--green-dark)",
                    display: "inline-block" }}>{s.effective}</div>
                </div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: "1.25rem", letterSpacing: "-0.015em",
                    color: s.featured ? "white" : "var(--navy)", marginBottom: 12 }}>{s.title}</h3>
                  <p style={{ color: s.featured ? "rgba(255,255,255,0.6)" : "var(--text-secondary)",
                    lineHeight: 1.78, marginBottom: 20 }}>{s.description}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 24 }}>
                    {s.domains.map((d) => (
                      <div key={d} style={{ display: "flex", alignItems: "flex-start", gap: 7 }}>
                        <CheckCircle size={13} strokeWidth={2.5}
                          style={{ color: s.featured ? "var(--green-mid)" : "var(--green-dark)", flexShrink: 0, marginTop: 2 }} />
                        <span style={{ fontSize: "0.8125rem", lineHeight: 1.5,
                          color: s.featured ? "rgba(255,255,255,0.7)" : "var(--navy)" }}>{d}</span>
                      </div>
                    ))}
                  </div>
                  <button className={`btn btn-md ${s.featured ? "btn-green" : "btn-outline-green"}`}>
                    <Download size={15} /> Download PDF <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
