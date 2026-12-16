"use client";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import {
  CheckCircle, ArrowRight, RefreshCw, UserPlus, Star,
  MapPin, Phone, Building2, CreditCard, Landmark,
  Users, BookOpen, Lightbulb, TrendingUp, Shield,
  HelpCircle, AlertTriangle, FileText, Globe, Award,
  Briefcase, GraduationCap, Clock, Info,
} from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

type Tab = "join" | "benefits" | "renew";

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   JOIN TAB DATA
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const highlights = [
  {
    icon: Lightbulb,
    title: "Understanding the Critical Role Internal Audit Plays",
    desc: "Take advantage of The IIA's insights, tools, and resources to advance your role.",
    color: "var(--navy)", bg: "var(--navy-pale)",
  },
  {
    icon: TrendingUp,
    title: "Value Proposition",
    desc: "What should the governing bodies and senior management expect from internal auditing?",
    color: "var(--green-dark)", bg: "var(--green-pale)",
  },
  {
    icon: Award,
    title: "Promoting The Profession",
    desc: "It's okay to be proud of everything you do in the field of internal audit, and nobody is here to help shine a spotlight on everything you do better than The IIA.",
    color: "var(--navy)", bg: "var(--navy-pale)",
  },
];

const requirements = [
  "A minimum of a first degree, a relevant professional qualification, or HND",
  "At least two years working experience in Internal Auditing, Finance, Accounting, or any related field",
  "Completed application form with one passport-sized photograph",
  "Photocopies of relevant academic and professional certificates",
  "Payment of the Membership Registration Fee of GHS 100.00",
  "Annual subscription of GHS 900.00 to maintain active membership status",
  "Training levy of GHS 350.00 (mandatory to access any IIA Ghana training programme)",
];

