import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="py-24 bg-[var(--navy)] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--emerald) 1px, transparent 1px), linear-gradient(90deg, var(--emerald) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-[var(--emerald)]/40" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-[var(--emerald)]/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-20 w-48 h-48 border border-[var(--emerald)]/10 rounded-full" />
      <div className="absolute top-1/2 right-20 w-32 h-32 border border-[var(--emerald)]/15 rounded-full translate-x-8 -translate-y-8" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-[var(--emerald)]/15 border border-[var(--emerald)]/30 rounded-full px-5 py-2.5 mb-8">
          <span className="w-2 h-2 bg-[var(--emerald-bright)] rounded-full animate-pulse" />
          <span className="text-[var(--emerald-bright)] text-sm font-medium">Join 2,500+ Professionals</span>
        </div>

        <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
          Ready to Advance Your{" "}
          <span className="shimmer-text">Audit Career?</span>
        </h2>

        <p className="text-white/60 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          Become a member of IIA Ghana today and unlock access to world-class training,
          certifications, standards, and a professional community dedicated to excellence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="/membership"
            className="group flex items-center justify-center gap-2 bg-[var(--emerald)] hover:bg-[var(--emerald-light)] text-white px-8 py-4 rounded-xl font-semibold text-base transition-all hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5"
          >
            Become a Member
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/about"
            className="flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-xl font-medium text-base transition-all hover:bg-white/5"
          >
            <Mail size={18} />
            Contact Us
          </Link>
        </div>

        {/* Newsletter */}
        <div className="glass-card rounded-2xl p-8 border border-white/10 max-w-2xl mx-auto">
          <h3 className="text-white font-bold text-xl mb-2">Stay Informed</h3>
          <p className="text-white/55 text-sm mb-6">
            Get the latest IIA Ghana news, event announcements, and professional insights
            delivered to your inbox.
          </p>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[var(--emerald)]/60 transition-colors"
            />
            <button className="bg-[var(--emerald)] hover:bg-[var(--emerald-light)] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
