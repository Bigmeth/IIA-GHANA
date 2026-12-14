interface PageHeroProps {
  label: string;
  title: string;
  highlight: string;
  description: string;
}

export default function PageHero({ label, title, highlight, description }: PageHeroProps) {
  return (
    <section className="hero-bg py-24 px-6 relative overflow-hidden">
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Glow */}
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-4 py-2 mb-6">
          <span className="text-[var(--emerald-bright)] text-xs font-semibold tracking-wide">{label}</span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
          {title}{" "}<span className="shimmer-text">{highlight}</span>
        </h1>
        <p className="text-white/60 text-base leading-[1.8] max-w-xl mx-auto">{description}</p>
      </div>

      {/* Wave into page */}
      <div className="absolute bottom-0 left-0 right-0 leading-none">
        <svg viewBox="0 0 1440 48" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 48L1440 48L1440 24C1200 48 960 48 720 24C480 0 240 0 0 24Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
