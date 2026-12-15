"use client";
import PageHero from "@/components/PageHero";
import { Award, CheckCircle, ArrowRight, BookOpen, Globe, Clock } from "lucide-react";

const certs = [
  {
    code: "CIA®",
    name: "Certified Internal Auditor",
    description: "The CIA is the only globally-accepted certification for internal auditors and remains the standard by which individuals demonstrate their competency and professionalism in the internal auditing field. Established by The IIA in 1974, over 200,000 CIA certifications have been awarded worldwide.",
    parts: [
      "Part 1: Essentials of Internal Auditing",
      "Part 2: Practice of Internal Auditing",
      "Part 3: Business Knowledge for Internal Auditing",
    ],
    eligibility: "Must have a bachelor's degree (or equivalent) and two years of internal audit experience. Character reference required.",
    featured: true,
    badge: "Most Sought After",
  },
  {
    code: "CRMA®",
    name: "Certification in Risk Management Assurance",
    description: "The CRMA validates an internal auditor's ability to provide assurance on risk management processes and plays a key role in ERM. Designed for CIA holders ready to specialise in risk management assurance.",
    parts: [
      "Single-part examination",
      "Builds directly on CIA foundation",
      "Focus on ERM concepts and governance",
    ],
    eligibility: "Must be an active CIA certificate holder.",
    featured: false,
    badge: "Specialisation",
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
    eligibility: "No prerequisite certification required. Professional experience in internal auditing or related field.",
    featured: false,
    badge: "Specialisation",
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

      {/* Intro */}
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

      {/* Certification cards */}
      <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 52px" }}>
            <span className="eyebrow">IIA Certifications</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Available <span className="text-gradient-green">Certifications</span>
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {certs.map((cert) => (
              <div key={cert.code} className="reveal tilt-card cert-card-inner"
                style={{
                  background: cert.featured ? "var(--navy)" : "white",
                  border: cert.featured ? "2px solid var(--green)" : "1px solid var(--border)",
                  borderRadius: 20, padding: "36px 36px",
                  display: "grid", gridTemplateColumns: "220px 1fr",
                  gap: 36, alignItems: "start",
                }}
              >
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
                    color: cert.featured ? "var(--green-mid)" : "var(--green-dark)", display: "inline-block", marginBottom: 10 }}>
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
                        textTransform: "uppercase", color: cert.featured ? "var(--green-mid)" : "var(--green-dark)",
                        marginBottom: 10 }}>Exam Structure</div>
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
                        textTransform: "uppercase", color: cert.featured ? "var(--green-mid)" : "var(--green-dark)",
                        marginBottom: 10 }}>Eligibility</div>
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

                  <button className={`btn btn-md ${cert.featured ? "btn-green" : "btn-outline-green"}`}>
                    Learn More <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ background: "var(--navy)", borderRadius: 24, padding: "52px 48px",
            textAlign: "center" }}>
            <h2 className="display-md" style={{ color: "white", marginBottom: 16 }}>
              Ready to Earn Your <span className="text-gradient-green">CIA®</span>?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.55)", maxWidth: 480, margin: "0 auto 32px",
              lineHeight: 1.78 }}>
              IIA Ghana offers CIA exam preparation courses, study materials, and exam
              application support. Contact us today to begin your certification journey.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/learning" className="btn btn-lg btn-green">
                View Prep Courses <ArrowRight size={17} />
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
