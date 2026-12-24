export default function PortalLoading() {
  return (
    <div style={{ padding: "28px 24px" }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ width: 220, height: 28, borderRadius: 8,
          background: "linear-gradient(90deg,#E2E8F0 25%,#F1F5F9 50%,#E2E8F0 75%)",
          backgroundSize: "400% 100%", animation: "shimmer 1.4s ease infinite",
          marginBottom: 8 }} />
        <div style={{ width: 140, height: 16, borderRadius: 6,
          background: "linear-gradient(90deg,#E2E8F0 25%,#F1F5F9 50%,#E2E8F0 75%)",
          backgroundSize: "400% 100%", animation: "shimmer 1.4s ease infinite" }} />
      </div>

      {/* Content skeleton */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {[120, 180, 140, 160].map((h, i) => (
          <div key={i} style={{ height: h, borderRadius: 16,
            border: "1px solid #E2E8F0",
            background: "linear-gradient(90deg,#F8FAFC 25%,#FFFFFF 50%,#F8FAFC 75%)",
            backgroundSize: "400% 100%", animation: "shimmer 1.4s ease infinite" }} />
        ))}
      </div>

      <style>{`
        @keyframes shimmer {
          0%   { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
      `}</style>
    </div>
  );
}
