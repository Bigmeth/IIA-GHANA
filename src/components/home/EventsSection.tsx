import { Calendar, MapPin, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

const events = [
  {
    type: "Conference",
    title: "IIA Ghana Annual Conference 2025",
    description:
      "The flagship event of the year — bringing together internal audit practitioners, thought leaders, and executives to discuss the future of the profession.",
    date: "September 18–19, 2025",
    time: "8:00 AM – 5:00 PM",
    location: "Kempinski Hotel Gold Coast, Accra",
    featured: true,
    tag: "Featured",
    tagColor: "bg-[var(--gold)] text-[var(--navy)]",
  },
  {
    type: "Workshop",
    title: "Risk-Based Internal Auditing",
    description:
      "A hands-on two-day workshop covering risk identification, audit planning, and reporting for risk-based audit engagements.",
    date: "July 10–11, 2025",
    time: "9:00 AM – 4:00 PM",
    location: "IIA Ghana Training Centre, Accra",
    featured: false,
    tag: "CPE Credits",
    tagColor: "bg-[var(--emerald)]/15 text-[var(--emerald)]",
  },
  {
    type: "Seminar",
    title: "Data Analytics in Internal Audit",
    description:
      "Learn to leverage data analytics tools to improve audit efficiency, detect anomalies, and add deeper value to your organisation.",
    date: "August 5, 2025",
    time: "9:00 AM – 1:00 PM",
    location: "Virtual (Zoom)",
    featured: false,
    tag: "Virtual",
    tagColor: "bg-blue-500/15 text-blue-400",
  },
];

export default function EventsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="section-divider" />
              <span className="text-[var(--emerald)] text-sm font-semibold uppercase tracking-widest">
                Upcoming Events
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--navy)] leading-tight">
              Events & <span className="gradient-text">Training</span>
            </h2>
          </div>
          <Link
            href="/learning"
            className="group inline-flex items-center gap-2 text-[var(--emerald)] font-semibold hover:gap-3 transition-all text-sm"
          >
            View All Events <ArrowRight size={16} />
          </Link>
        </div>

        {/* Events grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.title}
              className={`group rounded-3xl overflow-hidden border hover-lift cursor-pointer transition-all ${
                event.featured
                  ? "border-[var(--emerald)]/30 bg-gradient-to-b from-[var(--navy)] to-[var(--navy-mid)] lg:col-span-1"
                  : "border-[var(--gray-light)] bg-white"
              }`}
            >
              {/* Type bar */}
              <div className={`px-6 py-4 flex items-center justify-between ${event.featured ? "border-b border-white/10" : "border-b border-[var(--gray-light)]"}`}>
                <span className={`text-xs font-bold uppercase tracking-widest ${event.featured ? "text-[var(--emerald-bright)]" : "text-[var(--text-muted)]"}`}>
                  {event.type}
                </span>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${event.tagColor}`}>
                  {event.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className={`font-bold text-lg leading-tight ${event.featured ? "text-white" : "text-[var(--navy)]"}`}>
                  {event.title}
                </h3>
                <p className={`text-sm leading-relaxed ${event.featured ? "text-white/60" : "text-[var(--text-muted)]"}`}>
                  {event.description}
                </p>

                <div className="space-y-2.5 pt-2">
                  <div className={`flex items-center gap-2 text-sm ${event.featured ? "text-white/70" : "text-[var(--text-muted)]"}`}>
                    <Calendar size={14} className={event.featured ? "text-[var(--emerald-bright)]" : "text-[var(--emerald)]"} />
                    {event.date}
                  </div>
                  <div className={`flex items-center gap-2 text-sm ${event.featured ? "text-white/70" : "text-[var(--text-muted)]"}`}>
                    <Clock size={14} className={event.featured ? "text-[var(--emerald-bright)]" : "text-[var(--emerald)]"} />
                    {event.time}
                  </div>
                  <div className={`flex items-center gap-2 text-sm ${event.featured ? "text-white/70" : "text-[var(--text-muted)]"}`}>
                    <MapPin size={14} className={event.featured ? "text-[var(--emerald-bright)]" : "text-[var(--emerald)]"} />
                    {event.location}
                  </div>
                </div>

                <button
                  className={`w-full mt-2 py-3 rounded-xl font-semibold text-sm transition-all ${
                    event.featured
                      ? "bg-[var(--emerald)] hover:bg-[var(--emerald-light)] text-white"
                      : "border border-[var(--emerald)]/30 text-[var(--emerald)] hover:bg-[var(--emerald)] hover:text-white"
                  }`}
                >
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
