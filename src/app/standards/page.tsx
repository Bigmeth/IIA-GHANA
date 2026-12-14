import PageHero from "@/components/PageHero";
import { FileText, ArrowRight, CheckCircle } from "lucide-react";

const standards = [
  {
    code: "GIAS 2024",
    title: "Global Internal Audit Standards",
    desc: "The definitive framework governing the practice of internal auditing worldwide. Adopted by IIA Ghana in 2024.",
    topics: ["Independence & Objectivity", "Proficiency & Due Professional Care", "Quality Assurance", "Managing the Internal Audit Activity", "Planning & Performing Engagements"],
    featured: true,
  },
  {
    code: "IPPF",
    title: "International Professional Practices Framework",
    desc: "The comprehensive framework of authoritative guidance produced by the IIA for internal auditors globally.",
    topics: ["Core Principles", "Code of Ethics", "Standards", "Implementation Guidance"],
    featured: false,
  },
  {
    code: "Code of Ethics",
    title: "IIA Code of Ethics",
    desc: "The principles and rules of conduct that govern the ethical behaviour of internal audit professionals.",
    topics: ["Integrity", "Objectivity", "Confidentiality", "Competency"],
    featured: false,
  },
];

export default function StandardsPage() {
  return (
    <>
      <PageHero
        label="Standards"
        title="Setting the Bar for"
        highlight="Excellence"
        description="Access the Global Internal Audit Standards and frameworks that guide world-class internal audit practice."
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {standards.map((s) => (
            <div
              key={s.code}
              className={`rounded-3xl border-2 p-10 flex flex-col lg:flex-row gap-8 hover-lift transition-all ${s.featured ? "border-[var(--emerald)] bg-[var(--navy)] text-white" : "border-[var(--gray-light)] bg-white"}`}
            >
              <div className="lg:w-64 flex-shrink-0">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${s.featured ? "bg-[var(--emerald)]" : "bg-[var(--emerald)]/10"}`}>
                  <FileText size={24} className={s.featured ? "text-white" : "text-[var(--emerald)]"} />
                </div>
                <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${s.featured ? "text-[var(--emerald-bright)]" : "text-[var(--emerald)]"}`}>{s.code}</div>
                <h3 className={`text-xl font-bold ${s.featured ? "text-white" : "text-[var(--navy)]"}`}>{s.title}</h3>
              </div>
              <div className="flex-1 space-y-5">
                <p className={`leading-relaxed ${s.featured ? "text-white/70" : "text-[var(--text-muted)]"}`}>{s.desc}</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {s.topics.map((t) => (
                    <div key={t} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={14} className={s.featured ? "text-[var(--emerald-bright)]" : "text-[var(--emerald)]"} />
                      <span className={s.featured ? "text-white/80" : "text-[var(--navy)]"}>{t}</span>
                    </div>
                  ))}
                </div>
                <button className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border-2 transition-all ${s.featured ? "bg-[var(--emerald)] text-white border-[var(--emerald)] hover:bg-[var(--emerald-light)]" : "border-[var(--emerald)] text-[var(--emerald)] hover:bg-[var(--emerald)] hover:text-white"}`}>
                  Download PDF <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
