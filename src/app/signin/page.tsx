"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { LogIn, Eye, EyeOff, ArrowRight, UserPlus, AlertCircle, CheckCircle } from "lucide-react";
import IIALogo from "@/components/IIALogo";

export default function SignInPage() {
  const router = useRouter();
  const [mode,     setMode]     = useState<"signin" | "signup">("signin");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [confirmPw,setConfirmPw]= useState("");
  const [firstName,setFirstName]= useState("");
  const [lastName, setLastName] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");
  const [success,  setSuccess]  = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (mode === "signup") {
      // Validation
      if (!firstName.trim() || !lastName.trim()) {
        setError("Please enter your first and last name.");
        setLoading(false);
        return;
      }
      if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        setLoading(false);
        return;
      }
      if (password !== confirmPw) {
        setError("Passwords do not match.");
        setLoading(false);
        return;
      }

      const { error: signUpError } = await supabase.auth.signUp({
        email:    email.trim().toLowerCase(),
        password,
        options: {
          data: {
            first_name: firstName.trim(),
            last_name:  lastName.trim(),
            role:       "member",
          }
        }
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      setSuccess("Account created! You can now sign in.");
      setMode("signin");
      setPassword("");
      setConfirmPw("");
      setLoading(false);
      return;
    }

    // Sign in
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email:    email.trim().toLowerCase(),
      password,
    });

    if (signInError) {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
      return;
    }

    if (data.session) {
      setTimeout(() => router.replace("/portal"), 500);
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
      <div style={{ background: "white", borderRadius: 24, padding: "48px 44px",
        width: "100%", maxWidth: 460, position: "relative",
        boxShadow: "0 24px 80px rgba(0,0,0,0.3)" }}>

        {/* Logo */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
          <IIALogo variant="dark" size="md" />
        </div>

        {/* Mode toggle */}
        <div style={{ display: "flex", background: "#F1F5F9", borderRadius: 12,
          padding: 4, marginBottom: 28 }}>
          {[
            { id: "signin", label: "Sign In",   icon: LogIn     },
            { id: "signup", label: "Create Account", icon: UserPlus },
          ].map(({ id, label, icon: Icon }) => (
            <button key={id} type="button"
              onClick={() => { setMode(id as any); setError(""); setSuccess(""); }}
              style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
                gap: 7, padding: "10px 16px", borderRadius: 9, border: "none",
                cursor: "pointer", fontFamily: "inherit", fontSize: "0.875rem",
                fontWeight: mode === id ? 700 : 500, transition: "all 0.2s",
                background: mode === id ? "white" : "transparent",
                color: mode === id ? "var(--navy)" : "var(--text-muted)",
                boxShadow: mode === id ? "0 2px 8px rgba(0,0,0,0.08)" : "none" }}>
              <Icon size={15} strokeWidth={2} /> {label}
            </button>
          ))}
        </div>

        <h1 style={{ fontWeight: 800, fontSize: "1.375rem", color: "var(--navy)",
          letterSpacing: "-0.025em", marginBottom: 6, textAlign: "center" }}>
          {mode === "signin" ? "Welcome Back" : "Create Your Account"}
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem",
          textAlign: "center", marginBottom: 28 }}>
          {mode === "signin"
            ? "Sign in to access your IIA Ghana member portal"
            : "Create an account to apply for membership and track your application"}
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

        {/* Success */}
        {success && (
          <div style={{ display: "flex", alignItems: "center", gap: 10,
            padding: "12px 16px", background: "#F0FDF4",
            border: "1px solid #BBF7D0", borderRadius: 10, marginBottom: 20 }}>
            <CheckCircle size={16} strokeWidth={2} style={{ color: "#16A34A", flexShrink: 0 }} />
            <span style={{ color: "#15803D", fontSize: "0.875rem" }}>{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>

          {/* Sign up extra fields */}
          {mode === "signup" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                  color: "var(--navy)", marginBottom: 6 }}>First Name *</label>
                <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)}
                  placeholder="Kwame" required
                  style={{ width: "100%", padding: "11px 14px", border: "1.5px solid var(--border)",
                    borderRadius: 10, fontSize: "0.875rem", outline: "none",
                    color: "var(--navy)", fontFamily: "inherit", background: "white" }}
                  onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
                  onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                  color: "var(--navy)", marginBottom: 6 }}>Last Name *</label>
                <input type="text" value={lastName} onChange={e => setLastName(e.target.value)}
                  placeholder="Asante" required
                  style={{ width: "100%", padding: "11px 14px", border: "1.5px solid var(--border)",
                    borderRadius: 10, fontSize: "0.875rem", outline: "none",
                    color: "var(--navy)", fontFamily: "inherit", background: "white" }}
                  onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
                  onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
              color: "var(--navy)", marginBottom: 6 }}>Email Address *</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com" required autoComplete="email"
              style={{ width: "100%", padding: "11px 14px", border: "1.5px solid var(--border)",
                borderRadius: 10, fontSize: "0.875rem", outline: "none",
                color: "var(--navy)", fontFamily: "inherit", background: "white" }}
              onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
              onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
            />
          </div>

          {/* Password */}
          <div>
            <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
              color: "var(--navy)", marginBottom: 6 }}>
              Password * {mode === "signup" && <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>(min. 8 characters)</span>}
            </label>
            <div style={{ position: "relative" }}>
              <input type={showPass ? "text" : "password"} value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password" required autoComplete={mode === "signup" ? "new-password" : "current-password"}
                style={{ width: "100%", padding: "11px 44px 11px 14px",
                  border: "1.5px solid var(--border)", borderRadius: 10,
                  fontSize: "0.875rem", outline: "none", color: "var(--navy)",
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

          {/* Confirm password */}
          {mode === "signup" && (
            <div>
              <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                color: "var(--navy)", marginBottom: 6 }}>Confirm Password *</label>
              <input type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)}
                placeholder="Re-enter your password" required autoComplete="new-password"
                style={{ width: "100%", padding: "11px 14px", border: "1.5px solid var(--border)",
                  borderRadius: 10, fontSize: "0.875rem", outline: "none",
                  color: "var(--navy)", fontFamily: "inherit", background: "white" }}
                onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
                onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
              />
            </div>
          )}

          {/* Submit */}
          <button type="submit" disabled={loading}
            style={{ display: "flex", alignItems: "center", justifyContent: "center",
              gap: 8, width: "100%", padding: "13px 24px", marginTop: 6,
              background: loading ? "var(--green-dark)" : "var(--green)",
              color: "white", border: "none", borderRadius: 10,
              fontSize: "0.9375rem", fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "inherit", opacity: loading ? 0.8 : 1 }}>
            {loading ? (
              <>
                <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)",
                  borderTopColor: "white", borderRadius: "50%",
                  animation: "spin 0.8s linear infinite" }} />
                {mode === "signin" ? "Signing in..." : "Creating account..."}
              </>
            ) : mode === "signin" ? (
              <><LogIn size={16} strokeWidth={2.5} /> Sign In</>
            ) : (
              <><UserPlus size={16} strokeWidth={2.5} /> Create Account</>
            )}
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>
            {mode === "signin" ? "New here?" : "Already have an account?"}
          </span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        {mode === "signin" ? (
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginBottom: 12 }}>
              Don&apos;t have an account yet?
            </p>
            <Link href="/membership" className="btn btn-md btn-outline-green"
              style={{ width: "100%", justifyContent: "center" }}>
              Apply for Membership <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <p style={{ textAlign: "center", color: "var(--text-secondary)", fontSize: "0.875rem" }}>
            After creating your account you can{" "}
            <Link href="/membership/register" style={{ color: "var(--green-dark)", fontWeight: 600 }}>
              apply for membership
            </Link>
            {" "}and track your application.
          </p>
        )}

        <div style={{ textAlign: "center", marginTop: 16 }}>
          <Link href="/" style={{ color: "var(--text-muted)", fontSize: "0.8125rem",
            textDecoration: "none" }}>← Back to website</Link>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
