"use client";
import PageHero from "@/components/PageHero";
import { BookOpen, Calendar, Clock, MapPin, ArrowRight, Users, Award, Zap, Mail, Phone, ExternalLink, AlertCircle } from "lucide-react";

/*
  PROGRAMMES LISTED HERE ARE VERIFIED FROM OFFICIAL IIA GHANA SOURCES ONLY.
  Source: IIA Ghana LinkedIn (linkedin.com/in/the-iia-ghana-72b973195)
  Any programme not confirmed by an official source has been removed.
*/
const programmes = [
  {
    type: "Professional Training",
    featured: true,
    cpe: 16,
    title: "Auditing Third Party Risk and Cloud Assurance",
    desc: "A 2-day professional training programme covering identification, assessment, and auditing of third-party, outsourcing, vendor management, and cloud-related risks. Equips participants with practical skills to add value in the evolving digital landscape.",
    date: "Contact IIA Ghana for next scheduled date",
    location: "Sunlodge Hotel, Accra",
    duration: "2 Days",
    source: "Verified — IIA Ghana LinkedIn, August 2026",
  },
  {
    type: "Professional Training",
    featured: false,
    cpe: 16,
    title: "Project Audit Mastery — Ensuring Success from Start to Finish",
    desc: "A practical training programme on auditing project management processes. Participants explore key areas of project audit including planning, execution monitoring, and post-project review under expert guidance.",
    date: "Contact IIA Ghana for next scheduled date",
    location: "Sunlodge Hotel, Accra",
    duration: "2 Days",
    source: "Verified — IIA Ghana LinkedIn",
  },
];

export default function LearningPage() {
  return (
    <>
      <PageHero
        label="Learning & CPE"
        title="Delivering Focused"
        highlight="Training"
        description="IIA Ghana provides tailored, solutions-based, action-oriented learning for internal audit professionals across Ghana."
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

      {/* ── Confirmed Programmes ── */}
      <section id="cia-prep" style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">

          <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 48px" }}>
            <span className="eyebrow">Training Programmes</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Recent <span className="text-gradient-green">Programmes</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem", lineHeight: 1.7 }}>
              The following programmes have been officially organised by IIA Ghana.
              For the full and current training calendar, contact the Secretariat directly.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 48 }}
            className="stagger-parent lg-grid-2col">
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
                <div style={{ padding: "24px 20px", flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                  <h3 style={{ fontWeight: 700, fontSize: "0.9375rem", lineHeight: 1.4,
                    color: p.featured ? "white" : "var(--navy)" }}>{p.title}</h3>
                  <p style={{ color: p.featured ? "rgba(255,255,255,0.55)" : "var(--text-secondary)",
                    fontSize: "0.8125rem", lineHeight: 1.7, flex: 1 }}>{p.desc}</p>

                  {/* Meta */}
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
                          color: p.featured ? "rgba(255,255,255,0.55)" : "var(--text-muted)" }}>
                          {text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a href={`mailto:info@iiaghana.com.gh?subject=Registration%20Enquiry%3A%20${encodeURIComponent(p.title)}&body=Hello%20IIA%20Ghana%2C%0A%0AI%20would%20like%20to%20enquire%20about%20the%20following%20programme%3A%0A%0AProgramme%3A%20${encodeURIComponent(p.title)}%0A%0APlease%20send%20me%20details%20on%20the%20next%20scheduled%20date%2C%20fees%2C%20and%20registration%20process.%0A%0AThank%20you.`}
                    className={`btn btn-sm ${p.featured ? "btn-green" : "btn-outline-green"}`}
                    style={{ alignSelf: "flex-start", marginTop: 4 }}>
                    <Mail size={13} /> Enquire & Register
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Full training calendar notice */}
          <div className="reveal" style={{
            background: "var(--navy)", borderRadius: 20,
            overflow: "hidden", border: "2px solid var(--green)",
          }}>
            <div style={{ padding: "36px 40px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 24 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12,
                  background: "rgba(91,191,62,0.15)", flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <AlertCircle size={22} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                </div>
                <div>
                  <h3 style={{ color: "white", fontWeight: 700, fontSize: "1.125rem", marginBottom: 6 }}>
                    Looking for the Full Training Calendar?
                  </h3>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9375rem", lineHeight: 1.75 }}>
                    IIA Ghana organises a range of professional training programmes, workshops,
                    seminars, and CIA exam preparation courses throughout the year. The complete
                    and up-to-date training calendar is available directly from the IIA Ghana
                    Secretariat. Contact us by phone, email, or visit our office to receive
                    details on all upcoming programmes, fees, and registration.
                  </p>
                </div>
              </div>

              {/* Contact details */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 28 }}
                className="services-grid">
                {[
                  {
                    icon: Phone,
                    label: "Call Us",
                    value: "+233 302 684 879",
                    action: "tel:+233302684879",
                    actionLabel: "Call Now",
                  },
                  {
                    icon: Mail,
                    label: "Email Us",
                    value: "info@iiaghana.com.gh",
                    action: "mailto:info@iiaghana.com.gh?subject=Training%20Calendar%20Enquiry",
                    actionLabel: "Send Email",
                  },
                  {
                    icon: MapPin,
                    label: "Visit Us",
                    value: "Association Building, Civil Servants Housing, 2nd Floor, Accra",
                    action: null,
                    actionLabel: null,
                  },
                ].map(({ icon: Icon, label, value, action, actionLabel }) => (
                  <div key={label} style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 14, padding: "20px",
                  }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10,
                      background: "rgba(91,191,62,0.15)",
                      display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                      <Icon size={17} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem",
                      fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                      marginBottom: 4 }}>{label}</div>
                    <div style={{ color: "white", fontWeight: 600, fontSize: "0.875rem",
                      lineHeight: 1.5, marginBottom: action ? 12 : 0 }}>{value}</div>
                    {action && (
                      <a href={action}
                        className="btn btn-sm btn-green"
                        style={{ display: "inline-flex", marginTop: 4 }}>
                        {actionLabel} <ArrowRight size={12} />
                      </a>
                    )}
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="mailto:info@iiaghana.com.gh?subject=Training%20Calendar%20Enquiry&body=Hello%20IIA%20Ghana%2C%0A%0APlease%20send%20me%20the%20full%20training%20calendar%20and%20details%20on%20available%20programmes%2C%20fees%2C%20and%20how%20to%20register.%0A%0AThank%20you."
                  className="btn btn-md btn-green">
                  <Mail size={15} /> Request Full Training Calendar
                </a>
                <a href="https://www.theiia.org/en/learning/"
                  target="_blank" rel="noopener noreferrer"
                  className="btn btn-md btn-ghost">
                  IIA Global Learning <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
