"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from "recharts";
import {
  Users, FileText, CreditCard, MessageSquare,
  Clock, CheckCircle, XCircle, AlertCircle,
  ArrowRight, TrendingUp, UserCheck, RefreshCw
} from "lucide-react";

interface Stats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  underReview: number;
  provisional: number;
  verifiedPayments: number;
  unverifiedPayments: number;
  unreadEnquiries: number;
  fullMembers: number;
  associateMembers: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    total: 0, pending: 0, approved: 0, rejected: 0,
    underReview: 0, provisional: 0, verifiedPayments: 0,
    unverifiedPayments: 0, unreadEnquiries: 0,
    fullMembers: 0, associateMembers: 0,
  });
  const [recentApps, setRecentApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [membersRes, enquiriesRes, recentRes] = await Promise.all([
        supabase.from("members").select("status, payment_verified, membership_category"),
        supabase.from("enquiries").select("status"),
        supabase.from("members").select("ref_number, first_name, last_name, email, membership_category, status, created_at, payment_verified")
          .order("created_at", { ascending: false }).limit(8),
      ]);

      const members = membersRes.data || [];
      const enquiries = enquiriesRes.data || [];

      setStats({
        total:               members.length,
        pending:             members.filter(m => m.status === "pending").length,
        approved:            members.filter(m => m.status === "approved").length,
        rejected:            members.filter(m => m.status === "rejected").length,
        underReview:         members.filter(m => m.status === "under_review").length,
        provisional:         members.filter(m => m.status === "provisional").length,
        verifiedPayments:    members.filter(m => m.payment_verified).length,
        unverifiedPayments:  members.filter(m => !m.payment_verified).length,
        unreadEnquiries:     enquiries.filter(e => e.status === "unread").length,
        fullMembers:         members.filter(m => m.membership_category?.includes("Full")).length,
        associateMembers:    members.filter(m => m.membership_category?.includes("Associate")).length,
      });

      setRecentApps(recentRes.data || []);
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const statCards = [
    { label: "Total Applications", value: stats.total,              icon: FileText,     color: "var(--navy)",      bg: "var(--navy-pale)"  },
    { label: "Pending Review",     value: stats.pending,            icon: Clock,        color: "#D97706",          bg: "#FEF3C7"           },
    { label: "Approved Members",   value: stats.approved,           icon: CheckCircle,  color: "var(--green-dark)",bg: "var(--green-pale)" },
    { label: "Payments to Verify", value: stats.unverifiedPayments, icon: CreditCard,   color: "#7C3AED",          bg: "#EDE9FE"           },
    { label: "Full Members",       value: stats.fullMembers,        icon: UserCheck,    color: "var(--navy)",      bg: "var(--navy-pale)"  },
    { label: "Associate Members",  value: stats.associateMembers,   icon: Users,        color: "var(--green-dark)",bg: "var(--green-pale)" },
    { label: "Unread Enquiries",   value: stats.unreadEnquiries,    icon: MessageSquare,color: "#DC2626",          bg: "#FEE2E2"           },
    { label: "Rejected",           value: stats.rejected,           icon: XCircle,      color: "#6B7280",          bg: "#F3F4F6"           },
  ];

  const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
    pending:      { label: "Pending",    bg: "#FEF3C7", color: "#92400E" },
    under_review: { label: "In Review",  bg: "#DBEAFE", color: "#1E40AF" },
    approved:     { label: "Approved",   bg: "#D1FAE5", color: "#065F46" },
    rejected:     { label: "Rejected",   bg: "#FEE2E2", color: "#991B1B" },
    provisional:  { label: "Provisional",bg: "#E0E7FF", color: "#3730A3" },
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)",
            letterSpacing: "-0.025em", marginBottom: 4 }}>
            Welcome Back 👋
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
            Here's what's happening at IIA Ghana today.
          </p>
        </div>
        <button onClick={fetchData}
          style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 16px",
            background: "white", border: "1px solid #E2E8F0", borderRadius: 10,
            cursor: "pointer", fontSize: "0.875rem", color: "var(--navy)", fontFamily: "inherit",
            fontWeight: 500 }}>
          <RefreshCw size={14} style={{ color: "var(--green-dark)" }} />
          Refresh
        </button>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}
        className="dashboard-stats-grid">
        {statCards.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} style={{ background: "white", borderRadius: 14, padding: "20px",
            border: "1px solid #E2E8F0", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.75rem",
                  fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em",
                  marginBottom: 8 }}>{label}</div>
                <div style={{ fontWeight: 800, fontSize: "2rem", color: "var(--navy)",
                  letterSpacing: "-0.03em", lineHeight: 1 }}>
                  {loading ? "—" : value}
                </div>
              </div>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: bg,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={19} strokeWidth={1.75} style={{ color }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}
        className="lg-grid-2col">

        {/* Applications by status — Pie chart */}
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
          boxShadow: "0 1px 3px rgba(0,0,0,0.04)", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9" }}>
            <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
              Applications by Status
            </div>
          </div>
          <div style={{ padding: "16px 20px" }}>
            {loading ? (
              <div style={{ height: 220, display: "flex", alignItems: "center",
                justifyContent: "center", color: "var(--text-muted)" }}>Loading...</div>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={[
                      { name: "Pending",     value: stats.pending,     fill: "#D97706" },
                      { name: "In Review",   value: stats.underReview, fill: "#1E40AF" },
                      { name: "Provisional", value: stats.provisional, fill: "#3730A3" },
                      { name: "Approved",    value: stats.approved,    fill: "#15803D" },
                      { name: "Rejected",    value: stats.rejected,    fill: "#DC2626" },
                    ].filter(d => d.value > 0)}
                    cx="50%" cy="50%"
                    innerRadius={55} outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {[
                      "#D97706","#1E40AF","#3730A3","#15803D","#DC2626"
                    ].map((color, i) => (
                      <Cell key={i} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0",
                      fontSize: 13, fontFamily: "inherit" }}
                  />
                  <Legend
                    iconType="circle" iconSize={9}
                    wrapperStyle={{ fontSize: 12, fontFamily: "inherit" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Membership & payments — Bar chart */}
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
          boxShadow: "0 1px 3px rgba(0,0,0,0.04)", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9" }}>
            <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
              Membership & Payments
            </div>
          </div>
          <div style={{ padding: "16px 20px" }}>
            {loading ? (
              <div style={{ height: 220, display: "flex", alignItems: "center",
                justifyContent: "center", color: "var(--text-muted)" }}>Loading...</div>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart
                  data={[
                    { name: "Full",       value: stats.fullMembers,       fill: "#0D2B6E" },
                    { name: "Associate",  value: stats.associateMembers,  fill: "#5BBF3E" },
                    { name: "Paid",       value: stats.verifiedPayments,  fill: "#15803D" },
                    { name: "Unpaid",     value: stats.unverifiedPayments,fill: "#D97706" },
                    { name: "Enquiries",  value: stats.unreadEnquiries,   fill: "#DC2626" },
                  ]}
                  margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fontFamily: "inherit" }}
                    axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fontFamily: "inherit" }}
                    axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0",
                      fontSize: 13, fontFamily: "inherit" }}
                    cursor={{ fill: "#F8FAFC" }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={40}>
                    {[
                      "#0D2B6E","#5BBF3E","#15803D","#D97706","#DC2626"
                    ].map((color, i) => (
                      <Cell key={i} fill={color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Recent applications */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)", overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #F1F5F9",
          display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem" }}>
            Recent Applications
          </div>
          <Link href="/dashboard/applications"
            style={{ display: "flex", alignItems: "center", gap: 5,
              color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600,
              textDecoration: "none" }}>
            View All <ArrowRight size={13} />
          </Link>
        </div>

        {loading ? (
          <div style={{ padding: "48px", textAlign: "center", color: "var(--text-muted)" }}>
            Loading...
          </div>
        ) : recentApps.length === 0 ? (
          <div style={{ padding: "48px", textAlign: "center" }}>
            <AlertCircle size={32} style={{ color: "var(--text-muted)", margin: "0 auto 12px" }} />
            <div style={{ color: "var(--text-muted)", fontWeight: 600 }}>No applications yet</div>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#F8FAFC" }}>
                  {["Ref Number", "Name", "Email", "Category", "Payment", "Status", "Date"].map(h => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: "left",
                      fontSize: "0.6875rem", fontWeight: 700, color: "var(--text-muted)",
                      textTransform: "uppercase", letterSpacing: "0.06em",
                      borderBottom: "1px solid #F1F5F9", whiteSpace: "nowrap" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentApps.map((app, i) => {
                  const sc = statusConfig[app.status] || statusConfig.pending;
                  return (
                    <tr key={app.ref_number}
                      style={{ borderBottom: i < recentApps.length - 1 ? "1px solid #F1F5F9" : "none",
                        transition: "background 0.1s" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLTableRowElement).style.background = "#F8FAFC"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLTableRowElement).style.background = "transparent"; }}>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ fontFamily: "monospace", fontSize: "0.8125rem",
                          color: "var(--navy)", fontWeight: 600 }}>{app.ref_number}</span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ fontWeight: 600, color: "var(--navy)", fontSize: "0.875rem" }}>
                          {app.first_name} {app.last_name}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ color: "var(--text-secondary)", fontSize: "0.8125rem" }}>{app.email}</span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ fontSize: "0.75rem", fontWeight: 600,
                          color: app.membership_category?.includes("Full") ? "var(--green-dark)" : "var(--navy)",
                          background: app.membership_category?.includes("Full") ? "var(--green-pale)" : "var(--navy-pale)",
                          padding: "3px 8px", borderRadius: 100 }}>
                          {app.membership_category?.includes("Full") ? "Full" : "Associate"}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ fontSize: "0.75rem", fontWeight: 600,
                          color: app.payment_verified ? "#065F46" : "#92400E",
                          background: app.payment_verified ? "#D1FAE5" : "#FEF3C7",
                          padding: "3px 8px", borderRadius: 100 }}>
                          {app.payment_verified ? "Verified" : "Pending"}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ fontSize: "0.75rem", fontWeight: 600,
                          color: sc.color, background: sc.bg,
                          padding: "3px 8px", borderRadius: 100 }}>
                          {sc.label}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                          {new Date(app.created_at).toLocaleDateString("en-GB", {
                            day: "2-digit", month: "short", year: "numeric"
                          })}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
