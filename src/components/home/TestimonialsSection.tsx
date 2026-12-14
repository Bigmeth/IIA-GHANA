"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "IIA Ghana has been instrumental in my professional growth. The CIA certification programme opened doors I never thought possible. The quality of training and mentorship is world-class.",
    name: "Kwame Asante",
    title: "Chief Internal Auditor",
    organisation: "Ghana Commercial Bank",
    initials: "KA",
  },
  {
    quote:
      "The annual conference is the highlight of my year. The networking, the insights, and the calibre of speakers make it unmissable. IIA Ghana truly brings the profession together.",
    name: "Abena Mensah",
    title: "Head of Internal Audit",
    organisation: "Ministry of Finance, Ghana",
    initials: "AM",
  },
  {
    quote:
      "Since joining IIA Ghana, our entire internal audit function has been transformed. The standards guidance and CPE programmes keep our team ahead of regulatory expectations.",
    name: "Kofi Boateng",
    title: "Director of Risk & Compliance",
    organisation: "MTN Ghana",
    initials: "KB",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const t = testimonials[active];

  return (
    <section className="py-24 bg-[var(--off-white)] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-12 left-12 text-[var(--emerald)]/5">
        <Quote size={120} />
      </div>
      <div className="absolute bottom-12 right-12 text-[var(--emerald)]/5 rotate-180">
        <Quote size={80} />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="section-divider mx-auto" />
        </div>
        <span className="text-[var(--emerald)] text-sm font-semibold uppercase tracking-widest block mb-4">
          Member Stories
        </span>
        <h2 className="text-4xl font-bold text-[var(--navy)] mb-16">
          What Our Members <span className="gradient-text">Say</span>
        </h2>

        {/* Testimonial card */}
        <div className="relative bg-white rounded-3xl p-10 md:p-14 shadow-xl shadow-black/5 border border-[var(--gray-light)]">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-[var(--emerald)] rounded-xl flex items-center justify-center shadow-lg">
            <Quote size={18} className="text-white" />
          </div>

          <p className="text-[var(--navy)] text-xl leading-relaxed font-medium mb-10 italic">
            &ldquo;{t.quote}&rdquo;
          </p>

          <div className="flex items-center justify-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[var(--emerald)] to-[var(--navy)] rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold">{t.initials}</span>
            </div>
            <div className="text-left">
              <div className="font-bold text-[var(--navy)]">{t.name}</div>
              <div className="text-[var(--text-muted)] text-sm">{t.title}</div>
              <div className="text-[var(--emerald)] text-sm font-medium">{t.organisation}</div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all ${
                  i === active
                    ? "w-8 h-2.5 bg-[var(--emerald)]"
                    : "w-2.5 h-2.5 bg-[var(--gray-light)] hover:bg-[var(--emerald)]/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full border-2 border-[var(--gray-light)] hover:border-[var(--emerald)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--emerald)] transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="w-12 h-12 rounded-full border-2 border-[var(--gray-light)] hover:border-[var(--emerald)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--emerald)] transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
