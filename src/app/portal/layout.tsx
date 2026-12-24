"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  LayoutDashboard, User, CreditCard, FileText,
  BookOpen, LogOut, Menu, X, Bell, RefreshCw, Users
} from "lucide-react";
import IIALogo from "@/components/IIALogo";

const navItems = [
  { label: "My Dashboard",     href: "/portal",             icon: LayoutDashboard },
  { label: "My Profile",       href: "/portal/profile",     icon: User            },
  { label: "My Payments",      href: "/portal/payments",    icon: CreditCard      },
  { label: "Renewal",          href: "/portal/renewal",     icon: RefreshCw       },
  { label: "My Documents",     href: "/portal/documents",   icon: FileText        },
  { label: "Member Directory", href: "/portal/directory",   icon: Users           },
  { label: "Resources",        href: "/portal/resources",   icon: BookOpen        },
];

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [memberName, setMemberName]   = useState("");
  const pathname = usePathname();
  const router   = useRouter();

  useEffect(() => {
    if (pathname === "/signin") {
      setAuthChecked(true);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/signin");
      } else {
        setAuthChecked(true);
        const meta = session.user.user_metadata;
        if (meta?.first_name) {
          setMemberName(`${meta.first_name} ${meta.last_name || ""}`);
        } else {
          setMemberName(session.user.email || "Member");
        }
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session && pathname !== "/signin") {
        router.replace("/signin");
      }
    });

    return () => subscription.unsubscribe();
  }, [router, pathname]);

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

      {/* Sidebar */}
      <aside style={{
        width: 260, background: "var(--navy)", flexShrink: 0,
        display: "flex", flexDirection: "column",
        position: "fixed", top: 0, left: sidebarOpen ? 0 : -260,
        height: "100vh", zIndex: 100,
        transition: "left 0.3s cubic-bezier(0.4,0,0.2,1)",
      }} className="lg:left-0">

        {/* Logo */}
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <IIALogo variant="light" size="sm" />
          <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: "var(--green-mid)", fontSize: "0.6875rem",
              fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Member Portal
            </span>
          </div>
        </div>

        {/* Member info */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--green)",
            display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
            <User size={18} strokeWidth={1.75} style={{ color: "white" }} />
          </div>
          <div style={{ color: "white", fontWeight: 600, fontSize: "0.875rem",
            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {memberName}
          </div>
          <div style={{ color: "var(--green-mid)", fontSize: "0.75rem", marginTop: 2 }}>
            IIA Ghana Member
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: "16px 12px", overflowY: "auto" }}>
          {navItems.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || (href !== "/portal" && pathname.startsWith(href));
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
              </Link>
            );
          })}
        </nav>

        {/* Back to website + Sign out */}
        <div style={{ padding: "12px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {/* Back to main website — prominent */}
          <Link href="/"
            style={{ display: "flex", alignItems: "center", gap: 10,
              padding: "12px 14px", borderRadius: 10, marginBottom: 8,
              textDecoration: "none", background: "rgba(91,191,62,0.12)",
              border: "1px solid rgba(91,191,62,0.25)", transition: "background 0.15s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(91,191,62,0.22)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(91,191,62,0.12)"; }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(91,191,62,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontSize: "1rem" }}>🌐</span>
            </div>
            <div>
              <div style={{ color: "var(--green-mid)", fontWeight: 700, fontSize: "0.8125rem" }}>
                IIA Ghana Website
              </div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.7rem", marginTop: 1 }}>
                Back to main site
              </div>
            </div>
          </Link>

          {/* Sign out */}
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              window.location.href = "/signin";
            }}
            style={{ display: "flex", alignItems: "center", gap: 12,
              padding: "11px 14px", borderRadius: 10, background: "none",
              border: "none", cursor: "pointer", width: "100%", fontFamily: "inherit" }}>
            <LogOut size={17} strokeWidth={1.75} style={{ color: "rgba(255,255,255,0.45)" }} />
            <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem" }}>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 99 }}
          className="lg:hidden" />
      )}

      {/* Main content */}
      <div style={{ flex: 1, marginLeft: 0, display: "flex", flexDirection: "column" }}
        className="lg:ml-[260px]">

        {/* Top bar */}
        <header style={{ background: "white", borderBottom: "1px solid #E2E8F0",
          padding: "0 24px", height: 64,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          position: "sticky", top: 0, zIndex: 50,
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
              style={{ background: "none", border: "none", cursor: "pointer",
                padding: 6, borderRadius: 8, color: "var(--navy)" }}>
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div>
              <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
                {navItems.find(n => n.href === pathname || (n.href !== "/portal" && pathname.startsWith(n.href)))?.label || "Member Portal"}
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                IIA Ghana Member Portal
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button style={{ background: "none", border: "none", cursor: "pointer",
              padding: 8, borderRadius: 10, color: "var(--text-muted)" }}>
              <Bell size={18} strokeWidth={1.75} />
            </button>
            <Link href="/" style={{ fontSize: "0.8125rem", color: "var(--green-dark)",
              fontWeight: 700, textDecoration: "none", display: "flex", alignItems: "center",
              gap: 6, padding: "7px 14px", background: "var(--green-pale)",
              border: "1.5px solid var(--green)", borderRadius: 20 }}>
              🌐 Back to IIA Ghana
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: "28px 24px" }}>
          {children}
        </main>

        <footer style={{ padding: "16px 24px", borderTop: "1px solid #E2E8F0",
          background: "white", textAlign: "center" }}>
          <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
            IIA Ghana Member Portal · Confidential · 2026
          </span>
        </footer>
      </div>
    </div>
  );
}
