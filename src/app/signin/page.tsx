"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { LogIn, Eye, EyeOff, ArrowRight, UserPlus, AlertCircle, CheckCircle, Shield, Award, Users, TrendingUp } from "lucide-react";
import IIALogo from "@/components/IIALogo";

export default function SignInPage() {
  const router = useRouter();
  const [mode,      setMode]      = useState<"signin" | "signup" | "forgot">("signin");
  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [phone,     setPhone]     = useState("");
  const [showPass,  setShowPass]  = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");
  const [success,   setSuccess]   = useState("");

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
    setError(""); setSuccess(""); setLoading(true);

    if (mode === "signup") {
      if (!firstName.trim() || !lastName.trim()) {
        setError("Please enter your first and last name.");
        setLoading(false); return;
      }
      if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        setLoading(false); return;
      }
      if (password !== confirmPw) {
        setError("Passwords do not match.");
        setLoading(false); return;
      }
      const { error: signUpError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(), password,
        options: { data: { first_name: firstName.trim(), last_name: lastName.trim(), phone: phone.trim(), role: "member" } }
      });
      if (signUpError) { setError(signUpError.message); setLoading(false); return; }

      // Send welcome email
      await fetch("/api/welcome", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName:  lastName.trim(),
          email:     email.trim().toLowerCase(),
          phone:     phone.trim(),
        }),
      });

      setSuccess("Account created successfully! You can now sign in.");
      setMode("signin"); setPassword(""); setConfirmPw(""); setLoading(false); return;
    }

    if (mode === "forgot") {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        { redirectTo: `${window.location.origin}/reset-password` }
      );
      if (resetError) { setError(resetError.message); setLoading(false); return; }
      setSuccess("Password reset link sent! Check your email inbox.");
      setLoading(false); return;
    }

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(), password,
    });
    if (signInError) { setError("Invalid email or password. Please try again."); setLoading(false); return; }
    if (data.session) { setTimeout(() => router.replace("/portal"), 500); }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "white" }}>

      {/* ── Left panel — branding ── */}
      <div className="hidden lg:flex" style={{
        width: "45%", background: "var(--navy)", flexDirection: "column",
        justifyContent: "space-between", padding: "48px 52px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Background pattern */}
        <div style={{ position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "radial-gradient(circle,rgba(91,191,62,1) 1px,transparent 1px)",
          backgroundSize: "32px 32px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -100, right: -100, width: 400, height: 400,
          background: "radial-gradient(circle,rgba(91,191,62,0.12) 0%,transparent 70%)",
          pointerEvents: "none" }} />

        {/* Top — logo */}
        <div style={{ position: "relative" }}>
          <IIALogo variant="light" size="md" />
        </div>

        {/* Middle — headline */}
        <div style={{ position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.25)",
            borderRadius: 100, padding: "5px 14px", marginBottom: 24 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--green)",
              flexShrink: 0, boxShadow: "0 0 0 3px rgba(91,191,62,0.25)" }} />
            <span style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600 }}>
              Member Portal
            </span>
          </div>
          <h1 style={{ color: "white", fontWeight: 800, fontSize: "2.25rem",
            letterSpacing: "-0.03em", lineHeight: 1.2, marginBottom: 16 }}>
            Your IIA Ghana<br />
            <span style={{ background: "linear-gradient(135deg,var(--green-mid),var(--green))",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text" }}>Member Portal</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem",
            lineHeight: 1.75, maxWidth: 380, marginBottom: 40 }}>
            Create an account or sign in to apply for membership, track your application status and access exclusive member resources.
          </p>

          {/* Feature list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { icon: Shield,     text: "Track your application status in real time" },
              { icon: Award,      text: "View your membership details and member number" },
              { icon: TrendingUp, text: "Monitor your payment status" },
              { icon: Users,      text: "Access exclusive IIA Ghana member resources" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10,
                  background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={16} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                </div>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem" }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom — stats */}
        <div style={{ position: "relative", display: "flex", gap: 24,
          paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {[
            { value: "2,500+",  label: "Active Members"  },
            { value: "25",      label: "Years of Excellence" },
            { value: "CIA®",    label: "Global Certification" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div style={{ color: "var(--green-mid)", fontWeight: 800,
                fontSize: "1.25rem", letterSpacing: "-0.02em" }}>{value}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem",
                marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right panel — form ── */}
      <div style={{ flex: 1, display: "flex", alignItems: "center",
        justifyContent: "center", padding: "clamp(24px, 5vw, 40px) clamp(16px, 5vw, 24px)",
        background: "#F8FAFC", overflowY: "auto" }}>
        <div style={{ width: "100%", maxWidth: 440 }}>

          {/* Mobile logo */}
          <div className="lg:hidden" style={{ display: "flex", justifyContent: "center",
            marginBottom: 32 }}>
            <IIALogo variant="dark" size="md" />
          </div>

          {/* Mode toggle */}
          {mode !== "forgot" && (
          <div style={{ display: "flex", background: "white", borderRadius: 14,
            padding: 4, marginBottom: 32, border: "1px solid #E2E8F0",
            boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
            {[
              { id: "signin", label: "Sign In",        icon: LogIn     },
              { id: "signup", label: "Create Account", icon: UserPlus  },
            ].map(({ id, label, icon: Icon }) => (
              <button key={id} type="button"
                onClick={() => { setMode(id as any); setError(""); setSuccess(""); }}
                style={{ flex: 1, display: "flex", alignItems: "center",
                  justifyContent: "center", gap: 8, padding: "11px 16px",
                  borderRadius: 10, border: "none", cursor: "pointer",
                  fontFamily: "inherit", fontSize: "0.875rem",
                  fontWeight: mode === id ? 700 : 500, transition: "all 0.2s",
                  background: mode === id ? "var(--navy)" : "transparent",
                  color: mode === id ? "white" : "var(--text-muted)",
                  boxShadow: mode === id ? "0 2px 8px rgba(13,43,110,0.2)" : "none" }}>
                <Icon size={15} strokeWidth={2} />
                {label}
              </button>
            ))}
          </div>
          )}

          {/* Heading */}
          <div style={{ marginBottom: 28 }}>
            <h2 style={{ fontWeight: 800, fontSize: "1.625rem", color: "var(--navy)",
              letterSpacing: "-0.025em", marginBottom: 6 }}>
              {mode === "signin" ? "Welcome back" : mode === "signup" ? "Get started today" : "Reset your password"}
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
              {mode === "signin"
                ? "Sign in to access your IIA Ghana member portal"
                : mode === "signup"
                ? "Create your free account to apply and track your membership"
                : "Enter your email and we'll send you a reset link"}
            </p>
          </div>

          {/* Alerts */}
          {error && (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10,
              padding: "12px 16px", background: "#FEF2F2",
              border: "1px solid #FECACA", borderRadius: 10, marginBottom: 20 }}>
              <AlertCircle size={16} strokeWidth={2} style={{ color: "#DC2626", flexShrink: 0, marginTop: 1 }} />
              <span style={{ color: "#991B1B", fontSize: "0.875rem", lineHeight: 1.5 }}>{error}</span>
            </div>
          )}
          {success && (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10,
              padding: "12px 16px", background: "#F0FDF4",
              border: "1px solid #BBF7D0", borderRadius: 10, marginBottom: 20 }}>
              <CheckCircle size={16} strokeWidth={2} style={{ color: "#16A34A", flexShrink: 0, marginTop: 1 }} />
              <span style={{ color: "#15803D", fontSize: "0.875rem", lineHeight: 1.5 }}>{success}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {mode === "signup" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                    color: "var(--navy)", marginBottom: 7 }}>First Name *</label>
                  <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)}
                    placeholder="Kwame" required style={inputStyle}
                    onFocus={handleFocus} onBlur={handleBlur} />
                </div>
                <div>
                  <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                    color: "var(--navy)", marginBottom: 7 }}>Last Name *</label>
                  <input type="text" value={lastName} onChange={e => setLastName(e.target.value)}
                    placeholder="Asante" required style={inputStyle}
                    onFocus={handleFocus} onBlur={handleBlur} />
                </div>
              </div>
            )}

            {mode === "signup" && (
              <div>
                <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                  color: "var(--navy)", marginBottom: 7 }}>Phone Number *</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                  placeholder="+233 ..." required style={inputStyle}
                  onFocus={handleFocus} onBlur={handleBlur} />
              </div>
            )}

            <div>
              <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                color: "var(--navy)", marginBottom: 7 }}>Email Address *</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com" required autoComplete="email"
                style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
            </div>

            {mode !== "forgot" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: 7 }}>
                <label style={{ fontWeight: 600, fontSize: "0.8125rem", color: "var(--navy)" }}>
                  Password *
                </label>
                {mode === "signup" && (
                  <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Min. 8 characters</span>
                )}
              </div>
              <div style={{ position: "relative" }}>
                <input type={showPass ? "text" : "password"} value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password" required
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  style={{ ...inputStyle, paddingRight: 44 }}
                  onFocus={handleFocus} onBlur={handleBlur} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: "absolute", right: 14, top: "50%",
                    transform: "translateY(-50%)", background: "none", border: "none",
                    cursor: "pointer", color: "var(--text-muted)", padding: 0 }}>
                  {showPass ? <EyeOff size={17} strokeWidth={2} /> : <Eye size={17} strokeWidth={2} />}
                </button>
              </div>
              {mode === "signin" && (
                <div style={{ textAlign: "right", marginTop: 6 }}>
                  <button type="button"
                    onClick={() => { setMode("forgot"); setError(""); setSuccess(""); }}
                    style={{ color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600,
                      background: "none", border: "none", cursor: "pointer",
                      fontFamily: "inherit", textDecoration: "underline" }}>
                    Forgot password?
                  </button>
                </div>
              )}
            </div>
            )}

            {mode === "signup" && (
              <div>
                <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
                  color: "var(--navy)", marginBottom: 7 }}>Confirm Password *</label>
                <input type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)}
                  placeholder="Re-enter your password" required autoComplete="new-password"
                  style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
              </div>
            )}

            <button type="submit" disabled={loading}
              style={{ display: "flex", alignItems: "center", justifyContent: "center",
                gap: 8, width: "100%", padding: "14px 24px", marginTop: 4,
                background: loading ? "var(--green-dark)" : "var(--green)",
                color: "white", border: "none", borderRadius: 10,
                fontSize: "0.9375rem", fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "inherit", transition: "background 0.15s",
                boxShadow: loading ? "none" : "0 4px 16px rgba(91,191,62,0.35)",
                opacity: loading ? 0.8 : 1 }}>
              {loading ? (
                <>
                  <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)",
                    borderTopColor: "white", borderRadius: "50%",
                    animation: "spin 0.8s linear infinite" }} />
                  {mode === "signin" ? "Signing in..." : mode === "signup" ? "Creating account..." : "Sending link..."}
                </>
              ) : mode === "signin" ? (
                <><LogIn size={16} strokeWidth={2.5} /> Sign In to Portal</>
              ) : mode === "signup" ? (
                <><UserPlus size={16} strokeWidth={2.5} /> Create My Account</>
              ) : (
                <><ArrowRight size={16} strokeWidth={2.5} /> Send Reset Link</>
              )}
            </button>
          </form>

          {/* Bottom links */}
          <div style={{ marginTop: 24, textAlign: "center" }}>
            {mode === "forgot" ? (
              <button type="button" onClick={() => { setMode("signin"); setError(""); setSuccess(""); }}
                style={{ color: "var(--green-dark)", fontWeight: 700, background: "none",
                  border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "0.875rem" }}>
                ← Back to Sign In
              </button>
            ) : mode === "signin" ? (
              <div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginBottom: 12 }}>
                  Not yet a member of IIA Ghana?
                </p>
                <Link href="/membership" className="btn btn-md btn-outline-green"
                  style={{ width: "100%", justifyContent: "center" }}>
                  Apply for Membership <ArrowRight size={15} />
                </Link>
              </div>
            ) : (
              <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.65 }}>
                Already have an account?{" "}
                <button type="button" onClick={() => setMode("signin")}
                  style={{ color: "var(--green-dark)", fontWeight: 700, background: "none",
                    border: "none", cursor: "pointer", fontFamily: "inherit",
                    fontSize: "0.875rem" }}>
                  Sign in here
                </button>
              </p>
            )}
          </div>

          <div style={{ textAlign: "center", marginTop: 20 }}>
            <Link href="/" style={{ color: "var(--text-muted)", fontSize: "0.8125rem",
              textDecoration: "none" }}>← Back to IIA Ghana website</Link>
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
