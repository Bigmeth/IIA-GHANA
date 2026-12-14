import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="py-24 bg-[var(--navy)] relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-64 bg-[var(--emerald)]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 bg-white/8 border border-white/15 rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 bg-[var(--emerald-bright)] rounded-full animate-pulse flex-shrink-0" />
          <span className="text-[var(--emerald-bright)] text-xs font-semibold">Join 2,500+ Professionals</span>
        </div>

        <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-5">
          Ready to Advance Your{" "}
          <span className="shimmer-text">Audit Career?</span>
        </h2>

        <p className="text-white/55 text-base leading-[1.8] max-w-xl mx-auto mb-10">
          Become a member of IIA Ghana today and unlock access to world-class training,
          certifications, standards, and a professional community dedicated to excellence.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <Link href="/membership" className="btn-primary justify-center">
            Become a Member
            <ArrowRight size={16} />
          </Link>
          <Link href="/about" className="btn-outline justify-center">
            <Mail size={16} />
            Contact Us
          </Link>
        </div>

        {/* Newsletter box */}
        <div className="glass-card rounded-2xl p-8 border border-white/10 text-left">
          <h3 className="text-white font-bold text-lg mb-1.5">Stay Informed</h3>
          <p className="text-white/50 text-sm mb-5 leading-relaxed">
            Get the latest IIA Ghana news, event announcements, and professional insights
            delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/35 text-sm focus:outline-none focus:border-[var(--emerald)]/50 transition-colors"
            />
            <button className="bg-[var(--emerald)] hover:bg-[var(--emerald-light)] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap flex-shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
