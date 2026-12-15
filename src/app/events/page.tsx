"use client";
import PageHero from "@/components/PageHero";
import Link from "next/link";
import { Calendar, MapPin, Clock, ArrowRight, Users, Award, BookOpen, Mic, CheckCircle, ExternalLink } from "lucide-react";

/* ─────────────────────────────────────────────────────
   ALL EVENTS — verified from IIA Ghana LinkedIn & official sources
───────────────────────────────────────────────────── */

type EventStatus = "upcoming" | "completed";

interface Event {
  id: number;
  type: string;
  status: EventStatus;
  featured: boolean;
  cpe?: number;
  title: string;
  desc: string;
  date: string;
  time?: string;
  location: string;
  theme?: string;
  tags: string[];
}

const events: Event[] = [
  {
    id: 1,
    type: "Annual Conference",
    status: "upcoming",
    featured: true,
    cpe: 16,
    title: "IIA Ghana 2026 Annual National Conference & Awards Night",
    desc: "The flagship annual event of IIA Ghana — bringing together boards, CEOs, Chief Audit Executives, practitioners, thought leaders, and executives to discuss the future of internal auditing in Ghana. The 2026 edition is part of the historic 25th Anniversary celebrations.",
    date: "2026",
    time: "Full Day",
    location: "Alisa Hotel, Accra",
    theme: "Our Legacy, Impact and Future",
    tags: ["Annual Conference", "Awards", "25th Anniversary", "CPE"],
  },
  {
    id: 2,
    type: "Governance Forum",
    status: "completed",
    featured: false,
    title: "25th Anniversary Board/CEO/CAE Governance Forum",
    desc: "IIA Ghana successfully held its 25th Anniversary Board/CEO/CAE Governance Forum, bringing together distinguished speakers and professionals from diverse backgrounds to discuss effective governance, leadership, accountability, and the future of internal auditing.",
    date: "14 October 2026",
    location: "Alisa Hotel, Accra",
    theme: "From Contracts to Legacy: Governing Investments for Sustainable Impact and Long-Term Value Creation",
    tags: ["Governance", "Board", "CEO", "CAE", "25th Anniversary"],
  },
  {
    id: 3,
    type: "Professional Training",
    status: "completed",
    featured: false,
    cpe: 16,
    title: "Auditing Third Party Risk and Cloud Assurance",
    desc: "A 2-day professional training programme covering identification, assessment, and auditing of third-party, outsourcing, vendor management, and cloud-related risks. Equips participants with practical skills to add value in the evolving digital landscape.",
    date: "13–14 August 2026",
    time: "2 Days",
    location: "Sunlodge Hotel, Accra",
    tags: ["Training", "Technology", "Third-Party Risk", "Cloud", "CPE"],
  },
  {
    id: 4,
    type: "Special Event",
    status: "completed",
    featured: false,
    title: "25th Anniversary Interfaith Thanksgiving Service",
    desc: "As part of its 25th anniversary celebrations, IIA Ghana joined the National Chief Imam for worship at the National Mosque, Kanda, Accra, giving thanks for 25 years of advancing internal auditing in Ghana.",
    date: "9 October 2026",
    location: "National Mosque, Kanda, Accra",
    theme: "Our Legacy, Impact and Future",
    tags: ["25th Anniversary", "Special Event"],
  },
  {
    id: 5,
    type: "Leadership Workshop",
    status: "completed",
    featured: false,
    title: "3rd AFIIA Leadership Workshop Forum",
    desc: "IIA Ghana hosted the 3rd African Federation of Institutes of Internal Auditors (AFIIA) Leadership Workshop Forum in Accra. The event brought together leaders from internal audit institutes across Africa.",
    date: "12–14 March 2025",
    location: "Kempinski Hotel, Accra",
    theme: "Enhancing Strategic Growth and Partnership",
    tags: ["AFIIA", "Leadership", "Africa", "Workshop"],
  },
  {
    id: 6,
    type: "Professional Training",
    status: "upcoming",
    featured: false,
    cpe: 16,
    title: "Risk-Based Internal Auditing",
    desc: "Hands-on workshop covering risk identification, risk-based audit planning, execution, and reporting for effective risk-based engagements. Practical case studies from the Ghanaian and African business environment.",
    date: "Contact IIA Ghana for schedule",
    location: "IIA Ghana Training Centre, Accra",
    tags: ["Training", "Risk", "Audit", "CPE"],
  },
  {
    id: 7,
    type: "Professional Training",
    status: "upcoming",
    featured: false,
    cpe: 16,
    title: "Project Audit Mastery — Ensuring Success from Start to Finish",
    desc: "A practical training programme on auditing project management processes. Participants explore key areas of project audit including planning, execution monitoring and post-project review.",
    date: "Contact IIA Ghana for schedule",
    location: "Sunlodge Hotel, Accra",
    tags: ["Training", "Project Management", "Audit", "CPE"],
  },
  {
    id: 8,
    type: "Seminar",
    status: "upcoming",
    featured: false,
    cpe: 8,
    title: "Data Analytics in Internal Audit",
    desc: "Learn to leverage data analytics tools to improve audit efficiency, detect anomalies, and add deeper analytical value to your organisation.",
    date: "Contact IIA Ghana for schedule",
    location: "Virtual / In-person, Accra",
    tags: ["Seminar", "Data Analytics", "Technology", "CPE"],
  },
];

