"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Search, Mail, CheckCircle, Download } from "lucide-react";

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [filtered, setFiltered]   = useState<any[]>([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState("");
  const [selected, setSelected]   = useState<any | null>(null);

  useEffect(() => { fetchEnquiries(); }, []);

  useEffect(() => {
    if (!search) { setFiltered(enquiries); return; }
    const q = search.toLowerCase();
    setFiltered(enquiries.filter(e =>
      e.full_name?.toLowerCase().includes(q) ||
      e.email?.toLowerCase().includes(q) ||
      e.subject?.toLowerCase().includes(q)
    ));
  }, [search, enquiries]);

  const fetchEnquiries = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    setEnquiries(data || []);
    setFiltered(data || []);
    setLoading(false);
  };

  const markRead = async (id: string) => {
    await supabase.from("enquiries").update({ status: "read" }).eq("id", id);
    fetchEnquiries();
  };

  const exportToCSV = () => {
    const headers = ["Name", "Email", "Subject", "Message", "Status", "Date"];
    const rows = filtered.map(e => [
      e.full_name, e.email, e.subject, `"${e.message?.replace(/"/g, '""')}"`,
      e.status, new Date(e.created_at).toLocaleDateString()
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `enquiries-${Date.now()}.csv`; a.click();
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>Enquiries</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
            {enquiries.filter(e => e.status === "unread").length} unread · {enquiries.length} total
          </p>
        </div>
        <button onClick={exportToCSV}
          style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px",
            background: "var(--navy)", color: "white", border: "none", borderRadius: 10,
            cursor: "pointer", fontSize: "0.875rem", fontWeight: 600, fontFamily: "inherit" }}>
          <Download size={15} /> Export CSV
        </button>
      </div>

      <div style={{ position: "relative", marginBottom: 20, maxWidth: 400 }}>
        <Search size={15} style={{ position: "absolute", left: 12, top: "50%",
          transform: "translateY(-50%)", color: "var(--text-muted)" }} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search enquiries..."
          style={{ width: "100%", padding: "10px 12px 10px 36px", border: "1px solid #E2E8F0",
            borderRadius: 10, fontSize: "0.875rem", outline: "none",
            fontFamily: "inherit", color: "var(--navy)" }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 380px" : "1fr",
        gap: 20, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {loading ? (
            <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)",
              background: "white", borderRadius: 16 }}>Loading...</div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)",
              background: "white", borderRadius: 16 }}>No enquiries yet</div>
          ) : filtered.map(e => (
            <div key={e.id} onClick={() => { setSelected(e); markRead(e.id); }}
              style={{ background: "white", borderRadius: 14, padding: "18px 20px",
                border: `1.5px solid ${e.status === "unread" ? "var(--green)" : "#E2E8F0"}`,
                cursor: "pointer", transition: "all 0.15s",
                boxShadow: selected?.id === e.id ? "0 0 0 2px var(--green)" : "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
                      {e.full_name}
                    </span>
                    {e.status === "unread" && (
                      <span style={{ width: 8, height: 8, borderRadius: "50%",
                        background: "var(--green)", flexShrink: 0 }} />
                    )}
                  </div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginBottom: 6 }}>
                    {e.email}
                  </div>
                  <div style={{ fontWeight: 600, color: "var(--navy)", fontSize: "0.875rem",
                    marginBottom: 4 }}>{e.subject || "No subject"}</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.8125rem",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    maxWidth: "80%" }}>{e.message}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                    {new Date(e.created_at).toLocaleDateString("en-GB")}
                  </div>
                  <span style={{ fontSize: "0.6875rem", fontWeight: 600, marginTop: 6,
                    display: "inline-block", padding: "2px 8px", borderRadius: 100,
                    color: e.status === "unread" ? "var(--green-dark)" : "var(--text-muted)",
                    background: e.status === "unread" ? "var(--green-pale)" : "#F3F4F6" }}>
                    {e.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detail panel */}
        {selected && (
          <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
            overflow: "hidden", position: "sticky", top: 80 }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
              display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 700, color: "var(--navy)" }}>Enquiry Detail</div>
              <button onClick={() => setSelected(null)}
                style={{ background: "none", border: "none", cursor: "pointer",
                  color: "var(--text-muted)", fontSize: "1.25rem" }}>×</button>
            </div>
            <div style={{ padding: 20 }}>
              {[
                { label: "From",    value: selected.full_name },
                { label: "Email",   value: selected.email },
                { label: "Subject", value: selected.subject || "No subject" },
                { label: "Date",    value: new Date(selected.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }) },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between",
                  padding: "10px 0", borderBottom: "1px solid #F8FAFC" }}>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem", fontWeight: 600 }}>{label}</span>
                  <span style={{ color: "var(--navy)", fontSize: "0.8125rem", maxWidth: "60%", textAlign: "right" }}>{value}</span>
                </div>
              ))}
              <div style={{ marginTop: 16 }}>
                <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Message</div>
                <div style={{ color: "var(--navy)", fontSize: "0.9rem", lineHeight: 1.75,
                  background: "#F8FAFC", borderRadius: 10, padding: 14 }}>{selected.message}</div>
              </div>
              <a href={`mailto:${selected.email}?subject=Re: ${selected.subject || "Your Enquiry to IIA Ghana"}`}
                style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16,
                  padding: "11px 16px", background: "var(--navy)", color: "white",
                  borderRadius: 10, textDecoration: "none", fontWeight: 600,
                  fontSize: "0.875rem", justifyContent: "center" }}>
                <Mail size={15} /> Reply via Email
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
