"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Download, BarChart2, Users, CreditCard, TrendingUp } from "lucide-react";

export default function ReportsPage() {
  const [data, setData]     = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const [members, payments, enquiries] = await Promise.all([
        supabase.from("members").select("ref_number, first_name, last_name, email, status, membership_category, region, payment_verified, created_at"),
        supabase.from("members").select("payment_method, payment_verified"),
        supabase.from("enquiries").select("status, created_at"),
      ]);
      setData({
        members:   members.data || [],
        payments:  payments.data || [],
        enquiries: enquiries.data || [],
      });
      setLoading(false);
    };
    fetch();
  }, []);

  const exportReport = (title: string, rows: any[], headers: string[]) => {
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${title}-${Date.now()}.csv`; a.click();
  };

  const membersByRegion = () => {
    const regions: Record<string, number> = {};
    (data.members || []).forEach((m: any) => {
      const r = m.region || "Unknown";
      regions[r] = (regions[r] || 0) + 1;
    });
    return Object.entries(regions).sort((a, b) => b[1] - a[1]);
  };

  const membersByCategory = () => {
    const full = (data.members || []).filter((m: any) => m.membership_category?.includes("Full")).length;
    const assoc = (data.members || []).filter((m: any) => m.membership_category?.includes("Associate")).length;
    return { full, assoc };
  };

  const paymentByMethod = () => {
    const methods: Record<string, number> = {};
    (data.payments || []).forEach((p: any) => {
      const m = p.payment_method || "Unknown";
      methods[m] = (methods[m] || 0) + 1;
    });
    return Object.entries(methods).sort((a, b) => b[1] - a[1]);
  };

  const { full, assoc } = membersByCategory();
  const total = (data.members || []).length;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>Reports</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Live data from the IIA Ghana database</p>
        </div>
      </div>

      {loading ? (
        <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)" }}>Loading reports...</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Summary cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}
            className="dashboard-stats-grid">
            {[
              { label: "Total Applications", value: total,                                                              icon: BarChart2,  color: "var(--navy)",       bg: "var(--navy-pale)"  },
              { label: "Full Members",        value: full,                                                               icon: Users,     color: "var(--green-dark)", bg: "var(--green-pale)" },
              { label: "Associate Members",   value: assoc,                                                              icon: Users,     color: "#7C3AED",           bg: "#EDE9FE"           },
              { label: "Payments Verified",   value: (data.payments || []).filter((p: any) => p.payment_verified).length, icon: CreditCard,color: "#065F46",           bg: "#D1FAE5"           },
            ].map(({ label, value, icon: Icon, color, bg }) => (
              <div key={label} style={{ background: "white", borderRadius: 14, padding: "20px",
                border: "1px solid #E2E8F0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 600,
                      textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>{label}</div>
                    <div style={{ fontWeight: 800, fontSize: "2rem", color: "var(--navy)",
                      letterSpacing: "-0.03em", lineHeight: 1 }}>{value}</div>
                  </div>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: bg,
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={19} strokeWidth={1.75} style={{ color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Members by region */}
          <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
            overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
              display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 700, color: "var(--navy)" }}>Members by Region</div>
              <button onClick={() => exportReport("members-by-region",
                membersByRegion(), ["Region", "Count"])}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px",
                  background: "var(--navy-pale)", border: "none", borderRadius: 8,
                  cursor: "pointer", color: "var(--navy)", fontSize: "0.8125rem",
                  fontWeight: 600, fontFamily: "inherit" }}>
                <Download size={13} /> Export
              </button>
            </div>
            <div style={{ padding: 20 }}>
              {membersByRegion().map(([region, count]) => (
                <div key={region} style={{ display: "flex", alignItems: "center", gap: 12,
                  marginBottom: 12 }}>
                  <div style={{ width: 120, color: "var(--navy)", fontSize: "0.875rem",
                    fontWeight: 500, flexShrink: 0 }}>{region}</div>
                  <div style={{ flex: 1, background: "#F1F5F9", borderRadius: 100, height: 10, overflow: "hidden" }}>
                    <div style={{ height: "100%", background: "var(--green)",
                      width: `${total > 0 ? (count / total) * 100 : 0}%`,
                      borderRadius: 100, transition: "width 0.5s ease" }} />
                  </div>
                  <div style={{ width: 32, textAlign: "right", fontWeight: 700,
                    color: "var(--navy)", fontSize: "0.875rem" }}>{count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment methods */}
          <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
            overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
              display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 700, color: "var(--navy)" }}>Payment Methods Used</div>
              <button onClick={() => exportReport("payment-methods",
                paymentByMethod(), ["Method", "Count"])}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px",
                  background: "var(--navy-pale)", border: "none", borderRadius: 8,
                  cursor: "pointer", color: "var(--navy)", fontSize: "0.8125rem",
                  fontWeight: 600, fontFamily: "inherit" }}>
                <Download size={13} /> Export
              </button>
            </div>
            <div style={{ padding: 20 }}>
              {paymentByMethod().map(([method, count]) => (
                <div key={method} style={{ display: "flex", alignItems: "center", gap: 12,
                  marginBottom: 12 }}>
                  <div style={{ width: 180, color: "var(--navy)", fontSize: "0.875rem",
                    fontWeight: 500, flexShrink: 0 }}>{method}</div>
                  <div style={{ flex: 1, background: "#F1F5F9", borderRadius: 100, height: 10, overflow: "hidden" }}>
                    <div style={{ height: "100%", background: "var(--navy)",
                      width: `${total > 0 ? (count / total) * 100 : 0}%`,
                      borderRadius: 100 }} />
                  </div>
                  <div style={{ width: 32, textAlign: "right", fontWeight: 700,
                    color: "var(--navy)", fontSize: "0.875rem" }}>{count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Export full report */}
          <div style={{ background: "var(--navy)", borderRadius: 16, padding: "24px 28px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ color: "white", fontWeight: 700, fontSize: "1rem", marginBottom: 4 }}>
                Export Full Database Report
              </div>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem" }}>
                Download all application data as CSV for Excel
              </p>
            </div>
            <button onClick={() => exportReport("full-report",
              (data.members || []).map((m: any) => [
                m.ref_number, m.first_name, m.last_name, m.email,
                m.membership_category, m.status, m.region,
                new Date(m.created_at).toLocaleDateString()
              ]),
              ["Ref", "First Name", "Last Name", "Email", "Category", "Status", "Region", "Date"]
            )}
              style={{ display: "flex", alignItems: "center", gap: 7, padding: "11px 20px",
                background: "var(--green)", color: "white", border: "none", borderRadius: 10,
                cursor: "pointer", fontSize: "0.9rem", fontWeight: 700, fontFamily: "inherit" }}>
              <Download size={16} /> Download Full Report (CSV)
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
