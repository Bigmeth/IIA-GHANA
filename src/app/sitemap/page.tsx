"use client";
import PageHero from "@/components/PageHero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const siteMap = [
  {
    section: "Main Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Sign In", href: "/signin" },
    ],
  },
  {
    section: "Membership",
    links: [
      { label: "Membership Overview", href: "/membership" },
      { label: "Join IIA Ghana", href: "/membership#join" },
      { label: "Member Benefits", href: "/membership#benefits" },
      { label: "Renew Membership", href: "/membership#renew" },
      { label: "Online Application Form", href: "/membership/register" },
    ],
  },
  {
    section: "Standards",
    links: [
      { label: "Global Internal Audit Standards", href: "/standards" },
      { label: "IPPF Framework", href: "/standards" },
      { label: "IIA Code of Ethics", href: "/standards" },
    ],
  },
  {
    section: "Certifications",
    links: [
      { label: "CIAÂ® Certification", href: "/certifications" },
      { label: "CRMAÂ® Certification", href: "/certifications" },
      { label: "CCSAÂ® Certification", href: "/certifications" },
      { label: "CFSAÂ® Certification", href: "/certifications" },
    ],
  },
  {
    section: "Learning & CPE",
    links: [
      { label: "Training Programmes", href: "/learning" },
      { label: "CIA Exam Preparation", href: "/learning" },
      { label: "CPE Seminars & Workshops", href: "/learning" },
      { label: "Data Analytics in Audit", href: "/learning" },
    ],
  },
  {
    section: "Events",
    links: [
      { label: "All Events", href: "/events" },
      { label: "Annual National Conference", href: "/events" },
      { label: "Governance Forums", href: "/events" },
      { label: "Professional Training", href: "/events" },
      { label: "Past Events", href: "/events" },
    ],
  },
  {
    section: "Resources",
    links: [
      { label: "Resource Library", href: "/resources" },
      { label: "Practice Guides", href: "/resources" },
      { label: "Global Standards", href: "/resources" },
      { label: "Research & Reports", href: "/resources" },
      { label: "External Links", href: "/resources" },
    ],
  },
  {
    section: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <>
      <PageHero label="Navigation" title="Site" highlight="Map"
        description="A complete overview of all pages available on the IIA Ghana website." />
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 32 }}
            className="services-grid">
            {siteMap.map(({ section, links }) => (
              <div key={section} style={{ background: "var(--green-tint)", borderRadius: 16,
                padding: "24px 20px", border: "1px solid var(--border-soft)" }}>
                <h2 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
                  marginBottom: 14, paddingBottom: 10, borderBottom: "2px solid var(--green)" }}>
                  {section}
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {links.map(({ label, href }) => (
                    <Link key={label} href={href}
                      style={{ display: "flex", alignItems: "center", gap: 7,
                        color: "var(--text-secondary)", fontSize: "0.875rem", textDecoration: "none",
                        transition: "color 0.15s" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--green-dark)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-secondary)"; }}>
                      <ArrowRight size={13} strokeWidth={2.5} style={{ color: "var(--green)", flexShrink: 0 }} />
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

