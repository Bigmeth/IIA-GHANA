"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Eye, EyeOff, KeyRound, CheckCircle, AlertCircle } from "lucide-react";

export default function ProfilePage() {
  const [member,      setMember]      = useState<any>(null);
  const [loading,     setLoading]     = useState(true);

  // Change password state
  const [currentPw,   setCurrentPw]   = useState("");
  const [newPw,       setNewPw]       = useState("");
  const [confirmPw,   setConfirmPw]   = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew,     setShowNew]     = useState(false);
  const [pwLoading,   setPwLoading]   = useState(false);
  const [pwError,     setPwError]     = useState("");
  const [pwSuccess,   setPwSuccess]   = useState(false);

  useEffect(() => {
    const fetch = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      const { data } = await supabase.from("members").select("*").eq("user_id", session.user.id).single();
      if (!data) {
        // fallback to email
        const { data: d2 } = await supabase.from("members").select("*").eq("email", session.user.email).single();
        setMember(d2);
      } else {
        setMember(data);
      }
      setLoading(false);
    };
    fetch();
  }, []);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(""); setPwSuccess(false);
    if (newPw.length < 8) { setPwError("New password must be at least 8 characters."); return; }
    if (newPw !== confirmPw) { setPwError("Passwords do not match."); return; }
    setPwLoading(true);

    // Re-authenticate with current password first
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { setPwError("Session expired. Please sign in again."); setPwLoading(false); return; }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: session.user.email!,
      password: currentPw,
    });
    if (signInError) { setPwError("Current password is incorrect."); setPwLoading(false); return; }

    const { error: updateError } = await supabase.auth.updateUser({ password: newPw });
    if (updateError) { setPwError(updateError.message); setPwLoading(false); return; }

    setPwSuccess(true);
    setCurrentPw(""); setNewPw(""); setConfirmPw("");
    setPwLoading(false);
  };

  const inputStyle = {
    width: "100%", padding: "11px 14px",
    border: "1.5px solid #E2E8F0", borderRadius: 10,
    fontSize: "0.875rem", outline: "none", color: "#0D2B6E",
    fontFamily: "inherit", background: "white",
    transition: "border-color 0.15s",
  };
  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "#5BBF3E";
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "#E2E8F0";
  };

  if (loading) return <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>Loading...</div>;

  const sections = !member ? [] : [
    { title: "Personal Information", fields: [
      { label: "First Name",    value: member.first_name },
      { label: "Last Name",     value: member.last_name },
      { label: "Other Names",   value: member.other_names },
      { label: "Date of Birth", value: member.date_of_birth },
      { label: "Gender",        value: member.gender },
      { label: "Nationality",   value: member.nationality },
    ]},
    { title: "Contact Information", fields: [
      { label: "Email",           value: member.email },
      { label: "Phone",           value: member.phone },
      { label: "Alt Phone",       value: member.alt_phone },
      { label: "Home Address",    value: member.home_address },
      { label: "City",            value: member.city },
      { label: "Region",          value: member.region },
      { label: "Digital Address", value: member.digital_address },
    ]},
    { title: "Employment", fields: [
      { label: "Employer",         value: member.employer },
      { label: "Job Title",        value: member.job_title },
      { label: "Department",       value: member.department },
      { label: "Years Experience", value: member.years_experience },
      { label: "Work Email",       value: member.work_email },
    ]},
    { title: "Qualifications", fields: [
      { label: "Highest Qualification", value: member.highest_qualification },
      { label: "Institution",           value: member.institution },
      { label: "Year Graduated",        value: member.year_graduated },
      { label: "Professional Certs",    value: member.professional_certs },
    ]},
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>My Profile</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Your membership application details</p>
      </div>

      {/* Profile header with photo */}
      {member && (
        <div style={{ background: "var(--navy)", borderRadius: 16, padding: "24px 28px",
          marginBottom: 24, display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", flexShrink: 0,
            overflow: "hidden", border: "3px solid var(--green)",
            background: "rgba(255,255,255,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            {member.photo_url ? (
              <img src={member.photo_url} alt="Passport photo"
                style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <span style={{ color: "white", fontWeight: 800, fontSize: "1.75rem" }}>
                {member.first_name?.[0]}{member.last_name?.[0]}
              </span>
            )}
          </div>
          <div>
            <div style={{ color: "white", fontWeight: 800, fontSize: "1.25rem", marginBottom: 4 }}>
              {member.first_name} {member.other_names ? member.other_names + " " : ""}{member.last_name}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              {member.membership_category && (
                <span style={{ fontSize: "0.75rem", fontWeight: 700, padding: "3px 10px",
                  borderRadius: 100, background: "var(--green)", color: "white" }}>
                  {member.membership_category.includes("Full") ? "Full Member" : "Associate Member"}
                </span>
              )}
              {member.member_number && (
                <span style={{ color: "var(--green-mid)", fontSize: "0.8125rem",
                  fontFamily: "monospace", fontWeight: 700 }}>{member.member_number}</span>
              )}
              {member.employer && (
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8125rem" }}>
                  {member.job_title ? `${member.job_title}, ` : ""}{member.employer}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Profile sections */}
      {member ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 28 }}>
          {sections.map(({ title, fields }) => (
            <div key={title} style={{ background: "white", borderRadius: 16,
              border: "1px solid #E2E8F0", overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
                fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
                background: "#F8FAFC" }}>{title}</div>
              <div style={{ padding: "4px 0" }}>
                {fields.map(({ label, value }) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between",
                    padding: "12px 20px", borderBottom: "1px solid #F8FAFC" }}>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem",
                      fontWeight: 600 }}>{label}</span>
                    <span style={{ color: "var(--navy)", fontSize: "0.8125rem",
                      maxWidth: "55%", textAlign: "right" }}>
                      {value || "—"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ background: "white", borderRadius: 16, padding: "32px", border: "1px solid #E2E8F0",
          textAlign: "center", marginBottom: 28, color: "var(--text-muted)", fontSize: "0.9rem" }}>
          No application found yet.
        </div>
      )}

      {/* ── Change Password ── */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0", overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
          background: "#F8FAFC", display: "flex", alignItems: "center", gap: 10 }}>
          <KeyRound size={17} strokeWidth={1.75} style={{ color: "var(--navy)" }} />
          <span style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
            Change Password
          </span>
        </div>
        <div style={{ padding: "24px 20px" }}>

          {pwSuccess && (
            <div style={{ display: "flex", alignItems: "center", gap: 10,
              padding: "12px 16px", background: "#F0FDF4",
              border: "1px solid #BBF7D0", borderRadius: 10, marginBottom: 20 }}>
              <CheckCircle size={16} style={{ color: "#16A34A", flexShrink: 0 }} />
              <span style={{ color: "#15803D", fontSize: "0.875rem" }}>
                Password updated successfully!
              </span>
            </div>
          )}

          {pwError && (
            <div style={{ display: "flex", alignItems: "center", gap: 10,
              padding: "12px 16px", background: "#FEF2F2",
              border: "1px solid #FECACA", borderRadius: 10, marginBottom: 20 }}>
              <AlertCircle size={16} style={{ color: "#DC2626", flexShrink: 0 }} />
              <span style={{ color: "#991B1B", fontSize: "0.875rem" }}>{pwError}</span>
            </div>
          )}

          <form onSubmit={handleChangePassword}
            style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 440 }}>

            {/* Current password */}
            <div>
              <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                color: "var(--navy)", marginBottom: 7 }}>Current Password *</label>
              <div style={{ position: "relative" }}>
                <input type={showCurrent ? "text" : "password"} value={currentPw}
                  onChange={e => setCurrentPw(e.target.value)} required
                  placeholder="Enter current password"
                  style={{ ...inputStyle, paddingRight: 44 }}
                  onFocus={handleFocus} onBlur={handleBlur} />
                <button type="button" onClick={() => setShowCurrent(!showCurrent)}
                  style={{ position: "absolute", right: 12, top: "50%",
                    transform: "translateY(-50%)", background: "none", border: "none",
                    cursor: "pointer", color: "var(--text-muted)", padding: 0 }}>
                  {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* New password */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: 7 }}>
                <label style={{ fontWeight: 600, fontSize: "0.8125rem",
                  color: "var(--navy)" }}>New Password *</label>
                <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Min. 8 characters</span>
              </div>
              <div style={{ position: "relative" }}>
                <input type={showNew ? "text" : "password"} value={newPw}
                  onChange={e => setNewPw(e.target.value)} required
                  placeholder="Enter new password"
                  style={{ ...inputStyle, paddingRight: 44 }}
                  onFocus={handleFocus} onBlur={handleBlur} />
                <button type="button" onClick={() => setShowNew(!showNew)}
                  style={{ position: "absolute", right: 12, top: "50%",
                    transform: "translateY(-50%)", background: "none", border: "none",
                    cursor: "pointer", color: "var(--text-muted)", padding: 0 }}>
                  {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Confirm new password */}
            <div>
              <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                color: "var(--navy)", marginBottom: 7 }}>Confirm New Password *</label>
              <input type="password" value={confirmPw}
                onChange={e => setConfirmPw(e.target.value)} required
                placeholder="Re-enter new password"
                style={inputStyle}
                onFocus={handleFocus} onBlur={handleBlur} />
            </div>

            <button type="submit" disabled={pwLoading}
              style={{ display: "flex", alignItems: "center", justifyContent: "center",
                gap: 8, padding: "12px 24px", width: "fit-content",
                background: pwLoading ? "var(--green-dark)" : "var(--green)",
                color: "white", border: "none", borderRadius: 10,
                fontSize: "0.875rem", fontWeight: 700, cursor: pwLoading ? "not-allowed" : "pointer",
                fontFamily: "inherit", opacity: pwLoading ? 0.8 : 1 }}>
              {pwLoading ? (
                <>
                  <div style={{ width: 15, height: 15, border: "2px solid rgba(255,255,255,0.3)",
                    borderTopColor: "white", borderRadius: "50%",
                    animation: "spin 0.8s linear infinite" }} />
                  Updating...
                </>
              ) : (
                <><KeyRound size={15} /> Update Password</>
              )}
            </button>
          </form>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
