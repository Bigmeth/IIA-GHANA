"use client";
import PageHero from "@/components/PageHero";
import { CheckCircle, ArrowRight, Users, Award, BookOpen, Zap, Globe, Shield, RefreshCw, UserPlus, Star } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

/* ── Tab type ── */
type Tab = "join" | "benefits" | "renew";

/* ── Member Benefits data ── */
const benefits = [
  {
    icon: Globe,
    title: "Global Network",
    desc: "Connect with 270,000+ internal audit professionals across 170 countries through the IIA global community.",
  },
  {
    icon: Award,
    title: "Globally Recognised Credentials",
    desc: "Access CIA and other IIA certifications respected and recognised by organisations worldwide.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    desc: "Earn Continuing Professional Education (CPE) credits through training programmes, workshops, and seminars.",
  },
  {
    icon: Zap,
    title: "Career Advancement",
    desc: "Access job boards, mentorship programmes, and leadership development opportunities.",
  },
  {
    icon: Shield,
    title: "Standards & Guidance",
    desc: "Receive the latest Global Internal Audit Standards, practice guides, and technical guidance.",
  },
  {
    icon: Users,
    title: "Professional Community",
    desc: "Network with peers, share knowledge, and contribute to advancing the profession in Ghana.",
  },
  {
    icon: Star,
    title: "Publications & Research",
    desc: "Access Internal Auditor Magazine, IIA research reports, and exclusive member publications.",
  },
  {
    icon: BookOpen,
    title: "Discounted Training",
    desc: "Enjoy member-exclusive discounts on IIA Ghana training programmes, events, and the annual conference.",
  },
];

/* ── Membership tiers ── */
const tiers = [
  {
    name: "Student",
    price: "GHS 150",
    period: "/ year",
    description: "For full-time students enrolled in accredited accounting, finance, or audit programmes.",
    featured: false,
    features: [
      "Access to student resource library",
      "Discounted CPE event registration",
      "Career guidance and mentorship",
      "Student networking events",
      "IIA Ghana newsletter",
    ],
  },
  {
    name: "Associate",
    price: "GHS 400",
    period: "/ year",
    description: "For professionals new to internal auditing with less than three years of experience.",
    featured: false,
    features: [
      "Full member resource library",
      "CPE event access",
      "Member newsletter",
      "Professional directory listing",
      "Access to IIA guidance materials",
    ],
  },
  {
    name: "Full Member",
    price: "GHS 800",
    period: "/ year",
    description: "For experienced internal audit practitioners with three or more years of experience.",
    featured: true,
    features: [
      "Everything in Associate",
      "Voting rights at AGM",
      "Discounted CIA exam fees",
      "Committee participation",
      "Annual conference discount",
      "Access to all IIA publications",
      "Leadership opportunities",
    ],
  },
  {
    name: "Corporate",
    price: "GHS 3,500",
    period: "/ year",
    description: "For organisations with internal audit teams seeking group membership.",
    featured: false,
    features: [
      "Up to 10 staff memberships",
      "In-house training discounts",
      "Brand visibility at IIA events",
      "Dedicated account manager",
      "Annual conference passes",
      "Corporate directory listing",
    ],
  },
];

export default function MembershipPage() {
  return (
    <Suspense fallback={null}>
      <MembershipContent />
    </Suspense>
  );
}

function MembershipContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<Tab>("join");

  /* Sync tab with URL param — e.g. /membership?tab=benefits */
  useEffect(() => {
    const tab = searchParams.get("tab") as Tab | null;
    if (tab && ["join", "benefits", "renew"].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "join",     label: "Join IIA Ghana",        icon: UserPlus  },
    { id: "benefits", label: "Member Benefits",        icon: Star      },
    { id: "renew",    label: "Renew Your Membership",  icon: RefreshCw },
  ];

  return (
    <>
      <PageHero
        label="Membership"
        title="Join the IIA Ghana"
        highlight="Community"
        description="Become part of Ghana's premier internal audit professional body and connect with a global community dedicated to excellence."
      />

      {/* ── Tab switcher ── */}
      <div style={{ background: "white", borderBottom: "1px solid var(--border)", position: "sticky", top: 71, zIndex: 40 }}>
        <div className="container">
          <div style={{ display: "flex", gap: 0, overflowX: "auto" }}>
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "18px 28px",
                  fontWeight: 600, fontSize: "0.9rem",
                  border: "none", background: "none", cursor: "pointer",
                  borderBottom: activeTab === id ? "3px solid var(--green)" : "3px solid transparent",
                  color: activeTab === id ? "var(--navy)" : "var(--text-muted)",
                  transition: "color 0.2s, border-color 0.2s",
                  whiteSpace: "nowrap",
                }}
              >
                <Icon size={16} strokeWidth={2}
                  style={{ color: activeTab === id ? "var(--green-dark)" : "var(--text-muted)" }} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════
          TAB 1 — JOIN IIA GHANA
      ══════════════════════════ */}
      {activeTab === "join" && (
        <>
          {/* Intro */}
          <section style={{ background: "white", paddingTop: 72, paddingBottom: 72 }}>
            <div className="container">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}
                className="lg-grid-2col">
                <div className="reveal from-left">
                  <span className="eyebrow">Why Join</span>
                  <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 20 }}>
                    The IIA Ghana is only as good as the depth of knowledge{" "}
                    <span className="text-gradient-green">its members share</span>
                  </h2>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 16 }}>
                    IIA Ghana membership gives you unparalleled access to solutions-based,
                    action-oriented content and tools — and in turn, we are only as good as
                    how well we serve our members with cutting-edge information and new trends
                    in professional development.
                  </p>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.78 }}>
                    As a member, you join a global network of over 270,000 internal audit
                    professionals across 170 countries, with access to the standards, guidance,
                    training, and community that define the profession.
                  </p>
                </div>

                {/* Quick stats */}
                <div className="reveal from-right"
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[
                    { value: "270,000+", label: "Global IIA Members",      bg: "var(--navy)",       color: "white" },
                    { value: "170+",     label: "Countries Represented",   bg: "var(--green)",      color: "white" },
                    { value: "200,000+", label: "CIA Certifications",      bg: "var(--green-pale)", color: "var(--navy)" },
                    { value: "25+",      label: "Years — IIA Ghana",       bg: "var(--navy-pale)",  color: "var(--navy)" },
                  ].map(({ value, label, bg, color }) => (
                    <div key={label} className="tilt-card"
                      style={{ background: bg, borderRadius: 16, padding: "24px 20px" }}>
                      <div style={{ color, fontWeight: 800, fontSize: "1.75rem",
                        letterSpacing: "-0.03em", lineHeight: 1, marginBottom: 6 }}>{value}</div>
                      <div style={{ color: bg === "var(--navy)" || bg === "var(--green)"
                        ? "rgba(255,255,255,0.65)" : "var(--text-secondary)", fontSize: "0.8125rem" }}>
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Membership tiers */}
          <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 80 }}>
            <div className="container">
              <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 52px" }}>
                <span className="eyebrow">Membership Categories</span>
                <h2 className="display-md" style={{ color: "var(--navy)" }}>
                  Choose Your <span className="text-gradient-green">Category</span>
                </h2>
                <p style={{ color: "var(--text-secondary)", marginTop: 12 }}>
                  Select the membership category that best reflects your career stage and professional needs.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}
                className="stagger-parent services-grid">
                {tiers.map((tier) => (
                  <div key={tier.name} className="reveal tilt-card"
                    style={{
                      background: tier.featured ? "var(--navy)" : "white",
                      border: tier.featured ? "2px solid var(--green)" : "1px solid var(--border)",
                      borderRadius: 20, padding: "32px 24px",
                      display: "flex", flexDirection: "column",
                    }}>
                    {tier.featured && (
                      <div style={{ marginBottom: 12 }}>
                        <span className="badge badge-green">Most Popular</span>
                      </div>
                    )}
                    <h3 style={{ fontWeight: 700, fontSize: "1.125rem",
                      color: tier.featured ? "white" : "var(--navy)", marginBottom: 6 }}>{tier.name}</h3>
                    <p style={{ fontSize: "0.8125rem", lineHeight: 1.65, marginBottom: 20,
                      color: tier.featured ? "rgba(255,255,255,0.55)" : "var(--text-secondary)" }}>
                      {tier.description}
                    </p>
                    <div style={{ marginBottom: 24 }}>
                      <span style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.03em",
                        color: tier.featured ? "white" : "var(--navy)" }}>{tier.price}</span>
                      <span style={{ fontSize: "0.875rem",
                        color: tier.featured ? "rgba(255,255,255,0.45)" : "var(--text-muted)" }}>
                        {tier.period}
                      </span>
                    </div>
                    <ul style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, marginBottom: 24 }}>
                      {tier.features.map((f) => (
                        <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                          <CheckCircle size={14} strokeWidth={2.5} style={{ flexShrink: 0, marginTop: 2,
                            color: tier.featured ? "var(--green-mid)" : "var(--green-dark)" }} />
                          <span style={{ fontSize: "0.8125rem", lineHeight: 1.5,
                            color: tier.featured ? "rgba(255,255,255,0.75)" : "var(--navy)" }}>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => {
                        /* scroll to application form */
                        document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`btn btn-md ${tier.featured ? "btn-green" : "btn-outline-green"}`}
                      style={{ width: "100%", justifyContent: "center" }}>
                      Apply Now <ArrowRight size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How to join steps */}
          <section style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
            <div className="container">
              <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 52px" }}>
                <span className="eyebrow">Application Process</span>
                <h2 className="display-md" style={{ color: "var(--navy)" }}>
                  How to <span className="text-gradient-green">Join</span>
                </h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}
                className="stagger-parent services-grid">
                {[
                  { step: "01", title: "Choose Category",      desc: "Select the membership category that best fits your career stage and experience level." },
                  { step: "02", title: "Complete Application",  desc: "Fill out the membership application form with your personal, professional, and academic details." },
                  { step: "03", title: "Submit & Pay",          desc: "Submit your completed form and pay the applicable annual membership subscription fee." },
                  { step: "04", title: "Start Benefiting",      desc: "Receive your membership certificate and gain immediate access to all member benefits." },
                ].map(({ step, title, desc }) => (
                  <div key={step} className="reveal" style={{ textAlign: "center", padding: "0 8px" }}>
                    <div style={{ width: 56, height: 56, borderRadius: "50%", margin: "0 auto 16px",
                      background: "var(--green)", display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 4px 16px rgba(91,191,62,0.3)" }}>
                      <span style={{ color: "white", fontWeight: 800, fontSize: "1rem" }}>{step}</span>
                    </div>
                    <h4 style={{ fontWeight: 700, color: "var(--navy)", marginBottom: 8 }}>{title}</h4>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.7 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Application form */}
          <section id="apply-form" style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 96 }}>
            <div className="container" style={{ maxWidth: 760 }}>
              <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
                <span className="eyebrow">Apply Now</span>
                <h2 className="display-md" style={{ color: "var(--navy)" }}>
                  Membership <span className="text-gradient-green">Application</span>
                </h2>
                <p style={{ color: "var(--text-secondary)", marginTop: 12 }}>
                  Complete the form below and our membership team will get back to you within 3 working days.
                </p>
              </div>

              <div className="reveal" style={{ background: "white", borderRadius: 20,
                padding: "48px 44px", border: "1px solid var(--border)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.06)" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
                  className="lg-grid-2col">
                  {[
                    { label: "First Name *",          type: "text",  placeholder: "e.g. Kwame",           span: false },
                    { label: "Last Name *",           type: "text",  placeholder: "e.g. Asante",           span: false },
                    { label: "Email Address *",       type: "email", placeholder: "you@example.com",       span: true  },
                    { label: "Phone Number *",        type: "tel",   placeholder: "+233 ...",               span: false },
                    { label: "Organisation / Employer", type: "text", placeholder: "Company name",         span: false },
                    { label: "Job Title *",           type: "text",  placeholder: "e.g. Internal Auditor", span: true  },
                  ].map(({ label, type, placeholder, span }) => (
                    <div key={label} style={{ gridColumn: span ? "1 / -1" : "auto" }}>
                      <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                        color: "var(--navy)", marginBottom: 7 }}>{label}</label>
                      <input type={type} placeholder={placeholder}
                        style={{ width: "100%", padding: "11px 14px",
                          border: "1.5px solid var(--border)", borderRadius: 10,
                          fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                          transition: "border-color 0.15s", background: "white" }}
                        onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
                        onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
                      />
                    </div>
                  ))}

                  {/* Membership category select */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                      color: "var(--navy)", marginBottom: 7 }}>Membership Category *</label>
                    <select style={{ width: "100%", padding: "11px 14px",
                      border: "1.5px solid var(--border)", borderRadius: 10,
                      fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                      background: "white", cursor: "pointer" }}>
                      <option value="">— Select a category —</option>
                      <option value="student">Student — GHS 150/year</option>
                      <option value="associate">Associate — GHS 400/year</option>
                      <option value="full">Full Member — GHS 800/year</option>
                      <option value="corporate">Corporate — GHS 3,500/year</option>
                    </select>
                  </div>

                  {/* Professional qualifications */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                      color: "var(--navy)", marginBottom: 7 }}>Professional Qualifications</label>
                    <input type="text" placeholder="e.g. CIA, ACCA, CA (Ghana), CRMA"
                      style={{ width: "100%", padding: "11px 14px",
                        border: "1.5px solid var(--border)", borderRadius: 10,
                        fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                        transition: "border-color 0.15s", background: "white" }}
                      onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
                      onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
                    />
                  </div>

                  {/* Message */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                      color: "var(--navy)", marginBottom: 7 }}>Additional Information</label>
                    <textarea placeholder="Any additional information you would like to share..."
                      rows={4}
                      style={{ width: "100%", padding: "11px 14px",
                        border: "1.5px solid var(--border)", borderRadius: 10,
                        fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                        resize: "vertical", fontFamily: "inherit", background: "white" }}
                      onFocus={e => { (e.currentTarget as HTMLTextAreaElement).style.borderColor = "var(--green)"; }}
                      onBlur={e =>  { (e.currentTarget as HTMLTextAreaElement).style.borderColor = "var(--border)"; }}
                    />
                  </div>

                  {/* Ethics declaration */}
                  <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <input type="checkbox" id="ethics" style={{ marginTop: 3, accentColor: "var(--green)", flexShrink: 0 }} />
                    <label htmlFor="ethics" style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.65, cursor: "pointer" }}>
                      I declare that I will abide by the IIA Code of Ethics and the rules and
                      regulations of the Institute of Internal Auditors Ghana. *
                    </label>
                  </div>
                </div>

                <button className="btn btn-lg btn-green"
                  style={{ width: "100%", justifyContent: "center", marginTop: 28 }}>
                  Submit Application <ArrowRight size={17} />
                </button>

                <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "0.8125rem", marginTop: 16 }}>
                  For enquiries contact us at{" "}
                  <a href="mailto:info@iiaghana.com.gh"
                    style={{ color: "var(--green-dark)", textDecoration: "none", fontWeight: 600 }}>
                    info@iiaghana.com.gh
                  </a>{" "}
                  or call <strong>+233 302 684 879</strong>
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ══════════════════════════
          TAB 2 — MEMBER BENEFITS
      ══════════════════════════ */}
      {activeTab === "benefits" && (
        <>
          <section style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
            <div className="container">
              <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 56px" }}>
                <span className="eyebrow">Member Benefits</span>
                <h2 className="display-md" style={{ color: "var(--navy)" }}>
                  What You Get as an{" "}
                  <span className="text-gradient-green">IIA Ghana Member</span>
                </h2>
                <p style={{ color: "var(--text-secondary)", marginTop: 12 }}>
                  Tailored packages provide unparalleled access to solutions-based, action-oriented
                  content and tools to advance your internal audit career.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
                className="stagger-parent services-grid">
                {benefits.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="card reveal tilt-card" style={{ padding: "32px 28px" }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: "var(--green-pale)",
                      border: "1.5px solid var(--green)", display: "flex", alignItems: "center",
                      justifyContent: "center", marginBottom: 18 }}>
                      <Icon size={22} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                    </div>
                    <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem", marginBottom: 10 }}>{title}</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.75 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Benefits comparison table */}
          <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 96 }}>
            <div className="container">
              <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 48px" }}>
                <span className="eyebrow">Benefits by Category</span>
                <h2 className="display-md" style={{ color: "var(--navy)" }}>
                  Compare <span className="text-gradient-green">Member Benefits</span>
                </h2>
              </div>

              <div className="reveal" style={{ background: "white", borderRadius: 20, overflow: "hidden",
                border: "1px solid var(--border)", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
                {/* Table header */}
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
                  background: "var(--navy)", padding: "16px 24px", gap: 8 }}>
                  <div style={{ color: "white", fontWeight: 700, fontSize: "0.875rem" }}>Benefit</div>
                  {["Student", "Associate", "Full Member", "Corporate"].map((h) => (
                    <div key={h} style={{ color: h === "Full Member" ? "var(--green-mid)" : "rgba(255,255,255,0.75)",
                      fontWeight: 700, fontSize: "0.8125rem", textAlign: "center" }}>{h}</div>
                  ))}
                </div>

                {/* Table rows */}
                {[
                  { benefit: "Resource Library",            s: true,  a: true,  f: true,  c: true  },
                  { benefit: "Member Newsletter",           s: true,  a: true,  f: true,  c: true  },
                  { benefit: "CPE Event Access",            s: "50%", a: true,  f: true,  c: true  },
                  { benefit: "Professional Directory",      s: false, a: true,  f: true,  c: true  },
                  { benefit: "IIA Guidance Materials",      s: false, a: true,  f: true,  c: true  },
                  { benefit: "Annual Conference Discount",  s: false, a: false, f: true,  c: true  },
                  { benefit: "CIA Exam Discount",           s: false, a: false, f: true,  c: true  },
                  { benefit: "AGM Voting Rights",           s: false, a: false, f: true,  c: false },
                  { benefit: "Committee Participation",     s: false, a: false, f: true,  c: false },
                  { benefit: "In-House Training Discount",  s: false, a: false, f: false, c: true  },
                  { benefit: "Brand Visibility at Events",  s: false, a: false, f: false, c: true  },
                ].map(({ benefit, s, a, f, c }, i) => (
                  <div key={benefit} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
                    padding: "14px 24px", gap: 8, alignItems: "center",
                    background: i % 2 === 0 ? "white" : "var(--green-tint)",
                    borderBottom: "1px solid var(--border-soft)" }}>
                    <div style={{ color: "var(--navy)", fontSize: "0.875rem", fontWeight: 500 }}>{benefit}</div>
                    {[s, a, f, c].map((val, idx) => (
                      <div key={idx} style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                        {val === true  && <CheckCircle size={18} strokeWidth={2.5} style={{ color: "var(--green-dark)" }} />}
                        {val === false && <span style={{ color: "var(--text-muted)", fontSize: "1.1rem" }}>—</span>}
                        {typeof val === "string" && <span style={{ color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600 }}>{val}</span>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="reveal" style={{ textAlign: "center", marginTop: 36 }}>
                <button onClick={() => setActiveTab("join")} className="btn btn-lg btn-green">
                  Become a Member <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ══════════════════════════
          TAB 3 — RENEW MEMBERSHIP
      ══════════════════════════ */}
      {activeTab === "renew" && (
        <>
          <section style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
            <div className="container">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}
                className="lg-grid-2col">
                <div className="reveal from-left">
                  <span className="eyebrow">Renew Your Membership</span>
                  <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 20 }}>
                    Stay Connected to the{" "}
                    <span className="text-gradient-green">Profession</span>
                  </h2>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 16 }}>
                    Annual renewal keeps you connected to the IIA Ghana community and ensures
                    uninterrupted access to all member benefits including CPE programmes,
                    publications, and the global IIA network.
                  </p>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 28 }}>
                    Membership renewals are due on <strong style={{ color: "var(--navy)" }}>1st January</strong> each year.
                    Members are encouraged to renew early to avoid any interruption to their benefits.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                    {[
                      "Renew online using the form below",
                      "Pay by mobile money, bank transfer, or cheque",
                      "Receive your renewed membership certificate by email",
                      "Contact us if your membership details have changed",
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

                  {/* Renewal fees */}
                  <div style={{ background: "var(--green-pale)", borderRadius: 16,
                    border: "1px solid var(--green)", padding: "20px 24px" }}>
                    <h4 style={{ fontWeight: 700, color: "var(--navy)", marginBottom: 14, fontSize: "0.9375rem" }}>
                      Annual Renewal Fees
                    </h4>
                    {[
                      { name: "Student",     fee: "GHS 150" },
                      { name: "Associate",   fee: "GHS 400" },
                      { name: "Full Member", fee: "GHS 800" },
                      { name: "Corporate",   fee: "GHS 3,500" },
                    ].map(({ name, fee }) => (
                      <div key={name} style={{ display: "flex", justifyContent: "space-between",
                        alignItems: "center", paddingBottom: 10, marginBottom: 10,
                        borderBottom: "1px solid var(--border-soft)" }}>
                        <span style={{ color: "var(--navy)", fontSize: "0.875rem", fontWeight: 500 }}>{name}</span>
                        <span style={{ color: "var(--green-dark)", fontWeight: 700, fontSize: "0.9375rem" }}>{fee}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Renewal form */}
                <div className="reveal from-right">
                  <div style={{ background: "var(--green-tint)", borderRadius: 20,
                    padding: "40px 36px", border: "1px solid var(--border)" }}>
                    <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1.125rem", marginBottom: 24 }}>
                      Renew Online
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      {[
                        { label: "Full Name *",        type: "text",  placeholder: "Your full name" },
                        { label: "Member ID / Email *",type: "text",  placeholder: "Member ID or email address" },
                        { label: "Phone Number",       type: "tel",   placeholder: "+233 ..." },
                      ].map(({ label, type, placeholder }) => (
                        <div key={label}>
                          <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                            color: "var(--navy)", marginBottom: 7 }}>{label}</label>
                          <input type={type} placeholder={placeholder}
                            style={{ width: "100%", padding: "11px 14px",
                              border: "1.5px solid var(--border)", borderRadius: 10,
                              fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                              transition: "border-color 0.15s", background: "white" }}
                            onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
                            onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
                          />
                        </div>
                      ))}

                      <div>
                        <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                          color: "var(--navy)", marginBottom: 7 }}>Membership Category *</label>
                        <select style={{ width: "100%", padding: "11px 14px",
                          border: "1.5px solid var(--border)", borderRadius: 10,
                          fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                          background: "white", cursor: "pointer" }}>
                          <option value="">— Select your category —</option>
                          <option value="student">Student — GHS 150</option>
                          <option value="associate">Associate — GHS 400</option>
                          <option value="full">Full Member — GHS 800</option>
                          <option value="corporate">Corporate — GHS 3,500</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                          color: "var(--navy)", marginBottom: 7 }}>Payment Method *</label>
                        <select style={{ width: "100%", padding: "11px 14px",
                          border: "1.5px solid var(--border)", borderRadius: 10,
                          fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                          background: "white", cursor: "pointer" }}>
                          <option value="">— Select payment method —</option>
                          <option value="momo">Mobile Money (MTN / Vodafone / AirtelTigo)</option>
                          <option value="bank">Bank Transfer</option>
                          <option value="cheque">Cheque</option>
                        </select>
                      </div>

                      <button className="btn btn-lg btn-green"
                        style={{ width: "100%", justifyContent: "center", marginTop: 4 }}>
                        Submit Renewal <RefreshCw size={16} />
                      </button>

                      <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "0.8125rem" }}>
                        Need help? Email{" "}
                        <a href="mailto:info@iiaghana.com.gh"
                          style={{ color: "var(--green-dark)", textDecoration: "none", fontWeight: 600 }}>
                          info@iiaghana.com.gh
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
