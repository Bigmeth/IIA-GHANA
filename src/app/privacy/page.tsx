import PageHero from "@/components/PageHero";

export default function PrivacyPage() {
  const sections = [
    {
      title: "Information We Collect",
      content: "We collect information you provide directly to us when you become a member, register for events, or contact us. This includes your name, email address, phone number, employer, and professional qualifications.",
    },
    {
      title: "How We Use Your Information",
      content: "We use the information we collect to manage your membership, process event registrations, send you newsletters and updates, respond to your enquiries, and improve our services.",
    },
    {
      title: "Information Sharing",
      content: "IIA Ghana does not sell, trade, or rent your personal information to third parties. We may share your information with IIA Global as part of our affiliate obligations and to provide you with global member benefits.",
    },
    {
      title: "Data Security",
      content: "We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction.",
    },
    {
      title: "Your Rights",
      content: "You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time by contacting us at info@iiaghana.com.gh.",
    },
    {
      title: "Contact Us",
      content: "If you have any questions about this Privacy Policy, please contact us at info@iiaghana.com.gh or call +233 302 684 879.",
    },
  ];

  return (
    <>
      <PageHero label="Legal" title="Privacy" highlight="Policy"
        description="How IIA Ghana collects, uses, and protects your personal information." />
      <section style={{ background: "white", paddingTop: 80, paddingBottom: 96 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginBottom: 40 }}>
            Last updated: January 2025
          </p>
          {sections.map(({ title, content }) => (
            <div key={title} style={{ marginBottom: 40 }}>
              <h2 style={{ fontWeight: 700, fontSize: "1.125rem", color: "var(--navy)", marginBottom: 12,
                paddingBottom: 10, borderBottom: "2px solid var(--green-pale)" }}>
                {title}
              </h2>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "0.9375rem" }}>{content}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
