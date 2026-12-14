"use client";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

const points = [
  "Full affiliate of IIA Global since 1992",
  "Setting internal audit standards across Ghana",
  "Partnering with public, private and civil society",
  "Promoting ethics, accountability and professional excellence",
];

export default function AboutSnapshot() {
  return (
    <section style={{ background: "var(--off-white)", paddingTop: 96, paddingBottom: 96 }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}
          className="lg-grid-2col">

          {/* Visual panel */}
          <div style={{ position: "relative" }} className="reveal from-left">
            <div style={{ background: "var(--navy)", borderRadius: 22, overflow: "hidden",
              aspectRatio: "4/3", position: "relative", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              {/* Dot grid */}
              <div style={{ position: "absolute", inset: 0, opacity: 0.5,
                backgroundImage: "radial-gradient(circle,rgba(91,191,62,0.4) 1px,transparent 1px)",
                backgroundSize: "28px 28px" }} />
              {/* Gradient */}
              <div style={{ position: "absolute", inset: 0,
                background: "linear-gradient(to bottom,rgba(13,43,110,0.05) 0%,rgba(13,43,110,0.9) 100%)" }} />
              {/* Green ring */}
              <div style={{ position: "absolute", top: 24, right: 24, width: 120, height: 120,
                border: "2px solid rgba(91,191,62,0.3)", borderRadius: "50%" }} />
              <div style={{ position: "absolute", top: 36, right: 36, width: 72, height: 72,
                border: "1px solid rgba(91,191,62,0.2)", borderRadius: "50%" }} />
              {/* Green dot centre */}
              <div style={{ position: "absolute", top: 60, right: 60, width: 12, height: 12,
                background: "var(--green)", borderRadius: "50%", opacity: 0.7 }} />

              {/* Inner info card */}
              <div style={{ position: "relative", padding: 24 }}>
                <div style={{ background: "rgba(91,191,62,0.08)", backdropFilter: "blur(12px)",
                  border: "1px solid rgba(91,191,62,0.2)", borderRadius: 14, padding: "16px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8,
                      background: "linear-gradient(135deg,var(--green-dark),var(--green-mid))",
                      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ color: "white", fontWeight: 900, fontSize: "0.6rem" }}>IIA</span>
                    </div>
                    <div>
                      <div style={{ color: "white", fontWeight: 600, fontSize: "0.8125rem" }}>IIA Ghana</div>
                      <div style={{ color: "var(--green-mid)", fontSize: "0.6875rem" }}>Est. 1992 · Accra, Ghana</div>
                    </div>
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8125rem", lineHeight: 1.65 }}>
                    Advancing internal auditing through standards, education and community.
                  </p>
                </div>
              </div>
            </div>

            {/* Green floating badge — top right */}
            <div style={{ position: "absolute", top: -20, right: -20,
              background: "var(--green)", borderRadius: 16, padding: "14px 20px",
              boxShadow: "0 8px 24px rgba(91,191,62,0.4)" }}>
              <div style={{ color: "white", fontWeight: 900, fontSize: "1.75rem", lineHeight: 1 }}>30+</div>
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
            <Link href="/about" className="btn btn-md btn-navy">
              Our Story <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
