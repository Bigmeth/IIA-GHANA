"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Printer, ArrowLeft } from "lucide-react";
import IIALogo from "@/components/IIALogo";

export default function PrintMemberPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.replace("/dashboard/login"); return; }
      if (session.user.user_metadata?.role === "member") { router.replace("/portal"); return; }

      const { data } = await supabase
        .from("members")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      setMember(data);
      setLoading(false);
    };
    load();
  }, [id, router]);

  if (loading) return (
    <div style={{ padding: 80, textAlign: "center", color: "#64748B", fontFamily: "Arial, sans-serif" }}>
      Loading member profile...
    </div>
  );

  if (!member) return (
    <div style={{ padding: 80, textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <p style={{ color: "#991B1B", fontWeight: 700 }}>Member record not found, or you are not authorised to view it.</p>
      <Link href="/dashboard/members" style={{ color: "#0D2B6E" }}>← Back to Member Directory</Link>
    </div>
  );

  const fullName = `${member.first_name ?? ""} ${member.other_names ?? ""} ${member.last_name ?? ""}`.trim()
    .replace(/\s+/g, " ");

  const Row = ({ label, value }: { label: string; value: string | null | undefined }) => (
    <tr>
      <td style={{ padding: "7px 12px", borderBottom: "1px solid #E8EEF4",
        color: "#5B7392", fontSize: 11, fontWeight: 700, width: "34%", verticalAlign: "top" }}>
        {label}
      </td>
      <td style={{ padding: "7px 12px", borderBottom: "1px solid #E8EEF4",
        color: "#0D2B6E", fontSize: 12, fontWeight: 600, verticalAlign: "top" }}>
        {value && value !== "" ? value : "—"}
      </td>
    </tr>
  );

  const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <div style={{ margin: "22px 0 8px", paddingBottom: 5, borderBottom: "2px solid #0D2B6E" }}>
      <span style={{ color: "#0D2B6E", fontWeight: 800, fontSize: 12,
        letterSpacing: "0.08em", textTransform: "uppercase" }}>{children}</span>
    </div>
  );

  return (
    <div style={{ background: "#EEF2F7", minHeight: "100vh", padding: 24, fontFamily: "Arial, sans-serif" }}>

      {/* Toolbar — hidden when printing */}
      <div className="no-print" style={{ maxWidth: 780, margin: "0 auto 18px",
        display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <Link href="/dashboard/members" style={{ display: "inline-flex", alignItems: "center", gap: 6,
          color: "#0D2B6E", fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
          <ArrowLeft size={15} /> Back to Member Directory
        </Link>
        <button onClick={() => window.print()}
          style={{ display: "inline-flex", alignItems: "center", gap: 7,
            padding: "10px 18px", background: "#0D2B6E", color: "white", border: "none",
            borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
          <Printer size={15} /> Print / Save as PDF
        </button>
      </div>

      {/* ── A4 sheet ── */}
      <div id="print-sheet" style={{ maxWidth: 780, margin: "0 auto", background: "white",
        padding: "44px 48px", borderRadius: 6, boxShadow: "0 4px 20px rgba(0,0,0,0.10)" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          paddingBottom: 16, borderBottom: "4px solid #5BBF3E" }}>
          <div>
            <IIALogo variant="dark" size="sm" />
            <div style={{ marginTop: 10, color: "#5B7392", fontSize: 10, lineHeight: 1.7 }}>
              The Institute of Internal Auditors, Ghana<br />
              Association Building, Civil Servants Housing, 2nd Floor, Accra<br />
              +233 302 684 879 · info@iiaghana.com.gh · www.iiaghana.com.gh
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "#5B7392", fontSize: 10, fontWeight: 700,
              letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
              Member Profile
            </div>
            <div style={{ color: "#0D2B6E", fontWeight: 900, fontSize: 18,
              fontFamily: "monospace", letterSpacing: "0.04em" }}>
              {member.member_number || "—"}
            </div>
            <div style={{ marginTop: 8, display: "inline-block", fontSize: 10, fontWeight: 800,
              padding: "4px 12px", borderRadius: 100,
              color: member.status === "approved" ? "#065F46" : "#92400E",
              background: member.status === "approved" ? "#D1FAE5" : "#FEF3C7",
              textTransform: "uppercase", letterSpacing: "0.06em" }}>
              {member.status === "approved" ? "Active Member" : member.status?.replace("_", " ")}
            </div>
          </div>
        </div>

        {/* Name banner */}
        <div style={{ background: "#0D2B6E", borderRadius: 8, padding: "14px 20px",
          margin: "20px 0 4px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "white", fontWeight: 800, fontSize: 16 }}>{fullName}</span>
          <span style={{ color: "#5BBF3E", fontWeight: 700, fontSize: 11 }}>
            {member.membership_category || "—"}
          </span>
        </div>

        {/* Personal */}
        <SectionTitle>Personal Information</SectionTitle>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <Row label="Full Name"       value={fullName} />
            <Row label="Date of Birth"   value={member.date_of_birth} />
            <Row label="Gender"          value={member.gender} />
            <Row label="Nationality"     value={member.nationality} />
          </tbody>
        </table>

        {/* Contact */}
        <SectionTitle>Contact Information</SectionTitle>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <Row label="Email"           value={member.email} />
            <Row label="Phone"           value={member.phone} />
            <Row label="Alternative Phone" value={member.alt_phone} />
            <Row label="Home Address"    value={member.home_address} />
            <Row label="City / Town"     value={member.city} />
            <Row label="Region"          value={member.region} />
            <Row label="Digital Address" value={member.digital_address} />
          </tbody>
        </table>

        {/* Employment */}
        <SectionTitle>Employment</SectionTitle>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <Row label="Employer / Organisation" value={member.employer} />
            <Row label="Job Title"              value={member.job_title} />
            <Row label="Department"             value={member.department} />
            <Row label="Years of Experience"    value={member.years_experience} />
            <Row label="Work Email"             value={member.work_email} />
          </tbody>
        </table>

        {/* Qualifications */}
        <SectionTitle>Academic & Professional Qualifications</SectionTitle>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <Row label="Highest Qualification" value={member.highest_qualification} />
            <Row label="Institution"           value={member.institution} />
            <Row label="Year Graduated"         value={member.year_graduated} />
            <Row label="Professional Certifications" value={member.professional_certs} />
          </tbody>
        </table>

        {/* Membership & payment */}
        <SectionTitle>Membership & Payment Status</SectionTitle>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <Row label="Reference Number"     value={member.ref_number} />
            <Row label="Membership Category"  value={member.membership_category} />
            <Row label="Application Date" value={
              member.created_at ? new Date(member.created_at).toLocaleDateString("en-GB") : null} />
            <Row label="Approval Date" value={
              member.approved_at ? new Date(member.approved_at).toLocaleDateString("en-GB") : null} />
            <Row label="Registration Fee (GHS 100)" value={
              member.payment_verified ? "Paid — Verified" : "Pending"} />
            <Row label="Annual Subscription (GHS 900)" value={
              member.subscription_status === "paid" ? "Paid" : "Outstanding"} />
            <Row label="Training Levy (GHS 350)" value={
              member.training_levy_paid ? "Paid" : "Outstanding"} />
          </tbody>
        </table>

        {/* Footer */}
        <div style={{ marginTop: 34, paddingTop: 14, borderTop: "1px solid #E8EEF4",
          display: "flex", justifyContent: "space-between", color: "#8CA3C0", fontSize: 9 }}>
          <span>IIA Ghana Member Profile · Confidential</span>
          <span>Printed {new Date().toLocaleDateString("en-GB")} · {member.ref_number}</span>
        </div>
      </div>

      <style>{`
        @media print {
          body { background: white !important; }
          .no-print { display: none !important; }
          #print-sheet { box-shadow: none !important; border-radius: 0 !important;
            max-width: 100% !important; margin: 0 !important; }
        }
        @page { size: A4; margin: 12mm; }
      `}</style>
    </div>
  );
}
