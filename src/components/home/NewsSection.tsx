import { ArrowRight, Clock, Calendar } from "lucide-react";
import Link from "next/link";

const articles = [
  {
    category: "Standards",
    categoryColor: "bg-emerald-50 text-emerald-700",
    title: "New Global Internal Audit Standards: What You Need to Know",
    excerpt: "The IIA released the new Global Internal Audit Standards in 2024. Here's a comprehensive guide to what has changed and how your team should prepare.",
    date: "June 2, 2025",
    readTime: "5 min read",
  },
  {
    category: "Certifications",
    categoryColor: "bg-amber-50 text-amber-700",
    title: "CIA Exam Update: New Exam Syllabus Effective January 2025",
    excerpt: "The Certified Internal Auditor exam has a refreshed syllabus. Candidates should review the new content outlines and update their study plans accordingly.",
    date: "May 18, 2025",
    readTime: "4 min read",
  },
  {
    category: "Events",
    categoryColor: "bg-blue-50 text-blue-700",
    title: "IIA Ghana Annual Conference 2025 — Registration Now Open",
    excerpt: "Join hundreds of internal audit professionals in Accra for two days of keynotes, workshops, and unmatched networking. Early-bird rates available until July 31.",
    date: "May 5, 2025",
    readTime: "3 min read",
  },
];

export default function NewsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="section-label">Latest News</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--navy)] leading-tight mt-1">
              News & <span className="gradient-text">Insights</span>
            </h2>
          </div>
          <Link
            href="/resources"
            className="group inline-flex items-center gap-2 text-[var(--emerald)] font-semibold text-sm hover:gap-3 transition-all flex-shrink-0"
          >
            View All Articles <ArrowRight size={15} />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((a) => (
            <article
              key={a.title}
              className="group bg-white border border-[var(--gray-light)] rounded-2xl overflow-hidden hover-lift cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="h-44 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${a.categoryColor}`}>
                    {a.category}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-3">
                <h3 className="font-bold text-[var(--navy)] leading-snug text-base group-hover:text-[var(--emerald)] transition-colors line-clamp-2">
                  {a.title}
                </h3>
                <p className="text-[var(--text-muted)] text-sm leading-[1.75] line-clamp-3">
                  {a.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-[var(--text-muted)] pt-3 border-t border-[var(--gray-light)]">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={11} />
                    {a.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={11} />
                    {a.readTime}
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
