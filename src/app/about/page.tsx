"use client";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import { supabase } from "@/lib/supabase";
import { CheckCircle, Globe, Users, Award, Mail, Phone, MapPin, ExternalLink, Shield, Eye, Target, Heart, Briefcase, BookOpen, FileText, Users2, AlertCircle } from "lucide-react";

/* ─────────────────────────────────────────────
   ALL CONTENT FROM THE OFFICIAL IIA GHANA WEBSITE
   iiaghana.com.gh — verified verbatim
───────────────────────────────────────────── */

const coreValues = [
  {
    icon: Shield,
    title: "Integrity",
    text: "Adhere to moral and ethical principles and demonstrate honesty and courage to act based on relevant facts.",
  },
  {
    icon: Eye,
    title: "Objectivity",
    text: "Maintain impartial and unbiased attitude when performing our service and making decisions.",
  },
  {
    icon: Target,
    title: "Competency",
    text: "Demonstrate and apply knowledge, skills, and abilities to fulfil our roles and responsibilities successfully.",
  },
  {
    icon: BookOpen,
    title: "Due Professional Care",
    text: "Conform with Global Internal Audit Standards, and perform our service with diligence, judgement, and professional scepticism.",
  },
  {
    icon: Heart,
    title: "Confidentiality",
    text: "Use and protect information obtained appropriately.",
  },
];

const committees = [
  { icon: FileText,  title: "Finance Committee",                        desc: "Oversees the financial affairs and fiscal accountability of the Institute." },
  { icon: Globe,     title: "Advocacy & Regulatory Compliance",         desc: "Advances the Institute's advocacy agenda and ensures regulatory compliance." },
  { icon: Award,     title: "Certification & Professional Development", desc: "Manages CIA programmes, CPE, and member professional development initiatives." },
  { icon: BookOpen,  title: "Research & Publications",                  desc: "Produces research, newsletters, and publications advancing the profession." },
  { icon: Users2,    title: "Chapter & Sector Relations",               desc: "Builds and maintains relationships across chapters and industry sectors." },
  { icon: Shield,    title: "Ethics & Standards (Ad Hoc)",              desc: "Operates as an ad hoc committee to address ethics and standards matters as required." },
];

const milestones = [
  { year: "2001", label: "Formally Registered",       desc: "Registered in Ghana in April 2001 in accordance with the Professional Bodies Registration Decree, 1973 (NRCD 143) as a professional association." },
  { year: "2004", label: "CIA Programme Launched",    desc: "First Certified Internal Auditor exam preparation programme in Ghana introduced." },
  { year: "2005", label: "Formal Inauguration",       desc: "Formally inaugurated on 13th May 2005 by the then Hon. Minister of Finance & Economic Planning on behalf of His Excellency the President of the Republic of Ghana." },
  { year: "2012", label: "AFIIA Founding Member",     desc: "Became a founding member of the African Federation of Institutes of Internal Auditors (AFIIA), representing West Africa on the AFIIA Governing Council." },
  { year: "2024", label: "New GIAS Adopted",          desc: "Adopted the new Global Internal Audit Standards (GIAS), effective January 2025 — the most significant update to internal audit standards in decades." },
  { year: "2025", label: "3rd AFIIA Leadership Forum",desc: "Hosted the 3rd AFIIA Leadership Workshop Forum in Accra under the theme \"Enhancing Strategic Growth and Partnership\"." },
  { year: "2026", label: "25th Anniversary",          desc: "Celebrated 25 years of excellence under the theme \"Our Legacy, Impact and Future\" with a National Conference & Awards Night at Alisa Hotel, Accra." },
];

