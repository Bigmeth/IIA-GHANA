"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Eye, EyeOff, KeyRound, CheckCircle, AlertCircle } from "lucide-react";
import IIALogo from "@/components/IIALogo";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password,  setPassword]  = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showPass,  setShowPass]  = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");
  const [success,   setSuccess]   = useState(false);
  const [ready,     setReady]     = useState(false);

  // Supabase sends the token in the URL hash — wait for the session to be set
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setReady(true);
    });
    return () => subscription.unsubscribe();
  }, []);

  const inputStyle = {
    width: "100%", padding: "12px 16px",
    border: "1.5px solid #E2E8F0", borderRadius: 10,
    fontSize: "0.9rem", outline: "none", color: "#0D2B6E",
    fontFamily: "inherit", background: "white",
    transition: "border-color 0.15s, box-shadow 0.15s",
  };
  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "#5BBF3E";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(91,191,62,0.12)";
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "#E2E8F0";
    e.currentTarget.style.boxShadow = "none";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 8) { setError("Password must be at least 8 characters."); return; }
    if (password !== confirmPw) { setError("Passwords do not match."); return; }
    setLoading(true);

    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) { setError(updateError.message); setLoading(false); return; }

    setSuccess(true);
    setTimeout(() => router.replace("/portal"), 3000);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", background: "#F8FAFC", padding: "40px 24px" }}>
      <div style={{ width: "100%", maxWidth: 440 }}>

        <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
          <IIALogo variant="dark" size="md" />
        </div>

        <div style={{ background: "white", borderRadius: 20, padding: "clamp(24px, 5vw, 40px) clamp(20px, 5vw, 36px)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.07)", border: "1px solid #E2E8F0" }}>

          {success ? (
            <div style={{ textAlign: "center" }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%",
                background: "#F0FDF4", border: "2px solid #BBF7D0",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 20px" }}>
                <CheckCircle size={28} style={{ color: "#16A34A" }} />
              </div>
              <h2 style={{ fontWeight: 800, fontSize: "1.5rem", color: "#0D2B6E",
                marginBottom: 10 }}>Password Updated</h2>
              <p style={{ color: "#64748B", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Your password has been changed successfully. Redirecting you to your portal...
              </p>
            </div>
          ) : !ready ? (
            <div style={{ textAlign: "center" }}>
              <div style={{ width: 48, height: 48, border: "3px solid #E2E8F0",
                borderTopColor: "#0D2B6E", borderRadius: "50%",
                animation: "spin 0.8s linear infinite", margin: "0 auto 20px" }} />
              <p style={{ color: "#64748B", fontSize: "0.9rem" }}>
                Verifying your reset link...
              </p>
              <p style={{ color: "#94A3B8", fontSize: "0.8rem", marginTop: 8 }}>
                If nothing happens, the link may have expired.{" "}
                <a href="/signin" style={{ color: "#0D2B6E", fontWeight: 600 }}>
                  Request a new one
                </a>
              </p>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: 28 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12,
                  background: "#EBF7E4", border: "1px solid #BBF7D0",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 16 }}>
                  <KeyRound size={22} style={{ color: "#16A34A" }} />
                </div>
                <h2 style={{ fontWeight: 800, fontSize: "1.5rem", color: "#0D2B6E",
                  letterSpacing: "-0.025em", marginBottom: 6 }}>Set New Password</h2>
                <p style={{ color: "#64748B", fontSize: "0.875rem", lineHeight: 1.65 }}>
                  Choose a strong password for your IIA Ghana account.
                </p>
              </div>

              {error && (
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10,
                  padding: "12px 16px", background: "#FEF2F2",
                  border: "1px solid #FECACA", borderRadius: 10, marginBottom: 20 }}>
                  <AlertCircle size={16} style={{ color: "#DC2626", flexShrink: 0, marginTop: 1 }} />
                  <span style={{ color: "#991B1B", fontSize: "0.875rem" }}>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between",
                    alignItems: "center", marginBottom: 7 }}>
                    <label style={{ fontWeight: 600, fontSize: "0.8125rem", color: "#0D2B6E" }}>
                      New Password *
                    </label>
                    <span style={{ color: "#94A3B8", fontSize: "0.75rem" }}>Min. 8 characters</span>
                  </div>
                  <div style={{ position: "relative" }}>
                    <input type={showPass ? "text" : "password"} value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Enter new password" required
                      style={{ ...inputStyle, paddingRight: 44 }}
                      onFocus={handleFocus} onBlur={handleBlur} />
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      style={{ position: "absolute", right: 14, top: "50%",
                        transform: "translateY(-50%)", background: "none", border: "none",
                        cursor: "pointer", color: "#94A3B8", padding: 0 }}>
                      {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                    color: "#0D2B6E", marginBottom: 7 }}>Confirm New Password *</label>
                  <input type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)}
                    placeholder="Re-enter new password" required
                    style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
                </div>

                <button type="submit" disabled={loading}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center",
                    gap: 8, width: "100%", padding: "14px 24px", marginTop: 4,
                    background: loading ? "#3D9E25" : "#5BBF3E",
                    color: "white", border: "none", borderRadius: 10,
                    fontSize: "0.9375rem", fontWeight: 700,
                    cursor: loading ? "not-allowed" : "pointer",
                    fontFamily: "inherit",
                    boxShadow: loading ? "none" : "0 4px 16px rgba(91,191,62,0.35)",
                    opacity: loading ? 0.8 : 1 }}>
                  {loading ? (
                    <>
                      <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)",
                        borderTopColor: "white", borderRadius: "50%",
                        animation: "spin 0.8s linear infinite" }} />
                      Updating password...
                    </>
                  ) : (
                    <><KeyRound size={16} /> Update Password</>
                  )}
                </button>
              </form>
            </>
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <a href="/signin" style={{ color: "#94A3B8", fontSize: "0.8125rem",
            textDecoration: "none" }}>← Back to Sign In</a>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
