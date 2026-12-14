import Link from "next/link";
import { Globe, ExternalLink, Mail, Phone, MapPin, Share2, MessageSquare, Rss, Play } from "lucide-react";
import FooterYear from "./FooterYear";

const footerLinks = {
  "Quick Links": [
    { label: "Membership", href: "/membership" },
    { label: "Standards", href: "/standards" },
    { label: "Certifications", href: "/certifications" },
    { label: "Learning & CPE", href: "/learning" },
    { label: "Resources", href: "/resources" },
    { label: "About Us", href: "/about" },
  ],
  "Certifications": [
    { label: "CIA — Certified Internal Auditor", href: "/certifications" },
    { label: "CRMA — Risk Management Assurance", href: "/certifications" },
    { label: "CCSA — Control Self-Assessment", href: "/certifications" },
    { label: "CFSA — Financial Services Auditor", href: "/certifications" },
    { label: "Exam Preparation", href: "/learning" },
    { label: "CPE Requirements", href: "/learning" },
  ],
  "Global Links": [
    { label: "IIA Global Website", href: "https://www.theiia.org", icon: Globe },
    { label: "Internal Audit Foundation", href: "https://www.internalauditfoundation.org", icon: ExternalLink },
    { label: "Internal Auditor Magazine", href: "https://internalauditor.theiia.org", icon: ExternalLink },
  ],
};

const socials = [
  { icon: Share2, href: "#", label: "LinkedIn" },
  { icon: MessageSquare, href: "#", label: "Twitter/X" },
  { icon: Rss, href: "#", label: "Facebook" },
  { icon: Play, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--navy)] text-white">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--emerald)] to-[var(--emerald-bright)] flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">IIA</span>
              </div>
              <div>
                <div className="text-white font-bold text-xl">IIA Ghana</div>
                <div className="text-white/50 text-xs uppercase tracking-widest">Institute of Internal Auditors</div>
              </div>
            </div>

            <p className="text-white/55 leading-relaxed text-sm max-w-sm">
              The Institute of Internal Auditors Ghana — advancing the profession of internal
              auditing through standards, certifications, continuous learning, and professional
              community since 1992.
            </p>

            {/* Contact */}
            <div className="space-y-3">
              {[
                { icon: MapPin, text: "P.O. Box CT 2797, Cantonments, Accra, Ghana" },
                { icon: Phone, text: "+233 (0) 302 760 741" },
                { icon: Mail, text: "info@iiaghana.com.gh" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3 text-white/60 text-sm">
                  <Icon size={15} className="text-[var(--emerald)] mt-0.5 flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[var(--emerald)] border border-white/10 hover:border-[var(--emerald)] flex items-center justify-center transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="space-y-5">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {"href" in link && (link.href.startsWith("http") ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/55 hover:text-[var(--emerald-bright)] text-sm transition-colors flex items-center gap-1.5"
                      >
                        {"icon" in link && link.icon && <link.icon size={12} />}
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-white/55 hover:text-[var(--emerald-bright)] text-sm transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; <FooterYear /> Institute of Internal Auditors Ghana. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Sitemap"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/40 hover:text-white/70 text-sm transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
