"use client";
import Link from "next/link";
import { ArrowRight, Clock, Calendar } from "lucide-react";

const articles = [
  {
    cat: "Standards", catColor: { bg: "rgba(0,138,90,0.1)", color: "var(--emerald-mid)" },
    title: "New Global Internal Audit Standards: What You Need to Know",
    excerpt: "The IIA released the new Global Internal Audit Standards in 2024. Here is a comprehensive guide to what changed and how to prepare.",
    date: "June 2, 2025", read: "5 min",
  },
  {
    cat: "Certifications", catColor: { bg: "rgba(232,151,10,0.1)", color: "var(--gold)" },
    title: "CIA Exam Update: New Syllabus Effective January 2025",
    excerpt: "The CIA exam has a refreshed syllabus. Candidates should review the new content outlines and update their study plans accordingly.",
    date: "May 18, 2025", read: "4 min",
  },
  {
    cat: "Events", catColor: { bg: "rgba(59,130,246,0.1)", color: "#3B82F6" },
    title: "Annual Conference 2025 — Registration Now Open",
    excerpt: "Join hundreds of professionals in Accra for two days of keynotes, workshops, and networking. Early-bird rates until July 31.",
    date: "May 5, 2025", read: "3 min",
  },
];

export default function NewsSection() {
  return (
    <section style={{ background: "white", paddingTop: 96, paddingBottom: 96 }}>
      <div className="container">

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
          <div>
            <span className="eyebrow">Latest News</span>
            <h2 className="display-md" style={{ color: "var(--navy)" }}>
              News & <span className="text-gradient-green">Insights</span>
            </h2>
          </div>
          <Link href="/resources" style={{
            display: "flex", alignItems: "center", gap: 6,
            color: "var(--emerald-mid)", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none",
          }}>
            All Articles <ArrowRight size={15} strokeWidth={2.5} />
          </Link>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}
          className="news-grid">
          {articles.map((a) => (
            <article key={a.title} className="card" style={{ overflow: "hidden", cursor: "pointer" }}>

              {/* Image placeholder */}
              <div style={{
                height: 180,
                background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-soft) 100%)",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", inset: 0, opacity: 0.07,
                  backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }} />
                <div style={{
                  position: "absolute", bottom: 16, left: 16,
                }}>
                  <span style={{
                    fontSize: "0.6875rem", fontWeight: 700, padding: "4px 10px",
                    borderRadius: 100, ...a.catColor,
                  }}>
                    {a.cat}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: 24 }}>
                <h3 style={{
                  fontWeight: 650, fontSize: "0.9375rem", color: "var(--navy)",
                  lineHeight: 1.45, marginBottom: 10, letterSpacing: "-0.01em",
                }}>
                  {a.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.7, marginBottom: 16 }}>
                  {a.excerpt}
                </p>
                <div style={{
                  display: "flex", alignItems: "center", gap: 16,
                  paddingTop: 14, borderTop: "1px solid var(--border-soft)",
                }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--text-muted)", fontSize: "0.75rem" }}>
                    <Calendar size={11} strokeWidth={2} /> {a.date}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--text-muted)", fontSize: "0.75rem" }}>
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

