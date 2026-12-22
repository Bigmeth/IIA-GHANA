"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import {
  CheckCircle, Clock, XCircle, AlertCircle,
  CreditCard, Award, FileText, ArrowRight, User
} from "lucide-react";

export default function PortalPage() {
  const [member,  setMember]  = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMember = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      // Try by user_id first (most reliable), fallback to email
      let { data } = await supabase
        .from("members")
        .select("*")
        .eq("user_id", session.user.id)
        .single();

      // Fallback to email if user_id not found
      if (!data) {
        const res = await supabase
          .from("members")
          .select("*")
          .eq("email", session.user.email)
          .single();
        data = res.data;
      }

      setMember(data);
      setLoading(false);
    };
    fetchMember();
  }, []);

  const statusConfig: Record<string, { label: string; icon: any; color: string; bg: string; desc: string }> = {
    pending:      { label: "Pending Review",  icon: Clock,         color: "#92400E", bg: "#FEF3C7", desc: "Your application is awaiting review by the IIA Ghana Secretariat." },
    under_review: { label: "Under Review",    icon: AlertCircle,   color: "#1E40AF", bg: "#DBEAFE", desc: "Your application is currently being reviewed by our team." },
    provisional:  { label: "Provisionally Accepted", icon: CheckCircle, color: "#3730A3", bg: "#E0E7FF", desc: "Your application has been provisionally accepted. Please complete your payment." },
    approved:     { label: "Active Member",   icon: CheckCircle,   color: "#065F46", bg: "#D1FAE5", desc: "Congratulations! You are an active member of IIA Ghana." },
    rejected:     { label: "Not Approved",    icon: XCircle,       color: "#991B1B", bg: "#FEE2E2", desc: "Your application was not approved. Please contact the Secretariat for more information." },
  };

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }}>
        <div style={{ width: 36, height: 36, border: "3px solid rgba(13,43,110,0.1)",
          borderTopColor: "var(--green)", borderRadius: "50%",
          animation: "spin 0.8s linear infinite" }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!member) {
    return (
      <div style={{ textAlign: "center", padding: "60px 24px" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#FEF3C7",
          display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
          <AlertCircle size={28} style={{ color: "#D97706" }} />
        </div>
        <h2 style={{ fontWeight: 700, color: "var(--navy)", marginBottom: 10 }}>
          No Application Found
        </h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: 24, maxWidth: 400, margin: "0 auto 24px" }}>
          We couldn&apos;t find a membership application linked to your email address.
          Have you applied for membership?
        </p>
        <Link href="/membership/register" className="btn btn-lg btn-green">
          Apply for Membership <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const sc = statusConfig[member.status] || statusConfig.pending;
  const StatusIcon = sc.icon;

  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)",
          letterSpacing: "-0.025em", marginBottom: 4 }}>
          Welcome, {member.first_name}! 👋
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
          Here is your IIA Ghana membership overview.
        </p>
      </div>

      {/* Status card */}
      <div style={{ background: sc.bg, border: `2px solid ${sc.color}30`,
        borderRadius: 16, padding: "24px 28px", marginBottom: 24,
        display: "flex", alignItems: "flex-start", gap: 16 }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "white",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <StatusIcon size={24} strokeWidth={2} style={{ color: sc.color }} />
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: "1.125rem", color: sc.color,
            marginBottom: 4 }}>{sc.label}</div>
          <p style={{ color: sc.color, fontSize: "0.9rem", lineHeight: 1.65,
            opacity: 0.8 }}>{sc.desc}</p>
        </div>
      </div>

      {/* Details grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}
        className="lg-grid-2col">

        {/* Member info */}
        <div style={{ background: "white", borderRadius: 16, padding: "24px",
          border: "1px solid #E2E8F0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--navy-pale)",
              display: "flex", alignItems: "center", justifyContent: "center" }}>
              <User size={18} strokeWidth={1.75} style={{ color: "var(--navy)" }} />
            </div>
            <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
              My Details
            </div>
          </div>
          {[
            { label: "Full Name",      value: `${member.first_name} ${member.other_names || ""} ${member.last_name}`.trim() },
            { label: "Email",          value: member.email },
            { label: "Phone",          value: member.phone },
            { label: "Category",       value: member.membership_category || "—" },
            { label: "Ref Number",     value: member.ref_number },
            { label: "Member Number",  value: member.member_number || "Pending approval" },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between",
              padding: "8px 0", borderBottom: "1px solid #F8FAFC" }}>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem",
                fontWeight: 600 }}>{label}</span>
              <span style={{ color: "var(--navy)", fontSize: "0.8125rem",
                maxWidth: "55%", textAlign: "right" }}>{value || "—"}</span>
            </div>
          ))}
        </div>

        {/* Payment status */}
        <div style={{ background: "white", borderRadius: 16, padding: "24px",
          border: "1px solid #E2E8F0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--green-pale)",
              display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CreditCard size={18} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
            </div>
            <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
              Payment Status
            </div>
          </div>
          {[
            {
              label: "Registration Fee (GHS 100)",
              paid: member.payment_verified,
              note: member.payment_method || "—"
            },
            {
              label: "Annual Subscription (GHS 900)",
              paid: member.subscription_status === "paid",
              note: member.subscription_status === "paid" ? "Paid" : "Outstanding"
            },
            {
              label: "Training Levy (GHS 350)",
              paid: member.training_levy_paid,
              note: member.training_levy_paid ? "Paid" : "Outstanding"
            },
          ].map(({ label, paid, note }) => (
            <div key={label} style={{ display: "flex", alignItems: "center",
              justifyContent: "space-between", padding: "10px 0",
              borderBottom: "1px solid #F8FAFC" }}>
              <span style={{ color: "var(--text-secondary)", fontSize: "0.8125rem" }}>{label}</span>
              <span style={{ fontSize: "0.75rem", fontWeight: 600, padding: "3px 8px",
                borderRadius: 100,
                color: paid ? "#065F46" : "#92400E",
                background: paid ? "#D1FAE5" : "#FEF3C7" }}>
                {paid ? "✓ Paid" : "Pending"}
              </span>
            </div>
          ))}

          <div style={{ marginTop: 20, padding: "12px 14px", background: "var(--navy-pale)",
            borderRadius: 10 }}>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.65 }}>
              To make payments contact the Secretariat:<br />
              <strong style={{ color: "var(--navy)" }}>+233 302 684 879</strong> ·{" "}
              <strong style={{ color: "var(--navy)" }}>info@iiaghana.com.gh</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Next steps */}
      {member.status !== "approved" && (
        <div style={{ background: "var(--navy)", borderRadius: 16, padding: "24px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <Award size={20} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
            <div style={{ fontWeight: 700, color: "white", fontSize: "0.9375rem" }}>
              Next Steps
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { done: true,                        text: "Submit membership application" },
              { done: member.payment_verified,     text: "Pay registration fee — GHS 100.00" },
              { done: member.status === "approved" || member.status === "provisional", text: "Application reviewed and accepted" },
              { done: member.subscription_status === "paid", text: "Pay annual subscription — GHS 900.00" },
              { done: member.training_levy_paid,   text: "Pay training levy — GHS 350.00" },
            ].map(({ done, text }, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
                  background: done ? "var(--green)" : "rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {done
                    ? <CheckCircle size={14} strokeWidth={2.5} style={{ color: "white" }} />
                    : <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.65rem",
                        fontWeight: 800 }}>{i + 1}</span>
                  }
                </div>
                <span style={{ color: done ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.5)",
                  fontSize: "0.875rem",
                  textDecoration: done ? "line-through" : "none" }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active member card */}
      {member.status === "approved" && (
        <div style={{ background: "linear-gradient(135deg, var(--green-dark), var(--green))",
          borderRadius: 16, padding: "28px", textAlign: "center",
          boxShadow: "0 8px 32px rgba(91,191,62,0.3)" }}>
          <Award size={40} strokeWidth={1.5} style={{ color: "white", margin: "0 auto 12px" }} />
          <div style={{ color: "white", fontWeight: 800, fontSize: "1.25rem", marginBottom: 4 }}>
            Active IIA Ghana Member
          </div>
          <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.875rem", marginBottom: 16 }}>
            Member No: <strong>{member.member_number}</strong>
          </div>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8125rem" }}>
            {member.membership_category}
          </div>
        </div>
      )}
    </div>
  );
}
