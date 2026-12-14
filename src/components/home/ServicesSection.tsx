import Link from "next/link";
import { ArrowRight, Users, FileText, Award, BookOpen, Library, Info } from "lucide-react";

const services = [
  { icon: Users,    title: "Membership",     description: "Join a thriving community of internal audit professionals. Access exclusive resources, networking events, and career development tools.",       href: "/membership",     accent: "from-blue-500/20 to-blue-500/5",    iconColor: "text-blue-400",   border: "border-blue-500/20" },
  { icon: FileText, title: "Standards",      description: "Access the Global Internal Audit Standards and guidance materials that define best practices for internal audit worldwide.",                   href: "/standards",      accent: "from-emerald-500/20 to-emerald-500/5", iconColor: "text-emerald-400", border: "border-emerald-500/20" },
  { icon: Award,    title: "Certifications", description: "Earn globally recognised credentials including the CIA, CRMA, CCSA, and CFSA to elevate your professional standing.",                          href: "/certifications",  accent: "from-yellow-500/20 to-yellow-500/5", iconColor: "text-yellow-400", border: "border-yellow-500/20" },
  { icon: BookOpen, title: "Learning",       description: "Participate in CPE programmes, workshops, seminars, and online courses designed for every stage of your audit career.",                        href: "/learning",        accent: "from-purple-500/20 to-purple-500/5", iconColor: "text-purple-400", border: "border-purple-500/20" },
  { icon: Library,  title: "Resources",      description: "Explore a rich library of practice guides, research papers, toolkits, and templates to support your day-to-day audit work.",                   href: "/resources",       accent: "from-rose-500/20 to-rose-500/5",    iconColor: "text-rose-400",   border: "border-rose-500/20" },
  { icon: Info,     title: "About Us",       description: "Learn about our history, governance, leadership, and strategic vision for internal auditing in Ghana and across Africa.",                      href: "/about",           accent: "from-cyan-500/20 to-cyan-500/5",    iconColor: "text-cyan-400",   border: "border-cyan-500/20" },
];

export default function ServicesSection() {
  return (
    <section className="py-24 bg-[var(--navy)] relative overflow-hidden">
      {/* Soft glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14 max-w-xl mx-auto">
          <span className="section-label justify-center" style={{ color: "var(--emerald-bright)" }}>
            What We Offer
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight mt-1 mb-4">
            Everything You Need to{" "}
            <span className="gradient-text">Thrive</span>
          </h2>
          <p className="text-white/55 text-base leading-[1.8]">
            From membership and certifications to standards and learning — IIA Ghana supports
            every step of your internal audit journey.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, description, href, accent, iconColor, border }) => (
            <Link
              key={title}
              href={href}
              className={`group glass-card rounded-2xl p-7 border ${border} hover:border-opacity-60 hover-lift transition-all`}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${accent} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <Icon size={22} className={iconColor} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2.5">{title}</h3>
              <p className="text-white/50 text-sm leading-[1.8] mb-5">{description}</p>
              <div className="flex items-center gap-2 text-[var(--emerald-bright)] text-sm font-semibold group-hover:gap-3 transition-all">
                Learn More <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
