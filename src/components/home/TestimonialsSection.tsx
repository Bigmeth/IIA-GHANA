"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { quote: "IIA Ghana has been instrumental in my professional growth. The CIA certification programme opened doors I never thought possible. The quality of training and mentorship is genuinely world-class.", name: "Kwame Asante", title: "Chief Internal Auditor", org: "Ghana Commercial Bank", initials: "KA" },
  { quote: "The annual conference is the highlight of my year. The networking, the insights, and the calibre of speakers make it unmissable. IIA Ghana truly brings the profession together.", name: "Abena Mensah", title: "Head of Internal Audit", org: "Ministry of Finance, Ghana", initials: "AM" },
  { quote: "Since joining IIA Ghana, our entire internal audit function has been transformed. The standards guidance and CPE programmes keep our team ahead of regulatory expectations.", name: "Kofi Boateng", title: "Director, Risk & Compliance", org: "MTN Ghana", initials: "KB" },
];

export default function TestimonialsSection() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  return (
    <section style={{ background: "var(--green-pale)", paddingTop: 96, paddingBottom: 96, position: "relative", overflow: "hidden" }}>
      {/* slide-1 as subtle background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/slides/slide-1.jpg" alt=""
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(235,247,228,0.93)" }} />
      </div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <span className="eyebrow reveal" style={{ justifyContent: "center" }}>Member Stories</span>
          <h2 className="display-md reveal" style={{ color: "var(--navy)", marginBottom: 48 }}>
            What Our Members <span className="text-gradient-green">Say</span>
          </h2>

          <div className="card reveal" style={{ padding: "48px 52px", textAlign: "left",
            border: "1px solid var(--border)", background: "white" }}>
            <div style={{ fontSize: "5rem", lineHeight: 1,
              fontFamily: "Georgia,serif", color: "var(--green)", opacity: 0.18,
              fontWeight: 700, pointerEvents: "none", userSelect: "none" }}>"</div>

            <p style={{ color: "var(--navy)", fontSize: "1.0625rem", lineHeight: 1.78,
              fontStyle: "italic", marginBottom: 32 }}>
              "{t.quote}"
            </p>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
              flexWrap: "wrap", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14,
                  background: "linear-gradient(135deg,var(--navy),var(--navy-soft))",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "white", fontWeight: 700, fontSize: "0.875rem" }}>{t.initials}</span>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>{t.name}</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.8125rem" }}>{t.title}</div>
                  <div style={{ color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600 }}>{t.org}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button onClick={() => setI((n) => (n - 1 + testimonials.length) % testimonials.length)}
                  style={{ width: 38, height: 38, borderRadius: 10, border: "1.5px solid var(--border)",
                    background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--green)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; }}>
                  <ChevronLeft size={16} strokeWidth={2.5} style={{ color: "var(--navy)" }} />
                </button>
                <div style={{ display: "flex", gap: 6 }}>
                  {testimonials.map((_, idx) => (
                    <button key={idx} onClick={() => setI(idx)}
                      style={{ width: idx === i ? 20 : 8, height: 8, borderRadius: 4,
                        background: idx === i ? "var(--green)" : "var(--border)",
                        border: "none", cursor: "pointer", padding: 0, transition: "width 0.25s,background 0.2s" }} />
                  ))}
                </div>
                <button onClick={() => setI((n) => (n + 1) % testimonials.length)}
                  style={{ width: 38, height: 38, borderRadius: 10, border: "1.5px solid var(--border)",
                    background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--green)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; }}>
                  <ChevronRight size={16} strokeWidth={2.5} style={{ color: "var(--navy)" }} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
