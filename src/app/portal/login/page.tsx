"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { LogIn, Eye, EyeOff, AlertCircle, ArrowRight } from "lucide-react";
import IIALogo from "@/components/IIALogo";
import Link from "next/link";

export default function PortalLoginPage() {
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
        setTimeout(() => { router.replace("/portal"); }, 500);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--navy)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "40px 24px", position: "relative", overflow: "hidden" }}>

      <div style={{ position: "absolute", inset: 0, opacity: 0.03,
        backgroundImage: "radial-gradient(circle,rgba(91,191,62,1) 1px,transparent 1px)",
        backgroundSize: "36px 36px", pointerEvents: "none" }} />

      <div style={{ background: "white", borderRadius: 24, padding: "clamp(24px, 5vw, 48px) clamp(20px, 5vw, 44px)",
        width: "100%", maxWidth: 440, position: "relative",
        boxShadow: "0 24px 80px rgba(0,0,0,0.3)" }}>

        <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
          <IIALogo variant="dark" size="md" />
        </div>

        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)",
          letterSpacing: "-0.025em", marginBottom: 6, textAlign: "center" }}>
          Member Sign In
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem",
          textAlign: "center", marginBottom: 32 }}>
          Sign in to access your IIA Ghana member portal
        </p>

        {error && (
          <div style={{ display: "flex", alignItems: "center", gap: 10,
            padding: "12px 16px", background: "#FEF2F2",
            border: "1px solid #FECACA", borderRadius: 10, marginBottom: 20 }}>
            <AlertCircle size={16} strokeWidth={2} style={{ color: "#DC2626", flexShrink: 0 }} />
            <span style={{ color: "#991B1B", fontSize: "0.875rem" }}>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
              color: "var(--navy)", marginBottom: 7 }}>Email Address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com" required autoComplete="email"
              style={{ width: "100%", padding: "12px 16px",
                border: "1.5px solid var(--border)", borderRadius: 10,
                fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                fontFamily: "inherit", background: "white" }}
              onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
              onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
              color: "var(--navy)", marginBottom: 7 }}>Password</label>
            <div style={{ position: "relative" }}>
              <input type={showPass ? "text" : "password"} value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password" required autoComplete="current-password"
                style={{ width: "100%", padding: "12px 44px 12px 16px",
                  border: "1.5px solid var(--border)", borderRadius: 10,
                  fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                  fontFamily: "inherit", background: "white" }}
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
              fontFamily: "inherit", opacity: loading ? 0.8 : 1 }}>
            {loading ? (
              <>
                <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)",
                  borderTopColor: "white", borderRadius: "50%",
                  animation: "spin 0.8s linear infinite" }} />
                Signing in...
              </>
            ) : (
              <><LogIn size={16} strokeWidth={2.5} /> Sign In</>
            )}
          </button>
        </form>

        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0" }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>or</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        <div style={{ textAlign: "center" }}>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginBottom: 12 }}>
            Not yet a member?
          </p>
          <Link href="/membership" className="btn btn-md btn-outline-green"
            style={{ width: "100%", justifyContent: "center" }}>
            Apply for Membership <ArrowRight size={15} />
          </Link>
        </div>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <Link href="/" style={{ color: "var(--text-muted)", fontSize: "0.8125rem",
            textDecoration: "none" }}>← Back to website</Link>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
