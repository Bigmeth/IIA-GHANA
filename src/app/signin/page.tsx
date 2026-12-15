"use client";
import Link from "next/link";
import { LogIn, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useState } from "react";
import IIALogo from "@/components/IIALogo";

export default function SignInPage() {
  const [showPass, setShowPass] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "var(--navy)", display: "flex", alignItems: "center",
      justifyContent: "center", padding: "40px 24px", position: "relative", overflow: "hidden" }}>

      {/* Background */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.03,
        backgroundImage: "linear-gradient(rgba(91,191,62,1) 1px,transparent 1px),linear-gradient(90deg,rgba(91,191,62,1) 1px,transparent 1px)",
        backgroundSize: "72px 72px", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500,
        background: "radial-gradient(circle,rgba(91,191,62,0.1) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -100, left: -100, width: 400, height: 400,
        background: "radial-gradient(circle,rgba(26,95,168,0.12) 0%,transparent 70%)", pointerEvents: "none" }} />

      {/* Card */}
      <div className="signin-card" style={{ background: "white", borderRadius: 24, padding: "48px 44px", width: "100%",
        maxWidth: 460, position: "relative", boxShadow: "0 24px 80px rgba(0,0,0,0.3)" }}>

        {/* Logo */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
          <IIALogo variant="dark" size="md" />
        </div>

        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)",
          letterSpacing: "-0.025em", marginBottom: 6, textAlign: "center" }}>
          Member Sign In
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", textAlign: "center", marginBottom: 32 }}>
          Sign in to access your IIA Ghana member portal
        </p>

        {/* Form */}
        <form style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ display: "block", fontWeight: 600, fontSize: "0.8125rem",
              color: "var(--navy)", marginBottom: 7 }}>
              Email Address
            </label>
            <input type="email" placeholder="you@example.com"
              style={{ width: "100%", padding: "12px 16px", border: "1.5px solid var(--border)",
                borderRadius: 10, fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                transition: "border-color 0.15s" }}
              onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
              onBlur={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
            />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
              <label style={{ fontWeight: 600, fontSize: "0.8125rem", color: "var(--navy)" }}>
                Password
              </label>
              <a href="#" style={{ fontSize: "0.8125rem", color: "var(--green-dark)", textDecoration: "none" }}>
                Forgot password?
              </a>
            </div>
            <div style={{ position: "relative" }}>
              <input type={showPass ? "text" : "password"} placeholder="Enter your password"
                style={{ width: "100%", padding: "12px 44px 12px 16px", border: "1.5px solid var(--border)",
                  borderRadius: 10, fontSize: "0.9rem", outline: "none", color: "var(--navy)",
                  transition: "border-color 0.15s" }}
                onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
                onBlur={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                  background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 0 }}>
                {showPass ? <EyeOff size={17} strokeWidth={2} /> : <Eye size={17} strokeWidth={2} />}
              </button>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" id="remember"
              style={{ width: 16, height: 16, accentColor: "var(--green)", cursor: "pointer" }} />
            <label htmlFor="remember" style={{ fontSize: "0.875rem", color: "var(--text-secondary)", cursor: "pointer" }}>
              Remember me
            </label>
          </div>

          <button type="submit" className="btn btn-md btn-green" style={{ width: "100%", justifyContent: "center", marginTop: 4 }}>
            <LogIn size={16} strokeWidth={2.5} /> Sign In
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0" }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>or</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        {/* Register CTA */}
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginBottom: 12 }}>
            Not a member yet?
          </p>
          <Link href="/membership" className="btn btn-md btn-outline-green" style={{ width: "100%", justifyContent: "center" }}>
            Join IIA Ghana <ArrowRight size={15} />
          </Link>
        </div>

        {/* Back link */}
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <Link href="/" style={{ color: "var(--text-muted)", fontSize: "0.8125rem", textDecoration: "none" }}>
            ← Back to website
          </Link>
        </div>
      </div>
    </div>
  );
}
