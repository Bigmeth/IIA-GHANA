"use client";
import { Shield, Users, Bell, Database } from "lucide-react";

export default function SettingsPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>Settings</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Manage dashboard preferences and system settings</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

        {/* System info */}
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
            display: "flex", alignItems: "center", gap: 10 }}>
            <Database size={18} style={{ color: "var(--green-dark)" }} />
            <div style={{ fontWeight: 700, color: "var(--navy)" }}>System Information</div>
          </div>
          <div style={{ padding: 20 }}>
            {[
              { label: "System",        value: "IIA Ghana Staff Dashboard" },
              { label: "Database",      value: "Supabase (PostgreSQL)" },
              { label: "Version",       value: "1.0.0" },
              { label: "Organisation",  value: "The Institute of Internal Auditors Ghana" },
              { label: "Contact",       value: "info@iiaghana.com.gh" },
              { label: "Phone",         value: "+233 302 684 879" },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between",
                padding: "12px 0", borderBottom: "1px solid #F8FAFC" }}>
                <span style={{ color: "var(--text-muted)", fontSize: "0.875rem", fontWeight: 600 }}>{label}</span>
                <span style={{ color: "var(--navy)", fontSize: "0.875rem" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Access control */}
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
            display: "flex", alignItems: "center", gap: 10 }}>
            <Shield size={18} style={{ color: "var(--green-dark)" }} />
            <div style={{ fontWeight: 700, color: "var(--navy)" }}>Access & Roles</div>
          </div>
          <div style={{ padding: 20 }}>
            {[
              { role: "Super Admin",  desc: "Full access — can manage staff, delete records, view audit log", color: "#DC2626", bg: "#FEE2E2" },
              { role: "Admin",        desc: "Can approve/reject applications, verify payments, export data",  color: "#7C3AED", bg: "#EDE9FE" },
              { role: "Officer",      desc: "Can view applications, verify payments and respond to enquiries", color: "var(--navy)", bg: "var(--navy-pale)" },
            ].map(({ role, desc, color, bg }) => (
              <div key={role} style={{ display: "flex", alignItems: "flex-start", gap: 14,
                padding: "14px 0", borderBottom: "1px solid #F8FAFC" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, padding: "4px 10px",
                  borderRadius: 100, color, background: bg, flexShrink: 0,
                  whiteSpace: "nowrap" }}>{role}</span>
                <span style={{ color: "var(--text-secondary)", fontSize: "0.875rem",
                  lineHeight: 1.6 }}>{desc}</span>
              </div>
            ))}
            <div style={{ marginTop: 16, padding: "12px 16px", background: "#FEF3C7",
              borderRadius: 10, border: "1px solid #FCD34D" }}>
              <p style={{ color: "#92400E", fontSize: "0.8125rem", lineHeight: 1.65 }}>
                Staff accounts are managed by the Super Admin through Supabase. Contact the system administrator to add or remove staff access.
              </p>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
            display: "flex", alignItems: "center", gap: 10 }}>
            <Bell size={18} style={{ color: "var(--green-dark)" }} />
            <div style={{ fontWeight: 700, color: "var(--navy)" }}>Coming Soon</div>
          </div>
          <div style={{ padding: 20 }}>
            {[
              "Email notifications when new applications arrive",
              "Automated provisional letter sending on approval",
              "Annual subscription renewal reminders",
              "Staff activity audit log viewer",
            ].map(item => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10,
                padding: "10px 0", borderBottom: "1px solid #F8FAFC" }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%",
                  background: "var(--green)", flexShrink: 0 }} />
                <span style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
