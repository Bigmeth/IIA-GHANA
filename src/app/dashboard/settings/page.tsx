"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  Shield, Users, Database, UserPlus, KeyRound,
  CheckCircle, XCircle, Loader, AlertCircle, Copy,
} from "lucide-react";

const roleColors: Record<string, { color: string; bg: string }> = {
  super_admin: { color: "#DC2626", bg: "#FEE2E2" },
  admin:       { color: "#7C3AED", bg: "#EDE9FE" },
  officer:     { color: "var(--navy)", bg: "var(--navy-pale)" },
};

export default function SettingsPage() {
  const [staff, setStaff]             = useState<any[]>([]);
  const [loading, setLoading]         = useState(true);
  const [meEmail, setMeEmail]         = useState("");
  const [isSuper, setIsSuper]         = useState(false);

  const [fullName, setFullName] = useState("");
  const [email,    setEmail]    = useState("");
  const [role,     setRole]     = useState("officer");

  const [busy,     setBusy]     = useState(false);
  const [msg,      setMsg]      = useState("");
  const [error,    setError]    = useState("");
  const [newPassword, setNewPassword] = useState("");

  const fetchStaff = async () => {
    setLoading(true);
    const [{ data: rows }, { data: { session } }] = await Promise.all([
      supabase.from("staff").select("*").order("created_at", { ascending: true }),
      supabase.auth.getSession(),
    ]);
    setStaff(rows || []);
    if (session?.user?.email) setMeEmail(session.user.email);
    const me = (rows || []).find((r: any) => r.email === session?.user?.email);
    setIsSuper(me?.role === "super_admin");
    setLoading(false);
  };

  useEffect(() => { fetchStaff(); }, []);

  const callStaffApi = async (payload: object) => {
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch("/api/staff", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
      },
      body: JSON.stringify(payload),
    });
    return res.json();
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setMsg(""); setNewPassword(""); setBusy(true);
    const data = await callStaffApi({ action: "create", fullName, email, role });
    setBusy(false);
    if (!data.success) { setError(data.error || "Could not add staff account."); return; }
    setNewPassword(data.tempPassword);
    setMsg("Staff account created. Share the temporary password below — they should change it after first sign in.");
    setFullName(""); setEmail(""); setRole("officer");
    fetchStaff();
  };

  const handleToggle = async (row: any) => {
    setError(""); setMsg(""); setNewPassword("");
    setBusy(true);
    const data = await callStaffApi({ action: "toggle", email: row.email, active: !row.is_active });
    setBusy(false);
    if (!data.success) { setError(data.error || "Could not update the account."); return; }
    fetchStaff();
  };

  const handleReset = async (row: any) => {
    setError(""); setMsg(""); setNewPassword("");
    setBusy(true);
    const data = await callStaffApi({ action: "reset", email: row.email });
    setBusy(false);
    if (!data.success) { setError(data.error || "Could not reset the password."); return; }
    setNewPassword(data.tempPassword);
    setMsg(`New temporary password generated for ${row.email}.`);
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px",
    border: "1.5px solid #E2E8F0", borderRadius: 10,
    fontSize: "0.875rem", outline: "none", color: "#0D2B6E",
    fontFamily: "inherit", background: "white",
  } as const;
  const labelStyle = {
    display: "block", fontWeight: 600, fontSize: "0.8125rem",
    color: "var(--navy)", marginBottom: 6,
  } as const;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>
          Settings & Staff
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
          Manage staff accounts and dashboard preferences
        </p>
      </div>

      {/* Feedback */}
      {msg && (
        <div style={{ padding: "14px 16px", background: "#F0FDF4",
          border: "1px solid #BBF7D0", borderRadius: 12, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: newPassword ? 10 : 0 }}>
            <CheckCircle size={15} style={{ color: "#16A34A", flexShrink: 0 }} />
            <span style={{ color: "#15803D", fontSize: "0.875rem", fontWeight: 600 }}>{msg}</span>
          </div>
          {newPassword && (
            <div style={{ display: "flex", alignItems: "center", gap: 10,
              background: "white", border: "1px dashed #BBF7D0", borderRadius: 10,
              padding: "10px 14px" }}>
              <span style={{ color: "#92400E", fontSize: "0.75rem", fontWeight: 700 }}>
                TEMPORARY PASSWORD
              </span>
              <code style={{ color: "var(--navy)", fontWeight: 700, fontSize: "0.875rem" }}>
                {newPassword}
              </code>
              <button onClick={() => navigator.clipboard?.writeText(newPassword)}
                style={{ display: "inline-flex", alignItems: "center", gap: 5, marginLeft: "auto",
                  padding: "5px 10px", background: "var(--navy-pale)", color: "var(--navy)",
                  border: "none", borderRadius: 8, fontSize: "0.75rem", fontWeight: 600,
                  cursor: "pointer", fontFamily: "inherit" }}>
                <Copy size={12} /> Copy
              </button>
            </div>
          )}
        </div>
      )}
      {error && (
        <div style={{ display: "flex", alignItems: "center", gap: 10,
          padding: "12px 16px", background: "#FEF2F2",
          border: "1px solid #FECACA", borderRadius: 10, marginBottom: 20 }}>
          <AlertCircle size={16} style={{ color: "#DC2626", flexShrink: 0 }} />
          <span style={{ color: "#991B1B", fontSize: "0.875rem" }}>{error}</span>
        </div>
      )}

      {/* Staff directory */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
        overflow: "hidden", marginBottom: 20 }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
          display: "flex", alignItems: "center", gap: 10, background: "#F8FAFC" }}>
          <Users size={17} style={{ color: "var(--navy)" }} />
          <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
            Staff Accounts ({staff.length})
          </div>
        </div>

        {loading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text-muted)" }}>Loading...</div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {staff.map((row, i) => {
              const rc = roleColors[row.role] || roleColors.officer;
              return (
                <div key={row.id} style={{ display: "flex", alignItems: "center",
                  justifyContent: "space-between", gap: 14, flexWrap: "wrap",
                  padding: "16px 20px",
                  borderBottom: i < staff.length - 1 ? "1px solid #F1F5F9" : "none",
                  opacity: row.is_active ? 1 : 0.55 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                      <span style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
                        {row.full_name}
                      </span>
                      {row.email === meEmail && (
                        <span style={{ fontSize: "0.6875rem", fontWeight: 700, padding: "2px 8px",
                          borderRadius: 100, background: "var(--green-pale)",
                          color: "var(--green-dark)" }}>You</span>
                      )}
                      <span style={{ fontSize: "0.6875rem", fontWeight: 700, padding: "2px 10px",
                        borderRadius: 100, color: rc.color, background: rc.bg,
                        textTransform: "uppercase", letterSpacing: "0.04em" }}>
                        {row.role.replace("_", " ")}
                      </span>
                      {!row.is_active && (
                        <span style={{ fontSize: "0.6875rem", fontWeight: 700, padding: "2px 8px",
                          borderRadius: 100, color: "#6B7280", background: "#F3F4F6" }}>
                          Inactive
                        </span>
                      )}
                    </div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>{row.email}</div>
                  </div>
                  {isSuper && (
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => handleReset(row)} disabled={busy}
                        style={{ display: "inline-flex", alignItems: "center", gap: 5,
                          padding: "7px 12px", background: "#F0F4FF",
                          border: "1px solid #C7D6F5", borderRadius: 8,
                          color: "var(--navy)", fontSize: "0.75rem", fontWeight: 600,
                          cursor: "pointer", fontFamily: "inherit" }}>
                        <KeyRound size={13} /> Reset Password
                      </button>
                      <button onClick={() => handleToggle(row)} disabled={busy}
                        style={{ display: "inline-flex", alignItems: "center", gap: 5,
                          padding: "7px 12px", borderRadius: 8, fontSize: "0.75rem", fontWeight: 600,
                          cursor: "pointer", fontFamily: "inherit",
                          background: row.is_active ? "#FEE2E2" : "#D1FAE5",
                          border: `1px solid ${row.is_active ? "#FCA5A5" : "#6EE7B7"}`,
                          color: row.is_active ? "#991B1B" : "#065F46" }}>
                        {row.is_active
                          ? <><XCircle size={13} /> Deactivate</>
                          : <><CheckCircle size={13} /> Reactivate</>}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add staff */}
      {isSuper && (
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
          padding: "24px", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <UserPlus size={17} style={{ color: "var(--green-dark)" }} />
            <span style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
              Add Staff Account
            </span>
          </div>
          <form onSubmit={handleAdd}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 200px",
              gap: 14, marginBottom: 14 }} className="lg-grid-2col">
              <div>
                <label style={labelStyle}>Full Name *</label>
                <input value={fullName} onChange={e => setFullName(e.target.value)}
                  required placeholder="e.g. Ama Mensah" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Email *</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  required placeholder="officer@iiaghana.com.gh" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Role</label>
                <select value={role} onChange={e => setRole(e.target.value)} style={inputStyle}>
                  <option value="officer">Officer</option>
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
            </div>
            <button type="submit" disabled={busy}
              style={{ display: "inline-flex", alignItems: "center", gap: 8,
                padding: "11px 20px", background: busy ? "var(--green-dark)" : "var(--green)",
                color: "white", border: "none", borderRadius: 10,
                fontSize: "0.875rem", fontWeight: 700, cursor: busy ? "not-allowed" : "pointer",
                fontFamily: "inherit", opacity: busy ? 0.8 : 1 }}>
              {busy
                ? <><Loader size={15} style={{ animation: "spin 0.8s linear infinite" }} /> Working...</>
                : <><UserPlus size={15} /> Create Account</>}
            </button>
            <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem", marginTop: 12,
              lineHeight: 1.6 }}>
              A temporary password is generated and shown once — copy it and share it
              with the staff member securely. They sign in at /dashboard/login and can
              change the password themselves via their own reset flow.
            </p>
          </form>
        </div>
      )}
      {!isSuper && !loading && (
        <div style={{ padding: "12px 16px", background: "#FEF3C7",
          borderRadius: 10, border: "1px solid #FCD34D", marginBottom: 20 }}>
          <p style={{ color: "#92400E", fontSize: "0.8125rem", lineHeight: 1.65 }}>
            Only a Super Admin can add or manage staff accounts.
          </p>
        </div>
      )}

      {/* Roles reference */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
        overflow: "hidden", marginBottom: 20 }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
          display: "flex", alignItems: "center", gap: 10, background: "#F8FAFC" }}>
          <Shield size={17} style={{ color: "var(--navy)" }} />
          <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
            Roles
          </div>
        </div>
        <div style={{ padding: 20 }}>
          {[
            { role: "super_admin", desc: "Full access — manages staff accounts, approvals, payments, events and the audit log" },
            { role: "admin",       desc: "Approves/rejects applications, verifies payments, manages events, replies to enquiries" },
            { role: "officer",     desc: "Views applications, verifies payments and responds to enquiries" },
          ].map(({ role: r, desc }) => {
            const rc = roleColors[r] || roleColors.officer;
            return (
              <div key={r} style={{ display: "flex", alignItems: "flex-start", gap: 14,
                padding: "12px 0", borderBottom: "1px solid #F8FAFC" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, padding: "4px 10px",
                  borderRadius: 100, color: rc.color, background: rc.bg, flexShrink: 0,
                  whiteSpace: "nowrap" }}>{r.replace("_", " ")}</span>
                <span style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.6 }}>
                  {desc}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* System info */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
        overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
          display: "flex", alignItems: "center", gap: 10, background: "#F8FAFC" }}>
          <Database size={17} style={{ color: "var(--navy)" }} />
          <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
            System Information
          </div>
        </div>
        <div style={{ padding: 20 }}>
          {[
            { label: "System",       value: "IIA Ghana Staff Dashboard" },
            { label: "Database",     value: "Supabase (PostgreSQL)" },
            { label: "Organisation", value: "The Institute of Internal Auditors Ghana" },
            { label: "Contact",      value: "info@iiaghana.com.gh" },
            { label: "Phone",        value: "+233 302 684 879" },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between",
              padding: "12px 0", borderBottom: "1px solid #F8FAFC" }}>
              <span style={{ color: "var(--text-muted)", fontSize: "0.875rem", fontWeight: 600 }}>{label}</span>
              <span style={{ color: "var(--navy)", fontSize: "0.875rem" }}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
