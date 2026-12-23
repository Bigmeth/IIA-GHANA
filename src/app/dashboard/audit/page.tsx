"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ScrollText, RefreshCw, ShieldCheck, ShieldAlert } from "lucide-react";

const PAGE_SIZE = 25;

export default function AuditLogPage() {
  const [entries, setEntries]   = useState<any[]>([]);
  const [loading, setLoading]   = useState(true);
  const [page, setPage]         = useState(1);

  const fetchEntries = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("audit_log")
      .select("*")
      .order("created_at", { ascending: false });
    setEntries(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchEntries(); }, []);

  const pageCount = Math.max(1, Math.ceil(entries.length / PAGE_SIZE));
  const pageData   = entries.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const entityColors: Record<string, string> = {
    members:    "var(--navy)",
    payments:   "#7C3AED",
    enquiries:  "#15803D",
    staff:      "#DC2626",
    events:     "#92400E",
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>
            Audit Log
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
            Permanent record of every staff action · {entries.length} entries
          </p>
        </div>
        <button onClick={fetchEntries}
          style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 16px",
            background: "white", border: "1px solid #E2E8F0", borderRadius: 10,
            cursor: "pointer", fontSize: "0.875rem", color: "var(--navy)",
            fontFamily: "inherit", fontWeight: 500 }}>
          <RefreshCw size={14} style={{ color: "var(--green-dark)" }} /> Refresh
        </button>
      </div>

      <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
        overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>
            Loading audit entries...
          </div>
        ) : entries.length === 0 ? (
          <div style={{ padding: 48, textAlign: "center" }}>
            <ScrollText size={32} style={{ color: "var(--text-muted)", margin: "0 auto 12px" }} />
            <div style={{ color: "var(--text-muted)", fontWeight: 600 }}>
              No audit entries yet
            </div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem", marginTop: 4 }}>
              Approvals, rejections, staff changes and enquiry replies will be recorded here.
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {pageData.map((e, i) => {
              const entity = e.entity || "system";
              const color  = entityColors[entity] || "#6B7280";
              return (
                <div key={e.id} style={{ display: "flex", alignItems: "flex-start", gap: 14,
                  padding: "14px 20px",
                  borderBottom: i < pageData.length - 1 ? "1px solid #F1F5F9" : "none" }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                    background: `${color}14`, border: `1px solid ${color}33`,
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {entity === "staff"
                      ? <ShieldAlert size={16} style={{ color }} />
                      : <ShieldCheck size={16} style={{ color }} />}
                  </div>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontWeight: 600, color: "var(--navy)",
                      fontSize: "0.875rem", marginBottom: 3 }}>{e.action}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
                      color: "var(--text-muted)", fontSize: "0.75rem" }}>
                      <span style={{ padding: "1px 8px", borderRadius: 100,
                        background: `${color}14`, color, fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.65rem" }}>
                        {entity}
                      </span>
                      {e.entity_id && (
                        <span style={{ fontFamily: "monospace" }}>
                          {String(e.entity_id).slice(0, 12)}
                        </span>
                      )}
                      <span>· by <strong style={{ color: "var(--navy)" }}>{e.staff_name || "system"}</strong></span>
                    </div>
                  </div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem",
                    textAlign: "right", flexShrink: 0, whiteSpace: "nowrap" }}>
                    {new Date(e.created_at).toLocaleString("en-GB", {
                      day: "2-digit", month: "short", year: "numeric",
                      hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pageCount > 1 && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
          gap: 10, marginTop: 20 }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            style={{ padding: "8px 16px", background: "white", border: "1px solid #E2E8F0",
              borderRadius: 10, cursor: page === 1 ? "not-allowed" : "pointer",
              color: "var(--navy)", fontFamily: "inherit", fontSize: "0.8125rem",
              fontWeight: 600, opacity: page === 1 ? 0.5 : 1 }}>
            ← Previous
          </button>
          <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem", fontWeight: 600 }}>
            Page {page} of {pageCount}
          </span>
          <button onClick={() => setPage(p => Math.min(pageCount, p + 1))} disabled={page === pageCount}
            style={{ padding: "8px 16px", background: "white", border: "1px solid #E2E8F0",
              borderRadius: 10, cursor: page === pageCount ? "not-allowed" : "pointer",
              color: "var(--navy)", fontFamily: "inherit", fontSize: "0.8125rem",
              fontWeight: 600, opacity: page === pageCount ? 0.5 : 1 }}>
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
