"use client";
import PageHero from "@/components/PageHero";
import { FileText, ArrowRight, CheckCircle, Download, Shield, BookOpen, ExternalLink, AlertCircle } from "lucide-react";

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   ALL CONTENT FROM IIA GLOBAL â€” theiia.org/en/standards
   Verified January 2025
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

const domains = [
  {
    roman: "I",
    title: "Purpose of Internal Auditing",
    desc: "Assists internal auditors and internal audit stakeholders in understanding and articulating the value of internal auditing. Internal auditing strengthens the organisation's ability to create, protect, and sustain value by providing the board and management with independent, risk-based, and objective assurance, advice, insight, and foresight.",
    principles: ["Demonstrate Integrity"],
  },
  {
    roman: "II",
    title: "Ethics and Professionalism",
    desc: "Outlines the behavioural expectations for professional internal auditors, including chief audit executives, other individuals, and any entities that provide internal audit services. Conformance instils trust in the profession and creates an ethical culture within the internal audit function.",
    principles: ["Demonstrate Integrity", "Maintain Objectivity", "Demonstrate Competency", "Exercise Due Professional Care", "Maintain Confidentiality"],
  },
  {
    roman: "III",
    title: "Governing the Internal Audit Function",
    desc: "Outlines the requirements for chief audit executives to work closely with the board to establish the internal audit function, position it independently, and oversee its performance. Describes senior management's responsibilities that support the board's responsibilities.",
    principles: ["Authorized by the Board", "Positioned Independently", "Overseen by the Board"],
  },
  {
    roman: "IV",
    title: "Managing the Internal Audit Function",
    desc: "The chief audit executive is responsible for managing the internal audit function in accordance with the internal audit charter and Global Internal Audit Standards â€” including strategic planning, obtaining and deploying resources, building relationships, communicating with stakeholders, and ensuring performance of the function.",
    principles: ["Plan Strategically", "Manage Resources", "Communicate Effectively", "Enhance Quality"],
  },
  {
    roman: "V",
    title: "Performing Internal Audit Services",
    desc: "Requires internal auditors to effectively plan engagements, conduct engagement work to develop findings and conclusions, collaborate with management to identify recommendations and action plans, and communicate with management throughout the engagement and after it closes.",
    principles: ["Plan Engagements Effectively", "Conduct Engagement Work", "Communicate Engagement Results and Monitor Action Plans"],
  },
];

const principles = [
  "Demonstrate Integrity",
  "Maintain Objectivity",
  "Demonstrate Competency",
  "Exercise Due Professional Care",
  "Maintain Confidentiality",
  "Authorized by the Board",
  "Positioned Independently",
  "Overseen by the Board",
  "Plan Strategically",
  "Manage Resources",
  "Communicate Effectively",
  "Enhance Quality",
  "Plan Engagements Effectively",
  "Conduct Engagement Work",
  "Communicate Engagement Results and Monitor Action Plans",
];

const ippfComponents = [
  {
    code: "GIAS",
    title: "Global Internal Audit Standardsâ„¢",
    type: "Mandatory",
    desc: "The primary mandatory component of the IPPF. Guides the worldwide professional practice of internal auditing. Released January 9, 2024 â€” effective January 9, 2025.",
    color: "var(--green)",
    textColor: "white",
  },
  {
    code: "Topical Requirements",
    title: "Topical Requirements",
    type: "Mandatory",
    desc: "Mandatory components that enhance consistency and quality of internal audit services related to specific audit subjects such as third-party risk, cybersecurity, and more.",
    color: "var(--navy)",
    textColor: "white",
  },
  {
    code: "Global Guidance",
    title: "Global Guidance",
    type: "Recommended",
    desc: "Recommended guidance including Implementation Guides and Global Perspectives. Provides practical advice for applying the Standards and Topical Requirements.",
    color: "var(--green-pale)",
    textColor: "var(--navy)",
  },
];

const codeOfEthicsPrinciples = [
  {
    title: "Integrity",
    desc: "Internal auditors shall perform their work with honesty, diligence, and responsibility. They shall observe the law and make disclosures expected by the law and the profession.",
  },
  {
    title: "Objectivity",
    desc: "Internal auditors shall not participate in any activity or relationship that may impair or be presumed to impair their unbiased assessment. They shall disclose all material facts known to them.",
  },
  {
    title: "Confidentiality",
    desc: "Internal auditors shall be prudent in the use and protection of information acquired in the course of their duties. They shall not use information for any personal gain.",
  },
  {
    title: "Competency",
    desc: "Internal auditors shall apply the knowledge, skills, and experience needed in the performance of internal audit services. They shall continually improve their proficiency.",
  },
];

