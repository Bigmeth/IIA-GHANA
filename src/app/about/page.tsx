import PageHero from "@/components/PageHero";
import { Target, Eye, Heart, CheckCircle } from "lucide-react";

const leadership = [
  { name: "Dr. Emmanuel Adu", title: "President", initials: "EA" },
  { name: "Mrs. Akosua Frempong", title: "Vice President", initials: "AF" },
  { name: "Mr. Samuel Osei", title: "Executive Director", initials: "SO" },
  { name: "Mrs. Diana Asante", title: "Head of Training", initials: "DA" },
  { name: "Mr. Yaw Boateng", title: "Head of Certifications", initials: "YB" },
  { name: "Ms. Ama Darko", title: "Head of Membership", initials: "AD" },
];

const values = [
  { icon: Target, title: "Mission", text: "To provide dynamic leadership for the global profession of internal auditing in Ghana by advancing standards, education, certification, and professional practice." },
  { icon: Eye, title: "Vision", text: "To be the leading voice and advocate for internal auditing in Ghana, recognised globally for excellence, integrity, and innovation in the profession." },
  { icon: Heart, title: "Values", text: "Integrity, professionalism, accountability, continuous improvement, and commitment to advancing the internal audit profession across Ghana and Africa." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About IIA Ghana"
        title="Who We"
        highlight="Are"
        description="A non-profit professional organisation advancing the internal audit profession across Ghana since 1992."
      />

      {/* Mission / Vision / Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="p-8 rounded-3xl border-2 border-[var(--gray-light)] hover:border-[var(--emerald)]/40 hover-lift transition-all">
              <div className="w-14 h-14 bg-[var(--emerald)]/10 rounded-2xl flex items-center justify-center mb-6">
                <Icon size={24} className="text-[var(--emerald)]" />
              </div>
              <h3 className="text-xl font-bold text-[var(--navy)] mb-4">{title}</h3>
              <p className="text-[var(--text-muted)] leading-relaxed text-sm">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-[var(--navy)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-[var(--emerald-bright)] text-sm font-semibold uppercase tracking-widest block mb-4">Our History</span>
          <h2 className="text-4xl font-bold text-white mb-8">30+ Years of Advancing the Profession</h2>
          <p className="text-white/65 leading-relaxed text-lg mb-6">
            Founded in 1992, the Institute of Internal Auditors Ghana has grown from a small group of dedicated
            practitioners into Ghana&apos;s foremost professional body for internal auditing — representing
            thousands of professionals across the public and private sectors.
          </p>
          <p className="text-white/65 leading-relaxed text-lg">
            As a full affiliate of IIA Global, we bring international standards, world-class certifications,
            and best practices to Ghana, while championing the unique needs of the African audit landscape.
          </p>
          <div className="grid grid-cols-3 gap-6 mt-14">
            {[
              { year: "1992", label: "Founded" },
              { year: "2001", label: "CIA Programme Launched" },
              { year: "2024", label: "New GIAS Adopted" },
            ].map(({ year, label }) => (
              <div key={year} className="glass-card rounded-2xl p-6 border border-white/10">
                <div className="text-[var(--emerald-bright)] font-black text-3xl">{year}</div>
                <div className="text-white/70 text-sm mt-2">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-[var(--off-white)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[var(--navy)] mb-3">Our Leadership</h2>
            <p className="text-[var(--text-muted)]">The team driving the IIA Ghana mission forward.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadership.map(({ name, title, initials }) => (
              <div key={name} className="bg-white rounded-2xl p-7 border border-[var(--gray-light)] hover-lift flex items-center gap-5">
                <div className="w-14 h-14 bg-gradient-to-br from-[var(--emerald)] to-[var(--navy)] rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">{initials}</span>
                </div>
                <div>
                  <div className="font-bold text-[var(--navy)]">{name}</div>
                  <div className="text-[var(--emerald)] text-sm font-medium">{title}</div>
                  <div className="flex items-center gap-1 mt-1">
                    <CheckCircle size={12} className="text-[var(--emerald)]" />
                    <span className="text-[var(--text-muted)] text-xs">IIA Ghana</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
