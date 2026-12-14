"use client";
import PageHero from "@/components/PageHero";
import { Target, Eye, Heart, CheckCircle, Globe, Users, Award } from "lucide-react";

const leadership = [
  { name: "Ing. (Dr.) Kweku Obeng-Kenzo", title: "President", initials: "KO", desc: "Leads the Governing Council and champions the advancement of internal auditing in Ghana." },
  { name: "Vice President", title: "Vice President", initials: "VP", desc: "Supports the President in executing the Institute's strategic mandate." },
  { name: "Executive Secretary", title: "Executive Secretary", initials: "ES", desc: "Oversees day-to-day operations and coordinates all secretariat functions." },
  { name: "Treasurer", title: "Treasurer", initials: "TR", desc: "Manages the financial affairs and fiscal accountability of the Institute." },
  { name: "Council Member", title: "Governing Council", initials: "CM", desc: "Provides strategic oversight and governance of the Institute's activities." },
  { name: "Council Member", title: "Governing Council", initials: "CM", desc: "Advocates for internal audit standards and professional development." },
];

const milestones = [
  { year: "2001", label: "IIA Ghana Founded", desc: "Formally established as a full affiliate of the global IIA organisation." },
  { year: "2004", label: "CIA Programme Launched", desc: "First Certified Internal Auditor exam preparation programme in Ghana." },
  { year: "2012", label: "AFIIA Founding Member", desc: "Became a founding member of the African Federation of Institutes of Internal Auditors." },
  { year: "2024", label: "New GIAS Adopted", desc: "Adopted the new Global Internal Audit Standards effective January 2025." },
  { year: "2025", label: "AFIIA Leadership Forum", desc: "Hosted the 3rd AFIIA Leadership Workshop Forum in Accra, Ghana." },
  { year: "2026", label: "25th Anniversary", desc: "Celebrated 25 years of elevating internal auditing excellence across Ghana." },
];

