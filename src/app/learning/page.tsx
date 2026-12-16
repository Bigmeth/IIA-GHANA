"use client";
import PageHero from "@/components/PageHero";
import { BookOpen, Calendar, Clock, MapPin, ArrowRight, Users, Award, Zap, Mail } from "lucide-react";

const programmes = [
  {
    type: "Professional Training", featured: true, cpe: 16,
    title: "Auditing Third Party Risk and Cloud Assurance",
    desc: "A 2-day professional training covering identification, assessment, and auditing of third-party, outsourcing, vendor management, and cloud-related risks. Equips participants with practical skills to add value in the evolving digital landscape.",
    date: "Contact IIA Ghana for next scheduled date",
    location: "Sunlodge Hotel, Accra",
    duration: "2 Days",
  },
  {
    type: "Workshop", featured: false, cpe: 16,
    title: "Risk-Based Internal Auditing",
    desc: "Hands-on workshop covering risk identification, risk-based audit planning, execution, and reporting for effective risk-based audit engagements.",
    date: "Contact for schedule",
    location: "IIA Ghana Training Centre, Accra",
    duration: "2 Days",
  },
  {
    type: "Seminar", featured: false, cpe: 8,
    title: "Data Analytics in Internal Audit",
    desc: "Learn to leverage data analytics tools to improve audit efficiency, detect anomalies, and add deeper analytical value to your organisation.",
    date: "Contact for schedule",
    location: "Virtual / In-person",
    duration: "1 Day",
  },
  {
    type: "CIA Exam Prep", featured: false, cpe: 20,
    title: "CIA Part 1 — Essentials of Internal Auditing",
    desc: "Comprehensive preparation course for CIA Part 1, covering the mandatory guidance of the IPPF, internal control, risk management, and governance concepts.",
    date: "Contact for schedule",
    location: "IIA Ghana Training Centre, Accra",
    duration: "2 Weeks",
  },
  {
    type: "CIA Exam Prep", featured: false, cpe: 20,
    title: "CIA Part 2 — Practice of Internal Auditing",
    desc: "Preparation course for CIA Part 2, covering managing the internal audit engagement, fraud considerations, and audit tools and techniques.",
    date: "Contact for schedule",
    location: "IIA Ghana Training Centre, Accra",
    duration: "2 Weeks",
  },
  {
    type: "Workshop", featured: false, cpe: 8,
    title: "Fraud Awareness and Detection for Internal Auditors",
    desc: "Equips internal auditors with the knowledge and skills to identify fraud risks, red flags, and implement effective anti-fraud controls.",
    date: "Contact for schedule",
    location: "Accra",
    duration: "1 Day",
  },
];

export default function LearningPage() {
  return (
    <>
      <PageHero
        label="Learning & CPE"
        title="Grow Your"
        highlight="Expertise"
        description="IIA Ghana provides tailored, solutions-based, action-oriented learning — from CIA exam preparation to specialised professional training programmes."
      />

      {/* ── Value props ── */}
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 60 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}
            className="stagger-parent services-grid">
            {[
              { icon: Award, title: "CPE Accredited",       desc: "All IIA Ghana programmes are accredited for Continuing Professional Education (CPE) hours recognised globally." },
              { icon: Users, title: "Expert Facilitators",  desc: "Learn from experienced internal audit practitioners, CIA holders, and subject matter experts." },
              { icon: Zap,   title: "Practical & Relevant", desc: "Content is tailored to the Ghanaian and African business environment with real-world case studies." },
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

      {/* ── Programmes ── */}
      <section id="cia-prep" style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 52px" }}>
            <span className="eyebrow">Training Calendar</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Available <span className="text-gradient-green">Programmes</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem" }}>
              To register for any programme, contact the IIA Ghana Secretariat directly.
              All registrations are processed through the Secretariat.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {programmes.map((p) => (
              <div key={p.title} className="reveal tilt-card"
                style={{
                  background: p.featured ? "var(--navy)" : "white",
                  border: p.featured ? "2px solid var(--green)" : "1px solid var(--border)",
                  borderRadius: 18, overflow: "hidden",
                  display: "flex", flexDirection: "column",
                }}>
                {/* Card header */}
                <div style={{ padding: "16px 20px",
                  borderBottom: p.featured ? "1px solid rgba(255,255,255,0.1)" : "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <BookOpen size={14} strokeWidth={2}
                      style={{ color: p.featured ? "var(--green-mid)" : "var(--text-muted)" }} />
                    <span style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: p.featured ? "var(--green-mid)" : "var(--text-muted)" }}>
                      {p.type}
                    </span>
                  </div>
                  <span className="badge badge-green">{p.cpe} CPE</span>
                </div>

                {/* Card body */}
                <div style={{ padding: "24px 20px", flex: 1,
                  display: "flex", flexDirection: "column", gap: 14 }}>
                  <h3 style={{ fontWeight: 700, fontSize: "0.9375rem", lineHeight: 1.4,
                    color: p.featured ? "white" : "var(--navy)" }}>{p.title}</h3>
                  <p style={{ color: p.featured ? "rgba(255,255,255,0.55)" : "var(--text-secondary)",
                    fontSize: "0.8125rem", lineHeight: 1.7, flex: 1 }}>{p.desc}</p>

                  {/* Meta info */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    {[
                      { icon: Calendar, text: p.date },
                      { icon: Clock,    text: p.duration },
                      { icon: MapPin,   text: p.location },
                    ].map(({ icon: Icon, text }) => (
                      <div key={text} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <Icon size={12} strokeWidth={2}
                          style={{ color: p.featured ? "var(--green-mid)" : "var(--green-dark)",
                            flexShrink: 0 }} />
                        <span style={{ fontSize: "0.75rem",
                          color: p.featured ? "rgba(255,255,255,0.55)" : "var(--text-muted)" }}>
                          {text}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Register button — mailto link */}
                  <a
                    href={`mailto:info@iiaghana.com.gh?subject=Registration%20Enquiry%3A%20${encodeURIComponent(p.title)}&body=Hello%20IIA%20Ghana%2C%0A%0AI%20would%20like%20to%20register%20for%20the%20following%20programme%3A%0A%0AProgramme%3A%20${encodeURIComponent(p.title)}%0AType%3A%20${encodeURIComponent(p.type)}%0A%0APlease%20send%20me%20details%20on%20the%20schedule%2C%20fees%2C%20and%20registration%20process.%0A%0AThank%20you.`}
                    className={`btn btn-sm ${p.featured ? "btn-green" : "btn-outline-green"}`}
                    style={{ alignSelf: "flex-start", marginTop: 4 }}>
                    <Mail size={13} /> Register
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="reveal" style={{ textAlign: "center", marginTop: 48 }}>
            <div style={{ background: "white", borderRadius: 16, padding: "32px 36px",
              border: "1px solid var(--border)", display: "inline-block", maxWidth: 560 }}>
              <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem", marginBottom: 8 }}>
                Need more information?
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem",
                lineHeight: 1.7, marginBottom: 20 }}>
                For the full training calendar, in-house training enquiries, or group
                registrations contact the IIA Ghana Secretariat.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <a href="mailto:info@iiaghana.com.gh?subject=Training%20Enquiry"
                  className="btn btn-md btn-green">
                  <Mail size={15} /> Email the Secretariat
                </a>
                <a href="/about" className="btn btn-md btn-navy">
                  Contact Details <ArrowRight size={15} />
                </a>
              </div>
              <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem", marginTop: 16 }}>
                📞 +233 302 684 879 &nbsp;·&nbsp; ✉️ info@iiaghana.com.gh
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
