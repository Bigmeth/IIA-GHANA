import PageHero from "@/components/PageHero";
import { BookOpen, Calendar, Clock, MapPin, ArrowRight } from "lucide-react";

const programmes = [
  { category: "Workshop", title: "Risk-Based Internal Auditing", date: "July 10–11, 2025", duration: "2 Days", location: "Accra", cpe: 16, featured: true },
  { category: "Seminar", title: "Data Analytics in Internal Audit", date: "August 5, 2025", duration: "Half Day", location: "Virtual", cpe: 4, featured: false },
  { category: "Course", title: "CIA Part 1 Prep Course", date: "July 21 – Aug 1, 2025", duration: "2 Weeks", location: "Accra", cpe: 20, featured: false },
  { category: "Workshop", title: "Fraud Awareness & Detection", date: "September 3, 2025", duration: "1 Day", location: "Accra", cpe: 8, featured: false },
  { category: "Seminar", title: "IT Audit Fundamentals", date: "September 15, 2025", duration: "1 Day", location: "Virtual", cpe: 8, featured: false },
  { category: "Conference", title: "Annual Conference 2025", date: "September 18–19, 2025", duration: "2 Days", location: "Accra", cpe: 16, featured: false },
];

export default function LearningPage() {
  return (
    <>
      <PageHero
        label="Learning & CPE"
        title="Grow Your"
        highlight="Expertise"
        description="From CIA exam preparation to specialised workshops — IIA Ghana offers learning opportunities for every career stage."
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programmes.map((p) => (
              <div key={p.title} className={`rounded-3xl border-2 overflow-hidden hover-lift transition-all ${p.featured ? "border-[var(--emerald)] bg-[var(--navy)]" : "border-[var(--gray-light)] bg-white"}`}>
                <div className={`px-6 py-4 border-b flex items-center justify-between ${p.featured ? "border-white/10" : "border-[var(--gray-light)]"}`}>
                  <div className="flex items-center gap-2">
                    <BookOpen size={15} className={p.featured ? "text-[var(--emerald-bright)]" : "text-[var(--emerald)]"} />
                    <span className={`text-xs font-bold uppercase tracking-widest ${p.featured ? "text-[var(--emerald-bright)]" : "text-[var(--text-muted)]"}`}>{p.category}</span>
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${p.featured ? "bg-[var(--emerald)]/30 text-[var(--emerald-bright)]" : "bg-[var(--emerald)]/10 text-[var(--emerald)]"}`}>{p.cpe} CPE</span>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className={`font-bold text-lg leading-tight ${p.featured ? "text-white" : "text-[var(--navy)]"}`}>{p.title}</h3>
                  <div className="space-y-2">
                    {[
                      { icon: Calendar, text: p.date },
                      { icon: Clock, text: p.duration },
                      { icon: MapPin, text: p.location },
                    ].map(({ icon: Icon, text }) => (
                      <div key={text} className={`flex items-center gap-2 text-sm ${p.featured ? "text-white/60" : "text-[var(--text-muted)]"}`}>
                        <Icon size={13} className={p.featured ? "text-[var(--emerald-bright)]" : "text-[var(--emerald)]"} />
                        {text}
                      </div>
                    ))}
                  </div>
                  <button className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${p.featured ? "bg-[var(--emerald)] text-white hover:bg-[var(--emerald-light)]" : "border-2 border-[var(--emerald)] text-[var(--emerald)] hover:bg-[var(--emerald)] hover:text-white"}`}>
                    Register <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
