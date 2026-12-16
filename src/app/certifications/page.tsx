"use client";
import PageHero from "@/components/PageHero";
import { Award, CheckCircle, ArrowRight, BookOpen, Globe, Clock, ExternalLink, AlertCircle, Users, Zap } from "lucide-react";

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   CONTENT VERIFIED FROM: theiia.org/en/certifications
   IIA Ghana certifications page (original site)
   NOTE: CCSA, CFSA and CGAP were DISCONTINUED in 2021.
   The IIA stopped accepting new applications. These are
   NOT listed here to avoid misleading candidates.
   Active certifications: CIA, IAP, CRMA only.
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

const certs = [
  {
    code: "CIAÂ®",
    name: "Certified Internal Auditor",
    description: "The only globally recognised certification for internal auditors. Since 1974, the CIA has been the gold standard by which individuals demonstrate competency and professionalism in internal auditing. Join more than 220,000 CIAs from 170 countries who have achieved this highly respected global credential. Your path to CIA is tailored to your experience â€” choose from Traditional, Accelerated, or Student pathways.",
    parts: [
      "Part 1: Essentials of Internal Auditing",
      "Part 2: Practice of Internal Auditing",
      "Part 3: Business Knowledge for Internal Auditing",
    ],
    eligibility: "Bachelor's degree (or equivalent) and 24 months of internal audit experience. Character reference required. Three pathways available: Traditional, Accelerated (for CPAs/CAs), and Student.",
    featured: true,
    badge: "Most Popular",
    cpeRequired: "40 CPE hours per year for renewal",
    link: "https://www.theiia.org/en/certifications/cia/",
    applyLink: "https://www.theiia.org/en/certifications/access-ccms",
  },
  {
    code: "IAPâ„¢",
    name: "Internal Audit Practitioner",
    description: "Earn your IAP designation through the CIA Part 1 exam and demonstrate your aptitude and foundational knowledge of The IIA Standards. Ideal for university students, rotational auditors, and new auditors entering the internal audit profession. The IAP is a stepping stone toward the full CIA designation.",
    parts: [
      "Part 1 of CIA exam only",
      "125 multiple choice questions",
      "150-minute exam",
    ],
    eligibility: "No prerequisite required. Ideal for students, beginner internal auditors, and rotational internal auditors. Discounts for IIA members and students.",
    featured: false,
    badge: "Entry Level",
    cpeRequired: "20 CPE hours per year for renewal",
    link: "https://www.theiia.org/en/certifications/",
    applyLink: "https://www.theiia.org/en/certifications/access-ccms",
  },
  {
    code: "CRMAÂ®",
    name: "Certification in Risk Management Assurance",
    description: "The only risk management assurance certification for internal auditors. The CRMA reflects in-depth organisational knowledge and advanced skillsets required to provide effective risk management assurance to audit committees and executive management. CIA designation is NOT required.",
    parts: [
      "Single-part examination",
      "150-minute exam, 120 questions",
      "Covers risk management governance and assurance",
    ],
    eligibility: "No CIA prerequisite required. No prerequisite certification needed. Open to all internal audit professionals. Discounts for IIA members.",
    featured: false,
    badge: "Specialisation",
    cpeRequired: "20 CPE hours per year for renewal",
    link: "https://www.theiia.org/en/certifications/",
    applyLink: "https://www.theiia.org/en/certifications/access-ccms",
  },
];

