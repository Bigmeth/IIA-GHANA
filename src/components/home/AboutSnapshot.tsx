import { ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";

const highlights = [
  "Full affiliate of IIA Global since 1992",
  "Dedicated to advancing internal audit standards in Ghana",
  "Partnering with public, private, and civil society organisations",
  "Promoting ethics, accountability, and professional excellence",
];

export default function AboutSnapshot() {
  return (
    <section className="py-24 bg-[var(--off-white)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual side */}
          <div className="relative">
            {/* Main visual block */}
            <div className="relative bg-[var(--navy)] rounded-3xl overflow-hidden aspect-[4/3] flex items-end">
              {/* Background pattern */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "radial-gradient(circle at 2px 2px, var(--emerald) 1px, transparent 0)",
                  backgroundSize: "32px 32px",
                }}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--navy)] via-[var(--navy-mid)] to-[var(--navy-light)]" />

              {/* Content overlay */}
              <div className="relative p-10 z-10 w-full">
                <div className="glass-card rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[var(--emerald)] rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-xs">IIA</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">IIA Ghana</div>
                      <div className="text-[var(--emerald-bright)] text-xs">Est. 1992 · Accra, Ghana</div>
                    </div>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Advancing the profession of internal auditing through standards,
                    education, and professional community across Ghana.
                  </p>
                </div>
              </div>

              {/* Decorative circles */}
              <div className="absolute top-8 right-8 w-32 h-32 border-2 border-[var(--emerald)]/20 rounded-full" />
              <div className="absolute top-12 right-12 w-20 h-20 border border-[var(--emerald)]/15 rounded-full" />
              <div className="absolute top-20 right-20 w-8 h-8 bg-[var(--emerald)]/20 rounded-full" />
            </div>

            {/* Floating badge */}
            <div className="absolute -top-6 -right-6 bg-[var(--gold)] rounded-2xl px-5 py-4 shadow-xl shadow-yellow-500/20">
              <div className="text-[var(--navy)] font-bold text-2xl leading-none">30+</div>
              <div className="text-[var(--navy)]/80 text-xs font-medium mt-1">Years of Excellence</div>
            </div>

            {/* Bottom floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl px-5 py-4 shadow-xl border border-[var(--gray-light)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[var(--emerald)]/10 rounded-xl flex items-center justify-center">
                  <CheckCircle size={18} className="text-[var(--emerald)]" />
                </div>
                <div>
                  <div className="text-[var(--navy)] font-bold text-sm">IIA Global Affiliate</div>
                  <div className="text-[var(--text-muted)] text-xs">Fully accredited member</div>
                </div>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="section-divider" />
                <span className="text-[var(--emerald)] text-sm font-semibold uppercase tracking-widest">
                  About IIA Ghana
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-[var(--navy)] leading-tight">
                Championing Internal Audit{" "}
                <span className="gradient-text">Professionalism</span>
              </h2>
            </div>

            <p className="text-[var(--text-muted)] text-lg leading-relaxed">
              The Institute of Internal Auditors Ghana (IIA Ghana) is a non-profit professional
              organisation registered under the laws of the Republic of Ghana, dedicated to the
              development and expansion of internal auditing as a profession.
            </p>

            <p className="text-[var(--text-muted)] leading-relaxed">
              As a full affiliate of IIA Global, we set the standards for internal audit
              practice in Ghana, provide world-class training, and certify professionals
              who protect and add value to their organisations.
            </p>

            <div className="space-y-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-[var(--emerald)] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--navy)] text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 bg-[var(--navy)] hover:bg-[var(--navy-light)] text-white px-7 py-4 rounded-xl font-semibold transition-all hover:shadow-xl hover:shadow-navy-500/20"
            >
              Learn More About Us
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
