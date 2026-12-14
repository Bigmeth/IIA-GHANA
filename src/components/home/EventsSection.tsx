"use client";
import { Calendar, MapPin, ArrowRight, Clock, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const events = [
  {
    type: "Annual Conference",
    title: "IIA Ghana Annual Conference 2025",
    desc: "The flagship event — bringing together practitioners, thought leaders, and executives to discuss the future of internal auditing.",
    date: "September 18–19, 2025",
    time: "8:00 AM – 5:00 PM",
    location: "Kempinski Hotel Gold Coast, Accra",
    cpe: 16,
    featured: true,
  },
  {
    type: "Workshop",
    title: "Risk-Based Internal Auditing",
    desc: "Two-day hands-on workshop covering risk identification, audit planning, and reporting for risk-based engagements.",
    date: "July 10–11, 2025",
    time: "9:00 AM – 4:00 PM",
    location: "IIA Ghana Training Centre",
    cpe: 16,
    featured: false,
  },
  {
    type: "Seminar",
    title: "Data Analytics in Internal Audit",
    desc: "Learn to leverage analytics tools to improve efficiency, detect anomalies, and add deeper value.",
    date: "August 5, 2025",
    time: "9:00 AM – 1:00 PM",
    location: "Virtual (Zoom)",
    cpe: 4,
    featured: false,
  },
];

export default function EventsSection() {
  return (
    <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
          <div>
            <span className="eyebrow">Events & Training</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Upcoming <span className="text-gradient-green">Events</span>
            </h2>
          </div>
          <Link href="/learning" style={{
            display: "flex", alignItems: "center", gap: 6,
            color: "var(--emerald-mid)", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none",
          }}>
            View All Events <ArrowRight size={15} strokeWidth={2.5} />
          </Link>
        </div>

        {/* Featured + side cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20 }}
          className="events-grid">

          {/* Featured card */}
          <div style={{
            background: "var(--navy)", borderRadius: 20,
            padding: 36, display: "flex", flexDirection: "column", gap: 20,
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{
                fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                color: "var(--emerald-light)",
              }}>{events[0].type}</span>
              <span className="badge badge-gold">{events[0].cpe} CPE Credits</span>
            </div>

            <div>
              <h3 className="heading-lg" style={{ color: "white", marginBottom: 10 }}>{events[0].title}</h3>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem", lineHeight: 1.7 }}>{events[0].desc}</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { icon: Calendar, text: events[0].date },
                { icon: Clock,    text: events[0].time },
                { icon: MapPin,   text: events[0].location },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <Icon size={14} strokeWidth={1.75} style={{ color: "var(--emerald-light)", flexShrink: 0 }} />
                  <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8125rem" }}>{text}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "auto" }}>
              <button className="btn btn-md btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Register Now <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Side cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {events.slice(1).map((ev) => (
              <div key={ev.title} className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)" }}>
                    {ev.type}
                  </span>
                  <span className="badge badge-green">{ev.cpe} CPE</span>
                </div>
                <h4 className="heading-sm" style={{ color: "var(--navy)" }}>{ev.title}</h4>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.65 }}>{ev.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  {[
                    { icon: Calendar, text: ev.date },
                    { icon: MapPin,   text: ev.location },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <Icon size={12} strokeWidth={2} style={{ color: "var(--emerald-mid)", flexShrink: 0 }} />
                      <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>{text}</span>
                    </div>
                  ))}
                </div>
                <button className="btn btn-sm btn-outline-green" style={{ alignSelf: "flex-start" }}>
                  Register <ArrowUpRight size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

