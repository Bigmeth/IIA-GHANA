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
    <section className="py-24 bg-[var(--off-white)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Visual panel ── */}
          <div className="relative">
            <div className="relative bg-[var(--navy)] rounded-3xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
              {/* Dot pattern */}
              <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage: "radial-gradient(circle, #00c97c 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              {/* Gradient wash */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--navy)] via-[var(--navy-mid)] to-[var(--navy-light)]" />

              {/* Decorative ring */}
              <div className="absolute top-6 right-6 w-28 h-28 border-2 border-[var(--emerald)]/20 rounded-full" />
              <div className="absolute top-10 right-10 w-16 h-16 border border-[var(--emerald)]/15 rounded-full" />

              {/* Bottom overlay card */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="glass-card rounded-2xl p-5 border border-white/10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 bg-[var(--emerald)] rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-black text-xs">IIA</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">IIA Ghana</div>
                      <div className="text-[var(--emerald-bright)] text-xs">Est. 1992 · Accra, Ghana</div>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed">
                    Advancing internal auditing through standards, education, and community.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badge — top right */}
            <div className="absolute -top-5 -right-5 bg-[var(--gold)] rounded-2xl px-5 py-4 shadow-xl">
              <div className="text-[var(--navy)] font-black text-2xl leading-none">30+</div>
              <div className="text-[var(--navy)]/75 text-xs font-semibold mt-0.5">Years of Excellence</div>
            </div>

            {/* Floating badge — bottom left */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-4 py-3.5 shadow-xl border border-[var(--gray-light)]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-[var(--emerald)]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle size={16} className="text-[var(--emerald)]" />
                </div>
                <div>
                  <div className="text-[var(--navy)] font-bold text-sm">IIA Global Affiliate</div>
                  <div className="text-[var(--text-muted)] text-xs">Fully accredited member</div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Text side ── */}
          <div className="space-y-6">
            <div>
              <span className="section-label">About IIA Ghana</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[var(--navy)] leading-tight mt-1">
                Championing Internal Audit{" "}
                <span className="gradient-text">Professionalism</span>
              </h2>
            </div>

            <p className="text-[var(--text-muted)] text-base leading-[1.8]">
              The Institute of Internal Auditors Ghana (IIA Ghana) is a non-profit professional
              organisation registered under the laws of the Republic of Ghana, dedicated to the
              development and expansion of internal auditing as a profession.
            </p>

            <p className="text-[var(--text-muted)] text-base leading-[1.8]">
              As a full affiliate of IIA Global, we set the standards for internal audit
              practice in Ghana, provide world-class training, and certify professionals
              who protect and add value to their organisations.
            </p>

            <div className="space-y-3 pt-1">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-[var(--emerald)] mt-1 flex-shrink-0" />
                  <span className="text-[var(--navy)] text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 bg-[var(--navy)] hover:bg-[var(--navy-light)] text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition-all"
              >
                Learn More About Us
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
