"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Search, Download, Users, UserCheck, ChevronDown, Printer } from "lucide-react";

export default function MembersPage() {
  const [members, setMembers]   = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [page, setPage] = useState(1);

  const PAGE_SIZE = 20;

  useEffect(() => { fetchMembers(); }, []);

  useEffect(() => {
    let data = [...members];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(m =>
        m.first_name?.toLowerCase().includes(q) ||
        m.last_name?.toLowerCase().includes(q) ||
        m.email?.toLowerCase().includes(q) ||
        m.member_number?.toLowerCase().includes(q) ||
        m.employer?.toLowerCase().includes(q)
      );
    }
    if (catFilter !== "all") {
      data = data.filter(m =>
        catFilter === "full" ? m.membership_category?.includes("Full") : m.membership_category?.includes("Associate")
      );
    }
    setFiltered(data);
  }, [search, catFilter, members]);

  useEffect(() => { setPage(1); }, [search, catFilter]);

  const fetchMembers = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("members")
      .select("*")
      .eq("status", "approved")
      .order("approved_at", { ascending: false });
    setMembers(data || []);
    setFiltered(data || []);
    setLoading(false);
  };

  const exportToCSV = () => {
    const headers = ["Member No", "First Name", "Last Name", "Email", "Phone", "Category", "Employer", "Region", "Join Date"];
    const rows = filtered.map(m => [
      m.member_number || "—", m.first_name, m.last_name, m.email, m.phone,
      m.membership_category, m.employer, m.region,
      m.approved_at ? new Date(m.approved_at).toLocaleDateString() : "—"
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `members-${Date.now()}.csv`; a.click();
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>
            Member Directory
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
            {filtered.length} active members
          </p>
        </div>
        <button onClick={exportToCSV}
          style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px",
            background: "var(--navy)", color: "white", border: "none", borderRadius: 10,
            cursor: "pointer", fontSize: "0.875rem", fontWeight: 600, fontFamily: "inherit" }}>
          <Download size={15} /> Export CSV
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Active Members", value: members.length, icon: Users, color: "var(--navy)", bg: "var(--navy-pale)" },
          { label: "Full Members", value: members.filter(m => m.membership_category?.includes("Full")).length, icon: UserCheck, color: "var(--green-dark)", bg: "var(--green-pale)" },
          { label: "Associate Members", value: members.filter(m => m.membership_category?.includes("Associate")).length, icon: Users, color: "#7C3AED", bg: "#EDE9FE" },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} style={{ background: "white", borderRadius: 14, padding: "20px",
            border: "1px solid #E2E8F0", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: bg,
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon size={20} strokeWidth={1.75} style={{ color }} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: "1.75rem", color: "var(--navy)",
                letterSpacing: "-0.03em", lineHeight: 1 }}>{loading ? "—" : value}</div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 2 }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 220, position: "relative" }}>
          <Search size={15} style={{ position: "absolute", left: 12, top: "50%",
            transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search members..."
            style={{ width: "100%", padding: "10px 12px 10px 36px", border: "1px solid #E2E8F0",
              borderRadius: 10, fontSize: "0.875rem", outline: "none",
              fontFamily: "inherit", color: "var(--navy)" }} />
        </div>
        <div style={{ position: "relative" }}>
          <select value={catFilter} onChange={e => setCatFilter(e.target.value)}
            style={{ padding: "10px 36px 10px 14px", border: "1px solid #E2E8F0",
              borderRadius: 10, fontSize: "0.875rem", outline: "none",
              fontFamily: "inherit", color: "var(--navy)", appearance: "none",
              background: "white", cursor: "pointer" }}>
            <option value="all">All Categories</option>
            <option value="full">Full Members</option>
            <option value="associate">Associate Members</option>
          </select>
          <ChevronDown size={14} style={{ position: "absolute", right: 12, top: "50%",
            transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
        </div>
      </div>

      {/* Table */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
        overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
        {loading ? (
          <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>Loading...</div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>No approved members yet</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#F8FAFC" }}>
                  {["Member No", "Name", "Email", "Phone", "Category", "Employer", "Region", "Status", ""].map(h => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: "left",
                      fontSize: "0.6875rem", fontWeight: 700, color: "var(--text-muted)",
                      textTransform: "uppercase", letterSpacing: "0.06em",
                      borderBottom: "1px solid #F1F5F9", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((m, i) => (
                  <tr key={m.id}
                    style={{ borderBottom: i < filtered.length - 1 ? "1px solid #F1F5F9" : "none" }}>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ fontFamily: "monospace", fontSize: "0.75rem",
                        color: "var(--navy)", fontWeight: 600 }}>{m.member_number || "Pending"}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ fontWeight: 600, color: "var(--navy)", fontSize: "0.875rem" }}>
                        {m.first_name} {m.last_name}
                      </div>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ color: "var(--text-secondary)", fontSize: "0.8125rem" }}>{m.email}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ color: "var(--text-secondary)", fontSize: "0.8125rem" }}>{m.phone}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ fontSize: "0.75rem", fontWeight: 600, padding: "3px 8px", borderRadius: 100,
                        color: m.membership_category?.includes("Full") ? "var(--green-dark)" : "var(--navy)",
                        background: m.membership_category?.includes("Full") ? "var(--green-pale)" : "var(--navy-pale)" }}>
                        {m.membership_category?.includes("Full") ? "Full" : "Associate"}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ color: "var(--text-secondary)", fontSize: "0.8125rem" }}>{m.employer || "—"}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ color: "var(--text-secondary)", fontSize: "0.8125rem" }}>{m.region || "—"}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ fontSize: "0.75rem", fontWeight: 600, padding: "3px 8px", borderRadius: 100,
                        color: m.subscription_status === "paid" ? "#065F46" : "#92400E",
                        background: m.subscription_status === "paid" ? "#D1FAE5" : "#FEF3C7" }}>
                        {m.subscription_status === "paid" ? "Active" : "Unpaid"}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <a href={`/print/member/${m.id}`} target="_blank" rel="noopener noreferrer"
                        title="Print member profile"
                        style={{ display: "inline-flex", alignItems: "center", gap: 5,
                          padding: "6px 12px", background: "#F0F4FF",
                          border: "1px solid #C7D6F5", borderRadius: 8,
                          color: "var(--navy)", fontSize: "0.75rem", fontWeight: 600,
                          textDecoration: "none", whiteSpace: "nowrap" }}>
                        <Printer size={13} /> Print
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filtered.length > PAGE_SIZE && (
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
            Page {page} of {Math.ceil(filtered.length / PAGE_SIZE)}
          </span>
          <button onClick={() => setPage(p => p + 1)}
            disabled={page >= Math.ceil(filtered.length / PAGE_SIZE)}
            style={{ padding: "8px 16px", background: "white", border: "1px solid #E2E8F0",
              borderRadius: 10,
              cursor: page >= Math.ceil(filtered.length / PAGE_SIZE) ? "not-allowed" : "pointer",
              color: "var(--navy)", fontFamily: "inherit", fontSize: "0.8125rem",
              fontWeight: 600, opacity: page >= Math.ceil(filtered.length / PAGE_SIZE) ? 0.5 : 1 }}>
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