/* ── Current Governing Council (7-member council, inducted August 2026) ── */
const leadership = [
  {
    name: "Mr. Ebenezer Kwadwo Omari-Mireku",
    title: "President",
    initials: "EO",
    color: "var(--green)",
    featured: true,
    image: "/council/president.jpg",
    desc: "Elected by members at the Annual General Meeting for a two-year term. Leads the Governing Council and champions the advancement of internal auditing across Ghana.",
  },
  {
    name: "Mrs. Elizabeth Kwarteng Tei",
    title: "Vice President",
    initials: "EK",
    color: "var(--navy)",
    featured: false,
    image: "/council/vice-president.jpg",
    desc: "FCCA, CIA, CRMA, CSOE, MIoD. Elected Vice President by members at the AGM. Supports the President in executing the Institute's strategic mandate.",
  },
  {
    name: "Mrs. Brenda Afua Konadu Mills-Pappoe",
    title: "Council Member",
    initials: "BM",
    color: "var(--navy-soft)",
    featured: false,
    image: "/council/brenda-mills-pappoe.jpg",
    desc: "CIA, CRMA, FCCA, EMBA. Manager, Management Audits at Volta River Authority (VRA). Elected to represent internal audit practitioners.",
  },
  {
    name: "Mrs. Stella Acheampong",
    title: "Council Member",
    initials: "SA",
    color: "var(--navy-soft)",
    featured: false,
    image: "/council/stella-acheampong.jpg",
    desc: "Elected Council Member contributing professional expertise to the governance and strategic direction of IIA Ghana.",
  },
  {
    name: "Mr. Benjamin Nkrumah",
    title: "Council Member",
    initials: "BN",
    color: "var(--navy-soft)",
    featured: false,
    image: "/council/benjamin-nkrumah.jpg",
    desc: "CISA, MBA, MPA. Contributes expertise in information systems audit, public administration, and risk-based internal auditing.",
  },
  {
    name: "Mr. Michael Opare-Ansah",
    title: "Council Member",
    initials: "MO",
    color: "var(--navy-soft)",
    featured: false,
    image: "/council/michael-opare-ansah.jpg",
    desc: "FCCA, CISA, CA, MSc, BSc. Elected Council Member bringing deep expertise in information systems audit and financial assurance.",
  },
  {
    name: "Mr. Joseph Dakora Zumasigee",
    title: "Immediate Past President",
    initials: "JZ",
    color: "var(--navy)",
    featured: false,
    image: "/council/past-president.jpg",
    desc: "Serves as an ex-officio member of the Governing Council. Former President who advanced the Institute's strategic positioning and professional standing across Ghana and Africa.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About IIA Ghana"
        title="Who We"
        highlight="Are"
        description="A non-profit professional association dedicated to the promotion and development of the practice of internal auditing in Ghana since 2001."
      />

      {/* ── About IIA Ghana ── */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}
            className="lg-grid-2col">

            <div className="reveal from-left">
              <span className="eyebrow">About IIA Ghana</span>
              <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 24 }}>
                25 Years of Advancing the{" "}
                <span className="text-gradient-green">Profession</span>
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.78, marginBottom: 16 }}>
                The IIA Ghana was formally registered in Ghana in April 2001 in accordance
                with the Professional Bodies Registration Decree, 1973 (NRCD 143) as a
                professional association dedicated to the promotion and development of the
                practice of internal auditing in Ghana.
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.78, marginBottom: 16 }}>
                The Institute was formally inaugurated on <strong>13th May 2005</strong> by
                the then Hon. Minister of Finance &amp; Economic Planning on behalf of His
                Excellency the President of the Republic of Ghana.
              </p>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.78, marginBottom: 32 }}>
                The Institute is a fully-fledged member institute of the Global Internal
                Audit family. The IIA Ghana is also a founding member of AFIIA and has had
                its members serving on the AFIIA Governing Council. The IIA Ghana also
                actively pursues collaboration and partnership with sister national institutes,
                particularly the African institutes.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  "Formally registered April 2001 under NRCD 143",
                  "Fully-fledged member of the Global Internal Audit family",
                  "Founding member of AFIIA — members serve on AFIIA Governing Council",
                  "Inaugurated 13th May 2005 by the Hon. Minister of Finance & Economic Planning",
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
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { icon: Globe,    label: "IIA Global Members",    value: "265,000+", bg: "var(--navy)",       color: "white",          iconBg: "rgba(255,255,255,0.1)" },
                  { icon: Award,    label: "CIA Certifications",    value: "220,000+", bg: "var(--green)",      color: "white",          iconBg: "rgba(255,255,255,0.15)" },
                  { icon: Users,    label: "Countries Represented", value: "170+",     bg: "var(--green-pale)", color: "var(--navy)",    iconBg: "var(--green-pale)" },
                  { icon: Briefcase,label: "Years of IIA Ghana",    value: "25",       bg: "var(--navy-pale)",  color: "var(--navy)",    iconBg: "var(--navy-pale)" },
                ].map(({ icon: Icon, label, value, bg, color, iconBg }) => (
                  <div key={label} className="tilt-card" style={{ background: bg, borderRadius: 16, padding: "24px 20px" }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: iconBg,
                      display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                      <Icon size={18} strokeWidth={1.75}
                        style={{ color: bg === "var(--navy)" || bg === "var(--green)" ? "white" : "var(--navy)" }} />
                    </div>
                    <div style={{ color, fontWeight: 800, fontSize: "1.75rem", letterSpacing: "-0.03em", lineHeight: 1 }}>{value}</div>
                    <div style={{ color: bg === "var(--navy)" || bg === "var(--green)" ? "rgba(255,255,255,0.65)" : "var(--text-secondary)", fontSize: "0.8125rem", marginTop: 6 }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* 25th Anniversary callout */}
              <div style={{ marginTop: 20, background: "var(--navy)", borderRadius: 16,
                padding: "24px", border: "2px solid var(--green)" }}>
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
                  <em style={{ color: "var(--green-mid)" }}>"Our Legacy, Impact and Future"</em>{" "}
                  with a National Conference &amp; Awards Night at Alisa Hotel, Accra.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section style={{ background: "var(--green-tint)", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 56px" }}>
            <span className="eyebrow">Our Foundation</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Mission, Vision &{" "}
              <span className="text-gradient-green">Core Values</span>
            </h2>
          </div>

          {/* Mission & Vision side by side */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 40 }}
            className="lg-grid-2col">
            {[
              {
                icon: Target,
                title: "Our Mission",
                text: "Promote and develop the practice of internal auditing in Ghana.",
                bg: "var(--navy)", textColor: "white", subColor: "rgba(255,255,255,0.65)", iconBg: "rgba(91,191,62,0.15)", iconColor: "var(--green-mid)",
              },
              {
                icon: Eye,
                title: "Our Vision",
                text: "To be the leading institute of value creation and protection.",
                bg: "var(--green)", textColor: "white", subColor: "rgba(255,255,255,0.8)", iconBg: "rgba(255,255,255,0.15)", iconColor: "white",
              },
            ].map(({ icon: Icon, title, text, bg, textColor, subColor, iconBg, iconColor }) => (
              <div key={title} className="reveal tilt-card"
                style={{ background: bg, borderRadius: 20, padding: "36px 32px" }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: iconBg,
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <Icon size={24} strokeWidth={1.75} style={{ color: iconColor }} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1.125rem", color: textColor, marginBottom: 12 }}>{title}</h3>
                <p style={{ color: subColor, fontSize: "1rem", lineHeight: 1.75, fontStyle: "italic" }}>{text}</p>
              </div>
            ))}
          </div>

          {/* Core Values */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {coreValues.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card reveal tilt-card" style={{ padding: "32px 28px" }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "var(--green-pale)",
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <Icon size={22} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "var(--navy)", marginBottom: 10 }}>{title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.75 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Governance Structure ── */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 56px" }}>
            <span className="eyebrow">Governance</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Governance <span className="text-gradient-green">Structure</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 14, fontSize: "0.9375rem", lineHeight: 1.75 }}>
              The IIA Ghana is governed by an seven-member Governing Council. The President,
              the Vice President and five other members are elected by members at an Annual
              General Meeting (AGM) for a two-year term. The Immediate Past President is an
              ex-officio member.
            </p>
          </div>

          {/* Structure diagram */}
          <div className="reveal" style={{ background: "var(--navy)", borderRadius: 20,
            padding: "32px 36px", marginBottom: 40, border: "1px solid rgba(91,191,62,0.2)" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 260 }}>
                <div style={{ color: "var(--green-mid)", fontWeight: 700, fontSize: "0.75rem",
                  letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                  The Governing Council
                </div>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", lineHeight: 1.75 }}>
                  The Council is supported by five working committees and operates additional
                  ad hoc committees as required. A team of staff at the Secretariat, led by
                  the <strong style={{ color: "white" }}>Chief Executive Officer (CEO)</strong>, assists
                  the Council to execute its mandate.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "flex-start" }}>
                {["President", "Vice President", "4 Elected Members", "Immediate Past President (ex-officio)"].map(r => (
                  <span key={r} style={{ padding: "6px 14px", background: "rgba(91,191,62,0.12)",
                    border: "1px solid rgba(91,191,62,0.25)", borderRadius: 100,
                    color: "rgba(255,255,255,0.8)", fontSize: "0.8125rem", fontWeight: 500 }}>
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Working Committees */}
          <div className="reveal" style={{ marginBottom: 16 }}>
            <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem",
              marginBottom: 20, paddingBottom: 12, borderBottom: "2px solid var(--green-pale)" }}>
              Working Committees
            </h3>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}
            className="stagger-parent services-grid">
            {committees.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card reveal" style={{ padding: "24px 20px",
                borderTop: "3px solid var(--green)" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--green-pale)",
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                  <Icon size={18} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                </div>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.875rem",
                  marginBottom: 8, lineHeight: 1.4 }}>{title}</div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Milestones ── */}
      <section style={{ background: "var(--green-tint)", paddingTop: 96, paddingBottom: 96 }}>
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
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
                  marginBottom: 8 }}>{label}</div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Governing Council Members ── */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 56px" }}>
            <span className="eyebrow">Leadership</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Governing <span className="text-gradient-green">Council</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.9375rem", lineHeight: 1.7 }}>
              The current seven-member Governing Council was inaugurated in August 2026
              for a two-year term.
            </p>
          </div>



          {/* President - featured */}
          <div className="reveal" style={{ marginBottom: 24 }}>
            <div style={{ background: "var(--navy)", borderRadius: 20,
              border: "2px solid var(--green)", display: "grid",
              gridTemplateColumns: "260px 1fr", overflow: "hidden" }}
              className="lg-grid-2col">
              {/* Full portrait */}
              <div style={{ height: 300, overflow: "hidden", flexShrink: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/council/president.jpg" alt="Mr. Ebenezer Kwadwo Omari-Mireku"
                  style={{ width: "100%", height: "100%", objectFit: "cover",
                    objectPosition: "top center", display: "block" }}
                  onError={e => {
                    const img = e.currentTarget; img.style.display = "none";
                    const p = img.parentElement;
                    if (p) { p.style.background = "var(--green)"; p.style.display = "flex"; p.style.alignItems = "center"; p.style.justifyContent = "center"; p.innerHTML = '<span style="color:white;font-weight:900;font-size:3rem">EO</span>'; }
                  }} />
              </div>
              {/* Info */}
              <div style={{ padding: "36px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
                  <span style={{ color: "white", fontWeight: 800, fontSize: "1.25rem",
                    letterSpacing: "-0.02em" }}>Mr. Ebenezer Kwadwo Omari-Mireku</span>
                  <span style={{ background: "var(--green)", color: "white", fontSize: "0.6875rem",
                    fontWeight: 700, padding: "3px 10px", borderRadius: 100,
                    letterSpacing: "0.06em", textTransform: "uppercase" }}>President</span>
                </div>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                  Elected by members at the Annual General Meeting for a two-year term.
                  Leads the Governing Council and champions the advancement of internal
                  auditing across Ghana. Inaugurated as President in August 2026.
                </p>
              </div>
            </div>
          </div>

          {/* Rest of council */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {leadership.filter(l => !l.featured).map(({ name, title, initials, color, image, desc }) => (
              <div key={`${name}-${title}`} className="card reveal tilt-card"
                style={{ overflow: "hidden", display: "flex", flexDirection: "column", padding: 0 }}>
                {/* Full portrait photo */}
                <div style={{ height: 240, overflow: "hidden", background: color, flexShrink: 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image} alt={name}
                    style={{ width: "100%", height: "100%", objectFit: "cover",
                      objectPosition: "top center", display: "block" }}
                    onError={e => {
                      const img = e.currentTarget; img.style.display = "none";
                      const p = img.parentElement;
                      if (p) { p.style.display = "flex"; p.style.alignItems = "center"; p.style.justifyContent = "center"; p.innerHTML = `<span style="color:white;font-weight:700;font-size:2.5rem">${initials}</span>`; }
                    }} />
                </div>
                {/* Info */}
                <div style={{ padding: "18px 20px", flex: 1 }}>
                  <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
                    marginBottom: 2 }}>{name}</div>
                  <div style={{ color: "var(--green-dark)", fontWeight: 600,
                    fontSize: "0.8125rem", marginBottom: 8 }}>{title}</div>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem", lineHeight: 1.6 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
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

              <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 10 }}>
                <a href="https://www.linkedin.com/company/the-institute-of-internal-auditors-ghana"
                  target="_blank" rel="noopener noreferrer"
                  className="btn btn-sm btn-navy" style={{ gap: 6 }}>
                  <ExternalLink size={13} /> LinkedIn
                </a>
                <a href="https://www.theiia.org/en/about-us/" target="_blank" rel="noopener noreferrer"
                  className="btn btn-sm btn-outline-green" style={{ gap: 6 }}>
                  <Globe size={13} /> IIA Global
                </a>
              </div>
            </div>

            <div className="reveal from-right" style={{ background: "white", border: "1px solid var(--border)",
              borderRadius: 20, padding: 32, boxShadow: "0 4px 20px rgba(13,43,110,0.08)" }}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}





/* ══════════════════════════════════════════════
   CONTACT FORM — saves enquiries to Supabase
══════════════════════════════════════════════ */
function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email,    setEmail]    = useState("");
  const [subject,  setSubject]  = useState("");
  const [message,  setMessage]  = useState("");
  const [sending,  setSending]  = useState(false);
  const [sent,     setSent]     = useState(false);
  const [error,    setError]    = useState("");

  const inputStyle = {
    width: "100%", padding: "11px 14px", border: "1.5px solid var(--border)",
    borderRadius: 10, fontSize: "0.9rem", outline: "none", color: "var(--navy)",
    fontFamily: "inherit", background: "white",
  } as const;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setSent(false);
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email and message."); return;
    }
    setSending(true);

    const { error: insertError } = await supabase.from("enquiries").insert({
      full_name: fullName.trim(),
      email:      email.trim().toLowerCase(),
      subject:    subject.trim() || null,
      message:    message.trim(),
      status:     "unread",
    });

    setSending(false);
    if (insertError) { setError("Could not send your message. Please try again."); return; }

    setSent(true);
    setFullName(""); setEmail(""); setSubject(""); setMessage("");
  };

  return (
    <>
      <h3 style={{ color: "var(--navy)", fontWeight: 700, fontSize: "1.125rem", marginBottom: 20 }}>
        Send Us a Message
      </h3>

      {sent && (
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10,
          padding: "12px 16px", background: "#F0FDF4",
          border: "1px solid #BBF7D0", borderRadius: 10, marginBottom: 16 }}>
          <CheckCircle size={16} style={{ color: "#16A34A", flexShrink: 0, marginTop: 1 }} />
          <span style={{ color: "#15803D", fontSize: "0.875rem", lineHeight: 1.5 }}>
            Message sent! The IIA Ghana Secretariat will respond to you shortly.
          </span>
        </div>
      )}
      {error && (
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10,
          padding: "12px 16px", background: "#FEF2F2",
          border: "1px solid #FECACA", borderRadius: 10, marginBottom: 16 }}>
          <AlertCircle size={16} style={{ color: "#DC2626", flexShrink: 0, marginTop: 1 }} />
          <span style={{ color: "#991B1B", fontSize: "0.875rem", lineHeight: 1.5 }}>{error}</span>
        </div>
      )}

      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input type="text"   value={fullName} onChange={e => setFullName(e.target.value)}
          placeholder="Your Name" required style={inputStyle} />
        <input type="email"  value={email}    onChange={e => setEmail(e.target.value)}
          placeholder="Email Address" required style={inputStyle} />
        <input type="text"   value={subject}  onChange={e => setSubject(e.target.value)}
          placeholder="Subject" style={inputStyle} />
        <textarea value={message} onChange={e => setMessage(e.target.value)}
          placeholder="Your message..." required
          style={{ ...inputStyle, minHeight: 110, resize: "vertical" }} />
        <button type="submit" disabled={sending} className="btn btn-md btn-green"
          style={{ justifyContent: "center", opacity: sending ? 0.7 : 1,
            cursor: sending ? "not-allowed" : "pointer" }}>
          {sending ? "Sending..." : "Send Message"}
        </button>
      </form>
    </>
  );
}
