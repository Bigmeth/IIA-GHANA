"use client";
import PageHero from "@/components/PageHero";
import { Award, CheckCircle, ArrowRight, BookOpen, Globe, Clock, ExternalLink } from "lucide-react";

/* ─────────────────────────────────────────────────────
   CONTENT VERIFIED FROM: theiia.org/en/certifications
   Last checked: 2026
───────────────────────────────────────────────────── */

const certs = [
  {
    code: "CIA®",
    name: "Certified Internal Auditor",
    description: "The only globally recognised certification for internal auditors. Since 1974, the CIA has been the gold standard by which individuals demonstrate competency and professionalism in internal auditing. Join more than 220,000 CIAs from 170 countries who have achieved this highly respected global credential.",
    parts: [
      "Part 1: Essentials of Internal Auditing",
      "Part 2: Practice of Internal Auditing",
      "Part 3: Business Knowledge for Internal Auditing",
    ],
    eligibility: "Bachelor's degree (or equivalent) and two years of internal audit experience. Character reference required. Three pathways: Traditional, Accelerated, or Student.",
    featured: true,
    badge: "Most Popular",
    link: "https://www.theiia.org/en/certifications/cia/",
  },
  {
    code: "IAP™",
    name: "Internal Audit Practitioner",
    description: "Earn your IAP designation through the CIA Part 1 exam and demonstrate your aptitude and foundational knowledge of The IIA Standards. Ideal for university students, rotational auditors, and new auditors entering the internal audit profession.",
    parts: [
      "Part 1 of CIA exam only",
      "150-minute exam, 125 multiple choice questions",
      "Covers internal audit fundamentals",
    ],
    eligibility: "No prerequisite required. Ideal for students, beginner internal auditors, and rotational internal auditors. Discounts for members and students.",
    featured: false,
    badge: "Entry Level",
    link: "https://www.theiia.org/en/certifications/",
  },
  {
    code: "CRMA®",
    name: "Certification in Risk Management Assurance",
    description: "The only risk management assurance certification for internal auditors. The CRMA reflects in-depth organisational knowledge and advanced skillsets required to provide effective risk management assurance to audit committees and executive management.",
    parts: [
      "Single-part examination",
      "150-minute exam, 120 questions",
      "Covers risk management governance and assurance",
    ],
    eligibility: "CIA designation is NOT required. No prerequisite certification needed. Discounts available for IIA members.",
    featured: false,
    badge: "Specialisation",
    link: "https://www.theiia.org/en/certifications/",
  },
  {
    code: "CCSA®",
    name: "Certification in Control Self-Assessment",
    description: "The CCSA demonstrates expertise in control self-assessment — a technique used to examine and assess the effectiveness of risk management and control processes within an organisation.",
    parts: [
      "Single-part examination",
      "CSA methodologies and facilitation",
      "Risk and control self-assessment focus",
    ],
    eligibility: "No prerequisite certification required. Professional experience in internal auditing or related field recommended.",
    featured: false,
    badge: "Specialisation",
    link: "https://www.theiia.org/en/certifications/",
  },
  {
    code: "CFSA®",
    name: "Certified Financial Services Auditor",
    description: "The CFSA validates specialised knowledge of the unique risks and regulatory environment of the financial services industry. Designed for auditors in banking, insurance, and securities.",
    parts: [
      "Single-part examination",
      "Banking, Insurance, or Securities track",
      "Financial services regulation and risk",
    ],
    eligibility: "No prerequisite certification required. Experience in financial services auditing preferred.",
    featured: false,
    badge: "Specialisation",
    link: "https://www.theiia.org/en/certifications/",
  },
];

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        label="Certifications"
        title="Globally Recognised"
        highlight="Credentials"
        description="Earning a professional credential is essential to strengthening your knowledge base and distinguishing yourself from your peers."
      />

      {/* ── Intro cards ── */}
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 60 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}
            className="stagger-parent services-grid">
            {[
              { icon: Globe,    title: "Globally Recognised",    desc: "IIA certifications are recognised and respected by organisations in over 170 countries worldwide." },
              { icon: Award,    title: "Demonstrate Competency", desc: "Certifications validate your knowledge, skills, and professional commitment to internal auditing." },
              { icon: BookOpen, title: "Career Advancement",     desc: "CIA and other IIA credentials significantly improve career prospects and earning potential." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card reveal" style={{ padding: "28px 24px", textAlign: "center" }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, margin: "0 auto 16px",
                  background: "var(--green-pale)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={22} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                </div>
                <h3 style={{ fontWeight: 700, color: "var(--navy)", marginBottom: 10 }}>{title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certification cards ── */}
      <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 52px" }}>
            <span className="eyebrow">IIA Certifications</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Available <span className="text-gradient-green">Certifications</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem" }}>
              All IIA certifications are administered globally. Pricing for IIA Ghana members
              is set through the IIA Ghana Secretariat — contact us for local pricing.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {certs.map((cert) => (
              <div key={cert.code} className="reveal tilt-card cert-card-inner"
                style={{
                  background: cert.featured ? "var(--navy)" : "white",
                  border: cert.featured ? "2px solid var(--green)" : "1px solid var(--border)",
                  borderRadius: 20, padding: "36px",
                  display: "grid", gridTemplateColumns: "220px 1fr",
                  gap: 36, alignItems: "start",
                }}>
                {/* Left */}
                <div>
                  <div style={{ width: 56, height: 56, borderRadius: 16,
                    background: cert.featured ? "var(--green)" : "var(--green-pale)",
                    display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                    <Award size={26} strokeWidth={1.75}
                      style={{ color: cert.featured ? "white" : "var(--green-dark)" }} />
                  </div>
                  <span style={{ fontSize: "0.6875rem", fontWeight: 700, padding: "4px 10px",
                    borderRadius: 100, background: cert.featured ? "rgba(91,191,62,0.2)" : "var(--green-pale)",
                    color: cert.featured ? "var(--green-mid)" : "var(--green-dark)",
                    display: "inline-block", marginBottom: 10 }}>
                    {cert.badge}
                  </span>
                  <h2 style={{ fontWeight: 900, fontSize: "2rem", letterSpacing: "-0.03em",
                    color: cert.featured ? "white" : "var(--navy)", lineHeight: 1, marginBottom: 6 }}>
                    {cert.code}
                  </h2>
                  <p style={{ fontWeight: 600, fontSize: "0.875rem",
                    color: cert.featured ? "rgba(255,255,255,0.7)" : "var(--text-secondary)" }}>
                    {cert.name}
                  </p>
                </div>

                {/* Right */}
                <div>
                  <p style={{ color: cert.featured ? "rgba(255,255,255,0.65)" : "var(--text-secondary)",
                    lineHeight: 1.78, fontSize: "0.9375rem", marginBottom: 20 }}>
                    {cert.description}
                  </p>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: cert.featured ? "var(--green-mid)" : "var(--green-dark)", marginBottom: 10 }}>
                        Exam Structure
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                        {cert.parts.map((p) => (
                          <div key={p} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                            <CheckCircle size={13} strokeWidth={2.5}
                              style={{ color: cert.featured ? "var(--green-mid)" : "var(--green-dark)",
                                flexShrink: 0, marginTop: 2 }} />
                            <span style={{ fontSize: "0.8125rem", lineHeight: 1.5,
                              color: cert.featured ? "rgba(255,255,255,0.7)" : "var(--navy)" }}>{p}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: cert.featured ? "var(--green-mid)" : "var(--green-dark)", marginBottom: 10 }}>
                        Eligibility
                      </div>
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                        <Clock size={13} strokeWidth={2}
                          style={{ color: cert.featured ? "var(--green-mid)" : "var(--green-dark)",
                            flexShrink: 0, marginTop: 2 }} />
                        <span style={{ fontSize: "0.8125rem", lineHeight: 1.65,
                          color: cert.featured ? "rgba(255,255,255,0.65)" : "var(--text-secondary)" }}>
                          {cert.eligibility}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <a href={cert.link} target="_blank" rel="noopener noreferrer"
                      className={`btn btn-md ${cert.featured ? "btn-green" : "btn-outline-green"}`}>
                      Learn More on IIA Global <ExternalLink size={14} />
                    </a>
                    <a href="mailto:info@iiaghana.com.gh?subject=Certification Enquiry"
                      className={`btn btn-md`}
                      style={{ background: "transparent",
                        color: cert.featured ? "rgba(255,255,255,0.7)" : "var(--text-secondary)",
                        border: `1px solid ${cert.featured ? "rgba(255,255,255,0.2)" : "var(--border)"}` }}>
                      Contact IIA Ghana
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing note ── */}
      <section style={{ background: "white", paddingTop: 48, paddingBottom: 48 }}>
        <div className="container">
          <div className="reveal" style={{ background: "var(--navy-pale)", borderRadius: 16,
            padding: "24px 32px", border: "1px solid var(--border)",
            display: "flex", alignItems: "flex-start", gap: 16, maxWidth: 760, margin: "0 auto" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--navy)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Award size={18} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem", marginBottom: 6 }}>
                Pricing for IIA Ghana Members
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.75 }}>
                Certification pricing for IIA Ghana members differs from global pricing and is
                administered through the IIA Ghana Secretariat. Contact us at{" "}
                <a href="mailto:info@iiaghana.com.gh"
                  style={{ color: "var(--green-dark)", fontWeight: 600, textDecoration: "none" }}>
                  info@iiaghana.com.gh
                </a>{" "}
                or visit the{" "}
                <a href="https://www.theiia.org/en/certifications/cia/"
                  target="_blank" rel="noopener noreferrer"
                  style={{ color: "var(--green-dark)", fontWeight: 600, textDecoration: "none" }}>
                  IIA Global certification page
                </a>{" "}
                for full details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "white", paddingTop: 32, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ background: "var(--navy)", borderRadius: 24,
            padding: "52px 48px", textAlign: "center" }}>
            <h2 className="display-md" style={{ color: "white", marginBottom: 16 }}>
              Ready to Earn Your <span className="text-gradient-green">CIA®</span>?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.55)", maxWidth: 520, margin: "0 auto 32px",
              lineHeight: 1.78 }}>
              IIA Ghana offers CIA exam preparation courses, study materials, and exam
              application support. Contact us today to begin your certification journey.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/learning" className="btn btn-lg btn-green">
                View Prep Courses <ArrowRight size={17} />
              </a>
              <a href="https://www.theiia.org/en/certifications/cia/"
                target="_blank" rel="noopener noreferrer"
                className="btn btn-lg btn-ghost">
                Apply on IIA Global <ExternalLink size={15} />
              </a>
              <a href="/about" className="btn btn-lg btn-ghost">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
