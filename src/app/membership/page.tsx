import PageHero from "@/components/PageHero";
import { CheckCircle, ArrowRight, Users, Award, BookOpen, Zap } from "lucide-react";

const tiers = [
  {
    name: "Student",
    price: "GHS 150",
    period: "/ year",
    description: "For students in accredited audit and accounting programmes.",
    color: "border-blue-200 hover:border-blue-400",
    btnClass: "border-blue-400 text-blue-600 hover:bg-blue-50",
    features: ["Access to student resources", "Discounted CPE events", "Career guidance materials", "Student networking events"],
  },
  {
    name: "Associate",
    price: "GHS 400",
    period: "/ year",
    description: "For professionals new to internal auditing.",
    color: "border-[var(--gray-light)] hover:border-[var(--emerald)]",
    btnClass: "border-[var(--emerald)] text-[var(--emerald)] hover:bg-[var(--emerald)] hover:text-white",
    features: ["Full member resource library", "CPE event access", "Member newsletter", "Professional directory listing"],
  },
  {
    name: "Professional",
    price: "GHS 800",
    period: "/ year",
    description: "For experienced internal audit practitioners.",
    featured: true,
    color: "border-[var(--emerald)] bg-[var(--navy)]",
    btnClass: "bg-[var(--emerald)] text-white hover:bg-[var(--emerald-light)]",
    features: [
      "Everything in Associate",
      "Voting rights at AGM",
      "Discounted CIA exam fees",
      "Committee participation",
      "Annual conference discount",
      "Leadership opportunities",
    ],
  },
  {
    name: "Corporate",
    price: "GHS 3,500",
    period: "/ year",
    description: "For organisations with internal audit teams.",
    color: "border-[var(--gold)]/40 hover:border-[var(--gold)]",
    btnClass: "border-[var(--gold)] text-[var(--gold)] hover:bg-yellow-50",
    features: [
      "Up to 10 staff memberships",
      "In-house training discounts",
      "Brand visibility at events",
      "Dedicated account support",
      "Annual conference passes",
    ],
  },
];

const benefits = [
  { icon: Users, title: "Professional Network", desc: "Connect with 2,500+ audit professionals across Ghana and the globe." },
  { icon: Award, title: "Globally Recognised Credentials", desc: "Access CIA and other IIA certifications respected worldwide." },
  { icon: BookOpen, title: "Continuous Learning", desc: "Earn CPE credits through training programmes and events." },
  { icon: Zap, title: "Career Advancement", desc: "Access job boards, mentorship, and leadership opportunities." },
];

export default function MembershipPage() {
  return (
    <>
      <PageHero
        label="Membership"
        title="Join the IIA Ghana"
        highlight="Community"
        description="Become part of Ghana's premier internal audit professional body — connect, learn, grow, and lead."
      />

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[var(--navy)] mb-4">Why Join IIA Ghana?</h2>
            <p className="text-[var(--text-muted)]">Membership opens doors to resources, recognition, and opportunity.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-8 rounded-2xl border border-[var(--gray-light)] hover-lift">
                <div className="w-14 h-14 bg-[var(--emerald)]/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <Icon size={24} className="text-[var(--emerald)]" />
                </div>
                <h3 className="font-bold text-[var(--navy)] mb-3">{title}</h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-20 bg-[var(--off-white)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[var(--navy)] mb-4">Membership Categories</h2>
            <p className="text-[var(--text-muted)]">Choose the category that best fits your career stage and needs.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-3xl border-2 p-8 transition-all hover-lift ${tier.color} ${tier.featured ? "text-white" : "bg-white"}`}
              >
                {tier.featured && (
                  <span className="inline-block bg-[var(--emerald)] text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className={`text-xl font-bold mb-1 ${tier.featured ? "text-white" : "text-[var(--navy)]"}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-6 ${tier.featured ? "text-white/60" : "text-[var(--text-muted)]"}`}>
                  {tier.description}
                </p>
                <div className={`text-3xl font-bold mb-1 ${tier.featured ? "text-white" : "text-[var(--navy)]"}`}>
                  {tier.price}
                  <span className={`text-sm font-normal ml-1 ${tier.featured ? "text-white/60" : "text-[var(--text-muted)]"}`}>
                    {tier.period}
                  </span>
                </div>
                <ul className="mt-6 mb-8 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle size={15} className={`mt-0.5 flex-shrink-0 ${tier.featured ? "text-[var(--emerald-bright)]" : "text-[var(--emerald)]"}`} />
                      <span className={tier.featured ? "text-white/80" : "text-[var(--navy)]"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-xl font-semibold text-sm border-2 transition-all flex items-center justify-center gap-2 ${tier.btnClass}`}>
                  Join Now <ArrowRight size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
