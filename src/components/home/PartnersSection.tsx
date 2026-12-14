"use client";
const partners = [
  "Bank of Ghana", "Ghana Revenue Authority", "Ministry of Finance",
  "KPMG Ghana", "Deloitte Ghana", "PwC Ghana",
  "Ghana Stock Exchange", "ACCA Ghana",
];

export default function PartnersSection() {
  return (
    <section style={{ background: "var(--surface-alt)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "48px 0" }}>
      <div className="container">
        <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 28 }}>
          Trusted by leading organisations across Ghana
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 12 }}>
          {partners.map((name) => (
            <div key={name} style={{
              padding: "10px 20px", background: "white",
              border: "1px solid var(--border)", borderRadius: 10,
              color: "var(--text-secondary)", fontSize: "0.8125rem", fontWeight: 500,
              transition: "border-color 0.2s, color 0.2s, box-shadow 0.2s",
              cursor: "default",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--emerald-mid)";
              el.style.color = "var(--navy)";
              el.style.boxShadow = "0 2px 12px rgba(0,138,90,0.1)";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--border)";
              el.style.color = "var(--text-secondary)";
              el.style.boxShadow = "none";
            }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

