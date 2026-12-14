import { ArrowRight, Clock, Tag } from "lucide-react";
import Link from "next/link";

const articles = [
  {
    category: "Standards",
    title: "New Global Internal Audit Standards: What You Need to Know",
    excerpt:
      "The IIA released the new Global Internal Audit Standards in 2024. Here's a comprehensive guide to what has changed and how your team should prepare.",
    date: "June 2, 2025",
    readTime: "5 min read",
    accent: "bg-[var(--emerald)]/10 text-[var(--emerald)]",
  },
  {
    category: "Certifications",
    title: "CIA Exam Update: New Exam Syllabus Effective January 2025",
    excerpt:
      "The Certified Internal Auditor exam has a refreshed syllabus. Candidates should review the new content outlines and update their study plans accordingly.",
    date: "May 18, 2025",
    readTime: "4 min read",
    accent: "bg-[var(--gold)]/10 text-[var(--gold)]",
  },
  {
    category: "Events",
    title: "IIA Ghana Annual Conference 2025 — Registration Now Open",
    excerpt:
      "Join hundreds of internal audit professionals in Accra for two days of keynotes, workshops, and unmatched networking. Early-bird rates available until July 31.",
    date: "May 5, 2025",
    readTime: "3 min read",
    accent: "bg-blue-500/10 text-blue-500",
  },
];

export default function NewsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="section-divider" />
              <span className="text-[var(--emerald)] text-sm font-semibold uppercase tracking-widest">
                Latest News
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--navy)] leading-tight">
              News & <span className="gradient-text">Insights</span>
            </h2>
          </div>
          <Link
            href="/resources"
            className="group inline-flex items-center gap-2 text-[var(--emerald)] font-semibold hover:gap-3 transition-all text-sm"
          >
            View All Articles <ArrowRight size={16} />
          </Link>
        </div>

        {/* Articles */}
        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.title}
              className="group cursor-pointer border border-[var(--gray-light)] rounded-3xl overflow-hidden hover-lift bg-white"
            >
              {/* Thumbnail placeholder */}
              <div className="h-48 bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${article.accent}`}>
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-3">
                <h3 className="font-bold text-[var(--navy)] leading-snug group-hover:text-[var(--emerald)] transition-colors">
                  {article.title}
                </h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--gray-light)]">
                  <span className="flex items-center gap-1.5">
                    <Tag size={11} />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={11} />
                    {article.readTime}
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
