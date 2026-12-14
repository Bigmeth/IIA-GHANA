"use client";
import PageHero from "@/components/PageHero";
import { CheckCircle, ArrowRight, Users, Award, BookOpen, Zap, Globe, Shield } from "lucide-react";

const benefits = [
  { icon: Globe,   title: "Global Network",             desc: "Connect with 270,000+ internal audit professionals across 170 countries through the IIA global community." },
  { icon: Award,   title: "Globally Recognised Credentials", desc: "Access CIA and other IIA certifications respected and recognised by organisations worldwide." },
  { icon: BookOpen,title: "Continuous Learning",        desc: "Earn Continuing Professional Education (CPE) credits through training programmes and events." },
  { icon: Zap,     title: "Career Advancement",         desc: "Access job boards, mentorship programmes, and leadership development opportunities." },
  { icon: Shield,  title: "Standards & Guidance",       desc: "Receive the latest Global Internal Audit Standards, practice guides, and technical guidance." },
  { icon: Users,   title: "Professional Community",     desc: "Network with peers, share knowledge, and contribute to advancing the profession in Ghana." },
];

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
    <>
      <PageHero
        label="Membership"
        title="Join the IIA Ghana"
        highlight="Community"
        description="Become part of Ghana's premier internal audit professional body and connect with a global community dedicated to excellence."
      />

      {/* Intro */}
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72 }} className="lg-grid-2col">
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
            <div className="reveal from-right stagger-parent"
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, alignContent: "start" }}>
              {benefits.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card-green reveal"
                  style={{ padding: "20px 18px", borderRadius: 14 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--green-pale)",
                    border: "1px solid var(--green)", display: "flex", alignItems: "center",
                    justifyContent: "center", marginBottom: 10 }}>
                    <Icon size={17} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                  </div>
                  <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.875rem", marginBottom: 5 }}>{title}</div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.75rem", lineHeight: 1.65 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Membership tiers */}
      <section style={{ background: "var(--green-tint)", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 56px" }}>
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
              <div key={tier.name} className={`reveal tilt-card`}
                style={{
                  background: tier.featured ? "var(--navy)" : "white",
                  border: tier.featured ? "2px solid var(--green)" : "1px solid var(--border)",
                  borderRadius: 20, padding: "32px 24px",
                  display: "flex", flexDirection: "column",
                }}>
                {tier.featured && (
                  <div style={{ display: "inline-flex", marginBottom: 12 }}>
                    <span className="badge badge-green">Most Popular</span>
                  </div>
                )}
                <h3 style={{ fontWeight: 700, fontSize: "1.125rem",
                  color: tier.featured ? "white" : "var(--navy)", marginBottom: 6 }}>{tier.name}</h3>
                <p style={{ fontSize: "0.8125rem", lineHeight: 1.65,
                  color: tier.featured ? "rgba(255,255,255,0.55)" : "var(--text-secondary)", marginBottom: 20 }}>
                  {tier.description}
                </p>
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.03em",
                    color: tier.featured ? "white" : "var(--navy)" }}>{tier.price}</span>
                  <span style={{ fontSize: "0.875rem", color: tier.featured ? "rgba(255,255,255,0.45)" : "var(--text-muted)" }}>
                    {tier.period}
                  </span>
                </div>
                <ul style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, marginBottom: 24 }}>
                  {tier.features.map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <CheckCircle size={14} strokeWidth={2.5}
                        style={{ color: tier.featured ? "var(--green-mid)" : "var(--green-dark)", flexShrink: 0, marginTop: 2 }} />
                      <span style={{ fontSize: "0.8125rem", lineHeight: 1.5,
                        color: tier.featured ? "rgba(255,255,255,0.75)" : "var(--navy)" }}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button className={`btn btn-md ${tier.featured ? "btn-green" : "btn-outline-green"}`}
                  style={{ width: "100%", justifyContent: "center" }}>
                  Join Now <ArrowRight size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to join */}
      <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 56px" }}>
            <span className="eyebrow">Application Process</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              How to <span className="text-gradient-green">Join</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {[
              { step: "01", title: "Choose Category", desc: "Select the membership category that best fits your career stage and experience level." },
              { step: "02", title: "Complete Application", desc: "Fill out the membership application form with your personal, professional, and academic details." },
              { step: "03", title: "Submit & Pay",   desc: "Submit your completed form and pay the applicable annual membership subscription fee." },
              { step: "04", title: "Start Benefiting", desc: "Receive your membership certificate and gain immediate access to all member benefits." },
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
    </>
  );
}
