"use client";
import Link from "next/link";
import { ArrowRight, Download, Calendar, Clock, Newspaper } from "lucide-react";

const newsletters = [
  {
    edition: "10th Edition",
    label: "10",
    period: "2024",
    cover: "/newsletter-10.png",
    href: "/newsletter-10.pdf",
    featured: true,
  },
  {
    edition: "9th Edition",
    label: "9",
    period: "2024",
    cover: "/newsletter-9.png",
    href: "/newsletter-9.pdf",
    featured: false,
  },
  {
    edition: "8th Edition",
    label: "8",
    period: "2023",
    cover: "/newsletter-8.png",
    href: "/newsletter-8.pdf",
    featured: false,
  },
  {
    edition: "7th Edition",
    label: "7",
    period: "2023",
    cover: "/newsletter-7.png",
    href: "/newsletter-7.pdf",
    featured: false,
  },
];

const articles = [
  {
    cat: "Standards", catBg: "var(--green-pale)", catColor: "var(--green-dark)",
    title: "New Global Internal Audit Standards: What You Need to Know",
    excerpt: "The IIA released the new Global Internal Audit Standards in 2024. A comprehensive guide to what changed and how to prepare.",
    date: "June 2, 2025", read: "5 min",
  },
  {
    cat: "Certifications", catBg: "var(--navy-pale)", catColor: "var(--navy)",
    title: "CIA Exam Update: New Syllabus Effective January 2025",
    excerpt: "The CIA exam has a refreshed syllabus. Candidates should review the new content outlines and update their study plans.",
    date: "May 18, 2025", read: "4 min",
  },
  {
    cat: "Events", catBg: "var(--green-pale)", catColor: "var(--green-dark)",
    title: "Annual Conference 2025 — Registration Now Open",
    excerpt: "Join hundreds of professionals in Accra for two days of keynotes, workshops, and networking. Early-bird rates until July 31.",
    date: "May 5, 2025", read: "3 min",
  },
];

