"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Search, CheckCircle, XCircle, Eye, Download } from "lucide-react";

export default function PaymentsPage() {
  const [payments, setPayments]   = useState<any[]>([]);
  const [filtered, setFiltered]   = useState<any[]>([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState("");
  const [page, setPage]           = useState(1);

  const PAGE_SIZE = 20;

  useEffect(() => { fetchPayments(); }, []);

  useEffect(() => {
    if (!search) { setFiltered(payments); return; }
    const q = search.toLowerCase();
    setFiltered(payments.filter(p =>
      p.first_name?.toLowerCase().includes(q) ||
      p.last_name?.toLowerCase().includes(q) ||
      p.email?.toLowerCase().includes(q) ||
      p.ref_number?.toLowerCase().includes(q)
    ));
  }, [search, payments]);

  useEffect(() => { setPage(1); }, [search]);

  const fetchPayments = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("members")
      .select("id, ref_number, first_name, last_name, email, payment_method, payment_receipt_url, payment_verified, payment_verified_at, created_at")
      .order("created_at", { ascending: false });
    setPayments(data || []);
    setFiltered(data || []);
    setLoading(false);
  };

  const verifyPayment = async (id: string, verified: boolean) => {
    await supabase.from("members").update({
      payment_verified: verified,
      payment_verified_at: verified ? new Date().toISOString() : null,
    }).eq("id", id);
    fetchPayments();
  };

  const exportToCSV = () => {
    const headers = ["Ref", "Name", "Email", "Method", "Verified", "Date"];
    const rows = filtered.map(p => [
      p.ref_number, `${p.first_name} ${p.last_name}`, p.email,
      p.payment_method, p.payment_verified ? "Yes" : "No",
      new Date(p.created_at).toLocaleDateString()
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `payments-${Date.now()}.csv`; a.click();
  };

  const unverified = payments.filter(p => !p.payment_verified).length;
  const verified   = payments.filter(p => p.payment_verified).length;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>Payment Verification</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
            {unverified} pending · {verified} verified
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
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Pending Verification", value: unverified, color: "#D97706", bg: "#FEF3C7" },
          { label: "Verified",             value: verified,   color: "#065F46", bg: "#D1FAE5" },
        ].map(({ label, value, color, bg }) => (
          <div key={label} style={{ background: "white", borderRadius: 14, padding: "20px",
            border: "1px solid #E2E8F0" }}>
            <div style={{ fontWeight: 800, fontSize: "2rem", color: "var(--navy)",
              letterSpacing: "-0.03em", marginBottom: 4 }}>{loading ? "—" : value}</div>
            <div style={{ fontSize: "0.75rem", fontWeight: 600, padding: "3px 10px",
              borderRadius: 100, color, background: bg, display: "inline-block" }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: 20, maxWidth: 400 }}>
        <Search size={15} style={{ position: "absolute", left: 12, top: "50%",
          transform: "translateY(-50%)", color: "var(--text-muted)" }} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, ref..."
          style={{ width: "100%", padding: "10px 12px 10px 36px", border: "1px solid #E2E8F0",
            borderRadius: 10, fontSize: "0.875rem", outline: "none",
            fontFamily: "inherit", color: "var(--navy)" }} />
      </div>

      {/* Table */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
        overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
        {loading ? (
          <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>Loading...</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#F8FAFC" }}>
                  {["Ref", "Name", "Email", "Method", "Receipt", "Status", "Actions"].map(h => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: "left",
                      fontSize: "0.6875rem", fontWeight: 700, color: "var(--text-muted)",
                      textTransform: "uppercase", letterSpacing: "0.06em",
                      borderBottom: "1px solid #F1F5F9", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((p, i) => (
                  <tr key={p.id}
                    style={{ borderBottom: i < filtered.length - 1 ? "1px solid #F1F5F9" : "none" }}>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ fontFamily: "monospace", fontSize: "0.75rem",
                        color: "var(--navy)", fontWeight: 600 }}>{p.ref_number}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ fontWeight: 600, color: "var(--navy)", fontSize: "0.875rem" }}>
                        {p.first_name} {p.last_name}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ color: "var(--text-secondary)", fontSize: "0.8125rem" }}>{p.email}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ color: "var(--text-secondary)", fontSize: "0.8125rem" }}>
                        {p.payment_method || "—"}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      {p.payment_receipt_url ? (
                        <a href={p.payment_receipt_url} target="_blank" rel="noopener noreferrer"
                          style={{ display: "flex", alignItems: "center", gap: 5,
                            color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600,
                            textDecoration: "none" }}>
                          <Eye size={13} /> View
                        </a>
                      ) : <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>Not uploaded</span>}
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ fontSize: "0.75rem", fontWeight: 600, padding: "3px 8px",
                        borderRadius: 100,
                        color: p.payment_verified ? "#065F46" : "#92400E",
                        background: p.payment_verified ? "#D1FAE5" : "#FEF3C7" }}>
                        {p.payment_verified ? "Verified" : "Pending"}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", gap: 8 }}>
                        {!p.payment_verified ? (
                          <button onClick={() => verifyPayment(p.id, true)}
                            style={{ display: "flex", alignItems: "center", gap: 5,
                              padding: "6px 12px", background: "#D1FAE5",
                              border: "1px solid #6EE7B7", borderRadius: 8,
                              cursor: "pointer", color: "#065F46", fontSize: "0.75rem",
                              fontWeight: 600, fontFamily: "inherit" }}>
                            <CheckCircle size={13} /> Verify
                          </button>
                        ) : (
                          <button onClick={() => verifyPayment(p.id, false)}
                            style={{ display: "flex", alignItems: "center", gap: 5,
                              padding: "6px 12px", background: "#FEE2E2",
                              border: "1px solid #FCA5A5", borderRadius: 8,
                              cursor: "pointer", color: "#991B1B", fontSize: "0.75rem",
                              fontWeight: 600, fontFamily: "inherit" }}>
                            <XCircle size={13} /> Unverify
                          </button>
                        )}
                      </div>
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
