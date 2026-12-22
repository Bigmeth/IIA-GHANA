"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { CreditCard, CheckCircle, AlertCircle } from "lucide-react";

export default function PortalPaymentsPage() {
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
  if (!member)  return <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>No data found.</div>;

  const payments = [
    { label: "Registration Fee",    amount: "GHS 100.00", paid: member.payment_verified,         method: member.payment_method,  date: member.payment_verified_at },
    { label: "Annual Subscription", amount: "GHS 900.00", paid: member.subscription_status === "paid", method: "Bank Transfer",   date: member.subscription_paid_at },
    { label: "Training Levy",       amount: "GHS 350.00", paid: member.training_levy_paid,        method: "Bank Transfer",         date: null },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>My Payments</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Your payment history and outstanding fees</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
        {payments.map(({ label, amount, paid, method, date }) => (
          <div key={label} style={{ background: "white", borderRadius: 16, padding: "20px 24px",
            border: `1.5px solid ${paid ? "#BBF7D0" : "#FCD34D"}`,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12,
                background: paid ? "#D1FAE5" : "#FEF3C7",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <CreditCard size={20} strokeWidth={1.75}
                  style={{ color: paid ? "#065F46" : "#D97706" }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>{label}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem", marginTop: 2 }}>
                  {paid ? `Paid via ${method || "Bank"}` : "Payment outstanding"}
                  {date ? ` Â· ${new Date(date).toLocaleDateString("en-GB")}` : ""}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontWeight: 800, fontSize: "1.125rem", color: "var(--navy)" }}>{amount}</div>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, padding: "4px 10px",
                borderRadius: 100,
                color: paid ? "#065F46" : "#92400E",
                background: paid ? "#D1FAE5" : "#FEF3C7" }}>
                {paid ? "âœ“ Paid" : "Pending"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* How to pay */}
      <div style={{ background: "var(--navy)", borderRadius: 16, padding: "24px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <AlertCircle size={18} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
          <div style={{ fontWeight: 700, color: "white" }}>How to Make Payment</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
          {[
            { bank: "MTN MoMo",      acc: "0545849143",    type: "Mobile Money" },
            { bank: "Ecobank Ghana", acc: "1441002454926", type: "Cedi Account" },
            { bank: "GCB Bank",      acc: "1051180000078", type: "Ministries Branch" },
          ].map(({ bank, acc, type }) => (
            <div key={bank} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10,
              padding: "12px 14px" }}>
              <div style={{ color: "white", fontWeight: 700, fontSize: "0.8125rem" }}>{bank}</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem" }}>{type}</div>
              <div style={{ color: "var(--green-mid)", fontWeight: 600, fontSize: "0.8125rem",
                marginTop: 4 }}>{acc}</div>
            </div>
          ))}
        </div>
        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem", lineHeight: 1.65 }}>
          Account Name: <strong style={{ color: "white" }}>The Institute of Internal Auditors, Ghana</strong><br />
          After payment, send your receipt to: <strong style={{ color: "var(--green-mid)" }}>info@iiaghana.com.gh</strong>
        </p>
      </div>
    </div>
  );
}