const ciaPaths = [
  {
    icon: Users,
    title: "Traditional Pathway",
    desc: "Complete all 3 parts of the CIA exam. The standard path for most internal audit professionals.",
    badge: "Most Popular",
    color: "var(--green)",
  },
  {
    icon: Zap,
    title: "Accelerated Pathway",
    desc: "Available to qualified CPAs, CAs, CISAs, and other designated professionals. One-part Challenge Exam.",
    badge: "For Qualified Professionals",
    color: "var(--navy)",
  },
  {
    icon: BookOpen,
    title: "Student Pathway",
    desc: "Designed for university students and recent graduates entering the internal audit profession.",
    badge: "For Students",
    color: "var(--navy-soft)",
  },
];

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        label="Certifications"
        title="Globally Recognised"
        highlight="Credentials"
        description="Earning a professional credential is essential to strengthening your knowledge base and distinguishing yourself from your peers. â€” theiia.org"
      />

      {/* â”€â”€ Why certify â”€â”€ */}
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

      {/* â”€â”€ Active Certifications â”€â”€ */}
      <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 52px" }}>
            <span className="eyebrow">IIA Certifications</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Active <span className="text-gradient-green">Certifications</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem", lineHeight: 1.7 }}>
              The IIA currently offers three active certification programmes. All are
              administered globally through IIA Global and locally supported by IIA Ghana.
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
                    color: cert.featured ? "rgba(255,255,255,0.7)" : "var(--text-secondary)",
                    marginBottom: 12 }}>
                    {cert.name}
                  </p>
                  {/* CPE renewal */}
                  <div style={{ padding: "8px 12px", borderRadius: 8,
                    background: cert.featured ? "rgba(255,255,255,0.08)" : "var(--green-tint)",
                    border: `1px solid ${cert.featured ? "rgba(255,255,255,0.1)" : "var(--border-soft)"}` }}>
                    <div style={{ color: cert.featured ? "rgba(255,255,255,0.4)" : "var(--text-muted)",
                      fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.06em",
                      textTransform: "uppercase", marginBottom: 2 }}>CPE Renewal</div>
                    <div style={{ color: cert.featured ? "var(--green-mid)" : "var(--green-dark)",
                      fontSize: "0.75rem", fontWeight: 600 }}>{cert.cpeRequired}</div>
                  </div>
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
                      Learn More <ExternalLink size={14} />
                    </a>
                    <a href={cert.applyLink} target="_blank" rel="noopener noreferrer"
                      className="btn btn-md"
                      style={{ background: cert.featured ? "rgba(255,255,255,0.1)" : "var(--green-tint)",
                        color: cert.featured ? "white" : "var(--navy)",
                        border: `1px solid ${cert.featured ? "rgba(255,255,255,0.2)" : "var(--border)"}` }}>
                      Apply via CCMS <ExternalLink size={14} />
                    </a>
                    <a href="mailto:info@iiaghana.com.gh?subject=Certification Enquiry"
                      className="btn btn-md"
                      style={{ background: "transparent",
                        color: cert.featured ? "rgba(255,255,255,0.65)" : "var(--text-muted)",
                        border: `1px solid ${cert.featured ? "rgba(255,255,255,0.15)" : "var(--border-soft)"}` }}>
                      Contact IIA Ghana
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ CIA Pathways â”€â”€ */}
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 48px" }}>
            <span className="eyebrow">CIA Exam Pathways</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Your Path to <span className="text-gradient-green">CIAÂ®</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem", lineHeight: 1.7 }}>
              The CIA offers multiple pathways tailored to your background and experience.
              You have three years from acceptance into the program to complete all requirements.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {ciaPaths.map(({ icon: Icon, title, desc, badge, color }) => (
              <div key={title} className="card reveal tilt-card" style={{ padding: "32px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: color,
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={22} strokeWidth={1.75} style={{ color: "white" }} />
                  </div>
                  <span style={{ fontSize: "0.6875rem", fontWeight: 700, padding: "3px 10px",
                    borderRadius: 100, background: "var(--green-pale)", color: "var(--green-dark)" }}>
                    {badge}
                  </span>
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "var(--navy)", marginBottom: 10 }}>{title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.75, marginBottom: 20 }}>{desc}</p>
                <a href="https://www.theiia.org/en/certifications/cia/"
                  target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--green-dark)",
                    fontSize: "0.8125rem", fontWeight: 600, textDecoration: "none" }}>
                  View Requirements <ExternalLink size={12} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Pricing & Application note â”€â”€ */}
      <section style={{ background: "var(--green-tint)", paddingTop: 56, paddingBottom: 56 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
            className="stagger-parent lg-grid-2col">

            {/* Pricing note */}
            <div className="card reveal" style={{ padding: "28px 28px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--navy)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Award size={18} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                </div>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
                  Pricing for IIA Ghana Members
                </div>
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.75, marginBottom: 14 }}>
                Certification pricing for IIA Ghana members differs from global pricing and is
                administered through the IIA Ghana Secretariat. Contact us for local pricing
                that applies to you as a Ghana member.
              </p>
              <a href="mailto:info@iiaghana.com.gh?subject=Certification Pricing Enquiry"
                className="btn btn-sm btn-outline-green">
                Ask IIA Ghana <ArrowRight size={13} />
              </a>
            </div>

            {/* How to apply */}
            <div className="card reveal" style={{ padding: "28px 28px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--green)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <CheckCircle size={18} strokeWidth={1.75} style={{ color: "white" }} />
                </div>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
                  How to Apply
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
                {[
                  "Gather required documents (proof of education, photo ID)",
                  "Create an account or sign into IIA CCMS",
                  "Select your certification programme",
                  "Submit application and pay",
                  "Register and schedule your exam",
                ].map((step, i) => (
                  <div key={step} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: "var(--green)",
                      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ color: "white", fontSize: "0.6rem", fontWeight: 800 }}>{i + 1}</span>
                    </div>
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.8125rem",
                      lineHeight: 1.6 }}>{step}</span>
                  </div>
                ))}
              </div>
              <a href="https://www.theiia.org/en/certifications/access-ccms"
                target="_blank" rel="noopener noreferrer"
                className="btn btn-sm btn-green">
                Go to IIA CCMS <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ CIA Prep at IIA Ghana â”€â”€ */}
      <section style={{ background: "white", paddingTop: 72, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ background: "var(--navy)", borderRadius: 24,
            padding: "52px 48px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 32,
              alignItems: "center" }} className="lg-grid-2col">
              <div>
                <span className="eyebrow" style={{ color: "var(--green-mid)" }}>IIA Ghana CIA Support</span>
                <h2 style={{ color: "white", fontWeight: 700, fontSize: "1.5rem",
                  letterSpacing: "-0.02em", marginBottom: 14 }}>
                  CIA Exam Preparation Support in Ghana
                </h2>
                <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.78, marginBottom: 20 }}>
                  IIA Ghana provides CIA exam preparation courses, study support, and
                  local application guidance. Contact the Secretariat to learn about
                  upcoming CIA prep programmes and how IIA Ghana can support your
                  certification journey.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a href="/learning" className="btn btn-md btn-green">
                    View CIA Prep Courses <ArrowRight size={15} />
                  </a>
                  <a href="https://www.theiia.org/en/certifications/cia/"
                    target="_blank" rel="noopener noreferrer"
                    className="btn btn-md btn-ghost">
                    Full CIA Details on IIA Global <ExternalLink size={14} />
                  </a>
                </div>
              </div>
              <div style={{ flexShrink: 0 }}>
                <div style={{ background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.25)",
                  borderRadius: 16, padding: "24px 28px", textAlign: "center" }}>
                  <div style={{ color: "var(--green-mid)", fontWeight: 900, fontSize: "2.5rem",
                    letterSpacing: "-0.03em", lineHeight: 1 }}>220,000+</div>
                  <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem", marginTop: 4 }}>
                    CIAs worldwide
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", marginTop: 2 }}>
                    in 170 countries
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Discontinued notice â”€â”€ */}
      <section style={{ background: "var(--green-tint)", paddingTop: 48, paddingBottom: 48 }}>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 760, margin: "0 auto",
            background: "white", borderRadius: 14, padding: "24px 28px",
            border: "1px solid var(--border)", display: "flex", gap: 14, alignItems: "flex-start" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "#FEF3C7",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <AlertCircle size={18} strokeWidth={2} style={{ color: "#D97706" }} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem", marginBottom: 6 }}>
                Note on CCSAÂ®, CFSAÂ® and CGAPÂ® Certifications
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.75 }}>
                The IIA discontinued the CCSA (Certification in Control Self-Assessment),
                CFSA (Certified Financial Services Auditor), and CGAP (Certified Government
                Auditing Professional) programmes in 2021. No new applications are being
                accepted. Existing holders retain their designations provided they maintain
                their CPE requirements. For more information visit{" "}
                <a href="https://www.theiia.org/en/certifications/"
                  target="_blank" rel="noopener noreferrer"
                  style={{ color: "var(--green-dark)", fontWeight: 600, textDecoration: "none" }}>
                  theiia.org/en/certifications <ExternalLink size={11} style={{ display: "inline", verticalAlign: "middle" }} />
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

