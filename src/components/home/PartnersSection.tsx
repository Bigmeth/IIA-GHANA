"use client";
const partners = ["Bank of Ghana","Ghana Revenue Authority","Ministry of Finance","KPMG Ghana","Deloitte Ghana","PwC Ghana","Ghana Stock Exchange","ACCA Ghana"];

export default function PartnersSection() {
  return (
    <section style={{ background: "var(--green-tint)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "52px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/slides/slide-6.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", opacity: 0.15 }} />
      </div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <p className="reveal" style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 700,
          letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 28 }}>
          Trusted by leading organisations across Ghana
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 10 }}
          className="reveal stagger-parent">
          {partners.map((name) => (
            <div key={name} style={{ padding: "9px 20px", background: "white",
              border: "1px solid var(--border)", borderRadius: 10,
              color: "var(--text-secondary)", fontSize: "0.8125rem", fontWeight: 500,
              transition: "border-color 0.18s,color 0.18s,background 0.18s", cursor: "default" }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--green)"; el.style.color = "var(--navy)"; el.style.background = "var(--green-pale)"; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.color = "var(--text-secondary)"; el.style.background = "white"; }}>
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
