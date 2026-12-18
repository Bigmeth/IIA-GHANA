"use client";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

const points = [
  "Full affiliate of IIA Global since 2001",
  "Setting internal audit standards across Ghana",
  "Partnering with public, private and civil society",
  "Promoting ethics, accountability and professional excellence",
];

export default function AboutSnapshot() {
  return (
    <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}
          className="lg-grid-2col">

          {/* Visual panel */}
          <div style={{ position: "relative" }} className="reveal from-left">
            <div style={{ borderRadius: 22, overflow: "hidden",
              aspectRatio: "3/4", position: "relative" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/slides/slide-7.jpg" alt="Internal audit professional at work"
                style={{ width: "100%", height: "100%", objectFit: "cover",
                  objectPosition: "center top", display: "block" }} />
              {/* Subtle dark gradient at bottom for card legibility */}
              <div style={{ position: "absolute", inset: 0,
                background: "linear-gradient(to bottom, transparent 65%, rgba(13,43,110,0.80) 100%)" }} />
              {/* Inner info card */}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 24 }}>
                <div style={{ background: "rgba(13,43,110,0.55)", backdropFilter: "blur(12px)",
                  border: "1px solid rgba(91,191,62,0.25)", borderRadius: 14, padding: "16px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8,
                      background: "linear-gradient(135deg,var(--green-dark),var(--green-mid))",
                      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ color: "white", fontWeight: 900, fontSize: "0.6rem" }}>IIA</span>
                    </div>
                    <div>
                      <div style={{ color: "white", fontWeight: 600, fontSize: "0.8125rem" }}>IIA Ghana</div>
                      <div style={{ color: "var(--green-mid)", fontSize: "0.6875rem" }}>Est. 2001 · Accra, Ghana</div>
                    </div>
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.8125rem", lineHeight: 1.65 }}>
                    Advancing internal auditing through standards, education and community.
                  </p>
                </div>
              </div>
            </div>

            {/* Green floating badge — top right */}
            <div style={{ position: "absolute", top: -20, right: -20,
              background: "var(--green)", borderRadius: 16, padding: "14px 20px",
              boxShadow: "0 8px 24px rgba(91,191,62,0.4)" }}>
              <div style={{ color: "white", fontWeight: 900, fontSize: "1.75rem", lineHeight: 1 }}>25</div>
              <div style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.6875rem", fontWeight: 600, marginTop: 2 }}>Years</div>
            </div>

            {/* White floating badge — bottom left */}
            <div style={{ position: "absolute", bottom: -20, left: -20,
              background: "white", borderRadius: 14, padding: "12px 16px",
              boxShadow: "0 8px 24px rgba(13,43,110,0.12)", border: "1px solid var(--border)",
              display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--green-pale)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <CheckCircle size={16} strokeWidth={2.5} style={{ color: "var(--green-dark)" }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.8125rem", color: "var(--navy)" }}>IIA Global Affiliate</div>
                <div style={{ fontSize: "0.6875rem", color: "var(--text-muted)" }}>Fully accredited</div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal from-right">
            <span className="eyebrow reveal">About IIA Ghana</span>
            <h2 className="display-md reveal" style={{ color: "var(--navy)", marginBottom: 20 }}>
              Championing Internal Audit{" "}
              <span className="text-gradient-green">Professionalism</span>
            </h2>
            <p className="body-lg" style={{ marginBottom: 16 }}>
              The Institute of Internal Auditors Ghana is a non-profit professional organisation
              registered under the laws of the Republic of Ghana, dedicated to the development
              and expansion of internal auditing as a profession.
            </p>
            <p className="body-md" style={{ marginBottom: 32 }}>
              As a full affiliate of IIA Global, we set the standards for internal audit
              practice in Ghana, provide world-class training, and certify professionals who
              protect and add value to their organisations.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
              {points.map((p) => (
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
            <Link href="/about" className="btn btn-md btn-green">
              Our Story <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}


