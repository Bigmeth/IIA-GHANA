export default function PartnersSection() {
  const partners = [
    "Bank of Ghana",
    "Ghana Revenue Authority",
    "Ministry of Finance",
    "KPMG Ghana",
    "Deloitte Ghana",
    "PwC Ghana",
    "Ghana Stock Exchange",
    "ACCA Ghana",
  ];

  return (
    <section className="py-16 bg-[var(--off-white)] border-y border-[var(--gray-light)]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-[var(--text-muted)] text-sm font-medium uppercase tracking-widest mb-10">
          Trusted by leading organisations across Ghana
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {partners.map((name) => (
            <div
              key={name}
              className="px-6 py-3 bg-white rounded-xl border border-[var(--gray-light)] text-[var(--text-muted)] text-sm font-semibold hover:border-[var(--emerald)]/40 hover:text-[var(--navy)] transition-all cursor-default"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