const typeColors: Record<string, { bg: string; color: string }> = {
  "Annual Conference":  { bg: "var(--green-pale)",  color: "var(--green-dark)" },
  "Governance Forum":  { bg: "var(--navy-pale)",   color: "var(--navy)" },
  "Professional Training": { bg: "var(--green-pale)", color: "var(--green-dark)" },
  "Special Event":     { bg: "#FEF3C7",            color: "#92400E" },
  "Leadership Workshop":{ bg: "var(--navy-pale)",  color: "var(--navy)" },
  "Seminar":           { bg: "var(--green-pale)",  color: "var(--green-dark)" },
};

export default function EventsPage() {
  const upcoming  = events.filter(e => e.status === "upcoming");
  const completed = events.filter(e => e.status === "completed");
  const featured  = events.find(e => e.featured);

  return (
    <>
      <PageHero
        label="Events & Training"
        title="Events &"
        highlight="Programmes"
        description="Conferences, training programmes, workshops, and governance forums — stay connected with the IIA Ghana community."
      />

      {/* ── Featured event ── */}
      {featured && (
        <section style={{ background: "white", paddingTop: 80, paddingBottom: 0 }}>
          <div className="container">
            <div className="reveal lg-grid-2col" style={{
              background: "var(--navy)", borderRadius: 24,
              border: "2px solid var(--green)", overflow: "hidden",
              display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "stretch",
            }}>

              {/* Left */}
              <div style={{ padding: "48px 44px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <span style={{ background: "var(--green)", color: "white", fontSize: "0.6875rem",
                    fontWeight: 700, padding: "4px 12px", borderRadius: 100,
                    letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    Featured Event
                  </span>
                  {featured.cpe && (
                    <span style={{ background: "rgba(91,191,62,0.15)", color: "var(--green-mid)",
                      fontSize: "0.6875rem", fontWeight: 700, padding: "4px 12px", borderRadius: 100 }}>
                      {featured.cpe} CPE Credits
                    </span>
                  )}
                </div>
                <div style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600,
                  letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
                  {featured.type}
                </div>
                <h2 style={{ color: "white", fontWeight: 800, fontSize: "1.75rem",
                  letterSpacing: "-0.025em", lineHeight: 1.2, marginBottom: 16 }}>
                  {featured.title}
                </h2>
                {featured.theme && (
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 16,
                    padding: "10px 14px", background: "rgba(91,191,62,0.1)",
                    border: "1px solid rgba(91,191,62,0.2)", borderRadius: 10 }}>
                    <Mic size={14} strokeWidth={2} style={{ color: "var(--green-mid)", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.875rem",
                      fontStyle: "italic" }}>
                      Theme: &ldquo;{featured.theme}&rdquo;
                    </span>
                  </div>
                )}
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9375rem",
                  lineHeight: 1.75, marginBottom: 28 }}>
                  {featured.desc}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
                  {[
                    { icon: Calendar, text: featured.date },
                    ...(featured.time ? [{ icon: Clock, text: featured.time }] : []),
                    { icon: MapPin, text: featured.location },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Icon size={15} strokeWidth={1.75} style={{ color: "var(--green)", flexShrink: 0 }} />
                      <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem" }}>{text}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a href="mailto:info@iiaghana.com.gh?subject=Annual Conference Registration"
                    className="btn btn-md btn-green">
                    Register Now <ArrowRight size={15} />
                  </a>
                  <a href="mailto:info@iiaghana.com.gh?subject=Annual Conference Enquiry"
                    className="btn btn-md btn-ghost">
                    Enquire
                  </a>
                </div>
              </div>

              {/* Right — decorative */}
              <div style={{ background: "linear-gradient(135deg, rgba(91,191,62,0.1) 0%, rgba(13,43,110,0.3) 100%)",
                padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "center",
                borderLeft: "1px solid rgba(91,191,62,0.15)" }}>
                <div style={{ marginBottom: 28 }}>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", fontWeight: 700,
                    letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                    25th Anniversary Theme
                  </div>
                  <div style={{ color: "white", fontWeight: 800, fontSize: "1.5rem",
                    letterSpacing: "-0.02em", lineHeight: 1.3 }}>
                    &ldquo;Our Legacy, Impact and Future&rdquo;
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    "Annual National Conference",
                    "Awards & Gala Night",
                    "Board/CEO/CAE Governance Forum",
                    "Professional Training Programmes",
                    "Interfaith Thanksgiving Service",
                  ].map(item => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <CheckCircle size={15} strokeWidth={2.5} style={{ color: "var(--green)", flexShrink: 0 }} />
                      <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem" }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 28, padding: "16px 20px", background: "rgba(91,191,62,0.1)",
                  border: "1px solid rgba(91,191,62,0.2)", borderRadius: 12 }}>
                  <div style={{ color: "var(--green-mid)", fontWeight: 700, fontSize: "0.875rem",
                    marginBottom: 4 }}>Venue</div>
                  <div style={{ color: "white", fontWeight: 600 }}>Alisa Hotel, Accra</div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", marginTop: 2 }}>
                    North Ridge, Accra, Ghana
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Upcoming events ── */}
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ display: "flex", alignItems: "flex-end",
            justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 40 }}>
            <div>
              <span className="eyebrow">Upcoming</span>
              <h2 className="display-md" style={{ color: "var(--navy)" }}>
                Upcoming <span className="text-gradient-green">Events</span>
              </h2>
            </div>
            <a href="mailto:info@iiaghana.com.gh?subject=Event Registration Enquiry"
              style={{ display: "flex", alignItems: "center", gap: 6,
                color: "var(--green-dark)", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none" }}>
              Register for an Event <ArrowRight size={15} strokeWidth={2.5} />
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
            className="stagger-parent services-grid">
            {upcoming.filter(e => !e.featured).map(e => {
              const tc = typeColors[e.type] || { bg: "var(--green-pale)", color: "var(--green-dark)" };
              return (
                <div key={e.id} className="card reveal tilt-card"
                  style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  {/* Top accent */}
                  <div style={{ height: 4, background: "var(--green)" }} />
                  <div style={{ padding: "24px", flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.08em",
                        textTransform: "uppercase", padding: "3px 10px", borderRadius: 100,
                        background: tc.bg, color: tc.color }}>
                        {e.type}
                      </span>
                      {e.cpe && (
                        <span className="badge badge-green">{e.cpe} CPE</span>
                      )}
                    </div>
                    <h3 style={{ fontWeight: 700, fontSize: "0.9375rem", color: "var(--navy)",
                      lineHeight: 1.4 }}>{e.title}</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem",
                      lineHeight: 1.7, flex: 1 }}>{e.desc}</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                      {[
                        { icon: Calendar, text: e.date },
                        { icon: MapPin,   text: e.location },
                      ].map(({ icon: Icon, text }) => (
                        <div key={text} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                          <Icon size={12} strokeWidth={2} style={{ color: "var(--green-dark)", flexShrink: 0 }} />
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{text}</span>
                        </div>
                      ))}
                    </div>
                    {/* Tags */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {e.tags.slice(0, 3).map(tag => (
                        <span key={tag} style={{ fontSize: "0.6875rem", padding: "2px 8px",
                          background: "var(--green-tint)", color: "var(--green-dark)",
                          borderRadius: 100, fontWeight: 500 }}>{tag}</span>
                      ))}
                    </div>
                    <a href="mailto:info@iiaghana.com.gh?subject=Event Registration"
                      className="btn btn-sm btn-outline-green" style={{ alignSelf: "flex-start" }}>
                      Register <ArrowRight size={13} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Past events ── */}
      <section style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ marginBottom: 40 }}>
            <span className="eyebrow">Past Events</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Recent <span className="text-gradient-green">Highlights</span>
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {completed.map(e => {
              const tc = typeColors[e.type] || { bg: "var(--green-pale)", color: "var(--green-dark)" };
              return (
                <div key={e.id} className="card reveal past-event-grid"
                  style={{ padding: "28px 32px", display: "grid",
                    gridTemplateColumns: "auto 1fr auto", gap: 24, alignItems: "center" }}
                  >
                  {/* Date badge */}
                  <div style={{ width: 72, flexShrink: 0, textAlign: "center" }}>
                    <div style={{ background: "var(--navy)", borderRadius: 12, padding: "12px 10px" }}>
                      <div style={{ color: "var(--green-mid)", fontWeight: 800, fontSize: "1.1rem",
                        lineHeight: 1 }}>
                        {e.date.split(" ")[0]}
                      </div>
                      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.65rem",
                        marginTop: 3, lineHeight: 1.3 }}>
                        {e.date.split(" ").slice(1).join(" ")}
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                      <span style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.08em",
                        textTransform: "uppercase", padding: "2px 8px", borderRadius: 100,
                        background: tc.bg, color: tc.color }}>{e.type}</span>
                      {e.cpe && (
                        <span className="badge badge-green">{e.cpe} CPE</span>
                      )}
                      <span style={{ fontSize: "0.6875rem", padding: "2px 8px",
                        background: "#F0FDF4", color: "#15803D", borderRadius: 100,
                        fontWeight: 600, border: "1px solid #BBF7D0" }}>Completed</span>
                    </div>
                    <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem",
                      marginBottom: 4 }}>{e.title}</h3>
                    {e.theme && (
                      <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem",
                        fontStyle: "italic", marginBottom: 6 }}>
                        Theme: &ldquo;{e.theme}&rdquo;
                      </div>
                    )}
                    <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 5,
                        color: "var(--text-muted)", fontSize: "0.75rem" }}>
                        <MapPin size={11} strokeWidth={2} /> {e.location}
                      </span>
                    </div>
                  </div>

                  {/* Completed checkmark */}
                  <div style={{ flexShrink: 0 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "#F0FDF4",
                      border: "1.5px solid #BBF7D0", display: "flex", alignItems: "center",
                      justifyContent: "center" }}>
                      <CheckCircle size={20} strokeWidth={2.5} style={{ color: "#15803D" }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Global events link ── */}
      <section style={{ background: "white", paddingTop: 72, paddingBottom: 72 }}>
        <div className="container">
          <div className="reveal lg-grid-2col" style={{ background: "var(--navy)", borderRadius: 24,
            padding: "52px 48px", display: "grid",
            gridTemplateColumns: "1fr auto", gap: 32, alignItems: "center" }}
            >
            <div>
              <span className="eyebrow" style={{ color: "var(--green-mid)" }}>IIA Global Events</span>
              <h2 style={{ color: "white", fontWeight: 700, fontSize: "1.5rem",
                letterSpacing: "-0.02em", marginBottom: 12 }}>
                Explore IIA Global Conferences & Events
              </h2>
              <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.75, maxWidth: 540 }}>
                As an IIA Ghana member, you have access to IIA Global conferences, seminars,
                and virtual learning events held across 170 countries worldwide — including
                the annual IIA International Conference.
              </p>
            </div>
            <a href="https://www.theiia.org/en/learning/conferences/"
              target="_blank" rel="noopener noreferrer"
              className="btn btn-lg btn-green" style={{ flexShrink: 0, whiteSpace: "nowrap" }}>
              IIA Global Events <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ── Contact / Register CTA ── */}
      <section style={{ background: "var(--green-tint)", paddingTop: 72, paddingBottom: 72 }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
            <span className="eyebrow">Get Involved</span>
            <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 16 }}>
              Want to Attend or{" "}
              <span className="text-gradient-green">Partner With Us?</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.78, marginBottom: 32 }}>
              For event registrations, sponsorship enquiries, or to suggest a training topic,
              contact the IIA Ghana Secretariat directly.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="mailto:info@iiaghana.com.gh?subject=Event Registration"
                className="btn btn-lg btn-green">
                Register for an Event <ArrowRight size={17} />
              </a>
              <Link href="/about" className="btn btn-lg btn-navy">
                Contact Secretariat
              </Link>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginTop: 20 }}>
              📞 +233 302 684 879 &nbsp;·&nbsp; ✉️ info@iiaghana.com.gh
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
