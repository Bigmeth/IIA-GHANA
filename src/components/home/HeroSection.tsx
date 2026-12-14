"use client";
import Link from "next/link";
import { ArrowRight, Shield, TrendingUp, Users, Award } from "lucide-react";

export default function HeroSection() {
  return (
    <section style={{ background: "var(--navy)", minHeight: "88vh", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", overflow: "hidden" }}>

      {/* Subtle grid */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.03,
        backgroundImage: "linear-gradient(rgba(125,175,202,1) 1px,transparent 1px),linear-gradient(90deg,rgba(125,175,202,1) 1px,transparent 1px)",
        backgroundSize: "72px 72px", pointerEvents: "none" }} />

      {/* Blue glow top-right */}
      <div style={{ position: "absolute", top: -60, right: -60, width: 480, height: 480,
        background: "radial-gradient(circle,rgba(125,175,202,0.15) 0%,transparent 70%)", pointerEvents: "none" }} />

      {/* Green glow bottom-left */}
      <div style={{ position: "absolute", bottom: 0, left: -40, width: 320, height: 320,
        background: "radial-gradient(circle,rgba(205,231,160,0.1) 0%,transparent 70%)", pointerEvents: "none" }} />

      <div className="container" style={{ paddingTop: 72, paddingBottom: 96, position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="lg-grid-hero">

          {/* LEFT */}
          <div style={{ maxWidth: 560 }}>
            {/* Badge */}
            <div className="anim-fade-up d-0" style={{ marginBottom: 24 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(125,175,202,0.12)", border: "1px solid rgba(125,175,202,0.3)",
                borderRadius: 100, padding: "5px 14px 5px 10px" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--blue)", flexShrink: 0,
                  boxShadow: "0 0 0 3px rgba(125,175,202,0.25)" }} />
                <span style={{ color: "var(--blue)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.02em" }}>
                  Ghana&apos;s Premier Internal Audit Body
                </span>
              </div>
            </div>

            {/* Headline */}
            <div className="anim-fade-up d-1">
              <h1 className="display-xl" style={{ color: "white", marginBottom: 20 }}>
                Advancing Internal Audit{" "}
                <span className="shimmer">Excellence</span>
                {" "}in Ghana
              </h1>
            </div>

            <p className="anim-fade-up d-2 body-lg" style={{ color: "rgba(255,255,255,0.6)", marginBottom: 36, maxWidth: 480 }}>
              The Institute of Internal Auditors Ghana sets the standard for internal audit
              practice — through world-class certifications, training, and professional
              community for over 2,500 members nationwide.
            </p>

            {/* CTAs */}
            <div className="anim-fade-up d-3" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48 }}>
              <Link href="/membership" className="btn btn-lg btn-blue">
                Become a Member <ArrowRight size={17} strokeWidth={2.5} />
              </Link>
              <Link href="/about" className="btn btn-lg btn-ghost-white">
                Learn More
              </Link>
            </div>

            {/* Trust row */}
            <div className="anim-fade-up d-4" style={{ display: "flex", flexWrap: "wrap", gap: 24,
              paddingTop: 28, borderTop: "1px solid rgba(125,175,202,0.12)" }}>
              {[
                { icon: Shield,     text: "IIA Global Affiliate" },
                { icon: Award,      text: "CIA Certified Programs" },
                { icon: Users,      text: "2,500+ Members" },
                { icon: TrendingUp, text: "Est. 1992" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Icon size={15} strokeWidth={2} style={{ color: "var(--blue)", flexShrink: 0 }} />
                  <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", fontWeight: 500 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — dashboard card */}
          <div className="hidden lg:block anim-fade-up d-2">
            <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(125,175,202,0.2)",
              borderRadius: 20, padding: 28, maxWidth: 400, marginLeft: "auto" }}>

              {/* Card header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24,
                paddingBottom: 20, borderBottom: "1px solid rgba(125,175,202,0.12)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10,
                    background: "linear-gradient(135deg,var(--blue),var(--blue-dark))",
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ color: "white", fontWeight: 800, fontSize: "0.65rem" }}>IIA</span>
                  </div>
                  <div>
                    <div style={{ color: "white", fontSize: "0.875rem", fontWeight: 600 }}>Member Overview</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem" }}>2025 · Ghana</div>
                  </div>
                </div>
                <span className="badge badge-blue">Live</span>
              </div>

              {/* Stat rows */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                {[
                  { label: "Active Members",          value: "2,500+",  pct: 85, badge: "+12%",   badgeColor: "rgba(125,175,202,0.2)",  textColor: "var(--blue)" },
                  { label: "Certified Professionals", value: "840+",    pct: 65, badge: "+8%",    badgeColor: "rgba(205,231,160,0.25)", textColor: "var(--green-dark)" },
                  { label: "Training Hours (2024)",   value: "12,000+", pct: 90, badge: "Record", badgeColor: "rgba(205,231,160,0.25)", textColor: "var(--green-dark)" },
                ].map(({ label, value, pct, badge, badgeColor, textColor }) => (
                  <div key={label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(125,175,202,0.1)",
                    borderRadius: 12, padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <div>
                        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem", marginBottom: 3 }}>{label}</div>
                        <div style={{ color: "white", fontWeight: 700, fontSize: "1.125rem", letterSpacing: "-0.02em" }}>{value}</div>
                      </div>
                      <span style={{ fontSize: "0.6875rem", fontWeight: 600, padding: "3px 8px", borderRadius: 100, background: badgeColor, color: textColor }}>{badge}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/membership" className="btn btn-md btn-blue" style={{ width: "100%", justifyContent: "center" }}>
                Join IIA Ghana <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Wave into white */}
      <div className="wave-bottom">
        <svg viewBox="0 0 1440 52" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 52 }}>
          <path d="M0 52H1440V20C1200 44 960 52 720 36C480 20 240 4 0 20Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
