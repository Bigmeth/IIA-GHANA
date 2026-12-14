"use client";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export default function CtaSection() {
  return (
    <section style={{ background: "var(--navy)", paddingTop: 96, paddingBottom: 96, position: "relative", overflow: "hidden" }}>
      {/* Grid overlay */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.025,
        backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
        backgroundSize: "72px 72px", pointerEvents: "none",
      }} />
      {/* Glow */}
      <div style={{
        position: "absolute", top: "-100px", left: "50%", transform: "translateX(-50%)",
        width: 600, height: 400,
        background: "radial-gradient(ellipse, rgba(0,180,114,0.1) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", maxWidth: 760, textAlign: "center" }}>

        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(0,180,114,0.1)", border: "1px solid rgba(0,180,114,0.2)",
          borderRadius: 100, padding: "6px 16px 6px 10px", marginBottom: 28,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--emerald-light)", boxShadow: "0 0 0 3px rgba(0,180,114,0.2)" }} />
          <span style={{ color: "var(--emerald-light)", fontSize: "0.75rem", fontWeight: 600 }}>Join 2,500+ Professionals</span>
        </div>

        <h2 className="display-lg" style={{ color: "white", marginBottom: 18 }}>
          Ready to Advance Your{" "}
          <span className="text-gradient-green">Audit Career?</span>
        </h2>

        <p className="body-lg" style={{ color: "rgba(255,255,255,0.5)", maxWidth: 520, margin: "0 auto 40px" }}>
          Become a member of IIA Ghana today and unlock world-class training,
          certifications, standards, and a professional community dedicated to excellence.
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginBottom: 56 }}>
          <Link href="/membership" className="btn btn-lg btn-primary">
            Become a Member <ArrowRight size={17} strokeWidth={2.5} />
          </Link>
          <Link href="/about" className="btn btn-lg btn-ghost-white">
            <Mail size={16} strokeWidth={2} />
            Contact Us
          </Link>
        </div>

        {/* Newsletter */}
        <div style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 18,
          padding: "32px 36px",
          textAlign: "left",
        }}>
          <div style={{ marginBottom: 6 }}>
            <h3 style={{ color: "white", fontWeight: 700, fontSize: "1rem", marginBottom: 4 }}>Stay Informed</h3>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem", lineHeight: 1.65 }}>
              Get the latest IIA Ghana news, event announcements, and professional insights in your inbox.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <input
              type="email"
              placeholder="Enter your email address"
              className="input-field"
              style={{ flex: 1 }}
            />
            <button className="btn btn-md btn-primary" style={{ flexShrink: 0 }}>
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

