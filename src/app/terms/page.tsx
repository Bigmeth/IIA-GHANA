import PageHero from "@/components/PageHero";

export default function TermsPage() {
  const sections = [
    { title: "Acceptance of Terms", content: "By accessing and using the IIA Ghana website, you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use this website." },
    { title: "Membership", content: "Membership in IIA Ghana is subject to the Institute's membership policies and the payment of applicable fees. Members are required to abide by the IIA Code of Ethics and the Institute's bylaws." },
    { title: "Intellectual Property", content: "All content on this website, including text, graphics, logos, and images, is the property of IIA Ghana or its content suppliers and is protected by applicable intellectual property laws." },
    { title: "Limitation of Liability", content: "IIA Ghana shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of this website or its content." },
    { title: "Changes to Terms", content: "IIA Ghana reserves the right to modify these Terms of Use at any time. Continued use of the website after changes constitutes acceptance of the revised terms." },
    { title: "Governing Law", content: "These Terms of Use are governed by the laws of the Republic of Ghana. Any disputes shall be subject to the exclusive jurisdiction of the courts of Ghana." },
  ];

  return (
    <>
      <PageHero label="Legal" title="Terms of" highlight="Use"
        description="The terms and conditions governing your use of the IIA Ghana website." />
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginBottom: 40 }}>Last updated: January 2025</p>
          {sections.map(({ title, content }) => (
            <div key={title} style={{ marginBottom: 40 }}>
              <h2 style={{ fontWeight: 700, fontSize: "1.125rem", color: "var(--navy)", marginBottom: 12,
                paddingBottom: 10, borderBottom: "2px solid var(--green-pale)" }}>{title}</h2>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "0.9375rem" }}>{content}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
