"use client";
import Link from "next/link";
import { ArrowRight, Shield, TrendingUp, Users, Award } from "lucide-react";

export default function HeroSection() {
  return (
    <section style={{
      background: "var(--navy)",
      minHeight: "88vh",
      display: "flex", flexDirection: "column", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.03,
        backgroundImage: "linear-gradient(rgba(91,191,62,1) 1px,transparent 1px),linear-gradient(90deg,rgba(91,191,62,1) 1px,transparent 1px)",
        backgroundSize: "72px 72px", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: -80, right: -80, width: 500, height: 500,
        background: "radial-gradient(circle,rgba(91,191,62,0.12) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, left: -60, width: 360, height: 360,
        background: "radial-gradient(circle,rgba(26,95,168,0.15) 0%,transparent 70%)", pointerEvents: "none" }} />

      {/* Green wave */}
      <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: 80 }}>
          <path d="M0 80H1440V40C1100 80 800 80 500 50C300 28 150 15 0 40Z" fill="white" />
          <path d="M0 50C150 25 300 12 500 40C800 70 1100 70 1440 30V45C1100 85 800 85 500 55C300 35 150 22 0 55Z"
            fill="var(--green)" opacity="0.9" />
        </svg>
      </div>

      <div className="container" style={{ paddingTop: 72, paddingBottom: 110, position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}
          className="lg-grid-hero">

          {/* LEFT */}
          <div style={{ maxWidth: 560 }}>
            <div className="anim-fade-up d-0" style={{ marginBottom: 24 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.3)",
                borderRadius: 100, padding: "5px 14px 5px 10px" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--green)",
                  flexShrink: 0, boxShadow: "0 0 0 3px rgba(91,191,62,0.25)" }} />
                <span style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.02em" }}>
                  Celebrating 25 Years of Excellence Â· Est. 2001
                </span>
              </div>
            </div>

            <div className="anim-fade-up d-1">
              <h1 className="display-xl" style={{ color: "white", marginBottom: 20 }}>
                Elevating Internal Audit{" "}
                <span className="shimmer">Excellence</span>{" "}
                in Ghana
              </h1>
            </div>

            <p className="anim-fade-up d-2" style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.0625rem",
              lineHeight: 1.78, marginBottom: 36, maxWidth: 480 }}>
              The Institute of Internal Auditors Ghana is dedicated to the development and
              expansion of the practice of internal auditing â€” advancing standards,
              certifications, and professional excellence across Ghana.
            </p>

            <div className="anim-fade-up d-3" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48 }}>
              <Link href="/membership" className="btn btn-lg btn-green">
                Become a Member <ArrowRight size={17} strokeWidth={2.5} />
              </Link>
              <Link href="/about" className="btn btn-lg btn-ghost">
                About IIA Ghana
              </Link>
            </div>

            <div className="anim-fade-up d-4" style={{ display: "flex", flexWrap: "wrap", gap: 24,
              paddingTop: 28, borderTop: "1px solid rgba(91,191,62,0.15)" }}>
              {[
                { icon: Shield,     text: "IIA Global Affiliate" },
                { icon: Award,      text: "CIA Certified Programs" },
                { icon: Users,      text: "Growing Membership" },
                { icon: TrendingUp, text: "25th Anniversary 2026" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Icon size={15} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} />
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8125rem", fontWeight: 500 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="hidden lg:block anim-fade-up d-2">
            <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(91,191,62,0.2)",
              borderRadius: 20, padding: 28, maxWidth: 400, marginLeft: "auto" }}>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid rgba(91,191,62,0.12)" }}>
                <div>
                  <div style={{ color: "white", fontSize: "0.875rem", fontWeight: 600 }}>IIA Ghana Overview</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem" }}>25th Anniversary Year Â· 2026</div>
                </div>
                <span className="badge badge-green">Active</span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                {[
                  { label: "Member Institutes Globally",   value: "170+ Countries",  pct: 90, badge: "IIA Global" },
                  { label: "Global Members",               value: "265,000+",        pct: 85, badge: "Growing" },
                  { label: "CIA Certifications Awarded",   value: "220,000+",        pct: 80, badge: "Worldwide" },
                ].map(({ label, value, pct, badge }) => (
                  <div key={label} style={{ background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(91,191,62,0.12)", borderRadius: 12, padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <div>
                        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem", marginBottom: 3 }}>{label}</div>
                        <div style={{ color: "white", fontWeight: 700, fontSize: "1.125rem", letterSpacing: "-0.02em" }}>{value}</div>
                      </div>
                      <span style={{ fontSize: "0.6875rem", fontWeight: 700, padding: "3px 8px",
                        borderRadius: 100, background: "rgba(91,191,62,0.18)", color: "var(--green-mid)" }}>{badge}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/membership" className="btn btn-md btn-green" style={{ width: "100%", justifyContent: "center" }}>
                Join IIA Ghana <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



