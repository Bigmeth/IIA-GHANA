"use client";
import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Calendar, MapPin, Clock, ArrowRight, CheckCircle, ExternalLink, Mail, Phone, Mic } from "lucide-react";

/*
  ALL EVENTS VERIFIED FROM OFFICIAL IIA GHANA SOURCES ONLY.
  Sources: IIA Ghana LinkedIn, AFIIA official report (theiia.org)
  No unconfirmed or invented events are listed here.
  The Annual Conference 2026 is marked completed — it already took place in October 2026.
*/

type EventStatus = "completed";

interface Event {
  id: number;
  type: string;
  status: EventStatus;
  cpe?: number;
  title: string;
  desc: string;
  date: string;
  location: string;
  theme?: string;
  tags: string[];
}

const events: Event[] = [
  {
    id: 1,
    type: "Annual Conference",
    status: "completed",
    cpe: 16,
    title: "IIA Ghana 2026 Annual National Conference & Awards Night",
    desc: "The flagship annual event of IIA Ghana — bringing together boards, CEOs, Chief Audit Executives, practitioners, thought leaders, and executives to discuss the future of internal auditing in Ghana. The 2026 edition was held as part of the historic 25th Anniversary celebrations.",
    date: "October 2026",
    location: "Alisa Hotel, North Ridge, Accra",
    theme: "Our Legacy, Impact and Future",
    tags: ["Annual Conference", "Awards", "25th Anniversary", "CPE"],
  },
  {
    id: 2,
    type: "Governance Forum",
    status: "completed",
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
    cpe: 16,
    title: "Auditing Third Party Risk and Cloud Assurance",
    desc: "A 2-day professional training programme covering identification, assessment, and auditing of third-party, outsourcing, vendor management, and cloud-related risks. Successfully organised by IIA Ghana at Sunlodge Hotel, Accra.",
    date: "13–14 August 2026",
    location: "Sunlodge Hotel, Accra",
    tags: ["Training", "Technology", "Third-Party Risk", "Cloud", "CPE"],
  },
  {
    id: 4,
    type: "Special Event",
    status: "completed",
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
    title: "3rd AFIIA Leadership Workshop Forum",
    desc: "IIA Ghana hosted the 3rd African Federation of Institutes of Internal Auditors (AFIIA) Leadership Workshop Forum in Accra, bringing together leaders from internal audit institutes across Africa.",
    date: "12–14 March 2025",
    location: "Kempinski Hotel, Accra",
    theme: "Enhancing Strategic Growth and Partnership",
    tags: ["AFIIA", "Leadership", "Africa", "Workshop"],
  },
];

const typeColors: Record<string, { bg: string; color: string }> = {
  "Annual Conference":   { bg: "var(--green-pale)",  color: "var(--green-dark)" },
  "Governance Forum":   { bg: "var(--navy-pale)",    color: "var(--navy)"       },
  "Professional Training": { bg: "var(--green-pale)", color: "var(--green-dark)" },
  "Special Event":      { bg: "#FEF3C7",             color: "#92400E"           },
  "Leadership Workshop":{ bg: "var(--navy-pale)",    color: "var(--navy)"       },
};

/* Format a stored date as e.g. "13 Aug 2026" */
function fmtDate(d: string | null): string {
  if (!d) return "Date TBA";
  return new Date(d).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric" });
}

