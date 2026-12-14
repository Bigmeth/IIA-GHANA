"use client";
import Link from "next/link";
import { Globe, ExternalLink, Mail, Phone, MapPin, Share2, MessageSquare, Rss, Play } from "lucide-react";
import FooterYear from "./FooterYear";

const links = {
  "Quick Links": [
    { label: "Membership",      href: "/membership" },
    { label: "Standards",       href: "/standards" },
    { label: "Certifications",  href: "/certifications" },
    { label: "Learning & CPE",  href: "/learning" },
    { label: "Resources",       href: "/resources" },
    { label: "About Us",        href: "/about" },
  ],
  "Certifications": [
    { label: "CIA",  href: "/certifications" },
    { label: "CRMA", href: "/certifications" },
    { label: "CCSA", href: "/certifications" },
    { label: "CFSA", href: "/certifications" },
    { label: "Exam Prep", href: "/learning" },
    { label: "CPE Requirements", href: "/learning" },
  ],
};

const externalLinks = [
  { label: "IIA Global Website",        href: "https://www.theiia.org",                   icon: Globe },
  { label: "Internal Audit Foundation", href: "https://www.internalauditfoundation.org",  icon: ExternalLink },
  { label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org",       icon: ExternalLink },
];

const socials = [
  { icon: Share2,       label: "LinkedIn" },
  { icon: MessageSquare,label: "Twitter" },
  { icon: Rss,          label: "Facebook" },
  { icon: Play,         label: "YouTube" },
];

const contact = [
  { icon: MapPin, text: "P.O. Box CT 2797, Cantonments, Accra, Ghana" },
  { icon: Phone,  text: "+233 (0) 302 760 741" },
  { icon: Mail,   text: "info@iiaghana.com.gh" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--navy)", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
      <div className="container" style={{ paddingTop: 64, paddingBottom: 48 }}>

        {/* Top grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1.2fr", gap: 48, marginBottom: 48 }}
          className="footer-grid">

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "linear-gradient(135deg, var(--emerald-mid), var(--emerald-light))",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ color: "white", fontWeight: 800, fontSize: "0.65rem" }}>IIA</span>
              </div>
              <div>
                <div style={{ color: "white", fontWeight: 700, fontSize: "0.9375rem", letterSpacing: "-0.01em" }}>
                  IIA <span style={{ color: "var(--emerald-light)" }}>Ghana</span>
                </div>
                <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Institute of Internal Auditors
                </div>
              </div>
            </div>

            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", lineHeight: 1.75, marginBottom: 24, maxWidth: 300 }}>
              Advancing the profession of internal auditing through standards, certifications,
              continuous learning, and professional community since 1992.
            </p>

            {/* Contact */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
              {contact.map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <Icon size={13} strokeWidth={2} style={{ color: "var(--emerald-light)", flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div style={{ display: "flex", gap: 8 }}>
              {socials.map(({ icon: Icon, label }) => (
                <button key={label} aria-label={label} style={{
                  width: 36, height: 36, borderRadius: 9,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", transition: "background 0.15s, border-color 0.15s",
                }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.background = "var(--emerald)"; el.style.borderColor = "var(--emerald)"; }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.background = "rgba(255,255,255,0.05)"; el.style.borderColor = "rgba(255,255,255,0.1)"; }}>
                  <Icon size={15} strokeWidth={1.75} style={{ color: "rgba(255,255,255,0.6)" }} />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 style={{ color: "white", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.09em", textTransform: "uppercase", marginBottom: 18 }}>
                {heading}
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {items.map((item) => (
                  <Link key={item.label} href={item.href} style={{
                    color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", textDecoration: "none",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.85)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)"; }}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Global links */}
          <div>
            <h4 style={{ color: "white", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.09em", textTransform: "uppercase", marginBottom: 18 }}>
              Global Links
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {externalLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{
                  display: "flex", alignItems: "center", gap: 8,
                  color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", textDecoration: "none",
                  transition: "color 0.15s",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--emerald-light)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)"; }}>
                  <Icon size={13} strokeWidth={2} style={{ flexShrink: 0 }} />
                  {label}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: 24,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 12,
        }}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.8125rem" }}>
            &copy; <FooterYear /> Institute of Internal Auditors Ghana. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Use", "Sitemap"].map((item) => (
              <a key={item} href="#" style={{
                color: "rgba(255,255,255,0.3)", fontSize: "0.8125rem", textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.65)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.3)"; }}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
