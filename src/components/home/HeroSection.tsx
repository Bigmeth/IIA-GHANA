"use client";
import Link from "next/link";
import { ArrowRight, Shield, TrendingUp, Users, Award } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="hero-dark" style={{ minHeight: "86vh", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden", position: "relative" }}>

      {/* Subtle grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.025,
        backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        pointerEvents: "none",
      }} />

      {/* Top-right accent glow */}
      <div style={{
        position: "absolute", top: "-80px", right: "-80px",
        width: 480, height: 480,
        background: "radial-gradient(circle, rgba(0,180,114,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      {/* Bottom-left accent glow */}
      <div style={{
        position: "absolute", bottom: 0, left: 0,
        width: 320, height: 320,
        background: "radial-gradient(circle, rgba(232,151,10,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ paddingTop: 80, paddingBottom: 100, position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}
          className="lg-grid-hero">

          {/* ── LEFT: Copy ── */}
          <div style={{ maxWidth: 560 }}>

            {/* Eyebrow */}
            <div className="anim-fade-up d-0" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                background: "rgba(0,180,114,0.12)", border: "1px solid rgba(0,180,114,0.25)",
                borderRadius: 100, padding: "5px 14px 5px 8px",
              }}>
                <span style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: "var(--emerald-light)",
                  boxShadow: "0 0 0 3px rgba(0,180,114,0.25)",
                  flexShrink: 0,
                }} />
                <span style={{ color: "var(--emerald-light)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.02em" }}>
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

            {/* Sub */}
            <p className="anim-fade-up d-2 body-lg" style={{ color: "rgba(255,255,255,0.58)", marginBottom: 36, maxWidth: 480 }}>
              The Institute of Internal Auditors Ghana sets the standard for internal audit
              practice — through world-class certifications, training, and professional
              community for over 2,500 members nationwide.
            </p>

            {/* CTAs */}
            <div className="anim-fade-up d-3" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48 }}>
              <Link href="/membership" className="btn btn-lg btn-primary">
                Become a Member
                <ArrowRight size={17} strokeWidth={2.5} />
              </Link>
              <Link href="/about" className="btn btn-lg btn-ghost-white">
                Learn More
              </Link>
            </div>

            {/* Trust row */}
            <div className="anim-fade-up d-4" style={{
              display: "flex", flexWrap: "wrap", gap: 24,
              paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.08)",
            }}>
              {[
                { icon: Shield,    text: "IIA Global Affiliate" },
                { icon: Award,     text: "CIA Certified Programs" },
                { icon: Users,     text: "2,500+ Members" },
                { icon: TrendingUp,text: "Est. 1992" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Icon size={15} strokeWidth={2} style={{ color: "var(--emerald-light)", flexShrink: 0 }} />
                  <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", fontWeight: 500 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Dashboard card ── */}
          <div className="hidden lg:block anim-fade-up d-2">
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 20,
              padding: 28,
              maxWidth: 400,
              marginLeft: "auto",
            }}>

              {/* Card header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: "linear-gradient(135deg, var(--emerald), var(--emerald-light))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span style={{ color: "white", fontWeight: 800, fontSize: "0.65rem" }}>IIA</span>
                  </div>
                  <div>
                    <div style={{ color: "white", fontSize: "0.875rem", fontWeight: 600 }}>Member Overview</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem" }}>2025 · Ghana</div>
                  </div>
                </div>
                <span className="badge badge-green">Live</span>
              </div>

              {/* Stat rows */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                {[
                  { label: "Active Members",          value: "2,500+",  pct: 85, badge: "+12%",  color: "var(--emerald-light)" },
                  { label: "Certified Professionals", value: "840+",    pct: 65, badge: "+8%",   color: "var(--emerald-light)" },
                  { label: "Training Hours (2024)",   value: "12,000+", pct: 90, badge: "Record",color: "var(--gold-light)" },
                ].map(({ label, value, pct, badge, color }) => (
                  <div key={label} style={{
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 12, padding: "14px 16px",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <div>
                        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.6875rem", marginBottom: 3 }}>{label}</div>
                        <div style={{ color: "white", fontWeight: 700, fontSize: "1.125rem", letterSpacing: "-0.02em" }}>{value}</div>
                      </div>
                      <span style={{
                        fontSize: "0.6875rem", fontWeight: 600, padding: "3px 8px", borderRadius: 100,
                        background: "rgba(0,180,114,0.15)", color,
                      }}>{badge}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/membership" className="btn btn-md btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Join IIA Ghana <ArrowRight size={15} />
              </Link>
            </div>

            {/* Floating badge */}
            <div className="anim-float" style={{
              position: "absolute", top: 32, right: -16,
              background: "var(--navy-mid)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 14, padding: "12px 16px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            }}>
              <div style={{ color: "var(--emerald-light)", fontWeight: 800, fontSize: "1.25rem", lineHeight: 1 }}>CIA</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.6875rem", marginTop: 2 }}>Globally Recognised</div>
              <div style={{ color: "var(--gold-light)", fontSize: "0.6875rem", fontWeight: 600 }}>Certification</div>
            </div>
          </div>

        </div>
      </div>

      {/* Wave into next section */}
      <div className="wave-bottom">
        <svg viewBox="0 0 1440 52" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 52 }}>
          <path d="M0 52H1440V20C1200 44 960 52 720 36C480 20 240 4 0 20Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
