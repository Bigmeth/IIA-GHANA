"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Shield, TrendingUp, Users, Award, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { src: "/slides/slide-2.jpg", position: "center center" },
  { src: "/slides/slide-4.jpg", position: "center top" },
  { src: "/slides/slide-1.jpg", position: "center center" },
  { src: "/slides/slide-3.jpg", position: "center center" },
  { src: "/slides/slide-5.jpg", position: "center center" },
];

export default function HeroSection() {
  const [current, setCurrent]   = useState(0);
  const [prev,    setPrev]      = useState<number | null>(null);
  const [animDir, setAnimDir]   = useState<"next" | "prev">("next");
  const timerRef                = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX             = useRef(0);

  const goTo = useCallback((idx: number, dir: "next" | "prev") => {
    setPrev(current);
    setAnimDir(dir);
    setCurrent(idx);
  }, [current]);

  const next = useCallback(() => goTo((current + 1) % slides.length, "next"), [current, goTo]);
  const prev_ = useCallback(() => goTo((current - 1 + slides.length) % slides.length, "prev"), [current, goTo]);

  /* Auto-advance every 6s */
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 6000);
  }, [next]);

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startTimer]);

  /* Clear prev after transition */
  useEffect(() => {
    const t = setTimeout(() => setPrev(null), 800);
    return () => clearTimeout(t);
  }, [current]);

  /* Touch swipe */
  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd   = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { if (diff > 0) next(); else prev_(); startTimer(); }
  };

  return (
    <section
      style={{ position: "relative", minHeight: "92vh", overflow: "hidden",
        display: "flex", flexDirection: "column", justifyContent: "center" }}
      onMouseEnter={() => { if (timerRef.current) clearInterval(timerRef.current); }}
      onMouseLeave={() => startTimer()}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* ── Slide backgrounds ── */}
      {slides.map((slide, i) => {
        const isActive = i === current;
        const isPrev   = i === prev;
        return (
          <div key={i} style={{
            position: "absolute", inset: 0,
            zIndex: isActive ? 2 : isPrev ? 1 : 0,
            transition: "opacity 0.85s cubic-bezier(0.4,0,0.2,1)",
            opacity: isActive ? 1 : 0,
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.src} alt=""
              style={{
                position: "absolute", inset: 0, width: "100%", height: "100%",
                objectFit: "cover", objectPosition: slide.position,
                transform: isActive ? "scale(1.06)" : "scale(1)",
                transition: "transform 7s cubic-bezier(0.25,0.46,0.45,0.94)",
                willChange: "transform",
              }}
            />
            {/* Dark gradient overlay */}
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(105deg, rgba(13,43,110,0.82) 0%, rgba(13,43,110,0.55) 50%, rgba(0,0,0,0.3) 100%)",
            }} />
          </div>
        );
      })}

      {/* ── Subtle grid pattern ── */}
      <div style={{ position: "absolute", inset: 0, zIndex: 3, opacity: 0.03, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(91,191,62,1) 1px,transparent 1px),linear-gradient(90deg,rgba(91,191,62,1) 1px,transparent 1px)",
        backgroundSize: "72px 72px" }} />

      {/* ── Green accent glow ── */}
      <div style={{ position: "absolute", top: -80, right: -80, width: 500, height: 500, zIndex: 3,
        background: "radial-gradient(circle,rgba(91,191,62,0.1) 0%,transparent 70%)", pointerEvents: "none" }} />

      {/* ── Content ── */}
      <div className="container" style={{ position: "relative", zIndex: 4,
        paddingTop: 72, paddingBottom: 110 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}
          className="lg-grid-hero">

          {/* LEFT */}
          <div style={{ maxWidth: 560 }}>
            <div className="anim-fade-up d-0" style={{ marginBottom: 24 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(91,191,62,0.12)", border: "1px solid rgba(91,191,62,0.3)",
                borderRadius: 100, padding: "5px 14px 5px 10px" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--green)",
                  flexShrink: 0, boxShadow: "0 0 0 3px rgba(91,191,62,0.25)" }} />
                <span style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.02em" }}>
                  Celebrating 25 Years of Excellence · Est. 2001
                </span>
              </div>
            </div>

            <div className="anim-fade-up d-1">
              <h1 className="display-xl" style={{ color: "white", marginBottom: 20 }}>
                Elevating Internal Audit{" "}
                <span className="shimmer">Excellence</span>{" "}
                in Ghana
              </h1>
            </div>

            <p className="anim-fade-up d-2" style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.0625rem",
              lineHeight: 1.78, marginBottom: 36, maxWidth: 480 }}>
              The Institute of Internal Auditors Ghana is dedicated to the development and
              expansion of the practice of internal auditing — advancing standards,
              certifications, and professional excellence across Ghana.
            </p>

            <div className="anim-fade-up d-3" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48 }}>
              <Link href="/membership" className="btn btn-lg btn-green">
                Become a Member <ArrowRight size={17} strokeWidth={2.5} />
              </Link>
              <Link href="/about" className="btn btn-lg btn-ghost">
                About IIA Ghana
              </Link>
            </div>

            <div className="anim-fade-up d-4" style={{ display: "flex", flexWrap: "wrap", gap: 24,
              paddingTop: 28, borderTop: "1px solid rgba(91,191,62,0.15)" }}>
              {[
                { icon: Shield,     text: "IIA Global Affiliate" },
                { icon: Award,      text: "CIA Certified Programs" },
                { icon: Users,      text: "Growing Membership" },
                { icon: TrendingUp, text: "25th Anniversary 2026" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Icon size={15} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0 }} />
                  <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.8125rem", fontWeight: 500 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — stats card */}
          <div className="hidden lg:block anim-fade-up d-2">
            <div style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(16px)",
              border: "1px solid rgba(91,191,62,0.2)", borderRadius: 20, padding: 28,
              maxWidth: 400, marginLeft: "auto" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid rgba(91,191,62,0.12)" }}>
                <div>
                  <div style={{ color: "white", fontSize: "0.875rem", fontWeight: 600 }}>IIA Ghana Overview</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem" }}>25th Anniversary Year · 2026</div>
                </div>
                <span className="badge badge-green">Active</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                {[
                  { label: "Member Institutes Globally", value: "170+ Countries", pct: 90, badge: "IIA Global" },
                  { label: "Global Members",             value: "265,000+",       pct: 85, badge: "Growing"   },
                  { label: "CIA Certifications Awarded", value: "220,000+",       pct: 80, badge: "Worldwide" },
                ].map(({ label, value, pct, badge }) => (
                  <div key={label} style={{ background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(91,191,62,0.12)", borderRadius: 12, padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between",
                      alignItems: "flex-start", marginBottom: 10 }}>
                      <div>
                        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem", marginBottom: 3 }}>{label}</div>
                        <div style={{ color: "white", fontWeight: 700, fontSize: "1.125rem", letterSpacing: "-0.02em" }}>{value}</div>
                      </div>
                      <span style={{ fontSize: "0.6875rem", fontWeight: 700, padding: "3px 8px",
                        borderRadius: 100, background: "rgba(91,191,62,0.18)", color: "var(--green-mid)" }}>{badge}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/membership" className="btn btn-md btn-green"
                style={{ width: "100%", justifyContent: "center" }}>
                Join IIA Ghana <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Prev / Next arrows (desktop only) ── */}
      {[
        { dir: "prev" as const, Icon: ChevronLeft,  onClick: () => { prev_(); startTimer(); }, side: { left: 20 } },
        { dir: "next" as const, Icon: ChevronRight, onClick: () => { next();  startTimer(); }, side: { right: 20 } },
      ].map(({ Icon, onClick, side }) => (
        <button key={JSON.stringify(side)} onClick={onClick}
          className="hidden lg:flex"
          style={{
            position: "absolute", top: "50%", transform: "translateY(-50%)",
            zIndex: 5, ...side,
            width: 44, height: 44, borderRadius: "50%",
            background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.2)",
            alignItems: "center", justifyContent: "center",
            cursor: "pointer", transition: "background 0.2s",
            color: "white",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(91,191,62,0.4)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.1)"; }}
        >
          <Icon size={20} strokeWidth={2} />
        </button>
      ))}

      {/* ── Dot indicators ── */}
      <div style={{
        position: "absolute", bottom: 90, left: "50%", transform: "translateX(-50%)",
        zIndex: 5, display: "flex", gap: 8, alignItems: "center",
      }}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => { goTo(i, i > current ? "next" : "prev"); startTimer(); }}
            style={{
              width: i === current ? 28 : 8,
              height: 8, borderRadius: 4,
              background: i === current ? "var(--green)" : "rgba(255,255,255,0.35)",
              border: "none", cursor: "pointer", padding: 0,
              transition: "width 0.4s cubic-bezier(0.4,0,0.2,1), background 0.3s",
            }}
          />
        ))}
      </div>

      {/* ── Green wave ── */}
      <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, lineHeight: 0, zIndex: 5 }}>
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: 80 }}>
          <path d="M0 80H1440V40C1100 80 800 80 500 50C300 28 150 15 0 40Z" fill="white" />
          <path d="M0 50C150 25 300 12 500 40C800 70 1100 70 1440 30V45C1100 85 800 85 500 55C300 35 150 22 0 55Z"
            fill="var(--green)" opacity="0.9" />
        </svg>
      </div>
    </section>
  );
}
