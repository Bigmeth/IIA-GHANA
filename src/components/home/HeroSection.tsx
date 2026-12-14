"use client";
import { ArrowRight, Play, Shield, Award, Users } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative hero-bg min-h-[88vh] flex items-center overflow-hidden">

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Soft glow blobs */}
      <div className="absolute top-20 right-10 w-80 h-80 bg-emerald-500/8 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-56 h-56 bg-blue-600/8 rounded-full blur-3xl animate-float delay-300 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* ── Left: Text ── */}
          <div className="space-y-7 max-w-xl">

            {/* Badge */}
            <div className="animate-fade-in inline-flex items-center gap-2.5 bg-white/8 border border-white/15 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-[var(--emerald-bright)] rounded-full animate-pulse-ring flex-shrink-0" />
              <span className="text-[var(--emerald-bright)] text-xs font-semibold tracking-wide">
                Ghana&apos;s Premier Internal Audit Body
              </span>
            </div>

            {/* Headline */}
            <div className="animate-fade-in-up delay-100">
              <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.15] tracking-tight">
                Elevating{" "}
                <span className="shimmer-text">Internal Audit</span>
                <br />
                Excellence in{" "}
                <span className="text-[var(--emerald-bright)]">Ghana</span>
              </h1>
            </div>

            {/* Sub-text */}
            <p className="animate-fade-in-up delay-200 text-white/60 text-base leading-[1.8] max-w-md">
              The Institute of Internal Auditors Ghana advances the profession through
              world-class standards, certifications, and continuous learning — empowering
              auditors to protect and add value to their organisations.
            </p>

            {/* Buttons */}
            <div className="animate-fade-in-up delay-300 flex flex-wrap gap-4 pt-1">
              <Link href="/membership" className="btn-primary">
                Become a Member
                <ArrowRight size={16} />
              </Link>
              <button className="btn-outline">
                <div className="w-7 h-7 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Play size={12} className="ml-0.5 text-white" />
                </div>
                Watch Overview
              </button>
            </div>

            {/* Trust badges */}
            <div className="animate-fade-in-up delay-400 flex flex-wrap gap-6 pt-2">
              {[
                { icon: Shield, label: "IIA Global Affiliate" },
                { icon: Award,  label: "CIA Certified Programs" },
                { icon: Users,  label: "2,500+ Members" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-white/45 text-sm">
                  <Icon size={14} className="text-[var(--emerald)] flex-shrink-0" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Stats card ── */}
          <div className="hidden lg:block animate-fade-in-up delay-200">
            <div className="animated-border p-7 max-w-[360px] ml-auto">

              {/* Card header */}
              <div className="flex items-center gap-3 mb-7 pb-5 border-b border-white/10">
                <div className="w-10 h-10 bg-gradient-to-br from-[var(--emerald)] to-[var(--emerald-bright)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">IIA Ghana</div>
                  <div className="text-white/45 text-xs">Member Dashboard</div>
                </div>
                <div className="ml-auto flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[var(--emerald-bright)] rounded-full animate-pulse" />
                  <span className="text-[var(--emerald-bright)] text-xs">Live</span>
                </div>
              </div>

              {/* Stats rows */}
              <div className="space-y-3 mb-6">
                {[
                  { label: "Active Members",          value: "2,500+", badge: "+12% this year",  badgeColor: "text-emerald-400 bg-emerald-400/10" },
                  { label: "Certified Professionals", value: "840+",   badge: "+8% this year",   badgeColor: "text-emerald-400 bg-emerald-400/10" },
                  { label: "Training Hours",          value: "12,000+",badge: "In 2024",         badgeColor: "text-blue-400 bg-blue-400/10" },
                ].map(({ label, value, badge, badgeColor }) => (
                  <div
                    key={label}
                    className="glass-card rounded-xl px-4 py-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-white/45 text-xs mb-0.5">{label}</div>
                      <div className="text-white font-bold text-lg leading-none">{value}</div>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${badgeColor}`}>
                      {badge}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href="/membership"
                className="flex items-center justify-center gap-2 w-full bg-[var(--emerald)] hover:bg-[var(--emerald-light)] text-white py-3 rounded-xl font-semibold text-sm transition-colors"
              >
                Join Today <ArrowRight size={14} />
              </Link>
            </div>

            {/* Floating chips */}
            <div className="relative mt-0">
              <div className="absolute -top-16 -right-4 glass-card rounded-2xl px-4 py-3 border border-white/10 w-36 animate-float delay-100">
                <div className="text-[var(--emerald-bright)] font-black text-xl">CIA</div>
                <div className="text-white/60 text-xs">Certification</div>
                <div className="text-[var(--gold)] text-xs font-medium mt-0.5">Globally Recognised</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom wave into white */}
      <div className="absolute bottom-0 left-0 right-0 leading-none">
        <svg viewBox="0 0 1440 56" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 56L1440 56L1440 28C1200 56 960 56 720 28C480 0 240 0 0 28Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
