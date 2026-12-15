"use client";
import PageHero from "@/components/PageHero";
import { Target, Eye, Heart, CheckCircle, Globe, Users, Award, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

/* ── Verified from IIA Ghana official sources & LinkedIn ── */

const values = [
  {
    icon: Target,
    title: "Mission",
    text: "To provide dynamic leadership for the global profession of internal auditing in Ghana through advocacy, education, standards, and certification, while serving members and stakeholders with cutting-edge information and new trends in professional development.",
  },
  {
    icon: Eye,
    title: "Vision",
    text: "To be recognised as the leading voice and principal advocate for internal auditing in Ghana — an institute whose members are indispensable to effective governance, risk management, and control in every organisation they serve.",
  },
  {
    icon: Heart,
    title: "Values",
    text: "Integrity, objectivity, professionalism, accountability, continuous improvement, and commitment to advancing the internal audit profession — guided at all times by the IIA Code of Ethics.",
  },
];

const milestones = [
  { year: "2001", label: "IIA Ghana Founded",         desc: "Formally established as a full affiliate of the global IIA organisation under the laws of the Republic of Ghana." },
  { year: "2004", label: "CIA Programme Launched",    desc: "First Certified Internal Auditor exam preparation programme in Ghana introduced." },
  { year: "2012", label: "AFIIA Founding Member",     desc: "Became a founding member of the African Federation of Institutes of Internal Auditors (AFIIA), representing West Africa." },
  { year: "2024", label: "New GIAS Adopted",          desc: "Adopted the new Global Internal Audit Standards (GIAS), effective January 2025 — the most significant update in decades." },
  { year: "2025", label: "3rd AFIIA Leadership Forum",desc: "Hosted the 3rd AFIIA Leadership Workshop Forum in Accra under the theme \"Enhancing Strategic Growth and Partnership\"." },
  { year: "2026", label: "25th Anniversary",          desc: "Celebrated 25 years of excellence under the theme \"Our Legacy, Impact and Future\" with a National Conference & Awards Night at Alisa Hotel, Accra." },
];

/* ── Current Governing Council (inducted August 2026, 2-year term) ── */
const leadership = [
  {
    name: "Mr. Ebenezer Kwadwo Omari-Mireku",
    title: "President",
    initials: "EO",
    color: "var(--green)",
    desc: "Leads the Governing Council and champions the advancement of internal auditing across Ghana. Inducted as President in August 2026 for a 2-year term.",
  },
  {
    name: "Ing. (Dr.) Kweku Obeng-Kenzo",
    title: "Immediate Past President",
    initials: "KO",
    color: "var(--navy)",
    desc: "Former President who steered IIA Ghana through significant milestones including the GIAS 2024 adoption and the 3rd AFIIA Leadership Forum.",
  },
  {
    name: "Elizabeth Kwarteng Tei",
    title: "Council Member",
    initials: "EK",
    color: "var(--navy-soft)",
    desc: "FCCA, CIA, CRMA, CSOE, MIoD. Senior Manager, Governance, Risk and Compliance Services. Elected to the Governing Council in 2025.",
  },
  {
    name: "Michael Opare-Ansah",
    title: "Council Member",
    initials: "MO",
    color: "var(--navy-soft)",
    desc: "FCCA, CISA, CA, MSc, BSc. Brings deep expertise in information systems audit and financial assurance to the Governing Council.",
  },
  {
    name: "Brenda Mills-Pappoe",
    title: "Council Member",
    initials: "BM",
    color: "var(--navy-soft)",
    desc: "CIA, CRMA, FCCA, EMBA. Manager, Management Audits at Volta River Authority (VRA). Elected to represent internal audit practitioners.",
  },
  {
    name: "Harriet Akua Karikari",
    title: "Council Member",
    initials: "HK",
    color: "var(--navy-soft)",
    desc: "FCA, MIoD, MBA, BCom. Provides strategic governance oversight and advocates for professional excellence across the Institute.",
  },
  {
    name: "Benjamin Nkrumah",
    title: "Council Member",
    initials: "BN",
    color: "var(--navy-soft)",
    desc: "CISA, MBA, MPA. Contributes expertise in information systems audit, public administration, and risk-based internal auditing.",
  },
  {
    name: "Joseph Zumasigee",
    title: "Past President / Council Member",
    initials: "JZ",
    color: "var(--navy)",
    desc: "Speaker, Business Leader, Chartered Accountant and Audit Executive. Former President of IIA Ghana who advanced the Institute's strategic positioning.",
  },
];

const specialties = [
  "Internal Audit",
  "Corporate Governance",
  "Enterprise Risk Management",
  "Members Professional Development",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About IIA Ghana"
        title="Who We"
        highlight="Are"
        description="The Institute of Internal Auditors Ghana — a non-profit professional organisation dedicated to the development and expansion of internal auditing since 2001."
      />

      {/* ── Mission / Vision / Values ── */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 56px" }}>
            <span className="eyebrow">Our Foundation</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Mission, Vision &{" "}
              <span className="text-gradient-green">Values</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}
            className="stagger-parent services-grid">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card reveal tilt-card" style={{ padding: "36px 28px" }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "var(--green-pale)",
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <Icon size={22} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1.125rem", color: "var(--navy)", marginBottom: 12 }}>{title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.75 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section style={{ background: "var(--green-tint)", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}
            className="lg-grid-2col">

            <div className="reveal from-left">
              <span className="eyebrow">Our Story</span>
              <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 24 }}>
                25 Years of Advancing the{" "}
                <span className="text-gradient-green">Profession</span>
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.78, marginBottom: 16 }}>
                The Institute of Internal Auditors Ghana (IIA Ghana) is registered under the
                laws of the Republic of Ghana as a non-profit professional organisation
                dedicated to the development and expansion of the practice of internal auditing.
                Founded in 2001, the Institute has grown into the premier body for internal
                audit professionals in Ghana.
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.78, marginBottom: 16 }}>
                IIA Ghana is a full-fledged affiliate of the global internal audit family
                with IIA Inc. as the global headquarters, actively pursuing collaboration
                and partnership with sister national institutes — particularly across Africa —
                and is a founding member of the African Federation of Institutes of Internal
                Auditors (AFIIA).
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.78, marginBottom: 32 }}>
                The Institute currently represents West Africa on the AFIIA governing council
                and in 2025 hosted the 3rd AFIIA Leadership Workshop Forum in Accra under
                the theme <em>&ldquo;Enhancing Strategic Growth and Partnership&rdquo;</em>.
                In 2026, IIA Ghana proudly celebrated its 25th anniversary under the theme
                <em>&ldquo;Our Legacy, Impact and Future&rdquo;</em>.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                {[
                  "Full affiliate of IIA Global since 2001",
                  "Founding member of AFIIA — representing West Africa",
                  "Adopted the new Global Internal Audit Standards (GIAS) 2024",
                  "Partnering with public, private and civil society organisations",
                  "Dedicated to promoting ethics, accountability and professional excellence",
                ].map((p) => (
                  <div key={p} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: "var(--green-pale)",
                      border: "1.5px solid var(--green)", display: "flex", alignItems: "center",
                      justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <CheckCircle size={12} strokeWidth={2.5} style={{ color: "var(--green-dark)" }} />
                    </div>
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.65 }}>{p}</span>
                  </div>
                ))}
              </div>

              {/* Specialties */}
              <div style={{ background: "white", borderRadius: 14, padding: "20px 24px",
                border: "1px solid var(--border-soft)" }}>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.8125rem",
                  marginBottom: 12, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  Areas of Specialisation
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {specialties.map(s => (
                    <span key={s} style={{ padding: "5px 12px", background: "var(--green-pale)",
                      color: "var(--green-dark)", borderRadius: 100, fontSize: "0.8125rem", fontWeight: 600 }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="reveal from-right">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { icon: Globe,  label: "IIA Global Members",    value: "270,000+", bg: "var(--navy)",      color: "white",           iconBg: "rgba(255,255,255,0.1)" },
                  { icon: Award,  label: "CIA Certifications",    value: "200,000+", bg: "var(--green)",     color: "white",           iconBg: "rgba(255,255,255,0.15)" },
                  { icon: Users,  label: "Countries Represented", value: "170+",     bg: "var(--green-pale)",color: "var(--navy)",     iconBg: "var(--green-pale)" },
                  { icon: Target, label: "Years of IIA Ghana",    value: "25",       bg: "var(--navy-pale)", color: "var(--navy)",     iconBg: "var(--navy-pale)" },
                ].map(({ icon: Icon, label, value, bg, color, iconBg }) => (
                  <div key={label} className="tilt-card" style={{ background: bg, borderRadius: 16, padding: "24px 20px" }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: iconBg,
                      display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                      <Icon size={18} strokeWidth={1.75}
                        style={{ color: bg === "var(--navy)" || bg === "var(--green)" ? "white" : "var(--navy)" }} />
                    </div>
                    <div style={{ color, fontWeight: 800, fontSize: "1.75rem",
                      letterSpacing: "-0.03em", lineHeight: 1 }}>{value}</div>
                    <div style={{ color: bg === "var(--navy)" || bg === "var(--green)"
                      ? "rgba(255,255,255,0.65)" : "var(--text-secondary)",
                      fontSize: "0.8125rem", marginTop: 6 }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* 25th Anniversary callout */}
              <div style={{ marginTop: 20, background: "var(--navy)", borderRadius: 16, padding: "24px",
                border: "2px solid var(--green)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(91,191,62,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Award size={18} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                  </div>
                  <div style={{ color: "var(--green-mid)", fontWeight: 700, fontSize: "0.875rem" }}>
                    25th Anniversary — 2026
                  </div>
                </div>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.8125rem", lineHeight: 1.65 }}>
                  IIA Ghana celebrated 25 years of excellence under the theme{" "}
                  <em style={{ color: "var(--green-mid)" }}>&ldquo;Our Legacy, Impact and Future&rdquo;</em>{" "}
                  with a National Conference & Awards Night at Alisa Hotel, Accra.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Milestones ── */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 56px" }}>
            <span className="eyebrow">Our Journey</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Key <span className="text-gradient-green">Milestones</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {milestones.map(({ year, label, desc }) => (
              <div key={year} className="card reveal"
                style={{ padding: "28px 24px", borderLeft: "4px solid var(--green)" }}>
                <div style={{ color: "var(--green-dark)", fontWeight: 800, fontSize: "1.5rem",
                  letterSpacing: "-0.03em", marginBottom: 8 }}>{year}</div>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem", marginBottom: 8 }}>{label}</div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Governing Council ── */}
      <section style={{ background: "var(--green-tint)", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 56px" }}>
            <span className="eyebrow">Governance</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Governing <span className="text-gradient-green">Council</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem", lineHeight: 1.7 }}>
              IIA Ghana is governed by an elected Governing Council that provides strategic
              direction and oversight of the Institute&apos;s activities. The current council
              was inaugurated in August 2026 for a two-year term.
            </p>
          </div>

          {/* President — full width featured card */}
          <div className="reveal" style={{ marginBottom: 20 }}>
            <div style={{ background: "var(--navy)", borderRadius: 20, padding: "36px 40px",
              border: "2px solid var(--green)", display: "grid",
              gridTemplateColumns: "auto 1fr", gap: 28, alignItems: "center" }}
              className="lg-grid-2col">
              <div style={{ width: 72, height: 72, borderRadius: 20, flexShrink: 0,
                background: "var(--green)", display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 8px 24px rgba(91,191,62,0.4)" }}>
                <span style={{ color: "white", fontWeight: 900, fontSize: "1.25rem" }}>EO</span>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                  <span style={{ color: "white", fontWeight: 800, fontSize: "1.25rem",
                    letterSpacing: "-0.02em" }}>Mr. Ebenezer Kwadwo Omari-Mireku</span>
                  <span style={{ background: "var(--green)", color: "white", fontSize: "0.6875rem",
                    fontWeight: 700, padding: "3px 10px", borderRadius: 100,
                    letterSpacing: "0.06em", textTransform: "uppercase" }}>President</span>
                </div>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                  Leads the Governing Council and champions the advancement of internal auditing
                  across Ghana. Inaugurated as President in August 2026 for a two-year term.
                  A distinguished speaker, business leader, and audit professional dedicated to
                  elevating the internal audit profession in Ghana and across Africa.
                </p>
              </div>
            </div>
          </div>

          {/* Rest of council */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {leadership.slice(1).map(({ name, title, initials, color, desc }) => (
              <div key={`${name}-${title}`} className="card reveal tilt-card"
                style={{ padding: "28px 24px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                  background: color,
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "white", fontWeight: 700, fontSize: "0.875rem" }}>{initials}</span>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
                    marginBottom: 2 }}>{name}</div>
                  <div style={{ color: "var(--green-dark)", fontWeight: 600, fontSize: "0.8125rem",
                    marginBottom: 8 }}>{title}</div>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem", lineHeight: 1.6 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section style={{ background: "var(--green-tint)", paddingTop: 72, paddingBottom: 72 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}
            className="lg-grid-2col">

            <div className="reveal">
              <span className="eyebrow">Get In Touch</span>
              <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 20 }}>
                Contact IIA Ghana
              </h2>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 32 }}>
                Reach out to us for membership enquiries, training registrations, or any
                information about the Institute and its programmes.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { icon: MapPin, label: "Address", value: "Association Building, Civil Servants Housing, 2nd Floor, Accra, Ghana" },
                  { icon: Phone,  label: "Phone",   value: "+233 302 684 879" },
                  { icon: Mail,   label: "Email",   value: "info@iiaghana.com.gh" },
                  { icon: Globe,  label: "Website", value: "www.iiaghana.com.gh" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: 14,
                    padding: "14px 18px", background: "white", borderRadius: 12,
                    border: "1px solid var(--border-soft)" }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--green-pale)",
                      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={16} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                    </div>
                    <div>
                      <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 700,
                        letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 2 }}>{label}</div>
                      <div style={{ color: "var(--navy)", fontSize: "0.9rem", fontWeight: 500 }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 10 }}>
                <a href="https://www.linkedin.com/company/the-institute-of-internal-auditors-ghana"
                  target="_blank" rel="noopener noreferrer"
                  className="btn btn-sm btn-navy" style={{ gap: 6 }}>
                  <ExternalLink size={13} /> LinkedIn
                </a>
                <a href="https://www.theiia.org/en/affiliates/" target="_blank" rel="noopener noreferrer"
                  className="btn btn-sm btn-outline-green" style={{ gap: 6 }}>
                  <Globe size={13} /> IIA Global
                </a>
              </div>
            </div>

            <div className="reveal from-right" style={{ background: "white", border: "1px solid var(--border)",
              borderRadius: 20, padding: 32, boxShadow: "0 4px 20px rgba(13,43,110,0.08)" }}>
              <h3 style={{ color: "var(--navy)", fontWeight: 700, fontSize: "1.125rem", marginBottom: 20 }}>
                Send Us a Message
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { ph: "Your Name",      type: "text"  },
                  { ph: "Email Address",  type: "email" },
                  { ph: "Subject",        type: "text"  },
                ].map(({ ph, type }) => (
                  <input key={ph} type={type} placeholder={ph}
                    style={{ width: "100%", padding: "11px 14px", border: "1.5px solid var(--border)",
                      borderRadius: 10, fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                      fontFamily: "inherit", transition: "border-color 0.15s" }}
                    onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
                    onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
                  />
                ))}
                <textarea placeholder="Your message..."
                  style={{ width: "100%", padding: "11px 14px", border: "1.5px solid var(--border)",
                    borderRadius: 10, fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                    fontFamily: "inherit", minHeight: 110, resize: "vertical",
                    transition: "border-color 0.15s" }}
                  onFocus={e => { (e.currentTarget as HTMLTextAreaElement).style.borderColor = "var(--green)"; }}
                  onBlur={e =>  { (e.currentTarget as HTMLTextAreaElement).style.borderColor = "var(--border)"; }}
                />
                <button className="btn btn-md btn-green" style={{ justifyContent: "center" }}>
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
