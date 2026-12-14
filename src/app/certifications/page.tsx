import PageHero from "@/components/PageHero";
import { Award, CheckCircle, ArrowRight } from "lucide-react";

const certs = [
  {
    code: "CIA",
    name: "Certified Internal Auditor",
    description:
      "The world's only globally-accepted certification for internal auditors. The CIA designation demonstrates your competency and professionalism in internal auditing.",
    parts: ["Part 1: Essentials of Internal Auditing", "Part 2: Practice of Internal Auditing", "Part 3: Business Knowledge for Internal Auditing"],
    highlight: true,
    badge: "Most Sought After",
  },
  {
    code: "CRMA",
    name: "Certification in Risk Management Assurance",
    description:
      "Validates your ability to provide assurance on risk management processes. Designed for CIA holders ready to specialise in risk assurance.",
    parts: ["Single-part exam", "Builds on CIA foundation", "Focuses on ERM concepts"],
    highlight: false,
    badge: "Specialisation",
  },
  {
    code: "CCSA",
    name: "Certification in Control Self-Assessment",
    description:
      "Demonstrates expertise in control self-assessment practices, tools, and techniques for evaluating business objectives.",
    parts: ["Single-part exam", "CSA methodologies", "Risk & control focus"],
    highlight: false,
    badge: "Specialisation",
  },
  {
    code: "CFSA",
    name: "Certified Financial Services Auditor",
    description:
      "Designed for auditors in banking, insurance, and securities industries. Validates specialised knowledge of financial services regulation and risk.",
    parts: ["Single-part exam", "Banking, Insurance, Securities tracks", "Regulatory knowledge"],
    highlight: false,
    badge: "Specialisation",
  },
];

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        label="Certifications"
        title="Globally Recognised"
        highlight="Credentials"
        description="Earn IIA certifications that prove your expertise and open doors to career advancement across the globe."
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {certs.map((cert) => (
            <div
              key={cert.code}
              className={`rounded-3xl border-2 p-10 flex flex-col lg:flex-row gap-8 transition-all hover-lift ${
                cert.highlight ? "border-[var(--emerald)] bg-[var(--navy)] text-white" : "border-[var(--gray-light)] bg-white"
              }`}
            >
              {/* Left */}
              <div className="lg:w-72 flex-shrink-0 space-y-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${cert.highlight ? "bg-[var(--emerald)]" : "bg-[var(--emerald)]/10"}`}>
                  <Award size={28} className={cert.highlight ? "text-white" : "text-[var(--emerald)]"} />
                </div>
                <div>
                  <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-2 ${cert.highlight ? "bg-[var(--emerald)]/30 text-[var(--emerald-bright)]" : "bg-[var(--emerald)]/10 text-[var(--emerald)]"}`}>
                    {cert.badge}
                  </span>
                  <h2 className={`text-3xl font-black ${cert.highlight ? "text-white" : "text-[var(--navy)]"}`}>{cert.code}</h2>
                  <p className={`font-semibold mt-1 ${cert.highlight ? "text-white/80" : "text-[var(--navy)]"}`}>{cert.name}</p>
                </div>
              </div>
              {/* Right */}
              <div className="flex-1 space-y-5">
                <p className={`leading-relaxed ${cert.highlight ? "text-white/70" : "text-[var(--text-muted)]"}`}>{cert.description}</p>
                <div className="space-y-2">
                  {cert.parts.map((p) => (
                    <div key={p} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={14} className={cert.highlight ? "text-[var(--emerald-bright)]" : "text-[var(--emerald)]"} />
                      <span className={cert.highlight ? "text-white/80" : "text-[var(--navy)]"}>{p}</span>
                    </div>
                  ))}
                </div>
                <button className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all ${cert.highlight ? "bg-[var(--emerald)] text-white hover:bg-[var(--emerald-light)]" : "border-2 border-[var(--emerald)] text-[var(--emerald)] hover:bg-[var(--emerald)] hover:text-white"}`}>
                  Learn More <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
