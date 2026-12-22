"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { LogIn, Eye, EyeOff, Shield, AlertCircle } from "lucide-react";
import IIALogo from "@/components/IIALogo";

export default function DashboardLoginPage() {
  const router = useRouter();
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (authError) {
        setError("Invalid email or password. Please try again.");
        setLoading(false);
        return;
      }

      if (data.session) {
        // Small delay to ensure session is stored before redirect
        setTimeout(() => {
          router.replace("/dashboard");
        }, 500);
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--navy)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "40px 24px", position: "relative", overflow: "hidden" }}>

      {/* Background */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.03,
        backgroundImage: "radial-gradient(circle,rgba(91,191,62,1) 1px,transparent 1px)",
        backgroundSize: "36px 36px", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500,
        background: "radial-gradient(circle,rgba(91,191,62,0.1) 0%,transparent 70%)",
        pointerEvents: "none" }} />

      {/* Card */}
      <div style={{ background: "white", borderRadius: 24, padding: "clamp(24px, 5vw, 48px) clamp(20px, 5vw, 44px)",
        width: "100%", maxWidth: 440, position: "relative",
        boxShadow: "0 24px 80px rgba(0,0,0,0.3)" }}>

        {/* Logo */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
          <IIALogo variant="dark" size="md" />
        </div>

        {/* Staff badge */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
            background: "var(--navy-pale)", border: "1px solid var(--navy)",
            borderRadius: 100, padding: "5px 14px" }}>
            <Shield size={13} strokeWidth={2} style={{ color: "var(--navy)" }} />
            <span style={{ color: "var(--navy)", fontSize: "0.75rem", fontWeight: 700,
              letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Staff Portal
            </span>
          </div>
        </div>

        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)",
          letterSpacing: "-0.025em", marginBottom: 6, textAlign: "center" }}>
          Staff Sign In
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem",
          textAlign: "center", marginBottom: 32 }}>
          Sign in to access the IIA Ghana staff dashboard
        </p>

        {/* Error */}
        {error && (
          <div style={{ display: "flex", alignItems: "center", gap: 10,
            padding: "12px 16px", background: "#FEF2F2",
            border: "1px solid #FECACA", borderRadius: 10, marginBottom: 20 }}>
            <AlertCircle size={16} strokeWidth={2} style={{ color: "#DC2626", flexShrink: 0 }} />
            <span style={{ color: "#991B1B", fontSize: "0.875rem" }}>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
              color: "var(--navy)", marginBottom: 7 }}>
              Email Address
            </label>
            <input
              type="email" value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="staff@iiaghana.com.gh"
              required autoComplete="email"
              style={{ width: "100%", padding: "12px 16px",
                border: "1.5px solid var(--border)", borderRadius: 10,
                fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                fontFamily: "inherit", transition: "border-color 0.15s",
                background: "white" }}
              onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
              onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
              color: "var(--navy)", marginBottom: 7 }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                required autoComplete="current-password"
                style={{ width: "100%", padding: "12px 44px 12px 16px",
                  border: "1.5px solid var(--border)", borderRadius: 10,
                  fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                  fontFamily: "inherit", transition: "border-color 0.15s",
                  background: "white" }}
                onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
                onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                style={{ position: "absolute", right: 14, top: "50%",
                  transform: "translateY(-50%)", background: "none", border: "none",
                  cursor: "pointer", color: "var(--text-muted)", padding: 0 }}>
                {showPass ? <EyeOff size={17} strokeWidth={2} /> : <Eye size={17} strokeWidth={2} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading}
            style={{ display: "flex", alignItems: "center", justifyContent: "center",
              gap: 8, width: "100%", padding: "13px 24px", marginTop: 8,
              background: loading ? "var(--green-dark)" : "var(--green)",
              color: "white", border: "none", borderRadius: 10,
              fontSize: "0.9375rem", fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "inherit", transition: "background 0.15s",
              opacity: loading ? 0.8 : 1 }}>
            {loading ? (
              <>
                <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)",
                  borderTopColor: "white", borderRadius: "50%",
                  animation: "spin 0.8s linear infinite" }} />
                Signing in...
              </>
            ) : (
              <>
                <LogIn size={16} strokeWidth={2.5} />
                Sign In to Dashboard
              </>
            )}
          </button>
        </form>

        <p style={{ color: "var(--text-muted)", fontSize: "0.75rem",
          textAlign: "center", marginTop: 24, lineHeight: 1.6 }}>
          This portal is for authorised IIA Ghana staff only.<br />
          Unauthorised access is strictly prohibited.
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
