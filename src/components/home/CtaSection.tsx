"use client";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { showToast } from "@/components/GlobalFeatures";
import { useRef, FormEvent } from "react";

export default function CtaSection() {
  const emailRef = useRef<HTMLInputElement>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const email = emailRef.current?.value.trim();
    if (!email || !email.includes("@")) {
      showToast("Please enter a valid email address.", "info");
      return;
    }
    if (emailRef.current) emailRef.current.value = "";
    showToast("You're subscribed! Welcome to IIA Ghana updates.", "success");
  };

  return (
    <section style={{ background: "var(--green-tint)", paddingTop: 96, paddingBottom: 96, position: "relative", overflow: "hidden" }}>
      {/* slide-5 as subtle background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/slides/slide-1.jpg" alt=""
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(242,250,240,0.92)" }} />
      </div>
      {/* Dot grid */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, opacity: 0.04,
        backgroundImage: "radial-gradient(circle,rgba(91,191,62,1) 1px,transparent 1px)",
        backgroundSize: "36px 36px", pointerEvents: "none" }} />
      {/* Green glow top */}
      <div style={{ position: "absolute", top: "-100px", left: "50%", transform: "translateX(-50%)",
        width: 600, height: 400,
        background: "radial-gradient(ellipse,rgba(91,191,62,0.12) 0%,transparent 70%)",
        pointerEvents: "none" }} />
      {/* Green wave bottom */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: 56 }}>
          <path d="M0 56H1440V30C1100 56 800 56 500 36C300 22 150 14 0 36Z" fill="rgba(91,191,62,0.08)" />
        </svg>
      </div>

      <div className="container" style={{ position: "relative", zIndex: 2, maxWidth: 760, textAlign: "center" }}>

        {/* Badge */}
        <div className="reveal scale" style={{ display: "inline-flex", alignItems: "center", gap: 8,
          background: "var(--green-pale)", border: "1px solid var(--green)",
          borderRadius: 100, padding: "6px 16px 6px 10px", marginBottom: 28 }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--green)", flexShrink: 0 }} />
          <span style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600 }}>Join 2,500+ Professionals</span>
        </div>

        <h2 className="display-lg reveal" style={{ color: "var(--navy)", marginBottom: 18 }}>
          Ready to Advance Your{" "}
          <span className="shimmer">Audit Career?</span>
        </h2>

        <p className="reveal" style={{ color: "var(--text-secondary)", fontSize: "1.0625rem",
          lineHeight: 1.78, maxWidth: 520, margin: "0 auto 40px" }}>
          Become a member of IIA Ghana today and unlock world-class training,
          certifications, standards, and a professional community dedicated to excellence.
        </p>

        <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginBottom: 56 }}>
          <Link href="/membership" className="btn btn-lg btn-green">
            Become a Member <ArrowRight size={17} strokeWidth={2.5} />
          </Link>
          <Link href="/about" className="btn btn-lg btn-navy">
            <Mail size={16} strokeWidth={2} /> Contact Us
          </Link>
        </div>

        {/* Newsletter */}
        <div className="reveal" style={{ background: "white", border: "1px solid var(--border)", borderRadius: 18, padding: "32px 36px", textAlign: "left", boxShadow: "0 4px 20px rgba(13,43,110,0.07)" }}>
          <h3 style={{ color: "white", fontWeight: 700, fontSize: "1rem", marginBottom: 6 }}>Stay Informed</h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.65, marginBottom: 20 }}>
            Get the latest IIA Ghana news, event announcements, and professional insights in your inbox.
          </p>
          <form onSubmit={handleSubscribe} style={{ display: "flex", gap: 10 }}>
            <input
              ref={emailRef}
              type="email"
              placeholder="Enter your email address"
              className="input-field"
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-md btn-green" style={{ flexShrink: 0 }}>
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

