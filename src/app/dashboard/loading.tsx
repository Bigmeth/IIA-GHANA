export default function DashboardLoading() {
  return (
    <div style={{ padding: "40px 24px" }}>
      {/* Header skeleton */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ width: 200, height: 28, borderRadius: 8,
          background: "linear-gradient(90deg,#E2E8F0 25%,#F1F5F9 50%,#E2E8F0 75%)",
          backgroundSize: "400% 100%", animation: "shimmer 1.4s ease infinite",
          marginBottom: 8 }} />
        <div style={{ width: 140, height: 16, borderRadius: 6,
          background: "linear-gradient(90deg,#E2E8F0 25%,#F1F5F9 50%,#E2E8F0 75%)",
          backgroundSize: "400% 100%", animation: "shimmer 1.4s ease infinite" }} />
      </div>

      {/* Stat cards skeleton */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)",
        gap: 16, marginBottom: 28 }}>
        {[...Array(4)].map((_, i) => (
          <div key={i} style={{ background: "white", borderRadius: 14,
            padding: 20, border: "1px solid #E2E8F0", height: 90,
            backgroundImage: "linear-gradient(90deg,#F8FAFC 25%,#FFFFFF 50%,#F8FAFC 75%)",
            backgroundSize: "400% 100%", animation: "shimmer 1.4s ease infinite" }} />
        ))}
      </div>

      {/* Table skeleton */}
      <div style={{ background: "white", borderRadius: 16,
        border: "1px solid #E2E8F0", overflow: "hidden" }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{ height: 56, borderBottom: "1px solid #F1F5F9",
            backgroundImage: i % 2 === 0
              ? "linear-gradient(90deg,#F8FAFC 25%,#FFFFFF 50%,#F8FAFC 75%)"
              : "none",
            backgroundColor: i % 2 === 0 ? "transparent" : "white",
            backgroundSize: "400% 100%",
            animation: "shimmer 1.4s ease infinite" }} />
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
