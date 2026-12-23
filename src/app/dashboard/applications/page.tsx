"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  Search, Eye, CheckCircle, XCircle, Clock,
  Download, ChevronDown, Send, FileText, AlertCircle
} from "lucide-react";

const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
  pending:      { label: "Pending",     bg: "#FEF3C7", color: "#92400E" },
  under_review: { label: "In Review",   bg: "#DBEAFE", color: "#1E40AF" },
  approved:     { label: "Approved",    bg: "#D1FAE5", color: "#065F46" },
  rejected:     { label: "Rejected",    bg: "#FEE2E2", color: "#991B1B" },
  provisional:  { label: "Provisional", bg: "#E0E7FF", color: "#3730A3" },
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<any[]>([]);
  const [filtered, setFiltered]         = useState<any[]>([]);
  const [loading, setLoading]           = useState(true);
  const [search, setSearch]             = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const PAGE_SIZE = 20;
  const [selected, setSelected]         = useState<any | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionMsg, setActionMsg]         = useState("");
  const [customMemberNo, setCustomMemberNo] = useState("");
  const [rejectReason, setRejectReason]   = useState("");

  useEffect(() => { fetchApplications(); }, []);

  useEffect(() => {
    let data = [...applications];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(a =>
        a.first_name?.toLowerCase().includes(q) ||
        a.last_name?.toLowerCase().includes(q) ||
        a.email?.toLowerCase().includes(q) ||
        a.ref_number?.toLowerCase().includes(q) ||
        a.employer?.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") data = data.filter(a => a.status === statusFilter);
    setFiltered(data);
  }, [search, statusFilter, applications]);

  useEffect(() => { setPage(1); }, [search, statusFilter]);

  const fetchApplications = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("members")
      .select("*")
      .order("created_at", { ascending: false });
    setApplications(data || []);
    setFiltered(data || []);
    setLoading(false);
  };

  // ── Approve with optional custom member number ──
  const handleApprove = async () => {
    if (!selected) return;
    setActionLoading(true); setActionMsg("");
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch("/api/approve", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
      },
      body: JSON.stringify({
        memberId:       selected.id,
        customMemberNo: customMemberNo.trim() || undefined,
      }),
    });
    const data = await res.json();
    if (data.success) {
      setActionMsg(`✅ Approved! Member No: ${data.memberNumber}. Email sent.`);
      setSelected({ ...selected, status: "approved", member_number: data.memberNumber });
      fetchApplications();
    } else {
      setActionMsg(`❌ Error: ${data.error}`);
    }
    setActionLoading(false);
  };

  // ── Reject ──
  const handleReject = async () => {
    if (!selected) return;
    setActionLoading(true); setActionMsg("");
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch("/api/reject", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
      },
      body: JSON.stringify({ memberId: selected.id, reason: rejectReason }),
    });
    const data = await res.json();
    if (data.success) {
      setActionMsg("Application rejected. Notification email sent.");
      setSelected({ ...selected, status: "rejected" });
      fetchApplications();
    } else {
      setActionMsg(`❌ Error: ${data.error}`);
    }
    setActionLoading(false);
  };

  // ── Update status (non-approve/reject) ──
  const updateStatus = async (status: string) => {
    if (!selected) return;
    await supabase.from("members").update({ status }).eq("id", selected.id);
    setSelected({ ...selected, status });
    fetchApplications();
  };

  // ── Export CSV ──
  const exportToCSV = () => {
    const headers = ["Ref", "First Name", "Last Name", "Email", "Category", "Status", "Payment", "Date"];
    const rows = filtered.map(a => [
      a.ref_number, a.first_name, a.last_name, a.email,
      a.membership_category, a.status,
      a.payment_verified ? "Verified" : "Pending",
      new Date(a.created_at).toLocaleDateString()
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `applications-${Date.now()}.csv`; a.click();
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>Applications</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
            {filtered.length} of {applications.length} applications
          </p>
        </div>
        <button onClick={exportToCSV}
          style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px",
            background: "var(--navy)", color: "white", border: "none", borderRadius: 10,
            cursor: "pointer", fontSize: "0.875rem", fontWeight: 600, fontFamily: "inherit" }}>
          <Download size={15} /> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 220, position: "relative" }}>
          <Search size={15} style={{ position: "absolute", left: 12, top: "50%",
            transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, email, ref..."
            style={{ width: "100%", padding: "10px 12px 10px 36px",
              border: "1px solid #E2E8F0", borderRadius: 10, fontSize: "0.875rem",
              outline: "none", fontFamily: "inherit", color: "var(--navy)" }} />
        </div>
        <div style={{ position: "relative" }}>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            style={{ padding: "10px 36px 10px 14px", border: "1px solid #E2E8F0",
              borderRadius: 10, fontSize: "0.875rem", outline: "none",
              fontFamily: "inherit", color: "var(--navy)", appearance: "none",
              background: "white", cursor: "pointer" }}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="under_review">In Review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="provisional">Provisional</option>
          </select>
          <ChevronDown size={14} style={{ position: "absolute", right: 12, top: "50%",
            transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 420px" : "1fr",
        gap: 20, alignItems: "start" }}>

        {/* Table */}
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
          overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          {loading ? (
            <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>Loading...</div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>No applications found</div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#F8FAFC" }}>
                    {["Ref", "Name", "Category", "Payment", "Status", "Date", ""].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left",
                        fontSize: "0.6875rem", fontWeight: 700, color: "var(--text-muted)",
                        textTransform: "uppercase", letterSpacing: "0.06em",
                        borderBottom: "1px solid #F1F5F9", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((app, i) => {
                    const sc = statusConfig[app.status] || statusConfig.pending;
                    return (
                      <tr key={app.id}
                        style={{ borderBottom: i < filtered.length - 1 ? "1px solid #F1F5F9" : "none",
                          background: selected?.id === app.id ? "#F0FDF4" : "transparent",
                          transition: "background 0.1s" }}>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ fontFamily: "monospace", fontSize: "0.75rem",
                            color: "var(--navy)", fontWeight: 600 }}>{app.ref_number}</span>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <div style={{ fontWeight: 600, color: "var(--navy)", fontSize: "0.875rem" }}>
                            {app.first_name} {app.last_name}
                          </div>
                          <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>{app.email}</div>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ fontSize: "0.75rem", fontWeight: 600, padding: "3px 8px",
                            borderRadius: 100,
                            color: app.membership_category?.includes("Full") ? "var(--green-dark)" : "var(--navy)",
                            background: app.membership_category?.includes("Full") ? "var(--green-pale)" : "var(--navy-pale)" }}>
                            {app.membership_category?.includes("Full") ? "Full" : "Associate"}
                          </span>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ fontSize: "0.75rem", fontWeight: 600, padding: "3px 8px",
                            borderRadius: 100,
                            color: app.payment_verified ? "#065F46" : "#92400E",
                            background: app.payment_verified ? "#D1FAE5" : "#FEF3C7" }}>
                            {app.payment_verified ? "Verified" : "Pending"}
                          </span>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ fontSize: "0.75rem", fontWeight: 600, padding: "3px 8px",
                            borderRadius: 100, color: sc.color, background: sc.bg }}>
                            {sc.label}
                          </span>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                            {new Date(app.created_at).toLocaleDateString("en-GB")}
                          </span>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <button onClick={() => {
                            setSelected(selected?.id === app.id ? null : app);
                            setActionMsg(""); setCustomMemberNo(""); setRejectReason("");
                          }}
                            style={{ display: "flex", alignItems: "center", gap: 5,
                              padding: "6px 12px", background: selected?.id === app.id ? "var(--green-pale)" : "var(--navy-pale)",
                              border: "none", borderRadius: 8, cursor: "pointer",
                              color: selected?.id === app.id ? "var(--green-dark)" : "var(--navy)",
                              fontSize: "0.75rem", fontWeight: 600, fontFamily: "inherit" }}>
                            <Eye size={13} /> {selected?.id === app.id ? "Close" : "View"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── Detail panel ── */}
        {selected && (
          <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
            overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            position: "sticky", top: 80 }}>

            {/* Panel header */}
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              background: "#F8FAFC" }}>
              <div>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
                  {selected.first_name} {selected.last_name}
                </div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>{selected.ref_number}</div>
              </div>
              <button onClick={() => { setSelected(null); setActionMsg(""); }}
                style={{ background: "none", border: "none", cursor: "pointer",
                  color: "var(--text-muted)", fontSize: "1.25rem", lineHeight: 1 }}>×</button>
            </div>

            <div style={{ maxHeight: "80vh", overflowY: "auto" }}>

              {/* Action message */}
              {actionMsg && (
                <div style={{ padding: "12px 16px", margin: "16px 16px 0",
                  background: actionMsg.startsWith("✅") ? "#D1FAE5" : actionMsg.startsWith("❌") ? "#FEE2E2" : "#DBEAFE",
                  borderRadius: 10, fontSize: "0.8125rem", fontWeight: 600,
                  color: actionMsg.startsWith("✅") ? "#065F46" : actionMsg.startsWith("❌") ? "#991B1B" : "#1E40AF" }}>
                  {actionMsg}
                </div>
              )}

              {/* Info */}
              <div style={{ padding: "16px 20px" }}>
                {[
                  { label: "Full Name",     value: `${selected.first_name} ${selected.other_names || ""} ${selected.last_name}`.trim() },
                  { label: "Email",         value: selected.email },
                  { label: "Phone",         value: selected.phone },
                  { label: "Category",      value: selected.membership_category },
                  { label: "Member No",     value: selected.member_number || "Not assigned" },
                  { label: "Employer",      value: selected.employer },
                  { label: "Job Title",     value: selected.job_title },
                  { label: "Experience",    value: selected.years_experience },
                  { label: "Qualification", value: selected.highest_qualification },
                  { label: "Institution",   value: selected.institution },
                  { label: "Payment Method",value: selected.payment_method },
                  { label: "Applied",       value: new Date(selected.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }) },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between",
                    padding: "8px 0", borderBottom: "1px solid #F8FAFC" }}>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.8rem", fontWeight: 600 }}>{label}</span>
                    <span style={{ color: "var(--navy)", fontSize: "0.8rem", maxWidth: "55%", textAlign: "right" }}>{value || "—"}</span>
                  </div>
                ))}
              </div>

              {/* Uploaded files */}
              <div style={{ padding: "0 20px 16px" }}>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.8125rem",
                  marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Uploaded Documents
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    { label: "Payment Receipt",      url: selected.payment_receipt_url },
                    { label: "Employer Declaration", url: selected.employer_declaration_url },
                    { label: "Photo",                url: selected.photo_url },
                  ].map(({ label, url }) => (
                    <div key={label} style={{ display: "flex", alignItems: "center",
                      justifyContent: "space-between", padding: "8px 12px",
                      background: "#F8FAFC", borderRadius: 8, border: "1px solid #E2E8F0" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <FileText size={13} style={{ color: "var(--text-muted)" }} />
                        <span style={{ color: "var(--navy)", fontSize: "0.8rem" }}>{label}</span>
                      </div>
                      {url ? (
                        <a href={url} target="_blank" rel="noopener noreferrer"
                          style={{ fontSize: "0.75rem", color: "var(--green-dark)",
                            fontWeight: 600, textDecoration: "none",
                            display: "flex", alignItems: "center", gap: 4 }}>
                          <Eye size={12} /> View
                        </a>
                      ) : (
                        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Not uploaded</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ padding: "0 20px 20px" }}>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.8125rem",
                  marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Actions
                </div>

                {/* Quick status changes */}
                <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                  {[
                    { status: "under_review", label: "In Review", color: "#1E40AF", bg: "#DBEAFE" },
                    { status: "provisional",  label: "Provisional", color: "#3730A3", bg: "#E0E7FF" },
                  ].map(({ status, label, color, bg }) => (
                    <button key={status}
                      onClick={() => updateStatus(status)}
                      disabled={selected.status === status}
                      style={{ padding: "7px 14px", borderRadius: 8, border: "none",
                        cursor: selected.status === status ? "default" : "pointer",
                        background: selected.status === status ? bg : "#F3F4F6",
                        color: selected.status === status ? color : "var(--text-muted)",
                        fontSize: "0.8rem", fontWeight: 600, fontFamily: "inherit",
                        opacity: selected.status === status ? 1 : 0.8 }}>
                      {label} {selected.status === status && "✓"}
                    </button>
                  ))}
                </div>

                {/* Approve with custom member number */}
                {selected.status !== "approved" && (
                  <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0",
                    borderRadius: 12, padding: "14px 16px", marginBottom: 12 }}>
                    <div style={{ fontWeight: 700, color: "#065F46", fontSize: "0.8125rem", marginBottom: 10 }}>
                      ✅ Approve Application
                    </div>
                    <div style={{ marginBottom: 10 }}>
                      <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600,
                        color: "#065F46", marginBottom: 5 }}>
                        Member Number (leave blank to auto-generate)
                      </label>
                      <input value={customMemberNo}
                        onChange={e => setCustomMemberNo(e.target.value)}
                        placeholder="e.g. IIA-GH-2026-00123"
                        style={{ width: "100%", padding: "8px 12px",
                          border: "1px solid #BBF7D0", borderRadius: 8,
                          fontSize: "0.8rem", outline: "none", fontFamily: "inherit",
                          color: "var(--navy)", background: "white" }} />
                    </div>
                    <button onClick={handleApprove} disabled={actionLoading}
                      style={{ display: "flex", alignItems: "center", gap: 7,
                        width: "100%", justifyContent: "center", padding: "10px 16px",
                        background: "#16A34A", color: "white", border: "none",
                        borderRadius: 8, cursor: actionLoading ? "not-allowed" : "pointer",
                        fontSize: "0.875rem", fontWeight: 700, fontFamily: "inherit",
                        opacity: actionLoading ? 0.7 : 1 }}>
                      {actionLoading ? "Processing..." : <><CheckCircle size={15} /> Approve & Send Email</>}
                    </button>
                  </div>
                )}

                {/* Reject */}
                {selected.status !== "rejected" && (
                  <div style={{ background: "#FEF2F2", border: "1px solid #FECACA",
                    borderRadius: 12, padding: "14px 16px" }}>
                    <div style={{ fontWeight: 700, color: "#991B1B", fontSize: "0.8125rem", marginBottom: 10 }}>
                      ❌ Reject Application
                    </div>
                    <div style={{ marginBottom: 10 }}>
                      <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600,
                        color: "#991B1B", marginBottom: 5 }}>
                        Reason (optional)
                      </label>
                      <textarea value={rejectReason}
                        onChange={e => setRejectReason(e.target.value)}
                        placeholder="Enter reason for rejection..."
                        rows={2}
                        style={{ width: "100%", padding: "8px 12px",
                          border: "1px solid #FECACA", borderRadius: 8,
                          fontSize: "0.8rem", outline: "none", fontFamily: "inherit",
                          color: "var(--navy)", background: "white", resize: "vertical" }} />
                    </div>
                    <button onClick={handleReject} disabled={actionLoading}
                      style={{ display: "flex", alignItems: "center", gap: 7,
                        width: "100%", justifyContent: "center", padding: "10px 16px",
                        background: "#DC2626", color: "white", border: "none",
                        borderRadius: 8, cursor: actionLoading ? "not-allowed" : "pointer",
                        fontSize: "0.875rem", fontWeight: 700, fontFamily: "inherit",
                        opacity: actionLoading ? 0.7 : 1 }}>
                      {actionLoading ? "Processing..." : <><XCircle size={15} /> Reject & Notify Applicant</>}
                    </button>
                  </div>
                )}
              </div>
            </div>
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
