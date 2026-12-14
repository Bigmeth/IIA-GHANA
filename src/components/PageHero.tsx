"use client";
interface PageHeroProps {
  label: string;
  title: string;
  highlight: string;
  description: string;
}

export default function PageHero({ label, title, highlight, description }: PageHeroProps) {
  return (
    <section style={{
      background: "var(--navy)",
      padding: "80px 24px 100px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Subtle grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.025,
        backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
        backgroundSize: "72px 72px", pointerEvents: "none",
      }} />
      {/* Glow */}
      <div style={{
        position: "absolute", top: 0, right: "20%",
        width: 300, height: 300,
        background: "radial-gradient(circle, rgba(0,180,114,0.1) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(0,180,114,0.1)", border: "1px solid rgba(0,180,114,0.2)",
          borderRadius: 100, padding: "5px 14px", marginBottom: 20,
        }}>
          <span style={{ color: "var(--emerald-light)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.02em" }}>{label}</span>
        </div>

        <h1 style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 700, color: "white",
          lineHeight: 1.15, letterSpacing: "-0.025em",
          marginBottom: 16,
        }}>
          {title}{" "}
          <span style={{
            background: "linear-gradient(135deg, var(--emerald-light), var(--gold-light))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>{highlight}</span>
        </h1>

        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "1rem", lineHeight: 1.75, maxWidth: 520, margin: "0 auto" }}>
          {description}
        </p>
      </div>

      {/* Wave */}
      <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 48" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 48 }}>
          <path d="M0 48H1440V24C1200 44 960 52 720 32C480 12 240 4 0 24Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

