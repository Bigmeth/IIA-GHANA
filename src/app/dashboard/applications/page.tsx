"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Search, Filter, Eye, CheckCircle, XCircle, Clock, Download, ChevronDown } from "lucide-react";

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
  const [selected, setSelected]         = useState<any | null>(null);

  useEffect(() => {
    fetchApplications();
  }, []);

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

  const updateStatus = async (id: string, status: string) => {
    if (status === "approved") {
      const res = await fetch("/api/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId: id }),
      });
      const data = await res.json();
      if (data.success) {
        alert(`✅ Application approved! Member number: ${data.memberNumber}\n\nA provisional acceptance email has been sent to the applicant.`);
      } else {
        alert(`❌ Error: ${data.error}`);
      }
    } else if (status === "rejected") {
      const reason = prompt("Enter reason for rejection (optional):");
      const res = await fetch("/api/reject", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId: id, reason }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Application rejected. A notification email has been sent to the applicant.");
      } else {
        alert(`❌ Error: ${data.error}`);
      }
    } else {
      await supabase.from("members").update({ status }).eq("id", id);
    }
    fetchApplications();
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const exportToCSV = () => {
    const headers = ["Ref","First Name","Last Name","Email","Phone","Category","Employer","Status","Date"];
    const rows = filtered.map(a => [
      a.ref_number, a.first_name, a.last_name, a.email, a.phone,
      a.membership_category, a.employer, a.status,
      new Date(a.created_at).toLocaleDateString()
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url;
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

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 400px" : "1fr",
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
                    {["Ref", "Name", "Category", "Payment", "Status", "Date", "Action"].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left",
                        fontSize: "0.6875rem", fontWeight: 700, color: "var(--text-muted)",
                        textTransform: "uppercase", letterSpacing: "0.06em",
                        borderBottom: "1px solid #F1F5F9", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((app, i) => {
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
                          <button onClick={() => setSelected(selected?.id === app.id ? null : app)}
                            style={{ display: "flex", alignItems: "center", gap: 5,
                              padding: "6px 12px", background: "var(--navy-pale)",
                              border: "none", borderRadius: 8, cursor: "pointer",
                              color: "var(--navy)", fontSize: "0.75rem", fontWeight: 600,
                              fontFamily: "inherit" }}>
                            <Eye size={13} /> View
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

        {/* Detail panel */}
        {selected && (
          <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
            overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            position: "sticky", top: 80 }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
              display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
                Application Detail
              </div>
              <button onClick={() => setSelected(null)}
                style={{ background: "none", border: "none", cursor: "pointer",
                  color: "var(--text-muted)", fontSize: "1.25rem", lineHeight: 1 }}>×</button>
            </div>
            <div style={{ padding: "20px", maxHeight: "70vh", overflowY: "auto" }}>
              {/* Applicant info */}
              {[
                { label: "Full Name",    value: `${selected.first_name} ${selected.other_names || ""} ${selected.last_name}` },
                { label: "Ref Number",   value: selected.ref_number },
                { label: "Email",        value: selected.email },
                { label: "Phone",        value: selected.phone },
                { label: "Category",     value: selected.membership_category },
                { label: "Employer",     value: selected.employer },
                { label: "Job Title",    value: selected.job_title },
                { label: "Experience",   value: selected.years_experience },
                { label: "Qualification",value: selected.highest_qualification },
                { label: "Institution",  value: selected.institution },
                { label: "Payment Method",value: selected.payment_method },
                { label: "Submitted",    value: new Date(selected.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }) },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between",
                  padding: "10px 0", borderBottom: "1px solid #F8FAFC" }}>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem", fontWeight: 600 }}>{label}</span>
                  <span style={{ color: "var(--navy)", fontSize: "0.8125rem",
                    maxWidth: "55%", textAlign: "right" }}>{value || "—"}</span>
                </div>
              ))}

              {/* File links */}
              <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                {selected.payment_receipt_url && (
                  <a href={selected.payment_receipt_url} target="_blank" rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px",
                      background: "var(--green-pale)", border: "1px solid var(--green)",
                      borderRadius: 8, color: "var(--green-dark)", fontSize: "0.8125rem",
                      fontWeight: 600, textDecoration: "none" }}>
                    <Eye size={13} /> View Payment Receipt
                  </a>
                )}
                {selected.employer_declaration_url && (
                  <a href={selected.employer_declaration_url} target="_blank" rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px",
                      background: "var(--navy-pale)", border: "1px solid var(--navy)",
                      borderRadius: 8, color: "var(--navy)", fontSize: "0.8125rem",
                      fontWeight: 600, textDecoration: "none" }}>
                    <Eye size={13} /> View Declaration Form
                  </a>
                )}
              </div>

              {/* Actions */}
              <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.8125rem",
                  marginBottom: 4 }}>Update Status</div>
                {[
                  { status: "under_review", label: "Mark In Review",   icon: Clock,        color: "#1E40AF", bg: "#DBEAFE" },
                  { status: "provisional",  label: "Send Provisional", icon: CheckCircle,  color: "#3730A3", bg: "#E0E7FF" },
                  { status: "approved",     label: "Approve",          icon: CheckCircle,  color: "#065F46", bg: "#D1FAE5" },
                  { status: "rejected",     label: "Reject",           icon: XCircle,      color: "#991B1B", bg: "#FEE2E2" },
                ].map(({ status, label, icon: Icon, color, bg }) => (
                  <button key={status}
                    onClick={() => updateStatus(selected.id, status)}
                    disabled={selected.status === status}
                    style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 14px",
                      background: selected.status === status ? bg : "white",
                      border: `1.5px solid ${color}20`, borderRadius: 10,
                      cursor: selected.status === status ? "default" : "pointer",
                      color, fontSize: "0.8125rem", fontWeight: 600, fontFamily: "inherit",
                      opacity: selected.status === status ? 0.6 : 1 }}>
                    <Icon size={14} /> {label}
                    {selected.status === status && " (Current)"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
