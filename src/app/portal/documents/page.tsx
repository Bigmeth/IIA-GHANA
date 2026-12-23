"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { FileText, Download, Eye } from "lucide-react";

export default function DocumentsPage() {
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      let { data } = await supabase.from("members").select("*").eq("user_id", session.user.id).maybeSingle();
      if (!data) {
        const res = await supabase.from("members").select("*").eq("email", session.user.email).maybeSingle();
        data = res.data;
      }
      setMember(data);
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) return <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>Loading...</div>;
  if (!member)  return (
    <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>
      No application found yet. Complete your membership application to see your documents here.
    </div>
  );

  const docs: { label: string; url: string | null; desc: string }[] = [
    { label: "Passport Photograph",   url: member.photo_url,                desc: "The photo submitted with your application" },
    { label: "Payment Receipt",       url: member.payment_receipt_url,     desc: "Your registration fee payment receipt" },
    { label: "Employer Declaration",  url: member.employer_declaration_url, desc: "Your signed employer declaration form" },
  ];
  (member.cert_files_urls || []).forEach((url: string, i: number) => {
    docs.push({ label: `Academic Certificate ${i + 1}`, url,
      desc: "Qualification certificate submitted with your application" });
  });

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>My Documents</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Documents submitted with your application</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {docs.map(({ label, url, desc }) => (
          <div key={label} style={{ background: "white", borderRadius: 16, padding: "20px 24px",
            border: "1px solid #E2E8F0", display: "flex", alignItems: "center",
            justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--navy-pale)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <FileText size={20} strokeWidth={1.75} style={{ color: "var(--navy)" }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>{label}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>{desc}</div>
              </div>
            </div>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 16px",
                  background: "var(--green-pale)", border: "1px solid var(--green)",
                  borderRadius: 10, color: "var(--green-dark)", fontSize: "0.875rem",
                  fontWeight: 600, textDecoration: "none" }}>
                <Eye size={14} /> View
              </a>
            ) : (
              <span style={{ fontSize: "0.8125rem", color: "var(--text-muted)",
                padding: "8px 16px", background: "#F3F4F6", borderRadius: 10 }}>
                Not uploaded
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
