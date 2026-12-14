interface PageHeroProps {
  label: string;
  title: string;
  highlight: string;
  description: string;
}

export default function PageHero({ label, title, highlight, description }: PageHeroProps) {
  return (
    <section className="hero-bg py-32 px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--emerald) 1px, transparent 1px), linear-gradient(90deg, var(--emerald) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[var(--emerald)]/15 border border-[var(--emerald)]/30 rounded-full px-4 py-2 mb-6">
          <span className="text-[var(--emerald-bright)] text-sm font-medium">{label}</span>
        </div>
        <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          {title} <span className="shimmer-text">{highlight}</span>
        </h1>
        <p className="text-white/65 text-lg max-w-2xl mx-auto leading-relaxed">{description}</p>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30L720 0L1440 30V60H0V30Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
