"use client";
import Link from "next/link";
import { Download, ExternalLink, BookOpen, FileText, Newspaper } from "lucide-react";

const newsletters = [
  { edition: "10th Edition", href: "/newsletter-10.pdf", cover: "/newsletter-10.png" },
  { edition: "9th Edition",  href: "/newsletter-9.pdf",  cover: "/newsletter-9.png"  },
  { edition: "8th Edition",  href: "/newsletter-8.pdf",  cover: "/newsletter-8.png"  },
  { edition: "7th Edition",  href: "/newsletter-7.pdf",  cover: "/newsletter-7.png"  },
];

export default function PortalResourcesPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>Resources</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Access IIA Ghana newsletters and global resources</p>
      </div>

      {/* Newsletters */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
        overflow: "hidden", marginBottom: 20 }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
          display: "flex", alignItems: "center", gap: 10 }}>
          <Newspaper size={18} style={{ color: "var(--green-dark)" }} />
          <div style={{ fontWeight: 700, color: "var(--navy)" }}>IIA Ghana Newsletters</div>
        </div>
        <div style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
          {newsletters.map(n => (
            <div key={n.edition} style={{ display: "flex", alignItems: "center", gap: 14,
              padding: "14px", background: "#F8FAFC", borderRadius: 12,
              border: "1px solid #E2E8F0" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={n.cover} alt={n.edition}
                style={{ width: 50, height: 70, objectFit: "cover", borderRadius: 6,
                  flexShrink: 0, boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }} />
              <div>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.875rem",
                  marginBottom: 8 }}>IIA Ghana Newsletter<br />{n.edition}</div>
                <a href={n.href} download
                  style={{ display: "flex", alignItems: "center", gap: 6,
                    color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600,
                    textDecoration: "none" }}>
                  <Download size={13} /> Download PDF
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global resources */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
        overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
          display: "flex", alignItems: "center", gap: 10 }}>
          <BookOpen size={18} style={{ color: "var(--green-dark)" }} />
          <div style={{ fontWeight: 700, color: "var(--navy)" }}>IIA Global Resources</div>
        </div>
        <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { label: "Global Internal Audit Standards (GIAS 2024)", href: "https://www.theiia.org/en/standards/2024-standards/global-internal-audit-standards/" },
            { label: "IIA Global Resource Library",                 href: "https://www.theiia.org/en/resources/" },
            { label: "Internal Auditor Magazine",                   href: "https://internalauditor.theiia.org" },
            { label: "IIA Certifications (CIA, IAP, CRMA)",         href: "https://www.theiia.org/en/certifications/" },
            { label: "IIA Bookstore",                               href: "https://www.theiia.org/en/resources/bookstore/" },
          ].map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "12px 16px", background: "#F8FAFC", borderRadius: 10,
                border: "1px solid #E2E8F0", textDecoration: "none",
                transition: "background 0.15s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--green-pale)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#F8FAFC"; }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <FileText size={15} strokeWidth={2} style={{ color: "var(--green-dark)", flexShrink: 0 }} />
                <span style={{ color: "var(--navy)", fontSize: "0.875rem", fontWeight: 500 }}>{label}</span>
              </div>
              <ExternalLink size={13} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
