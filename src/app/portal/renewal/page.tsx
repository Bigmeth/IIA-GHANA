"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { RefreshCw, CheckCircle, AlertCircle, Clock, CreditCard, ArrowRight } from "lucide-react";

export default function RenewalPage() {
  const [member,  setMember]  = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      let { data } = await supabase.from("members").select("*")
        .eq("user_id", session.user.id).maybeSingle();
      if (!data) {
        const res = await supabase.from("members").select("*")
          .eq("email", session.user.email).maybeSingle();
        data = res.data;
      }
      setMember(data);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }}>
      <div style={{ width: 36, height: 36, border: "3px solid rgba(13,43,110,0.1)",
        borderTopColor: "var(--green)", borderRadius: "50%",
        animation: "spin 0.8s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!member) return (
    <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>
      No membership record found.
    </div>
  );

  const dueDate     = member.subscription_due_date
    ? new Date(member.subscription_due_date) : null;
  const today       = new Date();
  const daysLeft    = dueDate
    ? Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)) : null;
  const isOverdue   = daysLeft !== null && daysLeft < 0;
  const isDueSoon   = daysLeft !== null && daysLeft >= 0 && daysLeft <= 60;
  const isUpToDate  = member.subscription_status === "paid" && !isOverdue;

  const statusBanner = () => {
    if (isUpToDate) return {
      icon: CheckCircle, color: "#15803D", bg: "#F0FDF4", border: "#BBF7D0",
      title: "Subscription Up to Date",
      desc: `Your annual subscription is active${dueDate
        ? ` and renews on ${dueDate.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`
        : ""}.`,
    };
    if (isOverdue) return {
      icon: AlertCircle, color: "#DC2626", bg: "#FEF2F2", border: "#FECACA",
      title: "Subscription Overdue",
      desc: `Your annual subscription was due on ${dueDate?.toLocaleDateString("en-GB",
        { day: "numeric", month: "long", year: "numeric" })}. Please renew immediately to keep your membership active.`,
    };
    if (isDueSoon) return {
      icon: Clock, color: "#D97706", bg: "#FEF3C7", border: "#FCD34D",
      title: `Renewal Due in ${daysLeft} Day${daysLeft === 1 ? "" : "s"}`,
      desc: `Your annual subscription expires on ${dueDate?.toLocaleDateString("en-GB",
        { day: "numeric", month: "long", year: "numeric" })}. Renew early to avoid interruption.`,
    };
    return {
      icon: RefreshCw, color: "var(--navy)", bg: "var(--navy-pale)", border: "#C7D6F5",
      title: "Annual Renewal",
      desc: "Keep your IIA Ghana membership active by paying your annual subscription.",
    };
  };

  const banner = statusBanner();
  const BannerIcon = banner.icon;

  const fees = [
    { label: "Annual Subscription Fee", amount: "GHS 900.00",
      paid: member.subscription_status === "paid",
      desc: "Due every year to maintain active membership" },
    { label: "Training Levy",            amount: "GHS 350.00",
      paid: member.training_levy_paid,
      desc: "Grants access to IIA Ghana training programmes" },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>
          Renewal & Subscription
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
          Keep your IIA Ghana membership active
        </p>
      </div>

      {/* Status banner */}
      <div style={{ background: banner.bg, border: `2px solid ${banner.border}`,
        borderRadius: 16, padding: "24px 28px", marginBottom: 24,
        display: "flex", alignItems: "flex-start", gap: 16 }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "white",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <BannerIcon size={24} style={{ color: banner.color }} />
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: "1.125rem",
            color: banner.color, marginBottom: 6 }}>{banner.title}</div>
          <p style={{ color: banner.color, fontSize: "0.9rem",
            lineHeight: 1.65, opacity: 0.85, margin: 0 }}>{banner.desc}</p>
        </div>
      </div>

      {/* Fee cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
        {fees.map(({ label, amount, paid, desc }) => (
          <div key={label} style={{ background: "white", borderRadius: 14,
            padding: "18px 22px", border: `1.5px solid ${paid ? "#BBF7D0" : "#FCD34D"}`,
            display: "flex", alignItems: "center",
            justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 42, height: 42, borderRadius: 10,
                background: paid ? "#D1FAE5" : "#FEF3C7",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0 }}>
                <CreditCard size={19} strokeWidth={1.75}
                  style={{ color: paid ? "#065F46" : "#D97706" }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "var(--navy)",
                  fontSize: "0.9375rem" }}>{label}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem",
                  marginTop: 2 }}>{desc}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontWeight: 800, fontSize: "1.125rem",
                color: "var(--navy)" }}>{amount}</div>
              <span style={{ fontSize: "0.75rem", fontWeight: 700,
                padding: "4px 10px", borderRadius: 100,
                color: paid ? "#065F46" : "#92400E",
                background: paid ? "#D1FAE5" : "#FEF3C7" }}>
                {paid ? "✓ Paid" : "Outstanding"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* How to renew */}
      <div style={{ background: "var(--navy)", borderRadius: 16, padding: "24px 28px" }}>
        <div style={{ fontWeight: 700, color: "white", fontSize: "0.9375rem",
          marginBottom: 16 }}>How to Renew</div>
        <div style={{ display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12,
          marginBottom: 16 }}>
          {[
            { bank: "MTN MoMo",      acc: "0545849143",    type: "Mobile Money"     },
            { bank: "Ecobank Ghana", acc: "1441002454926", type: "Cedi Account"      },
            { bank: "GCB Bank",      acc: "1051180000078", type: "Ministries Branch" },
          ].map(({ bank, acc, type }) => (
            <div key={bank} style={{ background: "rgba(255,255,255,0.06)",
              borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ color: "white", fontWeight: 700,
                fontSize: "0.8125rem" }}>{bank}</div>
              <div style={{ color: "rgba(255,255,255,0.45)",
                fontSize: "0.75rem" }}>{type}</div>
              <div style={{ color: "var(--green-mid)", fontWeight: 600,
                fontSize: "0.8125rem", marginTop: 4 }}>{acc}</div>
            </div>
          ))}
        </div>
        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem",
          lineHeight: 1.65, marginBottom: 16 }}>
          Account Name: <strong style={{ color: "white" }}>
            The Institute of Internal Auditors, Ghana</strong><br />
          After payment, email your receipt to:{" "}
          <strong style={{ color: "var(--green-mid)" }}>info@iiaghana.com.gh</strong>
          {" "}or upload it on the Payments page.
        </p>
        <a href="/portal/payments"
          style={{ display: "inline-flex", alignItems: "center", gap: 8,
            padding: "10px 18px", background: "var(--green)", color: "white",
            borderRadius: 10, textDecoration: "none", fontWeight: 700,
            fontSize: "0.875rem" }}>
          Upload Payment Receipt <ArrowRight size={15} />
        </a>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
