"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import {
  CheckCircle, Clock, XCircle, AlertCircle,
  CreditCard, Award, FileText, ArrowRight, User, RefreshCw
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
      <div style={{ maxWidth: 560, margin: "40px auto", padding: "0 16px" }}>
        {/* Welcome banner */}
        <div style={{ background: "var(--navy)", borderRadius: 20, padding: "32px",
          marginBottom: 24, textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.04,
            backgroundImage: "radial-gradient(circle,rgba(91,191,62,1) 1px,transparent 1px)",
            backgroundSize: "28px 28px", pointerEvents: "none" }} />
          <div style={{ position: "relative" }}>
            <div style={{ width: 64, height: 64, borderRadius: "50%",
              background: "rgba(91,191,62,0.15)", border: "2px solid rgba(91,191,62,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px" }}>
              <User size={28} strokeWidth={1.5} style={{ color: "var(--green-mid)" }} />
            </div>
            <h2 style={{ fontWeight: 800, fontSize: "1.375rem", color: "white",
              marginBottom: 8, letterSpacing: "-0.02em" }}>
              Welcome to IIA Ghana!
            </h2>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem",
              lineHeight: 1.7, maxWidth: 380, margin: "0 auto" }}>
              Your account is active. To access your full member portal, complete your membership application below.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div style={{ background: "white", borderRadius: 16, padding: "28px",
          border: "1px solid #E2E8F0", marginBottom: 20 }}>
          <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
            marginBottom: 20 }}>How it works</div>
          {[
            { num: "1", title: "Complete your application",  desc: "Fill in your personal, academic and work details", done: false },
            { num: "2", title: "Pay the registration fee",   desc: "GHS 100 via MTN MoMo, Ecobank or GCB Bank",        done: false },
            { num: "3", title: "Secretariat review",         desc: "IIA Ghana reviews your application — usually within 5–10 working days", done: false },
            { num: "4", title: "Get your member number",     desc: "Receive your official member number and access the full portal", done: false },
          ].map(({ num, title, desc }) => (
            <div key={num} style={{ display: "flex", gap: 16, marginBottom: 20,
              paddingBottom: 20, borderBottom: "1px solid #F1F5F9" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                background: "var(--navy)", display: "flex", alignItems: "center",
                justifyContent: "center" }}>
                <span style={{ color: "white", fontWeight: 800, fontSize: "0.875rem" }}>{num}</span>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9rem",
                  marginBottom: 3 }}>{title}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem",
                  lineHeight: 1.6 }}>{desc}</div>
              </div>
            </div>
          ))}
          <Link href="/membership/register"
            style={{ display: "flex", alignItems: "center", justifyContent: "center",
              gap: 8, width: "100%", padding: "14px 24px",
              background: "var(--green)", color: "white", borderRadius: 10,
              textDecoration: "none", fontWeight: 700, fontSize: "0.9375rem",
              boxShadow: "0 4px 16px rgba(91,191,62,0.35)" }}>
            Start My Application <ArrowRight size={16} />
          </Link>
        </div>

        <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "0.8125rem" }}>
          Already submitted?{" "}
          <a href="mailto:info@iiaghana.com.gh"
            style={{ color: "var(--green-dark)", fontWeight: 600, textDecoration: "none" }}>
            Contact the Secretariat
          </a>
        </p>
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

      {/* Renewal reminder — show for approved members whose subscription is due soon or overdue */}
      {member.status === "approved" && member.subscription_due_date && (() => {
        const dueDate  = new Date(member.subscription_due_date);
        const daysLeft = Math.ceil((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
        const overdue  = daysLeft < 0;
        const dueSoon  = daysLeft >= 0 && daysLeft <= 60;
        if (!overdue && !dueSoon) return null;
        return (
          <div style={{ background: overdue ? "#FEF2F2" : "#FEF3C7",
            border: `2px solid ${overdue ? "#FECACA" : "#FCD34D"}`,
            borderRadius: 14, padding: "16px 20px", marginBottom: 20,
            display: "flex", alignItems: "center",
            justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <RefreshCw size={20} style={{ color: overdue ? "#DC2626" : "#D97706",
                flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.9375rem",
                  color: overdue ? "#991B1B" : "#92400E" }}>
                  {overdue ? "Subscription Overdue" : `Subscription due in ${daysLeft} day${daysLeft === 1 ? "" : "s"}`}
                </div>
                <div style={{ color: overdue ? "#991B1B" : "#92400E",
                  fontSize: "0.8125rem", opacity: 0.8 }}>
                  {overdue
                    ? "Renew now to keep your membership active"
                    : `Due ${dueDate.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`}
                </div>
              </div>
            </div>
            <Link href="/portal/renewal"
              style={{ display: "inline-flex", alignItems: "center", gap: 7,
                padding: "8px 16px", background: overdue ? "#DC2626" : "#D97706",
                color: "white", borderRadius: 10, textDecoration: "none",
                fontWeight: 700, fontSize: "0.8125rem", flexShrink: 0 }}>
              Renew Now <ArrowRight size={14} />
            </Link>
          </div>
        );
      })()}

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