export default function StandardsPage() {
  return (
    <>
      <PageHero
        label="Standards"
        title="Setting the Bar for"
        highlight="Excellence"
        description="Access the Global Internal Audit Standards and the International Professional Practices Framework â€” the mandatory guidance governing internal audit practice worldwide."
      />

      {/* â”€â”€ Why Standards Matter â”€â”€ */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 80 }}>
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
                The Global Internal Audit Standardsâ„¢ guide the worldwide professional practice
                of internal auditing and serve as a basis for evaluating and elevating the
                quality of the internal audit function. They set forth principles, requirements,
                considerations, and examples for the professional practice of internal auditing globally.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 24 }}>
                IIA Ghana, as a full affiliate of IIA Global, has adopted the new Global
                Internal Audit Standards effective <strong>January 9, 2025</strong> and
                actively promotes their implementation across all member organisations in Ghana.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
                {[
                  "Guides worldwide professional practice of internal auditing",
                  "Provides a basis for evaluating and elevating internal audit quality",
                  "Sets principles, requirements, considerations and examples",
                  "Helps internal auditors achieve the Purpose of Internal Auditing",
                  "Fosters public trust and confidence in organisations",
                ].map((p) => (
                  <div key={p} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <CheckCircle size={15} strokeWidth={2.5}
                      style={{ color: "var(--green-dark)", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.65 }}>{p}</span>
                  </div>
                ))}
              </div>

              {/* New GIAS alert */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "16px 20px",
                background: "var(--green-pale)", border: "1.5px solid var(--green)", borderRadius: 12 }}>
                <AlertCircle size={18} strokeWidth={2} style={{ color: "var(--green-dark)", flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.875rem", marginBottom: 4 }}>
                    New Standards Now in Effect
                  </div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.65 }}>
                    The 2024 Global Internal Audit Standards became effective <strong>January 9, 2025</strong>,
                    replacing the previous 2017 IPPF Standards. All internal audit functions are
                    expected to be in conformance.
                  </p>
                </div>
              </div>
            </div>

            {/* Right â€” stat cards */}
            <div className="reveal from-right stagger-parent"
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { icon: FileText, label: "GIAS 2024",       sub: "Effective Jan 9, 2025",   bg: "var(--green)",      color: "white" },
                { icon: Shield,   label: "Code of Ethics",  sub: "4 Core Principles",       bg: "var(--navy)",       color: "white" },
                { icon: BookOpen, label: "IPPFÂ®",           sub: "Parent Framework",         bg: "var(--green-pale)", color: "var(--navy)" },
                { icon: FileText, label: "15 Principles",   sub: "Across 5 Domains",         bg: "var(--navy-pale)",  color: "var(--navy)" },
              ].map(({ icon: Icon, label, sub, bg, color }) => (
                <div key={label} className="reveal tilt-card"
                  style={{ background: bg, borderRadius: 16, padding: "24px 20px" }}>
                  <Icon size={22} strokeWidth={1.75} style={{
                    color: bg === "var(--green)" || bg === "var(--navy)" ? "rgba(255,255,255,0.8)" : "var(--navy)",
                    marginBottom: 12 }} />
                  <div style={{ color, fontWeight: 700, fontSize: "0.9375rem" }}>{label}</div>
                  <div style={{ color: bg === "var(--green)" || bg === "var(--navy)"
                    ? "rgba(255,255,255,0.55)" : "var(--text-muted)",
                    fontSize: "0.8125rem", marginTop: 4 }}>{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ IPPF Components â”€â”€ */}
      <section id="ippf" style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 52px" }}>
            <span className="eyebrow">The Framework</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              The International Professional{" "}
              <span className="text-gradient-green">Practices FrameworkÂ®</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 14, fontSize: "0.9375rem", lineHeight: 1.75 }}>
              The IPPFÂ® provides internal audit standards, requirements, and guidance that
              offer a structural blueprint and coherent system to facilitate consistent
              development, interpretation, and application of knowledge for the internal
              audit profession.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {ippfComponents.map(({ code, title, type, desc, color, textColor }) => (
              <div key={code} className="reveal tilt-card"
                style={{ background: color, borderRadius: 20, padding: "32px 28px",
                  border: color === "var(--green-pale)" ? "1px solid var(--border)" : "none" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12,
                    background: color === "var(--green)" ? "rgba(255,255,255,0.15)"
                      : color === "var(--navy)" ? "rgba(255,255,255,0.1)" : "var(--navy-pale)",
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <BookOpen size={22} strokeWidth={1.75} style={{
                      color: color === "var(--green)" || color === "var(--navy)" ? "white" : "var(--navy)" }} />
                  </div>
                  <span style={{ fontSize: "0.6875rem", fontWeight: 700, padding: "3px 10px",
                    borderRadius: 100, letterSpacing: "0.06em", textTransform: "uppercase",
                    background: type === "Mandatory" ? "rgba(255,255,255,0.15)" : "var(--green-pale)",
                    color: type === "Mandatory" ? "white" : "var(--green-dark)",
                    border: type === "Mandatory" ? "1px solid rgba(255,255,255,0.2)" : "none" }}>
                    {type}
                  </span>
                </div>
                <div style={{ fontWeight: 800, fontSize: "1.1rem", color: textColor,
                  marginBottom: 8, letterSpacing: "-0.01em" }}>{title}</div>
                <p style={{ color: color === "var(--green)" || color === "var(--navy)"
                  ? "rgba(255,255,255,0.65)" : "var(--text-secondary)",
                  fontSize: "0.875rem", lineHeight: 1.75 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ GIAS 2024 â€” 5 Domains â”€â”€ */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 16px" }}>
            <span className="eyebrow">GIAS 2024</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              The Five <span className="text-gradient-green">Domains</span>
            </h2>
          </div>

          {/* GIAS header card */}
          <div className="reveal" style={{ background: "var(--navy)", borderRadius: 20,
            padding: "28px 36px", marginBottom: 32, marginTop: 32,
            border: "2px solid var(--green)", display: "flex",
            alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
            <div>
              <div style={{ color: "var(--green-mid)", fontWeight: 700, fontSize: "0.75rem",
                letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>
                Global Internal Audit Standardsâ„¢
              </div>
              <div style={{ color: "white", fontWeight: 800, fontSize: "1.25rem",
                letterSpacing: "-0.02em" }}>
                2024 Edition â€” The Redbookâ„¢
              </div>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem",
                marginTop: 6, maxWidth: 500 }}>
                Released January 9, 2024 Â· Effective January 9, 2025 Â· Replaces 2017 IPPF Standards Â·
                Organised into 5 domains with 15 principles
              </p>
            </div>
            <a href="https://www.theiia.org/en/standards/2024-standards/global-internal-audit-standards/"
              target="_blank" rel="noopener noreferrer"
              className="btn btn-md btn-green" style={{ flexShrink: 0 }}>
              View on IIA Global <ExternalLink size={14} />
            </a>
          </div>

          {/* Domain cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {domains.map((d, i) => (
              <div key={d.roman} className="reveal card standards-card-inner"
                style={{ padding: "32px 36px", display: "grid",
                  gridTemplateColumns: "80px 1fr", gap: 28, alignItems: "start" }}>
                {/* Domain number */}
                <div style={{ textAlign: "center" }}>
                  <div style={{ width: 60, height: 60, borderRadius: 16,
                    background: i === 0 ? "var(--green)" : "var(--navy)",
                    display: "flex", flexDirection: "column", alignItems: "center",
                    justifyContent: "center", margin: "0 auto" }}>
                    <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.55rem",
                      fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Domain</span>
                    <span style={{ color: "white", fontWeight: 900, fontSize: "1.25rem",
                      lineHeight: 1 }}>{d.roman}</span>
                  </div>
                </div>
                {/* Content */}
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: "1.0625rem", color: "var(--navy)",
                    marginBottom: 10 }}>Domain {d.roman}: {d.title}</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem",
                    lineHeight: 1.75, marginBottom: 14 }}>{d.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {d.principles.map(p => (
                      <span key={p} style={{ display: "flex", alignItems: "center", gap: 5,
                        padding: "4px 12px", background: "var(--green-pale)",
                        color: "var(--green-dark)", borderRadius: 100,
                        fontSize: "0.75rem", fontWeight: 600 }}>
                        <CheckCircle size={11} strokeWidth={2.5} />
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ 15 Principles â”€â”€ */}
      <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 48px" }}>
            <span className="eyebrow">Core Principles</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              The 15 <span className="text-gradient-green">Principles</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem", lineHeight: 1.7 }}>
              Each principle is supported by standards that contain requirements,
              considerations for implementation, and examples of evidence of conformance.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}
            className="stagger-parent services-grid">
            {principles.map((p, i) => (
              <div key={p} className="card reveal" style={{ padding: "16px 20px",
                display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                  background: "var(--navy)", display: "flex", alignItems: "center",
                  justifyContent: "center" }}>
                  <span style={{ color: "var(--green-mid)", fontWeight: 800,
                    fontSize: "0.75rem" }}>{i + 1}</span>
                </div>
                <span style={{ color: "var(--navy)", fontSize: "0.875rem",
                  fontWeight: 500, lineHeight: 1.4 }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Code of Ethics â”€â”€ */}
      <section id="ethics" style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 48px" }}>
            <span className="eyebrow">IIA Code of Ethics</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Code of <span className="text-gradient-green">Ethics</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem", lineHeight: 1.7 }}>
              The IIA Code of Ethics states the principles and expectations governing the
              behaviour of individuals and organisations in the conduct of internal auditing.
              It is mandatory for all IIA members and CIA holders.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20 }}
            className="stagger-parent lg-grid-2col">
            {codeOfEthicsPrinciples.map(({ title, desc }, i) => (
              <div key={title} className="card reveal tilt-card" style={{ padding: "32px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14,
                    background: i < 2 ? "var(--navy)" : "var(--green-pale)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Shield size={22} strokeWidth={1.75}
                      style={{ color: i < 2 ? "var(--green-mid)" : "var(--green-dark)" }} />
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: "1.125rem",
                    color: "var(--navy)" }}>{title}</h3>
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem",
                  lineHeight: 1.75 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Topical Requirements â”€â”€ */}
      <section id="topical" style={{ background: "var(--navy)", paddingTop: 72, paddingBottom: 72 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}
            className="lg-grid-2col">
            <div className="reveal">
              <span className="eyebrow" style={{ color: "var(--green-mid)" }}>Topical Requirements</span>
              <h2 className="display-md" style={{ color: "white", marginBottom: 16 }}>
                Mandatory Guidance for{" "}
                <span style={{ background: "linear-gradient(135deg,var(--green-mid),var(--green))",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text" }}>Specific Risk Areas</span>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.78, marginBottom: 24 }}>
                Topical Requirements are a mandatory component of the IPPF that provide a
                minimum baseline and relevant criteria for a consistent, comprehensive
                approach to assessing governance, risk management, and control processes
                in particular risk areas.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "Mandatory when providing assurance services on the topic",
                  "Recommended but not required for advisory services",
                  "Each Topical Requirement effective 12 months after issuance",
                  "Covers areas like third-party risk, cybersecurity, and more",
                ].map(p => (
                  <div key={p} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <CheckCircle size={14} strokeWidth={2.5}
                      style={{ color: "var(--green)", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem",
                      lineHeight: 1.65 }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal from-right">
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { title: "Third-Party Risk",   sub: "Issued â€” Effective 2025", active: true },
                  { title: "Cybersecurity",       sub: "Upcoming",               active: false },
                  { title: "Talent Management",   sub: "Public Consultation Q1 2027", active: false },
                ].map(({ title, sub, active }) => (
                  <div key={title} style={{ background: active ? "rgba(91,191,62,0.12)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${active ? "rgba(91,191,62,0.3)" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: 12, padding: "16px 20px",
                    display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ color: "white", fontWeight: 600, fontSize: "0.9375rem" }}>{title}</div>
                      <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem",
                        marginTop: 2 }}>{sub}</div>
                    </div>
                    <span style={{ padding: "3px 10px", borderRadius: 100, fontSize: "0.6875rem",
                      fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase",
                      background: active ? "rgba(91,191,62,0.2)" : "rgba(255,255,255,0.08)",
                      color: active ? "var(--green-mid)" : "rgba(255,255,255,0.4)" }}>
                      {active ? "Active" : "Upcoming"}
                    </span>
                  </div>
                ))}
                <a href="https://www.theiia.org/en/standards/2024-standards/topical-requirements/"
                  target="_blank" rel="noopener noreferrer"
                  className="btn btn-md btn-green" style={{ marginTop: 8, justifyContent: "center" }}>
                  View All Topical Requirements <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Download CTA â”€â”€ */}
      <section style={{ background: "var(--green-tint)", paddingTop: 72, paddingBottom: 72 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
            <span className="eyebrow">Access the Standards</span>
            <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 16 }}>
              Get the Full{" "}
              <span className="text-gradient-green">GIAS 2024</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 32 }}>
              The complete 2024 Global Internal Audit Standards â€” also known as The Redbookâ„¢ â€”
              is available as an eBook and hardcover from the IIA Global bookstore.
              IIA members get exclusive access to the full digital edition.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="https://www.theiia.org/en/standards/2024-standards/global-internal-audit-standards/"
                target="_blank" rel="noopener noreferrer"
                className="btn btn-lg btn-green">
                <Download size={17} /> Access GIAS 2024
              </a>
              <a href="https://www.theiia.org/en/resources/bookstore/"
                target="_blank" rel="noopener noreferrer"
                className="btn btn-lg btn-navy">
                IIA Bookstore <ExternalLink size={15} />
              </a>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem", marginTop: 20 }}>
              IIA Ghana members receive access through their IIA Global membership.{" "}
              <a href="/membership" style={{ color: "var(--green-dark)", fontWeight: 600,
                textDecoration: "none" }}>Join IIA Ghana</a> to get access.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

