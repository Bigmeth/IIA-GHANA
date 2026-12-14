import Link from "next/link";
import { ArrowRight, Users, FileText, Award, BookOpen, Library, Info } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Membership",
    description:
      "Join a thriving community of internal audit professionals. Access exclusive resources, networking events, and career development tools.",
    href: "/membership",
    color: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-400",
    borderColor: "border-blue-500/20",
  },
  {
    icon: FileText,
    title: "Standards",
    description:
      "Access the Global Internal Audit Standards and guidance materials that define best practices for internal audit worldwide.",
    href: "/standards",
    color: "from-emerald-500/20 to-emerald-500/5",
    iconColor: "text-emerald-400",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: Award,
    title: "Certifications",
    description:
      "Earn globally recognised credentials including the CIA, CRMA, CCSA, and CFSA to elevate your professional standing.",
    href: "/certifications",
    color: "from-yellow-500/20 to-yellow-500/5",
    iconColor: "text-yellow-400",
    borderColor: "border-yellow-500/20",
  },
  {
    icon: BookOpen,
    title: "Learning",
    description:
      "Participate in CPE programmes, workshops, seminars, and online courses designed for every stage of your audit career.",
    href: "/learning",
    color: "from-purple-500/20 to-purple-500/5",
    iconColor: "text-purple-400",
    borderColor: "border-purple-500/20",
  },
  {
    icon: Library,
    title: "Resources",
    description:
      "Explore a rich library of practice guides, research papers, toolkits, and templates to support your day-to-day audit work.",
    href: "/resources",
    color: "from-rose-500/20 to-rose-500/5",
    iconColor: "text-rose-400",
    borderColor: "border-rose-500/20",
  },
  {
    icon: Info,
    title: "About Us",
    description:
      "Learn about our history, governance, leadership, and strategic vision for internal auditing in Ghana and across Africa.",
    href: "/about",
    color: "from-cyan-500/20 to-cyan-500/5",
    iconColor: "text-cyan-400",
    borderColor: "border-cyan-500/20",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-24 bg-[var(--navy)] relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--emerald) 1px, transparent 1px), linear-gradient(90deg, var(--emerald) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--emerald)]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider mx-auto" />
          </div>
          <span className="text-[var(--emerald-bright)] text-sm font-semibold uppercase tracking-widest block mb-4">
            What We Offer
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            Everything You Need to{" "}
            <span className="gradient-text">Thrive</span>
          </h2>
          <p className="text-white/60 text-lg">
            From membership and certifications to standards and learning — IIA Ghana supports
            every step of your internal audit journey.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description, href, color, iconColor, borderColor }) => (
            <Link
              key={title}
              href={href}
              className={`group glass-card rounded-2xl p-8 border ${borderColor} hover:border-opacity-60 hover-lift transition-all`}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <Icon size={24} className={iconColor} />
              </div>
              <h3 className="text-white font-bold text-xl mb-3">{title}</h3>
              <p className="text-white/55 text-sm leading-relaxed mb-5">{description}</p>
              <div className="flex items-center gap-2 text-[var(--emerald-bright)] text-sm font-medium group-hover:gap-3 transition-all">
                Learn More <ArrowRight size={15} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