export default function NewsSection() {
  return (
    <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
      <div className="container">

        {/* â”€â”€ Section header â”€â”€ */}
        <div className="reveal" style={{ display: "flex", alignItems: "flex-end",
          justifyContent: "space-between", marginBottom: 52, flexWrap: "wrap", gap: 16 }}>
          <div>
            <span className="eyebrow">IIA Ghana News & Updates</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              News & <span className="text-gradient-green">Newsletters</span>
            </h2>
          </div>
          <Link href="/resources" style={{ display: "flex", alignItems: "center", gap: 6,
            color: "var(--green-dark)", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none" }}>
            View All Resources <ArrowRight size={15} strokeWidth={2.5} />
          </Link>
        </div>

        {/* â”€â”€ Newsletters â”€â”€ */}
        <div className="reveal" style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--navy)",
              display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Newspaper size={15} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
            </div>
            <span style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
              IIA Ghana Newsletter
            </span>
          </div>
        </div>

        {/* Newsletter cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 16, marginBottom: 64, alignItems: "start" }}
          className="stagger-parent newsletter-home-grid">

          {/* Featured — 10th Edition */}
          {newsletters.filter(n => n.featured).map(n => (
            <div key={n.edition} className="reveal" style={{
              background: "var(--navy)", borderRadius: 20, overflow: "hidden",
              border: "2px solid var(--green)", boxShadow: "0 8px 32px rgba(13,43,110,0.15)",
            }}>
              {/* Cover image */}
              <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.cover} alt={`IIA Ghana Newsletter ${n.edition}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
                <div style={{ position: "absolute", inset: 0,
                  background: "linear-gradient(to bottom, transparent 40%, rgba(13,43,110,0.9) 100%)" }} />
                {/* Latest badge */}
                <div style={{ position: "absolute", top: 12, right: 12,
                  background: "var(--green)", borderRadius: 100, padding: "4px 12px",
                  boxShadow: "0 4px 12px rgba(91,191,62,0.4)" }}>
                  <span style={{ color: "white", fontSize: "0.65rem", fontWeight: 800,
                    letterSpacing: "0.06em", textTransform: "uppercase" }}>Latest</span>
                </div>
                {/* Edition label over image */}
                <div style={{ position: "absolute", bottom: 14, left: 16 }}>
                  <div style={{ color: "white", fontWeight: 800, fontSize: "1rem",
                    letterSpacing: "-0.01em", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>
                    {n.edition}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.75rem" }}>{n.period}</div>
                </div>
              </div>
              {/* Card body */}
              <div style={{ padding: "20px 20px 20px" }}>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem",
                  lineHeight: 1.65, marginBottom: 16 }}>
                  The latest IIA Ghana Newsletter — packed with industry insights, member spotlights,
                  CPE updates, and professional development news.
                </p>
                <a href={n.href} download
                  className="btn btn-md btn-green" style={{ width: "100%", justifyContent: "center" }}>
                  <Download size={15} strokeWidth={2} /> Download PDF
                </a>
              </div>
            </div>
          ))}

          {/* Other 3 editions */}
          {newsletters.filter(n => !n.featured).map(n => (
            <div key={n.edition} className="reveal card" style={{ overflow: "hidden", padding: 0 }}>
              {/* Cover image */}
              <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.cover} alt={`IIA Ghana Newsletter ${n.edition}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block",
                    transition: "transform 0.3s ease" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; }} />
                <div style={{ position: "absolute", inset: 0,
                  background: "linear-gradient(to bottom, transparent 50%, rgba(13,43,110,0.7) 100%)" }} />
                <div style={{ position: "absolute", bottom: 10, left: 12 }}>
                  <div style={{ color: "white", fontWeight: 700, fontSize: "0.8125rem",
                    textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}>{n.edition}</div>
                  <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.6875rem" }}>{n.period}</div>
                </div>
              </div>
              {/* Download */}
              <div style={{ padding: "14px 14px" }}>
                <a href={n.href} download
                  className="btn btn-sm btn-outline-green" style={{ width: "100%", justifyContent: "center" }}>
                  <Download size={13} /> Download PDF
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* â”€â”€ Divider â”€â”€ */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 48 }} className="reveal">
          <div style={{ flex: 1, height: 1, background: "var(--border-soft)" }} />
          <span style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 600,
            letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
            Latest News & Articles
          </span>
          <div style={{ flex: 1, height: 1, background: "var(--border-soft)" }} />
        </div>

        {/* â”€â”€ News articles â”€â”€ */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
          className="news-grid stagger-parent">
          {articles.map((a) => (
            <article key={a.title} className="card reveal tilt-card"
              style={{ overflow: "hidden", cursor: "pointer", background: "white" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/slides/slide-2.jpg" alt="" style={{ position: "absolute", width: "100%", height: 160, objectFit: "cover", objectPosition: "center", display: "block" }} />
              <div style={{ height: 160, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, opacity: 0.08,
                  backgroundImage: "radial-gradient(circle,rgba(91,191,62,1) 1px,transparent 1px)",
                  backgroundSize: "20px 20px" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: "var(--green)" }} />
                <div style={{ position: "absolute", bottom: 16, left: 16 }}>
                  <span style={{ fontSize: "0.6875rem", fontWeight: 700, padding: "4px 10px",
                    borderRadius: 100, background: a.catBg, color: a.catColor }}>{a.cat}</span>
                </div>
              </div>
              <div style={{ padding: 24 }}>
                <h3 style={{ fontWeight: 700, fontSize: "0.9375rem", color: "var(--navy)",
                  lineHeight: 1.45, marginBottom: 10, letterSpacing: "-0.01em" }}>{a.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem",
                  lineHeight: 1.72, marginBottom: 16 }}>{a.excerpt}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 16,
                  paddingTop: 14, borderTop: "1px solid var(--border-soft)" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5,
                    color: "var(--text-muted)", fontSize: "0.75rem" }}>
                    <Calendar size={11} strokeWidth={2} /> {a.date}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5,
                    color: "var(--text-muted)", fontSize: "0.75rem" }}>
                    <Clock size={11} strokeWidth={2} /> {a.read} read
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
