"use client";
import PageHero from "@/components/PageHero";
import { BookOpen, Calendar, Clock, MapPin, ArrowRight, Users, Award, Zap } from "lucide-react";

const programmes = [
  {
    type: "Professional Training", featured: true, cpe: 16,
    title: "Auditing Third Party Risk and Cloud Assurance",
    desc: "A 2-day professional training covering identification, assessment, and auditing of third-party, outsourcing, vendor management, and cloud-related risks. Equips participants with practical skills to add value in the evolving digital landscape.",
    date: "Scheduled â€” Contact IIA Ghana", location: "Sunlodge Hotel, Accra", duration: "2 Days",
  },
  {
    type: "Workshop", featured: false, cpe: 16,
    title: "Risk-Based Internal Auditing",
    desc: "Hands-on workshop covering risk identification, risk-based audit planning, execution, and reporting for effective risk-based audit engagements.",
    date: "Contact for schedule", location: "IIA Ghana Training Centre, Accra", duration: "2 Days",
  },
  {
    type: "Seminar", featured: false, cpe: 8,
    title: "Data Analytics in Internal Audit",
    desc: "Learn to leverage data analytics tools to improve audit efficiency, detect anomalies, and add deeper analytical value to your organisation.",
    date: "Contact for schedule", location: "Virtual / In-person", duration: "1 Day",
  },
  {
    type: "CIA Exam Prep", featured: false, cpe: 20,
    title: "CIA Part 1 â€” Essentials of Internal Auditing",
    desc: "Comprehensive preparation course for CIA Part 1, covering the mandatory guidance of the IPPF, internal control, risk management, and governance concepts.",
    date: "Contact for schedule", location: "IIA Ghana Training Centre, Accra", duration: "2 Weeks",
  },
  {
    type: "CIA Exam Prep", featured: false, cpe: 20,
    title: "CIA Part 2 â€” Practice of Internal Auditing",
    desc: "Preparation course for CIA Part 2, covering managing the internal audit engagement, fraud considerations, and audit tools and techniques.",
    date: "Contact for schedule", location: "IIA Ghana Training Centre, Accra", duration: "2 Weeks",
  },
  {
    type: "Workshop", featured: false, cpe: 8,
    title: "Fraud Awareness and Detection for Internal Auditors",
    desc: "Equips internal auditors with the knowledge and skills to identify fraud risks, red flags, and implement effective anti-fraud controls.",
    date: "Contact for schedule", location: "Accra", duration: "1 Day",
  },
];

export default function LearningPage() {
  return (
    <>
      <PageHero
        label="Learning & CPE"
        title="Grow Your"
        highlight="Expertise"
        description="IIA Ghana provides tailored, solutions-based, action-oriented learning â€” from CIA exam preparation to specialised professional training programmes."
      />

      {/* Value props */}
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 60 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}
            className="stagger-parent services-grid">
            {[
              { icon: Award,    title: "CPE Accredited",         desc: "All IIA Ghana programmes are accredited for Continuing Professional Education (CPE) hours recognised globally." },
              { icon: Users,    title: "Expert Facilitators",    desc: "Learn from experienced internal audit practitioners, CIA holders, and subject matter experts." },
              { icon: Zap,      title: "Practical & Relevant",   desc: "Content is tailored to the Ghanaian and African business environment with real-world case studies." },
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

      {/* Programmes */}
      <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 52px" }}>
            <span className="eyebrow">Training Calendar</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Available <span className="text-gradient-green">Programmes</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {programmes.map((p) => (
              <div key={p.title} className="reveal tilt-card"
                style={{
                  background: p.featured ? "var(--navy)" : "white",
                  border: p.featured ? "2px solid var(--green)" : "1px solid var(--border)",
                  borderRadius: 18, overflow: "hidden", display: "flex", flexDirection: "column",
                }}>
                <div style={{ padding: "16px 20px", borderBottom: p.featured ? "1px solid rgba(255,255,255,0.1)" : "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <BookOpen size={14} strokeWidth={2}
                      style={{ color: p.featured ? "var(--green-mid)" : "var(--text-muted)" }} />
                    <span style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.08em",
                      textTransform: "uppercase", color: p.featured ? "var(--green-mid)" : "var(--text-muted)" }}>
                      {p.type}
                    </span>
                  </div>
                  <span className={p.featured ? "badge badge-green" : "badge badge-green"}>
                    {p.cpe} CPE
                  </span>
                </div>
                <div style={{ padding: "24px 20px", flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                  <h3 style={{ fontWeight: 700, fontSize: "0.9375rem", lineHeight: 1.4,
                    color: p.featured ? "white" : "var(--navy)" }}>{p.title}</h3>
                  <p style={{ color: p.featured ? "rgba(255,255,255,0.55)" : "var(--text-secondary)",
                    fontSize: "0.8125rem", lineHeight: 1.7, flex: 1 }}>{p.desc}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    {[
                      { icon: Calendar, text: p.date },
                      { icon: Clock,    text: p.duration },
                      { icon: MapPin,   text: p.location },
                    ].map(({ icon: Icon, text }) => (
                      <div key={text} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <Icon size={12} strokeWidth={2}
                          style={{ color: p.featured ? "var(--green-mid)" : "var(--green-dark)", flexShrink: 0 }} />
                        <span style={{ fontSize: "0.75rem",
                          color: p.featured ? "rgba(255,255,255,0.55)" : "var(--text-muted)" }}>{text}</span>
                      </div>
                    ))}
                  </div>
                  <button className={`btn btn-sm ${p.featured ? "btn-green" : "btn-outline-green"}`}
                    style={{ alignSelf: "flex-start", marginTop: 4 }}>
                    Register <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal" style={{ textAlign: "center", marginTop: 40 }}>
            <p style={{ color: "var(--text-secondary)", marginBottom: 16, fontSize: "0.9375rem" }}>
              For the full training calendar, in-house training enquiries, or group registrations:
            </p>
            <a href="/about" className="btn btn-md btn-navy">
              Contact IIA Ghana <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

