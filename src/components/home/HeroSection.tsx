"use client";
import { ArrowRight, Play, Shield, Award, Users } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen hero-bg flex items-center overflow-hidden">
      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--emerald) 1px, transparent 1px), linear-gradient(90deg, var(--emerald) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float delay-300" />
      <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-[var(--gold)]/5 rounded-full blur-2xl animate-float delay-500" />

      {/* Geometric shapes */}
      <div className="absolute top-20 right-20 w-32 h-32 border border-[var(--emerald)]/20 rounded-2xl rotate-12 animate-float delay-200" />
      <div className="absolute bottom-32 right-32 w-20 h-20 border border-[var(--gold)]/20 rounded-xl rotate-45 animate-float delay-400" />
      <div className="absolute top-40 left-20 w-16 h-16 bg-[var(--emerald)]/10 rounded-xl -rotate-12 animate-float delay-100" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[var(--emerald)]/15 border border-[var(--emerald)]/30 rounded-full px-4 py-2 animate-fade-in">
              <span className="w-2 h-2 bg-[var(--emerald-bright)] rounded-full animate-pulse-ring" />
              <span className="text-[var(--emerald-bright)] text-sm font-medium">
                Ghana&apos;s Premier Internal Audit Body
              </span>
            </div>

            {/* Headline */}
            <div className="animate-fade-in-up delay-100">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                Elevating{" "}
                <span className="shimmer-text">Internal Audit</span>
                <br />
                Excellence in{" "}
                <span className="text-[var(--emerald-bright)]">Ghana</span>
              </h1>
            </div>

            <p className="text-lg text-white/65 leading-relaxed max-w-lg animate-fade-in-up delay-200">
              The Institute of Internal Auditors Ghana advances the profession through
              world-class standards, certifications, and continuous learning — empowering
              auditors to protect and add value to their organisations.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
              <Link
                href="/membership"
                className="group flex items-center gap-2 bg-[var(--emerald)] hover:bg-[var(--emerald-light)] text-white px-7 py-4 rounded-xl font-semibold text-base transition-all hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5"
              >
                Become a Member
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="group flex items-center gap-3 border border-white/20 hover:border-white/40 text-white px-7 py-4 rounded-xl font-medium text-base transition-all hover:bg-white/5">
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-[var(--emerald)]/30 transition-colors">
                  <Play size={14} className="ml-0.5" />
                </div>
                Watch Overview
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 pt-2 animate-fade-in-up delay-400">
              {[
                { icon: Shield, label: "IIA Global Affiliate" },
                { icon: Award, label: "CIA Certified Programs" },
                { icon: Users, label: "2,500+ Members" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-white/50 text-sm">
                  <Icon size={15} className="text-[var(--emerald)]" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative hidden lg:flex items-center justify-center animate-slide-right delay-200">
            {/* Main card */}
            <div className="animated-border p-8 w-full max-w-sm">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[var(--emerald)] to-[var(--emerald-bright)] rounded-xl flex items-center justify-center">
                    <Shield size={22} className="text-white" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">IIA Ghana</div>
                    <div className="text-white/50 text-xs">Member Portal</div>
                  </div>
                </div>

                {[
                  { label: "Active Members", value: "2,500+", change: "+12% this year" },
                  { label: "Certified Professionals", value: "840+", change: "+8% this year" },
                  { label: "Training Hours Delivered", value: "12,000+", change: "In 2024" },
                ].map(({ label, value, change }) => (
                  <div key={label} className="glass-card rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <div className="text-white/50 text-xs mb-1">{label}</div>
                      <div className="text-white font-bold text-xl">{value}</div>
                    </div>
                    <div className="text-[var(--emerald-bright)] text-xs font-medium bg-[var(--emerald)]/15 px-2.5 py-1 rounded-full">
                      {change}
                    </div>
                  </div>
                ))}

                <Link
                  href="/membership"
                  className="flex items-center justify-center gap-2 w-full bg-[var(--emerald)] hover:bg-[var(--emerald-light)] text-white py-3 rounded-xl font-semibold text-sm transition-colors"
                >
                  Join Today <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Floating mini cards */}
            <div className="absolute -top-8 -right-8 glass-card rounded-2xl p-4 w-40 animate-float delay-100 border border-white/10">
              <div className="text-[var(--emerald-bright)] font-bold text-2xl">CIA</div>
              <div className="text-white/60 text-xs mt-1">Certification</div>
              <div className="text-[var(--gold)] text-xs font-medium mt-1">Globally Recognised</div>
            </div>

            <div className="absolute -bottom-8 -left-8 glass-card rounded-2xl p-4 w-44 animate-float delay-300 border border-white/10">
              <div className="text-white font-bold text-sm">Next Event</div>
              <div className="text-[var(--emerald-bright)] text-xs mt-1">Annual Conference 2025</div>
              <div className="text-white/50 text-xs mt-1">Accra, Ghana</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 40L60 36.7C120 33 240 27 360 30C480 33 600 47 720 50C840 53 960 47 1080 40C1200 33 1320 27 1380 23.3L1440 20V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0V40Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