const additionalResources = [
  {
    icon: HelpCircle,
    title: "Frequently Asked Questions",
    desc: "Have a question? Browse our list of frequently asked questions about IIA Ghana membership.",
    color: "var(--navy)", bg: "var(--navy-pale)",
    href: "#faq",
  },
  {
    icon: AlertTriangle,
    title: "Anti-Fraud Collaboration: Skepticism in Practice",
    desc: "The Anti-Fraud Collaboration is dedicated to advancing the discussion of critical anti-fraud efforts through the development of thought leadership, awareness programs, and educational opportunities.",
    color: "var(--green-dark)", bg: "var(--green-pale)",
    href: "/resources",
  },
  {
    icon: FileText,
    title: "Position Papers",
    desc: "Position Papers assist a wide range of interested parties but are primarily designed to inform and educate internal audit stakeholders on issues of importance to The IIA and the profession.",
    color: "var(--navy)", bg: "var(--navy-pale)",
    href: "/resources",
  },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   BENEFITS TAB DATA
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const keyBenefits = [
  { icon: Globe,       text: "Worldwide network of professionals" },
  { icon: BookOpen,    text: "World-class training opportunities" },
  { icon: Users,       text: "Local involvement" },
  { icon: TrendingUp,  text: "Opportunities to advance your professionalism" },
  { icon: Lightbulb,   text: "Increased knowledge, competence and proficiency" },
  { icon: Shield,      text: "Professional guidance" },
  { icon: Award,       text: "Leadership development" },
  { icon: BookOpen,    text: "Books and research to enhance your knowledge" },
  { icon: Briefcase,   text: "Job opportunities" },
];

const benefitCards = [
  {
    icon: Globe,
    title: "Global Network",
    desc: "Connect with 265,000+ internal audit professionals across 170 countries through the IIA global community.",
    stat: "265,000+", statLabel: "Global Members",
  },
  {
    icon: Award,
    title: "Globally Recognised Credentials",
    desc: "Access CIA, IAP, CRMA and other IIA certifications respected and recognised by organisations worldwide.",
    stat: "220,000+", statLabel: "CIA Certifications",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    desc: "Earn CPE credits through training programmes, workshops, and seminars throughout the year.",
    stat: "120+", statLabel: "Annual Programmes",
  },
  {
    icon: TrendingUp,
    title: "Career Advancement",
    desc: "Access job boards, mentorship programmes, and leadership development opportunities.",
    stat: "170+", statLabel: "Countries",
  },
  {
    icon: Shield,
    title: "Standards & Guidance",
    desc: "Receive the latest Global Internal Audit Standards, practice guides, and technical guidance.",
    stat: "GIAS", statLabel: "2024 Edition",
  },
  {
    icon: Users,
    title: "Professional Community",
    desc: "Network with peers, share knowledge, and contribute to advancing the profession in Ghana.",
    stat: "25+", statLabel: "Years in Ghana",
  },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   RENEW TAB DATA
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const renewSteps = [
  { step: "01", icon: Phone,       title: "Contact Secretariat",    desc: "Reach out to the IIA Ghana Secretariat by phone, mobile, or email to initiate your renewal." },
  { step: "02", icon: CreditCard,  title: "Make Payment",           desc: "Pay your annual subscription fee via bank transfer to Ecobank or GCB Bank, or mobile money." },
  { step: "03", icon: FileText,    title: "Submit Proof",           desc: "Send your payment receipt to the Secretariat for confirmation and processing." },
  { step: "04", icon: Award,       title: "Receive Certificate",    desc: "Your renewed membership certificate will be issued and sent to you by the Secretariat." },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   PAGE
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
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

  /* Read tab from URL hash or query param on first load */
  useEffect(() => {
    const revealAll = () => {
      setTimeout(() => {
        document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
          el.classList.add("is-visible");
        });
      }, 50);
    };

    // Check hash first (#join, #benefits, #renew)
    const hash = window.location.hash.replace("#", "") as Tab;
    if (hash && ["join", "benefits", "renew"].includes(hash)) {
      setActiveTab(hash);
      revealAll();
      return;
    }
    // Fall back to query param
    const tab = searchParams.get("tab") as Tab | null;
    if (tab && ["join", "benefits", "renew"].includes(tab)) {
      setActiveTab(tab);
      revealAll();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* Handle tab click â€” update state and hash without page reload */
  const handleTabClick = (id: Tab) => {
    setActiveTab(id);
    window.history.replaceState(null, "", `/membership#${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Immediately reveal all elements in the new tab (skip scroll animation delay)
    setTimeout(() => {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        el.classList.add("is-visible");
      });
    }, 50);
  };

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

      {/* â”€â”€ Sticky Tab Bar â”€â”€ */}
      <div style={{
        background: "white", borderBottom: "1px solid var(--border)",
        position: "sticky", top: 71, zIndex: 40,
        boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
      }}>
        <div className="container">
          <div style={{ display: "flex", overflowX: "auto" }}>
            {tabs.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => handleTabClick(id)} style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "18px 32px", fontWeight: 600, fontSize: "0.9rem",
                border: "none", background: "none", cursor: "pointer",
                borderBottom: activeTab === id
                  ? "3px solid var(--green)" : "3px solid transparent",
                color: activeTab === id ? "var(--navy)" : "var(--text-muted)",
                transition: "color 0.2s, border-color 0.2s",
                whiteSpace: "nowrap",
              }}>
                <Icon size={16} strokeWidth={2}
                  style={{ color: activeTab === id ? "var(--green-dark)" : "var(--text-muted)" }} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          TAB 1 â€” JOIN IIA GHANA
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      {activeTab === "join" && (
        <>
          {/* Hero highlight cards */}
          <section style={{ background: "white", paddingTop: 72, paddingBottom: 56 }}>
            <div className="container">
              <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 48px" }}>
                <span className="eyebrow">Why Join IIA Ghana</span>
                <h2 className="display-md" style={{ color: "var(--navy)" }}>
                  Advance Your <span className="text-gradient-green">Internal Audit Career</span>
                </h2>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}
                className="stagger-parent services-grid">
                {highlights.map(({ icon: Icon, title, desc, color, bg }) => (
                  <div key={title} className="card reveal tilt-card"
                    style={{ padding: "32px 28px", borderTop: `4px solid ${color}` }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: bg,
                      display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                      <Icon size={24} strokeWidth={1.75} style={{ color }} />
                    </div>
                    <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem",
                      lineHeight: 1.4, marginBottom: 12 }}>{title}</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.75 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Membership requirements */}
          <section style={{ background: "var(--green-tint)", paddingTop: 72, paddingBottom: 72 }}>
            <div className="container">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "start" }}
                className="lg-grid-2col">

                {/* Requirements */}
                <div className="reveal from-left">
                  <span className="eyebrow">Eligibility</span>
                  <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 20 }}>
                    Membership <span className="text-gradient-green">Requirements</span>
                  </h2>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 28 }}>
                    To qualify for Full Membership (IIA Ghana + IIA Global), an applicant must
                    have a minimum of a first degree or higher qualification with at least
                    two years of working experience in Internal Auditing, Finance, Accounting,
                    or a related field. HND holders, or degree holders with less than two years
                    of experience, qualify for Associate Membership (IIA Ghana only).
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {requirements.map((r) => (
                      <div key={r} style={{ display: "flex", alignItems: "flex-start", gap: 12,
                        background: "white", borderRadius: 12, padding: "12px 16px",
                        border: "1px solid var(--border-soft)" }}>
                        <CheckCircle size={16} strokeWidth={2.5}
                          style={{ color: "var(--green-dark)", flexShrink: 0, marginTop: 2 }} />
                        <span style={{ color: "var(--navy)", fontSize: "0.875rem", lineHeight: 1.65 }}>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fees + Bank details */}
                <div className="reveal from-right" style={{ display: "flex", flexDirection: "column", gap: 20 }}>

                  {/* Registration fee */}
                  <div style={{ background: "var(--navy)", borderRadius: 20, padding: "32px 28px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(91,191,62,0.15)",
                        display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <CreditCard size={20} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                      </div>
                      <h3 style={{ color: "white", fontWeight: 700, fontSize: "1.125rem" }}>Registration Fee</h3>
                    </div>
                    <div style={{ background: "rgba(91,191,62,0.1)", border: "1px solid rgba(91,191,62,0.25)",
                      borderRadius: 12, padding: "16px 20px", marginBottom: 16 }}>
                      <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8125rem", marginBottom: 4 }}>
                        One-time Registration Fee
                      </div>
                      <div style={{ color: "var(--green-mid)", fontWeight: 800, fontSize: "1.75rem",
                        letterSpacing: "-0.03em" }}>GHS 100.00</div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {[
                        { label: "Full Membership Annual Subscription", value: "GHS 900.00 / year" },
                        { label: "Associate Membership Annual Subscription", value: "GHS 900.00 / year" },
                        { label: "Training Levy (mandatory for all training)", value: "GHS 350.00" },
                      ].map(({ label, value }) => (
                        <div key={label} style={{ display: "flex", justifyContent: "space-between",
                          alignItems: "center", padding: "8px 0",
                          borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8125rem" }}>{label}</span>
                          <span style={{ color: "white", fontWeight: 700, fontSize: "0.9rem" }}>{value}</span>
                        </div>
                      ))}
                    </div>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", marginTop: 14, lineHeight: 1.6 }}>
                      For further clarification, please{" "}
                      <a href="/about" style={{ color: "var(--green-mid)", textDecoration: "none" }}>contact us</a>.
                    </p>
                  </div>

                  {/* Bank details */}
                  <div style={{ background: "white", borderRadius: 20, padding: "28px",
                    border: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--green-pale)",
                        display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Landmark size={20} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                      </div>
                      <h3 style={{ color: "var(--navy)", fontWeight: 700, fontSize: "1.125rem" }}>Bank Details</h3>
                    </div>

                    {/* Ecobank */}
                    <div style={{ background: "var(--green-tint)", borderRadius: 12, padding: "16px 18px",
                      marginBottom: 12, border: "1px solid var(--border-soft)" }}>
                      <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.875rem",
                        marginBottom: 8 }}>Ecobank Ghana â€” Cedi Account</div>
                      {[
                        ["Account Name",   "The Institute of Internal Auditors, Ghana"],
                        ["Account Number", "1441002454926"],
                        ["Branch",         "Head Office, Accra"],
                      ].map(([label, val]) => (
                        <div key={label} style={{ display: "flex", gap: 8, marginBottom: 4 }}>
                          <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem", minWidth: 120 }}>{label}:</span>
                          <span style={{ color: "var(--navy)", fontSize: "0.8125rem", fontWeight: 500 }}>{val}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "0.8125rem",
                      fontWeight: 600, margin: "8px 0" }}>OR</div>

                    {/* GCB */}
                    <div style={{ background: "var(--navy-pale)", borderRadius: 12, padding: "16px 18px",
                      border: "1px solid var(--border)" }}>
                      <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.875rem",
                        marginBottom: 8 }}>GCB Bank Limited</div>
                      {[
                        ["Branch",         "Ministries Branch"],
                        ["Account Number", "1051180000078"],
                      ].map(([label, val]) => (
                        <div key={label} style={{ display: "flex", gap: 8, marginBottom: 4 }}>
                          <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem", minWidth: 120 }}>{label}:</span>
                          <span style={{ color: "var(--navy)", fontSize: "0.8125rem", fontWeight: 500 }}>{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Important notes */}
          <section style={{ background: "white", paddingTop: 64, paddingBottom: 64 }}>
            <div className="container">
              <div className="reveal" style={{ maxWidth: 820, margin: "0 auto" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16,
                  background: "var(--navy)", borderRadius: 20, padding: "28px 32px" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(91,191,62,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Info size={22} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                  </div>
                  <div>
                    <h3 style={{ color: "white", fontWeight: 700, fontSize: "1rem", marginBottom: 12 }}>
                      Important Application Notes
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {[
                        "When an applicant meets all requirements, a provisional acceptance letter is issued.",
                        "Annual subscription of GHS 900.00 must be paid to remain active. Failure to pay results in inactive status.",
                        "All certificates submitted as part of a new application will be verified by the Secretariat from the respective institution within 6â€“12 months of application.",
                      ].map((note) => (
                        <div key={note} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)",
                            flexShrink: 0, marginTop: 7 }} />
                          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.875rem", lineHeight: 1.7 }}>
                            {note}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Additional Resources */}
          <section style={{ background: "var(--green-tint)", paddingTop: 72, paddingBottom: 80 }}>
            <div className="container">
              <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 48px" }}>
                <span className="eyebrow">Further Reading</span>
                <h2 className="display-md" style={{ color: "var(--navy)" }}>
                  Additional <span className="text-gradient-green">Resources</span>
                </h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}
                className="stagger-parent services-grid">
                {additionalResources.map(({ icon: Icon, title, desc, color, bg, href }) => (
                  <a key={title} href={href} style={{ textDecoration: "none" }}>
                    <div className="card reveal tilt-card" style={{ padding: "32px 28px", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 16 }}>
                        <div style={{ width: 48, height: 48, borderRadius: 12, background: bg,
                          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Icon size={22} strokeWidth={1.75} style={{ color }} />
                        </div>
                        <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
                          lineHeight: 1.4, paddingTop: 2 }}>{title}</h3>
                      </div>
                      <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.75 }}>{desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section style={{ background: "white", paddingTop: 64, paddingBottom: 72 }}>
            <div className="container" style={{ textAlign: "center" }}>
              <div className="reveal">
                <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 16 }}>
                  Ready to <span className="text-gradient-green">Join IIA Ghana?</span>
                </h2>
                <p style={{ color: "var(--text-secondary)", maxWidth: 520, margin: "0 auto 32px",
                  lineHeight: 1.78 }}>
                  Contact the IIA Ghana Secretariat or complete the online application form to begin your membership journey.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a href="mailto:info@iiaghana.com.gh" className="btn btn-lg btn-green">
                    Apply via Email <ArrowRight size={17} />
                  </a>
                  <Link href="/membership/register" className="btn btn-lg btn-navy">
                    Online Application Form
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          TAB 2 â€” MEMBER BENEFITS
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      {activeTab === "benefits" && (
        <>
          {/* Key benefits intro */}
          <section style={{ background: "white", paddingTop: 72, paddingBottom: 72 }}>
            <div className="container">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}
                className="lg-grid-2col">

                <div className="reveal from-left">
                  <span className="eyebrow">Key Benefits</span>
                  <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 20 }}>
                    Below are key benefits of being a{" "}
                    <span className="text-gradient-green">Member of IIA Ghana</span>
                  </h2>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 28 }}>
                    IIA Ghana membership gives you unparalleled access to solutions-based,
                    action-oriented content and tools that advance your career and strengthen
                    your impact as an internal audit professional.
                  </p>
                  <button onClick={() => handleTabClick("join")} className="btn btn-lg btn-green">
                    Become a Member <ArrowRight size={17} />
                  </button>
                </div>

                {/* Key benefits list */}
                <div className="reveal from-right">
                  <div style={{ background: "var(--green-tint)", borderRadius: 20,
                    padding: "32px 28px", border: "1px solid var(--border-soft)" }}>
                    <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem",
                      marginBottom: 20, paddingBottom: 16, borderBottom: "2px solid var(--green)" }}>
                      Key Benefits
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {keyBenefits.map(({ icon: Icon, text }) => (
                        <div key={text} style={{ display: "flex", alignItems: "center", gap: 12,
                          padding: "10px 14px", background: "white", borderRadius: 10,
                          border: "1px solid var(--border-soft)" }}>
                          <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--green-pale)",
                            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <Icon size={15} strokeWidth={2} style={{ color: "var(--green-dark)" }} />
                          </div>
                          <span style={{ color: "var(--navy)", fontSize: "0.875rem", fontWeight: 500 }}>{text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Benefit cards */}
          <section style={{ background: "var(--green-tint)", paddingTop: 72, paddingBottom: 72 }}>
            <div className="container">
              <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 48px" }}>
                <span className="eyebrow">In Detail</span>
                <h2 className="display-md" style={{ color: "var(--navy)" }}>
                  What You <span className="text-gradient-green">Get</span>
                </h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
                className="stagger-parent services-grid">
                {benefitCards.map(({ icon: Icon, title, desc, stat, statLabel }) => (
                  <div key={title} className="card reveal tilt-card" style={{ padding: "28px 24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between",
                      alignItems: "flex-start", marginBottom: 20 }}>
                      <div style={{ width: 48, height: 48, borderRadius: 14, background: "var(--green-pale)",
                        display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={22} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-0.03em",
                          color: "var(--navy)", lineHeight: 1 }}>{stat}</div>
                        <div style={{ fontSize: "0.6875rem", color: "var(--text-muted)", marginTop: 2 }}>{statLabel}</div>
                      </div>
                    </div>
                    <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
                      marginBottom: 10 }}>{title}</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.75 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Benefits comparison table */}
          <section style={{ background: "white", paddingTop: 72, paddingBottom: 80 }}>
            <div className="container">
              <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 48px" }}>
                <span className="eyebrow">By Category</span>
                <h2 className="display-md" style={{ color: "var(--navy)" }}>
                  Compare <span className="text-gradient-green">Member Benefits</span>
                </h2>
              </div>
              <div className="reveal" style={{ background: "white", borderRadius: 20, overflow: "hidden",
                border: "1px solid var(--border)", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
                {/* Header */}
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
                  background: "var(--navy)", padding: "16px 24px", gap: 8 }}>
                  <div style={{ color: "white", fontWeight: 700, fontSize: "0.875rem" }}>Benefit</div>
                  {["Student", "Associate", "Full Member", "Corporate"].map((h) => (
                    <div key={h} style={{ color: h === "Full Member" ? "var(--green-mid)" : "rgba(255,255,255,0.75)",
                      fontWeight: 700, fontSize: "0.8125rem", textAlign: "center" }}>{h}</div>
                  ))}
                </div>
                {[
                  { benefit: "Resource Library",           s: true,  a: true,  f: true,  c: true  },
                  { benefit: "Member Newsletter",          s: true,  a: true,  f: true,  c: true  },
                  { benefit: "CPE Event Access",           s: "50%", a: true,  f: true,  c: true  },
                  { benefit: "Professional Directory",     s: false, a: true,  f: true,  c: true  },
                  { benefit: "IIA Guidance Materials",     s: false, a: true,  f: true,  c: true  },
                  { benefit: "Annual Conference Discount", s: false, a: false, f: true,  c: true  },
                  { benefit: "CIA Exam Discount",          s: false, a: false, f: true,  c: true  },
                  { benefit: "AGM Voting Rights",          s: false, a: false, f: true,  c: false },
                  { benefit: "Committee Participation",    s: false, a: false, f: true,  c: false },
                  { benefit: "In-House Training Discount", s: false, a: false, f: false, c: true  },
                  { benefit: "Brand Visibility at Events", s: false, a: false, f: false, c: true  },
                ].map(({ benefit, s, a, f, c }, i) => (
                  <div key={benefit} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
                    padding: "13px 24px", gap: 8, alignItems: "center",
                    background: i % 2 === 0 ? "white" : "var(--green-tint)",
                    borderBottom: "1px solid var(--border-soft)" }}>
                    <div style={{ color: "var(--navy)", fontSize: "0.875rem", fontWeight: 500 }}>{benefit}</div>
                    {[s, a, f, c].map((val, idx) => (
                      <div key={idx} style={{ display: "flex", justifyContent: "center" }}>
                        {val === true  && <CheckCircle size={18} strokeWidth={2.5} style={{ color: "var(--green-dark)" }} />}
                        {val === false && <span style={{ color: "var(--text-muted)", fontSize: "1.1rem" }}>â€”</span>}
                        {typeof val === "string" && <span style={{ color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600 }}>{val}</span>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="reveal" style={{ textAlign: "center", marginTop: 36 }}>
                <button onClick={() => handleTabClick("join")} className="btn btn-lg btn-green">
                  Apply for Membership <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </section>
        </>
      )}

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          TAB 3 â€” RENEW YOUR MEMBERSHIP
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      {activeTab === "renew" && (
        <>
          {/* Intro */}
          <section style={{ background: "white", paddingTop: 72, paddingBottom: 72 }}>
            <div className="container">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "start" }}
                className="lg-grid-2col">

                <div className="reveal from-left">
                  <span className="eyebrow">Membership Renewal</span>
                  <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 20 }}>
                    Stay Connected to the{" "}
                    <span className="text-gradient-green">Profession</span>
                  </h2>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 24 }}>
                    To renew your membership, kindly contact the IIA Ghana Secretariat
                    through the details below:
                  </p>

                  {/* Office contact */}
                  <div style={{ background: "var(--navy)", borderRadius: 20, padding: "28px 28px",
                    marginBottom: 20 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(91,191,62,0.15)",
                        display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Building2 size={18} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                      </div>
                      <h3 style={{ color: "white", fontWeight: 700, fontSize: "1rem" }}>
                        Office Contact Information
                      </h3>
                    </div>
                    {[
                      { icon: Building2, label: "Institute of Internal Auditors Ghana" },
                      { icon: MapPin,    label: "2nd Floor, CLOGSAG Building, Ministries Area, Accra, GHANA" },
                      { icon: MapPin,    label: "P. O. Box SD 173, Stadium, Accra-GHANA" },
                      { icon: Phone,     label: "Tel: +233-20-2777400" },
                      { icon: Phone,     label: "Mobile: +233-55-4554405" },
                    ].map(({ icon: Icon, label }) => (
                      <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: 10,
                        marginBottom: 8 }}>
                        <Icon size={14} strokeWidth={2}
                          style={{ color: "var(--green-mid)", flexShrink: 0, marginTop: 2 }} />
                        <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.875rem",
                          lineHeight: 1.6 }}>{label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Office address & location */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div style={{ background: "var(--green-pale)", borderRadius: 16, padding: "20px",
                      border: "1px solid var(--green)" }}>
                      <h4 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9rem",
                        marginBottom: 12 }}>Office Address</h4>
                      {[
                        "Institute of Internal Auditors Ghana",
                        "P. O. Box SD 173, Stadium, Accra-GHANA",
                        "Tel: +233-20-2777400",
                        "Mobile: +233-55-4554405",
                      ].map((line) => (
                        <p key={line} style={{ color: "var(--text-secondary)", fontSize: "0.8125rem",
                          lineHeight: 1.65, marginBottom: 2 }}>{line}</p>
                      ))}
                    </div>
                    <div style={{ background: "var(--navy-pale)", borderRadius: 16, padding: "20px",
                      border: "1px solid var(--border)" }}>
                      <h4 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9rem",
                        marginBottom: 12 }}>Office Location</h4>
                      {[
                        "First Floor, Commission Wing,",
                        "Great Commission Building,",
                        "Gamel Abdul Nasser Road,",
                        "Osu R.E. Accra, Ghana",
                        "Digital Address: GA-031-9126",
                      ].map((line) => (
                        <p key={line} style={{ color: "var(--text-secondary)", fontSize: "0.8125rem",
                          lineHeight: 1.65, marginBottom: 2 }}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Renewal steps + fees */}
                <div className="reveal from-right" style={{ display: "flex", flexDirection: "column", gap: 20 }}>

                  {/* How to renew steps */}
                  <div style={{ background: "var(--green-tint)", borderRadius: 20, padding: "28px",
                    border: "1px solid var(--border-soft)" }}>
                    <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem",
                      marginBottom: 24 }}>How to Renew</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      {renewSteps.map(({ step, icon: Icon, title, desc }) => (
                        <div key={step} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                          <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--green)",
                            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                            boxShadow: "0 4px 12px rgba(91,191,62,0.3)" }}>
                            <span style={{ color: "white", fontWeight: 800, fontSize: "0.8rem" }}>{step}</span>
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9rem",
                              marginBottom: 4 }}>{title}</div>
                            <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem",
                              lineHeight: 1.65 }}>{desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Annual renewal fees */}
                  <div style={{ background: "white", borderRadius: 20, padding: "28px",
                    border: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--green-pale)",
                        display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <CreditCard size={17} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                      </div>
                      <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem" }}>
                        Annual Renewal Fees
                      </h3>
                    </div>
                    {[
                      { name: "Student",     fee: "GHS 150",   color: "var(--text-muted)" },
                      { name: "Associate",   fee: "GHS 900",   color: "var(--navy)" },
                      { name: "Full Member", fee: "GHS 900",   color: "var(--green-dark)" },
                      { name: "Corporate",   fee: "GHS 3,500", color: "var(--navy)" },
                    ].map(({ name, fee, color }) => (
                      <div key={name} style={{ display: "flex", justifyContent: "space-between",
                        alignItems: "center", padding: "10px 0",
                        borderBottom: "1px solid var(--border-soft)" }}>
                        <span style={{ color: "var(--navy)", fontSize: "0.875rem", fontWeight: 500 }}>{name}</span>
                        <span style={{ color, fontWeight: 800, fontSize: "1rem" }}>{fee}</span>
                      </div>
                    ))}
                    <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 14,
                      lineHeight: 1.6 }}>
                      * Subscription fees are due on 1st January each year. Renew early to avoid interruption.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Bank details for renewal */}
          <section style={{ background: "var(--green-tint)", paddingTop: 64, paddingBottom: 80 }}>
            <div className="container">
              <div className="reveal" style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 48px" }}>
                <span className="eyebrow">Payment</span>
                <h2 className="display-md" style={{ color: "var(--navy)" }}>
                  Bank <span className="text-gradient-green">Details</span>
                </h2>
                <p style={{ color: "var(--text-secondary)", marginTop: 12 }}>
                  Make your renewal payment to either of the accounts below, then contact the Secretariat with your receipt.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, maxWidth: 800, margin: "0 auto" }}
                className="lg-grid-2col">
                {/* Ecobank */}
                <div className="card reveal tilt-card" style={{ padding: "32px 28px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--navy-pale)",
                      display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Landmark size={20} strokeWidth={1.75} style={{ color: "var(--navy)" }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem" }}>Ecobank Ghana</div>
                      <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Cedi Account</div>
                    </div>
                  </div>
                  {[
                    ["Account Name",   "The Institute of Internal Auditors, Ghana"],
                    ["Account Number", "1441002454926"],
                    ["Branch",         "Head Office, Accra"],
                  ].map(([label, val]) => (
                    <div key={label} style={{ padding: "10px 0", borderBottom: "1px solid var(--border-soft)" }}>
                      <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginBottom: 2 }}>{label}</div>
                      <div style={{ color: "var(--navy)", fontWeight: 600, fontSize: "0.875rem" }}>{val}</div>
                    </div>
                  ))}
                </div>

                {/* GCB */}
                <div className="card reveal tilt-card" style={{ padding: "32px 28px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--green-pale)",
                      display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Landmark size={20} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem" }}>GCB Bank Limited</div>
                      <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Ministries Branch</div>
                    </div>
                  </div>
                  {[
                    ["Account Name",   "The Institute of Internal Auditors, Ghana"],
                    ["Account Number", "1051180000078"],
                    ["Branch",         "Ministries Branch"],
                  ].map(([label, val]) => (
                    <div key={label} style={{ padding: "10px 0", borderBottom: "1px solid var(--border-soft)" }}>
                      <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginBottom: 2 }}>{label}</div>
                      <div style={{ color: "var(--navy)", fontWeight: 600, fontSize: "0.875rem" }}>{val}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="reveal" style={{ textAlign: "center", marginTop: 36 }}>
                <a href="mailto:info@iiaghana.com.gh" className="btn btn-lg btn-green">
                  Email Secretariat <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}








