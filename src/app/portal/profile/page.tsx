"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ProfilePage() {
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      const { data } = await supabase.from("members").select("*").eq("user_id", session.user.id).single();
      setMember(data);
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) return <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>Loading...</div>;
  if (!member) return <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>No profile found.</div>;

  const sections = [
    { title: "Personal Information", fields: [
      { label: "First Name",    value: member.first_name },
      { label: "Last Name",     value: member.last_name },
      { label: "Other Names",   value: member.other_names },
      { label: "Date of Birth", value: member.date_of_birth },
      { label: "Gender",        value: member.gender },
      { label: "Nationality",   value: member.nationality },
    ]},
    { title: "Contact Information", fields: [
      { label: "Email",           value: member.email },
      { label: "Phone",           value: member.phone },
      { label: "Alt Phone",       value: member.alt_phone },
      { label: "Home Address",    value: member.home_address },
      { label: "City",            value: member.city },
      { label: "Region",          value: member.region },
      { label: "Digital Address", value: member.digital_address },
    ]},
    { title: "Employment", fields: [
      { label: "Employer",          value: member.employer },
      { label: "Job Title",         value: member.job_title },
      { label: "Department",        value: member.department },
      { label: "Years Experience",  value: member.years_experience },
      { label: "Work Email",        value: member.work_email },
    ]},
    { title: "Qualifications", fields: [
      { label: "Highest Qualification", value: member.highest_qualification },
      { label: "Institution",           value: member.institution },
      { label: "Year Graduated",        value: member.year_graduated },
      { label: "Professional Certs",    value: member.professional_certs },
    ]},
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>My Profile</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Your membership application details</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {sections.map(({ title, fields }) => (
          <div key={title} style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0", overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
              fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
              background: "#F8FAFC" }}>{title}</div>
            <div style={{ padding: "4px 0" }}>
              {fields.map(({ label, value }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between",
                  padding: "12px 20px", borderBottom: "1px solid #F8FAFC" }}>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem", fontWeight: 600 }}>{label}</span>
                  <span style={{ color: "var(--navy)", fontSize: "0.8125rem", maxWidth: "55%", textAlign: "right" }}>
                    {value || "â€”"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