const values = [
  { icon: Target, title: "Mission", text: "To provide dynamic leadership for the global profession of internal auditing in Ghana through advocacy, education, standards, and certification, while serving members and stakeholders with cutting-edge information and new trends in professional development." },
  { icon: Eye,    title: "Vision",  text: "To be recognised as the leading voice and principal advocate for internal auditing in Ghana — an institute whose members are indispensable to effective governance, risk management, and control in every organisation they serve." },
  { icon: Heart,  title: "Values",  text: "Integrity, objectivity, professionalism, accountability, continuous improvement, and commitment to advancing the internal audit profession — guided at all times by the IIA Code of Ethics." },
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

      {/* Mission / Vision / Values */}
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
            className="stagger-parent lg-grid-2col">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card reveal tilt-card"
                style={{ padding: "36px 28px" }}>
                <div style={{ width: 48, height: 48, borderRadius: 14,
                  background: "var(--green-pale)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <Icon size={22} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1.125rem", color: "var(--navy)", marginBottom: 12 }}>{title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.75 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About text */}
      <section style={{ background: "var(--green-tint)", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}
            className="lg-grid-2col">
            <div className="reveal from-left">
              <span className="eyebrow">Our Story</span>
              <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 24 }}>
                25+ Years of Advancing the{" "}
                <span className="text-gradient-green">Profession</span>
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.78, marginBottom: 16 }}>
                The Institute of Internal Auditors Ghana (IIA Ghana) is registered under the
                laws of the Republic of Ghana as a non-profit professional organisation
                dedicated to the development and expansion of the practice of internal auditing.
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.78, marginBottom: 16 }}>
                IIA Ghana is a full-fledged affiliate of the global internal audit family
                with IIA Inc., actively pursues collaboration and partnership with sister
                national institutes — particularly across Africa — and is a founding member
                of the African Federation of Institutes of Internal Auditors (AFIIA).
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.78, marginBottom: 32 }}>
                The Institute currently represents West Africa on the AFIIA governing council
                and in 2025 hosted the 3rd AFIIA Leadership Workshop Forum in Accra under
                the theme <em>"Enhancing Strategic Growth and Partnership"</em>.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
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
            </div>

            <div className="reveal from-right">
              {/* Stat cards */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { icon: Globe, label: "IIA Global Members", value: "270,000+", bg: "var(--navy)", color: "white", iconBg: "rgba(255,255,255,0.1)" },
                  { icon: Award, label: "CIA Certifications", value: "200,000+", bg: "var(--green)", color: "white", iconBg: "rgba(255,255,255,0.15)" },
                  { icon: Users, label: "Countries Represented", value: "170+", bg: "var(--green-pale)", color: "var(--navy)", iconBg: "var(--green-pale)" },
                  { icon: Target, label: "Years of IIA Ghana", value: "25+", bg: "var(--navy-pale)", color: "var(--navy)", iconBg: "var(--navy-pale)" },
                ].map(({ icon: Icon, label, value, bg, color, iconBg }) => (
                  <div key={label} className="tilt-card" style={{ background: bg, borderRadius: 16, padding: "24px 20px" }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: iconBg,
                      display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                      <Icon size={18} strokeWidth={1.75} style={{ color: bg === "var(--navy)" || bg === "var(--green)" ? "white" : "var(--navy)" }} />
                    </div>
                    <div style={{ color, fontWeight: 800, fontSize: "1.75rem", letterSpacing: "-0.03em", lineHeight: 1 }}>{value}</div>
                    <div style={{ color: bg === "var(--navy)" || bg === "var(--green)" ? "rgba(255,255,255,0.65)" : "var(--text-secondary)", fontSize: "0.8125rem", marginTop: 6 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 56px" }}>
            <span className="eyebrow">Our Journey</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>Key <span className="text-gradient-green">Milestones</span></h2>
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

      {/* Leadership */}
      <section style={{ background: "var(--green-tint)", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 56px" }}>
            <span className="eyebrow">Governance</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Governing <span className="text-gradient-green">Council</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem", lineHeight: 1.7 }}>
              IIA Ghana is governed by an elected Governing Council that provides strategic
              direction and oversight of the Institute&apos;s activities.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {leadership.map(({ name, title, initials, desc }) => (
              <div key={`${name}-${title}`} className="card reveal tilt-card"
                style={{ padding: "28px 24px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                  background: "linear-gradient(135deg,var(--navy),var(--navy-soft))",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "white", fontWeight: 700, fontSize: "0.875rem" }}>{initials}</span>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>{name}</div>
                  <div style={{ color: "var(--green-dark)", fontWeight: 600, fontSize: "0.8125rem", marginBottom: 6 }}>{title}</div>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem", lineHeight: 1.6 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ background: "var(--navy)", paddingTop: 72, paddingBottom: 72 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}
            className="lg-grid-2col">
            <div className="reveal">
              <span className="eyebrow" style={{ color: "var(--green-mid)" }}>Get In Touch</span>
              <h2 className="display-md" style={{ color: "white", marginBottom: 20 }}>Contact IIA Ghana</h2>
              <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.78, marginBottom: 32 }}>
                Reach out to us for membership enquiries, training registrations, or any
                information about the Institute and its programmes.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { label: "Address", value: "Association Building, Civil Fl 2, Accra, Ghana" },
                  { label: "Phone",   value: "+233 302 684 879" },
                  { label: "Email",   value: "info@iiaghana.com.gh" },
                  { label: "Website", value: "www.iiaghana.com.gh" },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: "flex", gap: 12 }}>
                    <div style={{ color: "var(--green)", fontWeight: 700, fontSize: "0.8125rem",
                      minWidth: 70, flexShrink: 0 }}>{label}</div>
                    <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal from-right" style={{ background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(91,191,62,0.2)", borderRadius: 20, padding: 32 }}>
              <h3 style={{ color: "white", fontWeight: 700, fontSize: "1.125rem", marginBottom: 20 }}>Send Us a Message</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {["Your Name", "Email Address", "Subject"].map((ph) => (
                  <input key={ph} type="text" placeholder={ph} className="input-field" />
                ))}
                <textarea placeholder="Your message..." className="input-field"
                  style={{ minHeight: 100, resize: "vertical" }} />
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
