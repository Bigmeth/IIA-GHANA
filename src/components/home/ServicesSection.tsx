"use client";
import Link from "next/link";
import { ArrowUpRight, Users, FileText, Award, BookOpen, Library, Info } from "lucide-react";

const services = [
  { icon: Users,    title: "Membership",     desc: "Connect with 2,500+ audit professionals. Access exclusive resources, events, and career tools.",         href: "/membership",    bg: "var(--green-pale)", color: "var(--green-dark)" },
  { icon: FileText, title: "Standards",      desc: "Access the Global Internal Audit Standards guiding best practice worldwide.",                             href: "/standards",     bg: "var(--navy-pale)",  color: "var(--navy)" },
  { icon: Award,    title: "Certifications", desc: "Earn globally recognised credentials — CIA, CRMA, CCSA, CFSA — to elevate your standing.",               href: "/certifications", bg: "var(--green-pale)", color: "var(--green-dark)" },
  { icon: BookOpen, title: "Learning",       desc: "CPE programmes, workshops, seminars, and online courses for every stage of your audit career.",           href: "/learning",      bg: "var(--navy-pale)",  color: "var(--navy)" },
  { icon: Library,  title: "Resources",      desc: "Practice guides, research papers, toolkits, and templates for your day-to-day audit work.",               href: "/resources",     bg: "var(--green-pale)", color: "var(--green-dark)" },
  { icon: Info,     title: "About Us",       desc: "Our history, governance, leadership, and strategic vision for internal auditing in Ghana.",               href: "/about",         bg: "var(--navy-pale)",  color: "var(--navy)" },
];

export default function ServicesSection() {
  return (
    <section style={{ background: "white", paddingTop: 96, paddingBottom: 96, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/slides/slide-8.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", opacity: 0.12 }} />
      </div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="reveal" style={{ maxWidth: 520, marginBottom: 52 }}>
          <span className="eyebrow">What We Offer</span>
          <h2 className="display-md" style={{ color: "var(--navy)", marginBottom: 14 }}>
            Everything You Need to{" "}
            <span className="text-gradient-green">Thrive</span>
          </h2>
          <p className="body-md">
            IIA Ghana supports every step of your internal audit journey — 
            from first membership to globally recognised certification.
          </p>
        </div>

        <div
          className="stagger-parent"
          style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}
        >
          {services.map(({ icon: Icon, title, desc, href, bg, color }) => (
            <Link key={title} href={href} style={{ textDecoration: "none" }}>
              <div
                className="card reveal tilt-card"
                style={{ padding: "28px 24px", height: "100%", display: "flex", flexDirection: "column", gap: 16, background: "white" }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: bg,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={20} strokeWidth={1.75} style={{ color }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "var(--navy)", fontWeight: 700, fontSize: "0.9375rem", marginBottom: 8, letterSpacing: "-0.01em" }}>{title}</div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.72, margin: 0 }}>{desc}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600 }}>
                  Learn More <ArrowUpRight size={14} strokeWidth={2.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

