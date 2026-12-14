"use client";
import Link from "next/link";
import { ArrowRight, CheckCircle, Globe } from "lucide-react";

const points = [
  "Full affiliate of IIA Global since 1992",
  "Setting internal audit standards across Ghana",
  "Partnering with public, private and civil society",
  "Promoting ethics, accountability and professional excellence",
];

export default function AboutSnapshot() {
  return (
    <section style={{ background: "var(--surface)", paddingTop: 96, paddingBottom: 96 }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}
          className="lg-grid-2col">

          {/* ── Visual panel ── */}
          <div style={{ position: "relative" }}>
            {/* Main panel */}
            <div style={{
              background: "var(--navy)",
              borderRadius: 20,
              overflow: "hidden",
              aspectRatio: "4/3",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
            }}>
              {/* Dot grid */}
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: "radial-gradient(circle, rgba(0,180,114,0.18) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
                opacity: 0.6,
              }} />
              {/* Gradient wash */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to bottom, rgba(11,29,53,0.1) 0%, rgba(11,29,53,0.95) 100%)",
              }} />

              {/* Decorative ring */}
              <div style={{
                position: "absolute", top: 24, right: 24,
                width: 120, height: 120,
                border: "1.5px solid rgba(0,180,114,0.2)",
                borderRadius: "50%",
              }} />
              <div style={{
                position: "absolute", top: 36, right: 36,
                width: 72, height: 72,
                border: "1px solid rgba(0,180,114,0.15)",
                borderRadius: "50%",
              }} />

              {/* Bottom card */}
              <div style={{ position: "relative", padding: 24 }}>
                <div style={{
                  background: "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 14,
                  padding: "16px 20px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8,
                      background: "var(--emerald-mid)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <span style={{ color: "white", fontWeight: 800, fontSize: "0.6rem" }}>IIA</span>
                    </div>
                    <div>
                      <div style={{ color: "white", fontWeight: 600, fontSize: "0.8125rem" }}>IIA Ghana</div>
                      <div style={{ color: "var(--emerald-light)", fontSize: "0.6875rem" }}>Est. 1992 · Accra, Ghana</div>
                    </div>
                    <div style={{ marginLeft: "auto" }}>
                      <Globe size={14} strokeWidth={1.5} style={{ color: "rgba(255,255,255,0.3)" }} />
                    </div>
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem", lineHeight: 1.65 }}>
                    Advancing internal auditing through standards, education and community.
                  </p>
                </div>
              </div>
            </div>

            {/* Gold floating pill — top right */}
            <div style={{
              position: "absolute", top: -18, right: -18,
              background: "var(--gold)",
              borderRadius: 14, padding: "12px 18px",
              boxShadow: "0 8px 24px rgba(232,151,10,0.35)",
            }}>
              <div style={{ color: "white", fontWeight: 800, fontSize: "1.5rem", lineHeight: 1 }}>30+</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.6875rem", fontWeight: 600, marginTop: 2 }}>Years</div>
            </div>

            {/* White floating pill — bottom left */}
            <div style={{
              position: "absolute", bottom: -18, left: -18,
              background: "white",
              borderRadius: 14, padding: "12px 16px",
              boxShadow: "0 8px 24px rgba(11,29,53,0.1)",
              border: "1px solid var(--border)",
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "rgba(0,138,90,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <CheckCircle size={16} strokeWidth={2} style={{ color: "var(--emerald-mid)" }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.8125rem", color: "var(--navy)" }}>IIA Global Affiliate</div>
                <div style={{ fontSize: "0.6875rem", color: "var(--text-muted)" }}>Fully accredited</div>
              </div>
            </div>
          </div>

          {/* ── Text ── */}
          <div>
            <span className="eyebrow">About IIA Ghana</span>
            <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 20 }}>
              Championing Internal Audit{" "}
              <span className="text-gradient-green">Professionalism</span>
            </h2>
            <p className="body-lg" style={{ marginBottom: 16 }}>
              The Institute of Internal Auditors Ghana is a non-profit professional organisation
              registered under the laws of the Republic of Ghana, dedicated to the development
              and expansion of internal auditing as a profession.
            </p>
            <p className="body-md" style={{ marginBottom: 28 }}>
              As a full affiliate of IIA Global, we set the standards for internal audit
              practice in Ghana, provide world-class training, and certify professionals who
              protect and add value to their organisations.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
              {points.map((p) => (
                <div key={p} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <CheckCircle size={16} strokeWidth={2} style={{ color: "var(--emerald-mid)", flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.6 }}>{p}</span>
                </div>
              ))}
            </div>

            <Link href="/about" className="btn btn-md btn-secondary">
              Our Story
              <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}

