"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  LayoutDashboard, Users, FileText, CreditCard,
  MessageSquare, BarChart2, Settings, LogOut,
  Menu, X, Bell, ChevronRight, Shield, Calendar, ScrollText
} from "lucide-react";
import IIALogo from "@/components/IIALogo";

const navItems = [
  { label: "Overview",       href: "/dashboard",               icon: LayoutDashboard },
  { label: "Applications",   href: "/dashboard/applications",  icon: FileText        },
  { label: "Members",        href: "/dashboard/members",       icon: Users           },
  { label: "Payments",       href: "/dashboard/payments",      icon: CreditCard      },
  { label: "Enquiries",      href: "/dashboard/enquiries",     icon: MessageSquare   },
  { label: "Events",         href: "/dashboard/events",        icon: Calendar        },
  { label: "Reports",        href: "/dashboard/reports",       icon: BarChart2       },
  { label: "Audit Log",      href: "/dashboard/audit",         icon: ScrollText      },
  { label: "Settings",       href: "/dashboard/settings",      icon: Settings        },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [bellOpen,     setBellOpen]     = useState(false);
  const [pendingApps,  setPendingApps]  = useState<number | null>(null);
  const [unreadEnq,    setUnreadEnq]    = useState<number | null>(null);
  const pathname = usePathname();
  const router   = useRouter();

  const IDLE_TIMEOUT = 60 * 60 * 1000; // 1 hour in milliseconds

  // ── Auto-logout after 1 hour of inactivity ──
  useEffect(() => {
    if (pathname === "/dashboard/login") return;

    let idleTimer: ReturnType<typeof setTimeout>;

    const resetTimer = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(async () => {
        await supabase.auth.signOut();
        router.replace("/dashboard/login");
      }, IDLE_TIMEOUT);
    };

    const events = ["mousemove", "keydown", "mousedown", "touchstart", "scroll"];
    events.forEach(e => window.addEventListener(e, resetTimer, { passive: true }));
    resetTimer(); // start the timer immediately

    return () => {
      clearTimeout(idleTimer);
      events.forEach(e => window.removeEventListener(e, resetTimer));
    };
  }, [pathname, router]);

  useEffect(() => {
    // Skip auth check on login page
    if (pathname === "/dashboard/login") {
      setAuthChecked(true);
      return;
    }

    // Check if user is authenticated
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/dashboard/login");
      } else {
        // Members do not belong in the staff dashboard
        if (session.user.user_metadata?.role === "member") {
          router.replace("/portal");
          return;
        }
        setAuthChecked(true);

        // Live notification counts
        Promise.all([
          supabase.from("members").select("status"),
          supabase.from("enquiries").select("status"),
        ]).then(([memRes, enqRes]) => {
          setPendingApps((memRes.data || [])
            .filter((m: any) => m.status === "pending" || m.status === "under_review").length);
          setUnreadEnq((enqRes.data || [])
            .filter((e: any) => e.status === "unread").length);
        });
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session && pathname !== "/dashboard/login") {
        router.replace("/dashboard/login");
      }
    });

    return () => subscription.unsubscribe();
  }, [router, pathname]);

  // Show nothing while checking auth
  if (!authChecked) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--navy)",
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <div style={{ width: 40, height: 40, border: "3px solid rgba(91,191,62,0.3)",
            borderTopColor: "var(--green)", borderRadius: "50%",
            animation: "spin 0.8s linear infinite" }} />
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem" }}>Loading...</span>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F0F4F8" }}>

      {/* â”€â”€ Sidebar â”€â”€ */}
      <aside style={{
        width: 260, background: "var(--navy)", flexShrink: 0,
        display: "flex", flexDirection: "column",
        position: "fixed", top: 0, left: sidebarOpen ? 0 : -260,
        height: "100vh", zIndex: 100,
        transition: "left 0.3s cubic-bezier(0.4,0,0.2,1)",
        boxShadow: sidebarOpen ? "4px 0 24px rgba(0,0,0,0.3)" : "none",
      }} className="lg:left-0 lg:shadow-none">

        {/* Logo */}
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <IIALogo variant="light" size="sm" />
          <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 6 }}>
            <Shield size={12} style={{ color: "var(--green)" }} />
            <span style={{ color: "var(--green-mid)", fontSize: "0.6875rem",
              fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Staff Dashboard
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: "16px 12px", overflowY: "auto" }}>
          {navItems.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
            return (
              <Link key={href} href={href}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "11px 14px", borderRadius: 10, marginBottom: 4,
                  textDecoration: "none",
                  background: active ? "rgba(91,191,62,0.15)" : "transparent",
                  border: active ? "1px solid rgba(91,191,62,0.25)" : "1px solid transparent",
                  transition: "all 0.15s",
                }}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.06)"; }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}>
                <Icon size={17} strokeWidth={1.75}
                  style={{ color: active ? "var(--green-mid)" : "rgba(255,255,255,0.55)", flexShrink: 0 }} />
                <span style={{ color: active ? "white" : "rgba(255,255,255,0.65)",
                  fontSize: "0.875rem", fontWeight: active ? 600 : 400 }}>
                  {label}
                </span>
                {active && <ChevronRight size={14} style={{ color: "var(--green-mid)", marginLeft: "auto" }} />}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: "12px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              window.location.href = "/dashboard/login";
            }}
            style={{ display: "flex", alignItems: "center", gap: 12,
              padding: "11px 14px", borderRadius: 10, background: "none",
              border: "none", cursor: "pointer", width: "100%",
              transition: "background 0.15s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}>
            <LogOut size={17} strokeWidth={1.75} style={{ color: "rgba(255,255,255,0.45)" }} />
            <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem" }}>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
            zIndex: 99 }} className="lg:hidden" />
      )}

      {/* â”€â”€ Main content â”€â”€ */}
      <div style={{ flex: 1, marginLeft: 0, display: "flex", flexDirection: "column",
        minHeight: "100vh" }} className="lg:ml-[260px]">

        {/* Top bar */}
        <header style={{ background: "white", borderBottom: "1px solid #E2E8F0",
          padding: "0 24px", height: 64,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          position: "sticky", top: 0, zIndex: 50,
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* Mobile menu toggle */}
            <button onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
              style={{ background: "none", border: "none", cursor: "pointer",
                padding: 6, borderRadius: 8, color: "var(--navy)" }}>
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div>
              <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
                {navItems.find(n => n.href === pathname || (n.href !== "/dashboard" && pathname.startsWith(n.href)))?.label || "Dashboard"}
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                IIA Ghana Staff Portal
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Notifications */}
            <div style={{ position: "relative" }}>
              <button onClick={() => setBellOpen(!bellOpen)}
                style={{ position: "relative", background: "none", border: "none",
                  cursor: "pointer", padding: 8, borderRadius: 10,
                  color: "var(--text-muted)" }}>
                <Bell size={18} strokeWidth={1.75} />
                {(pendingApps ?? 0) + (unreadEnq ?? 0) > 0 && (
                  <span style={{ position: "absolute", top: 4, right: 4,
                    minWidth: 16, height: 16, borderRadius: 8, padding: "0 4px",
                    background: "var(--green)", color: "white", fontSize: "0.625rem",
                    fontWeight: 800, display: "flex", alignItems: "center",
                    justifyContent: "center", border: "2px solid white" }}>
                    {(pendingApps ?? 0) + (unreadEnq ?? 0)}
                  </span>
                )}
              </button>
              {bellOpen && (
                <div onClick={e => e.stopPropagation()}
                  style={{ position: "absolute", right: 0, top: "calc(100% + 8px)",
                    width: 280, background: "white", borderRadius: 14,
                    border: "1px solid #E2E8F0", boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
                    zIndex: 60, overflow: "hidden" }}>
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid #F1F5F9",
                    fontWeight: 700, color: "var(--navy)", fontSize: "0.8125rem",
                    background: "#F8FAFC" }}>
                    Notifications
                  </div>
                  <Link href="/dashboard/applications" onClick={() => setBellOpen(false)}
                    style={{ display: "flex", alignItems: "center", justifyContent:
                      "space-between", gap: 10, padding: "12px 16px",
                      textDecoration: "none", borderBottom: "1px solid #F8FAFC" }}>
                    <span style={{ color: "var(--navy)", fontSize: "0.8125rem",
                      fontWeight: 600 }}>Applications awaiting review</span>
                    <span style={{ fontSize: "0.75rem", fontWeight: 800,
                      color: pendingApps ? "#92400E" : "var(--text-muted)",
                      background: pendingApps ? "#FEF3C7" : "#F3F4F6",
                      padding: "2px 10px", borderRadius: 100 }}>
                      {pendingApps ?? "…"}
                    </span>
                  </Link>
                  <Link href="/dashboard/payments" onClick={() => setBellOpen(false)}
                    style={{ display: "flex", alignItems: "center", justifyContent:
                      "space-between", gap: 10, padding: "12px 16px",
                      textDecoration: "none", borderBottom: "1px solid #F8FAFC" }}>
                    <span style={{ color: "var(--navy)", fontSize: "0.8125rem",
                      fontWeight: 600 }}>Payments to verify</span>
                    <span style={{ fontSize: "0.75rem", fontWeight: 800,
                      color: "#7C3AED", background: "#EDE9FE",
                      padding: "2px 10px", borderRadius: 100 }}>Open</span>
                  </Link>
                  <Link href="/dashboard/enquiries" onClick={() => setBellOpen(false)}
                    style={{ display: "flex", alignItems: "center", justifyContent:
                      "space-between", gap: 10, padding: "12px 16px",
                      textDecoration: "none" }}>
                    <span style={{ color: "var(--navy)", fontSize: "0.8125rem",
                      fontWeight: 600 }}>Unread enquiries</span>
                    <span style={{ fontSize: "0.75rem", fontWeight: 800,
                      color: unreadEnq ? "#DC2626" : "var(--text-muted)",
                      background: unreadEnq ? "#FEE2E2" : "#F3F4F6",
                      padding: "2px 10px", borderRadius: 100 }}>
                      {unreadEnq ?? "…"}
                    </span>
                  </Link>
                </div>
              )}
            </div>
            {/* Staff avatar */}
            <div style={{ width: 36, height: 36, borderRadius: 10,
              background: "var(--navy)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer" }}>
              <span style={{ color: "white", fontWeight: 700, fontSize: "0.75rem" }}>IIA</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: "28px 24px", overflowX: "hidden" }}>
          {children}
        </main>

        {/* Footer */}
        <footer style={{ padding: "16px 24px", borderTop: "1px solid #E2E8F0",
          background: "white", textAlign: "center" }}>
          <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
            IIA Ghana Staff Dashboard Â· Confidential Â· 2026
          </span>
        </footer>
      </div>
    </div>
  );
}
