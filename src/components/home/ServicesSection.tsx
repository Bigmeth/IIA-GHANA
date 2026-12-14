"use client";
import Link from "next/link";
import { ArrowUpRight, Users, FileText, Award, BookOpen, Library, Info } from "lucide-react";

const services = [
  { icon: Users,    title: "Membership",     desc: "Connect with 2,500+ audit professionals. Access exclusive resources, events, and career tools.",                   href: "/membership",     color: "#3B82F6" },
  { icon: FileText, title: "Standards",      desc: "Access the Global Internal Audit Standards and frameworks guiding best practice worldwide.",                        href: "/standards",      color: "var(--emerald-mid)" },
  { icon: Award,    title: "Certifications", desc: "Earn globally recognised credentials — CIA, CRMA, CCSA, CFSA — to elevate your professional standing.",            href: "/certifications",  color: "var(--gold)" },
  { icon: BookOpen, title: "Learning",       desc: "CPE programmes, workshops, seminars, and online courses for every stage of your audit career.",                    href: "/learning",        color: "#8B5CF6" },
  { icon: Library,  title: "Resources",      desc: "Practice guides, research papers, toolkits, and templates to support your day-to-day audit work.",                 href: "/resources",       color: "#EF4444" },
  { icon: Info,     title: "About Us",       desc: "Our history, governance, leadership, and strategic vision for internal auditing in Ghana.",                        href: "/about",           color: "#06B6D4" },
];

export default function ServicesSection() {
  return (
    <section style={{ background: "var(--navy)", paddingTop: 96, paddingBottom: 96, position: "relative", overflow: "hidden" }}>
      {/* Subtle glow */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: 400, height: 400,
        background: "radial-gradient(circle, rgba(0,180,114,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative" }}>
        {/* Header */}
        <div style={{ maxWidth: 520, marginBottom: 56 }}>
          <span className="eyebrow" style={{ color: "var(--emerald-light)" }}>What We Offer</span>
          <h2 className="display-md" style={{ color: "white", marginBottom: 14 }}>
            Everything You Need to{" "}
            <span className="text-gradient-green">Thrive</span>
          </h2>
          <p className="body-md" style={{ color: "rgba(255,255,255,0.5)" }}>
            IIA Ghana supports every step of your internal audit journey —
            from first membership to globally recognised certification.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}
          className="services-grid">
          {services.map(({ icon: Icon, title, desc, href, color }) => (
            <Link key={title} href={href} style={{ textDecoration: "none" }}>
              <div style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16,
                padding: "28px 24px",
                height: "100%",
                transition: "background 0.2s, border-color 0.2s, transform 0.2s",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(255,255,255,0.07)";
                el.style.borderColor = "rgba(255,255,255,0.14)";
                el.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(255,255,255,0.04)";
                el.style.borderColor = "rgba(255,255,255,0.08)";
                el.style.transform = "translateY(0)";
              }}
              >
                {/* Icon */}
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: `${color}18`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <Icon size={20} strokeWidth={1.75} style={{ color }} />
                </div>

                {/* Text */}
                <div style={{ flex: 1 }}>
                  <div style={{ color: "white", fontWeight: 650, fontSize: "0.9375rem", marginBottom: 8, letterSpacing: "-0.01em" }}>
                    {title}
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", lineHeight: 1.7, margin: 0 }}>
                    {desc}
                  </p>
                </div>

                {/* Arrow */}
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--emerald-light)", fontSize: "0.8125rem", fontWeight: 600 }}>
                  Learn More
                  <ArrowUpRight size={14} strokeWidth={2.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

