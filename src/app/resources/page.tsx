import PageHero from "@/components/PageHero";
import { Library, Download, ExternalLink, ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Practice Guides",
    description: "Authoritative guidance on specific aspects of internal auditing practice.",
    items: ["Coordinating Risk Management and Assurance", "Auditing Privacy Risks", "Evaluating Corporate Social Responsibility", "Internal Audit and the Second Line"],
    icon: Library,
    color: "text-[var(--emerald)]",
    bg: "bg-[var(--emerald)]/10",
  },
  {
    title: "Research Papers",
    description: "In-depth studies and reports on trends and developments in internal auditing.",
    items: ["AI and Internal Auditing 2024", "ESG Assurance: A Practical Guide", "Internal Audit Talent Trends Report", "Risk in Focus 2025"],
    icon: Download,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "External Resources",
    description: "Curated links to global internal audit resources and publications.",
    items: ["IIA Global Resource Library", "Internal Auditor Magazine", "COSO Framework", "ISACA Publications"],
    icon: ExternalLink,
    color: "text-[var(--gold)]",
    bg: "bg-[var(--gold)]/10",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        label="Resources"
        title="Your Audit"
        highlight="Toolkit"
        description="Access practice guides, research, templates, and tools to support your internal audit work."
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-8">
          {categories.map(({ title, description, items, icon: Icon, color, bg }) => (
            <div key={title} className="rounded-3xl border-2 border-[var(--gray-light)] p-8 hover-lift transition-all bg-white">
              <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center mb-6`}>
                <Icon size={24} className={color} />
              </div>
              <h3 className="text-xl font-bold text-[var(--navy)] mb-3">{title}</h3>
              <p className="text-[var(--text-muted)] text-sm mb-6 leading-relaxed">{description}</p>
              <ul className="space-y-3 mb-8">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[var(--navy)] border-b border-[var(--gray-light)] pb-3 last:border-0">
                    <span className={`w-1.5 h-1.5 rounded-full ${color.replace("text-", "bg-")}`} />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="inline-flex items-center gap-2 text-[var(--emerald)] font-semibold text-sm hover:gap-3 transition-all">
                Browse All <ArrowRight size={15} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
