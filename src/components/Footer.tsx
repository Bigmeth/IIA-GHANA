"use client";
import Link from "next/link";
import { Globe, ExternalLink, Mail, Phone, MapPin, Share2, MessageSquare, Rss, Play } from "lucide-react";
import FooterYear from "./FooterYear";
import IIALogo from "@/components/IIALogo";

const quickLinks = [
  { label: "Membership",     href: "/membership" },
  { label: "Standards",      href: "/standards" },
  { label: "Certifications", href: "/certifications" },
  { label: "Learning & CPE", href: "/learning" },
  { label: "Events",         href: "/events" },
  { label: "Resources",      href: "/resources" },
  { label: "About Us",       href: "/about" },
];

const certLinks = [
  { label: "CIAÂ® â€” Certified Internal Auditor",             href: "/certifications" },
  { label: "CRMAÂ® â€” Risk Management Assurance",             href: "/certifications" },
  { label: "CCSAÂ® â€” Control Self-Assessment",               href: "/certifications" },
  { label: "CFSAÂ® â€” Financial Services Auditor",            href: "/certifications" },
  { label: "Exam Preparation Courses",                      href: "/learning" },
  { label: "CPE Requirements",                              href: "/learning" },
];

const externalLinks = [
  { label: "Visit IIA Global Website",  href: "https://www.theiia.org",                   icon: Globe },
  { label: "Internal Audit Foundation", href: "https://www.theiia.org/en/internal-audit-foundation/",  icon: ExternalLink },
  { label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org",       icon: ExternalLink },
];

const socials = [
  { icon: Share2,        label: "LinkedIn",  href: "https://www.linkedin.com/company/the-institute-of-internal-auditors-ghana" },
  { icon: MessageSquare, label: "Twitter/X", href: "https://twitter.com" },
  { icon: Rss,           label: "Facebook",  href: "https://www.facebook.com" },
  { icon: Play,          label: "YouTube",   href: "https://www.youtube.com" },
];

const contact = [
  { icon: MapPin, text: "Association Building, Civil Fl 2, Accra, Ghana" },
  { icon: Phone,  text: "+233 302 684 879" },
  { icon: Mail,   text: "info@iiaghana.com.gh" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--navy)", borderTop: "1px solid rgba(91,191,62,0.15)" }}>
      <div className="container" style={{ paddingTop: 64, paddingBottom: 48 }}>

        {/* Main grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1.2fr", gap: 48, marginBottom: 48 }}
          className="footer-grid">

          {/* Brand column */}
          <div>
            <div style={{ marginBottom: 20 }}>
              <IIALogo variant="light" size="sm" />
            </div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", lineHeight: 1.75, marginBottom: 24, maxWidth: 300 }}>
              Advancing the profession of internal auditing in Ghana through standards,
              certifications, continuous learning, and professional community since 2001.
            </p>

            {/* Contact */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
              {contact.map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <Icon size={13} strokeWidth={2} style={{ color: "var(--green)", flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div style={{ display: "flex", gap: 8 }}>
              {socials.map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={label}
                  style={{ width: 36, height: 36, borderRadius: 9,
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer", transition: "background 0.15s, border-color 0.15s", textDecoration: "none" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "var(--green)"; el.style.borderColor = "var(--green)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "rgba(255,255,255,0.05)"; el.style.borderColor = "rgba(255,255,255,0.1)"; }}>
                  <Icon size={15} strokeWidth={1.75} style={{ color: "rgba(255,255,255,0.6)" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "white", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.09em",
              textTransform: "uppercase", marginBottom: 18 }}>
              Quick Links
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {quickLinks.map((item) => (
                <Link key={item.label} href={item.href}
                  style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--green-mid)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)"; }}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h4 style={{ color: "white", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.09em",
              textTransform: "uppercase", marginBottom: 18 }}>
              Certifications
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {certLinks.map((item) => (
                <Link key={item.label} href={item.href}
                  style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--green-mid)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)"; }}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Global Links */}
          <div>
            <h4 style={{ color: "white", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.09em",
              textTransform: "uppercase", marginBottom: 18 }}>
              Global Links
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {externalLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 8,
                    color: "rgba(255,255,255,0.45)", fontSize: "0.8125rem", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--green-mid)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)"; }}>
                  <Icon size={13} strokeWidth={2} style={{ flexShrink: 0 }} />
                  {label}
                </a>
              ))}
            </div>

            {/* Sign In CTA */}
            <div style={{ marginTop: 28 }}>
              <Link href="/signin" className="btn btn-sm btn-green" style={{ width: "100%", justifyContent: "center" }}>
                Member Sign In
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24,
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.8125rem" }}>
            &copy; <FooterYear /> Institute of Internal Auditors Ghana. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Use",   href: "/terms" },
              { label: "Sitemap",        href: "/sitemap" },
            ].map(({ label, href }) => (
              <Link key={label} href={href}
                style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.8125rem", textDecoration: "none", transition: "color 0.15s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.65)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.3)"; }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