export default function EventsPage() {
  const [dbEvents, setDbEvents] = useState<any[]>([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    supabase.from("events").select("*")
      .order("event_date", { ascending: false })
      .then(({ data }) => { setDbEvents(data || []); setLoading(false); });
  }, []);

  const upcoming = dbEvents.filter(e => e.status === "upcoming");

  // Completed events from the database join the verified past highlights
  const pastDb = dbEvents
    .filter(e => e.status === "completed")
    .map(e => ({
      id:        e.id,
      type:      e.event_type || "Event",
      status:    "completed" as const,
      cpe:       e.cpe_credits || undefined,
      title:     e.title,
      desc:      e.description || "",
      theme:     undefined,
      date:      fmtDate(e.event_date) + (e.end_date ? ` – ${fmtDate(e.end_date)}` : ""),
      location:  e.location || "—",
      tags:      [],
    }));
  const allPast = [...pastDb, ...events];

  return (
    <>
      <PageHero
        label="Events & Training"
        title="Events &"
        highlight="Programmes"
        description="Conferences, training programmes, workshops, and governance forums — stay connected with the IIA Ghana community."
      />

      {/* ── 25th Anniversary highlight ── */}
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
                  25th Anniversary
                </span>
                <span style={{ background: "rgba(91,191,62,0.15)", color: "var(--green-mid)",
                  fontSize: "0.6875rem", fontWeight: 700, padding: "4px 12px", borderRadius: 100 }}>
                  Completed
                </span>
              </div>
              <div style={{ color: "var(--green-mid)", fontSize: "0.75rem", fontWeight: 600,
                letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
                Annual Conference & Awards Night
              </div>
              <h2 style={{ color: "white", fontWeight: 800, fontSize: "1.75rem",
                letterSpacing: "-0.025em", lineHeight: 1.2, marginBottom: 16 }}>
                IIA Ghana 2026 Annual National Conference & Awards Night
              </h2>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 16,
                padding: "10px 14px", background: "rgba(91,191,62,0.1)",
                border: "1px solid rgba(91,191,62,0.2)", borderRadius: 10 }}>
                <Mic size={14} strokeWidth={2} style={{ color: "var(--green-mid)", flexShrink: 0, marginTop: 2 }} />
                <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.875rem", fontStyle: "italic" }}>
                  Theme: &ldquo;Our Legacy, Impact and Future&rdquo;
                </span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9375rem",
                lineHeight: 1.75, marginBottom: 28 }}>
                The flagship annual event of IIA Ghana, held as part of the historic 25th
                Anniversary celebrations. It brought together boards, CEOs, Chief Audit
                Executives, practitioners, and thought leaders to discuss the future of
                internal auditing in Ghana.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {[
                  { icon: Calendar, text: "October 2026" },
                  { icon: MapPin,   text: "Alisa Hotel, North Ridge, Accra" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Icon size={15} strokeWidth={1.75} style={{ color: "var(--green)", flexShrink: 0 }} />
                    <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem" }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}
            <div style={{ background: "linear-gradient(135deg, rgba(91,191,62,0.1) 0%, rgba(13,43,110,0.3) 100%)",
              padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "center",
              borderLeft: "1px solid rgba(91,191,62,0.15)" }}>
              <div style={{ marginBottom: 28 }}>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", fontWeight: 700,
                  letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                  25th Anniversary Highlights
                </div>
                <div style={{ color: "white", fontWeight: 800, fontSize: "1.25rem",
                  letterSpacing: "-0.02em", lineHeight: 1.3 }}>
                  &ldquo;Our Legacy, Impact and Future&rdquo;
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                {[
                  "Annual National Conference & Awards Night",
                  "Board/CEO/CAE Governance Forum — 14 October 2026",
                  "Professional Training: Third Party Risk & Cloud Assurance",
                  "Interfaith Thanksgiving Service — National Mosque",
                  "VRA Courtesy Visit by Governing Council",
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <CheckCircle size={15} strokeWidth={2.5} style={{ color: "var(--green)", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem" }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ padding: "16px 20px", background: "rgba(91,191,62,0.1)",
                border: "1px solid rgba(91,191,62,0.2)", borderRadius: 12 }}>
                <div style={{ color: "var(--green-mid)", fontWeight: 700, fontSize: "0.875rem", marginBottom: 4 }}>Venue</div>
                <div style={{ color: "white", fontWeight: 600 }}>Alisa Hotel, Accra</div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", marginTop: 2 }}>North Ridge, Accra, Ghana</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Upcoming events — contact notice ── */}
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <div className="reveal" style={{ marginBottom: 40 }}>
            <span className="eyebrow">Upcoming</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Upcoming <span className="text-gradient-green">Events</span>
            </h2>
          </div>

          {/* Live upcoming events from the Secretariat */}
          {upcoming.length > 0 && (
            <div className="reveal" style={{
              display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 16, marginBottom: 32 }}>
              {upcoming.map(ev => (
                <div key={ev.id} className="card" style={{ padding: "24px 26px",
                  display: "flex", flexDirection: "column", gap: 10 }}>
                  {ev.image_url ? (
                    <img src={ev.image_url} alt={ev.title}
                      style={{ width: "100%", height: 200, objectFit: "cover",
                        borderRadius: 12, marginBottom: 4 }} />
                  ) : null}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontSize: "0.6875rem", fontWeight: 700,
                      padding: "3px 10px", borderRadius: 100,
                      background: "var(--green-pale)", color: "var(--green-dark)" }}>
                      {ev.event_type || "Event"}
                    </span>
                    {ev.cpe_credits ? (
                      <span className="badge badge-green">{ev.cpe_credits} CPE</span>
                    ) : null}
                  </div>
                  <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem",
                    lineHeight: 1.4 }}>{ev.title}</h3>
                  <span style={{ display: "flex", alignItems: "center", gap: 6,
                    color: "var(--text-muted)", fontSize: "0.8125rem" }}>
                    <Calendar size={13} strokeWidth={2} />
                    {fmtDate(ev.event_date)}{ev.end_date ? ` – ${fmtDate(ev.end_date)}` : ""}
                  </span>
                  {ev.location ? (
                    <span style={{ display: "flex", alignItems: "center", gap: 6,
                      color: "var(--text-muted)", fontSize: "0.8125rem" }}>
                      <MapPin size={13} strokeWidth={2} /> {ev.location}
                    </span>
                  ) : null}
                  {ev.description ? (
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem",
                      lineHeight: 1.7 }}>{ev.description}</p>
                  ) : null}
                  <a href="mailto:info@iiaghana.com.gh?subject=Event%20Registration%20Enquiry"
                    className="btn btn-sm btn-green" style={{ marginTop: "auto", alignSelf: "flex-start" }}>
                    Register Interest <ArrowRight size={12} />
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* Contact notice — shown when no upcoming events are listed */}
          {upcoming.length === 0 && (
          <div className="reveal" style={{
            background: "var(--navy)", borderRadius: 20, padding: "40px 44px",
            border: "1px solid rgba(91,191,62,0.2)",
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14,
                background: "rgba(91,191,62,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Calendar size={22} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
              </div>
              <div>
                <h3 style={{ color: "white", fontWeight: 700, fontSize: "1.125rem", marginBottom: 8 }}>
                  2027 Training Calendar Coming Soon
                </h3>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9375rem", lineHeight: 1.75 }}>
                  IIA Ghana organises professional training programmes, workshops, seminars,
                  CIA exam preparation courses, and governance forums throughout the year.
                  The upcoming events calendar is managed by the IIA Ghana Secretariat.
                  Contact us directly to get details on all upcoming programmes, dates, fees,
                  and how to register.
                </p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 28 }}
              className="services-grid">
              {[
                { icon: Phone, label: "Call Us",    value: "+233 302 684 879",       action: "tel:+233302684879",                                                              actionLabel: "Call Now"    },
                { icon: Mail,  label: "Email Us",   value: "info@iiaghana.com.gh",   action: "mailto:info@iiaghana.com.gh?subject=Upcoming%20Events%20Enquiry",               actionLabel: "Send Email" },
                { icon: MapPin,label: "Visit Us",   value: "Association Building, Civil Servants Housing, 2nd Floor, Accra", action: null, actionLabel: null },
              ].map(({ icon: Icon, label, value, action, actionLabel }) => (
                <div key={label} style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 14, padding: "20px",
                }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10,
                    background: "rgba(91,191,62,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                    <Icon size={17} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6875rem",
                    fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>
                    {label}
                  </div>
                  <div style={{ color: "white", fontWeight: 600, fontSize: "0.875rem",
                    lineHeight: 1.5, marginBottom: action ? 12 : 0 }}>{value}</div>
                  {action && (
                    <a href={action} className="btn btn-sm btn-green" style={{ display: "inline-flex", marginTop: 4 }}>
                      {actionLabel} <ArrowRight size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="mailto:info@iiaghana.com.gh?subject=Upcoming%20Events%20Enquiry&body=Hello%20IIA%20Ghana%2C%0A%0APlease%20send%20me%20details%20on%20upcoming%20events%2C%20training%20programmes%2C%20and%20how%20to%20register.%0A%0AThank%20you."
                className="btn btn-md btn-green">
                <Mail size={15} /> Request Events Calendar
              </a>
              <a href="https://www.theiia.org/en/learning/conferences/"
                target="_blank" rel="noopener noreferrer"
                className="btn btn-md btn-ghost">
                IIA Global Events <ExternalLink size={14} />
              </a>
            </div>
          </div>
          )}
        </div>
      </section>

      {/* ── Past events ── */}
      <section id="past" style={{ background: "var(--green-tint)", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container">
          <div className="reveal" style={{ marginBottom: 40 }}>
            <span className="eyebrow">Past Events</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              Recent <span className="text-gradient-green">Highlights</span>
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {allPast.map(e => {
              const tc = typeColors[e.type] || { bg: "var(--green-pale)", color: "var(--green-dark)" };
              return (
                <div key={e.id} className="card reveal past-event-grid"
                  style={{ padding: "28px 32px", display: "grid",
                    gridTemplateColumns: "auto 1fr auto", gap: 24, alignItems: "center" }}>

                  {/* Date badge */}
                  <div style={{ width: 72, flexShrink: 0, textAlign: "center" }}>
                    <div style={{ background: "var(--navy)", borderRadius: 12, padding: "12px 10px" }}>
                      <div style={{ color: "var(--green-mid)", fontWeight: 800, fontSize: "0.9rem", lineHeight: 1 }}>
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
                      {e.cpe && <span className="badge badge-green">{e.cpe} CPE</span>}
                      <span style={{ fontSize: "0.6875rem", padding: "2px 8px",
                        background: "#F0FDF4", color: "#15803D", borderRadius: 100,
                        fontWeight: 600, border: "1px solid #BBF7D0" }}>Completed</span>
                    </div>
                    <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem", marginBottom: 4 }}>
                      {e.title}
                    </h3>
                    {e.theme && (
                      <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem",
                        fontStyle: "italic", marginBottom: 6 }}>
                        Theme: &ldquo;{e.theme}&rdquo;
                      </div>
                    )}
                    <span style={{ display: "flex", alignItems: "center", gap: 5,
                      color: "var(--text-muted)", fontSize: "0.75rem" }}>
                      <MapPin size={11} strokeWidth={2} /> {e.location}
                    </span>
                  </div>

                  {/* Completed checkmark */}
                  <div style={{ flexShrink: 0 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "#F0FDF4",
                      border: "1.5px solid #BBF7D0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <CheckCircle size={20} strokeWidth={2.5} style={{ color: "#15803D" }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── IIA Global events ── */}
      <section style={{ background: "white", paddingTop: 72, paddingBottom: 72 }}>
        <div className="container">
          <div className="reveal lg-grid-2col" style={{
            background: "var(--navy)", borderRadius: 24, padding: "52px 48px",
            display: "grid", gridTemplateColumns: "1fr auto", gap: 32, alignItems: "center",
          }}>
            <div>
              <span className="eyebrow" style={{ color: "var(--green-mid)" }}>IIA Global Events</span>
              <h2 style={{ color: "white", fontWeight: 700, fontSize: "1.5rem",
                letterSpacing: "-0.02em", marginBottom: 12 }}>
                Explore IIA Global Conferences & Events
              </h2>
              <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.75, maxWidth: 540 }}>
                As an IIA Ghana member, you have access to IIA Global conferences, seminars,
                and virtual learning events held across 170 countries — including the annual
                IIA International Conference.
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

      {/* ── Contact CTA ── */}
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
              <a href="mailto:info@iiaghana.com.gh?subject=Event%20Enquiry"
                className="btn btn-lg btn-green">
                Contact Secretariat <ArrowRight size={17} />
              </a>
              <Link href="/about" className="btn btn-lg btn-navy">
                Our Office Details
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
