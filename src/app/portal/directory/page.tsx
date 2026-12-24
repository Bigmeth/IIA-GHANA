"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Search, Users, MapPin, Briefcase, Award } from "lucide-react";

export default function DirectoryPage() {
  const [members,  setMembers]  = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [isMember, setIsMember] = useState(false);

  useEffect(() => {
    const load = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      // Check the signed-in user is an approved member
      // FIX #6 & #10: fall back to email match for members approved before user_id was added
      let { data: me } = await supabase.from("members").select("status")
        .eq("user_id", session.user.id).maybeSingle();
      if (!me) {
        const res = await supabase.from("members").select("status")
          .eq("email", session.user.email).maybeSingle();
        me = res.data;
      }
      if (me?.status !== "approved") { setLoading(false); return; }
      setIsMember(true);

      const { data } = await supabase
        .from("members")
        .select("first_name, last_name, membership_category, employer, job_title, region")
        .eq("status", "approved")
        .order("last_name", { ascending: true });

      setMembers(data || []);
      setFiltered(data || []);
      setLoading(false);
    };
    load();
  }, []);

  useEffect(() => {
    if (!search.trim()) { setFiltered(members); return; }
    const q = search.toLowerCase();
    setFiltered(members.filter(m =>
      `${m.first_name} ${m.last_name}`.toLowerCase().includes(q) ||
      m.employer?.toLowerCase().includes(q) ||
      m.region?.toLowerCase().includes(q) ||
      m.membership_category?.toLowerCase().includes(q)
    ));
  }, [search, members]);

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
      height: "60vh" }}>
      <div style={{ width: 36, height: 36, border: "3px solid rgba(13,43,110,0.1)",
        borderTopColor: "var(--green)", borderRadius: "50%",
        animation: "spin 0.8s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!isMember) return (
    <div style={{ padding: "60px 24px", textAlign: "center" }}>
      <div style={{ width: 64, height: 64, borderRadius: "50%",
        background: "#FEF3C7", display: "flex", alignItems: "center",
        justifyContent: "center", margin: "0 auto 20px" }}>
        <Users size={28} style={{ color: "#D97706" }} />
      </div>
      <h2 style={{ fontWeight: 700, color: "var(--navy)", marginBottom: 10 }}>
        Members Only
      </h2>
      <p style={{ color: "var(--text-secondary)", maxWidth: 400,
        margin: "0 auto", lineHeight: 1.7 }}>
        The member directory is available to approved IIA Ghana members only.
        Once your application is approved you will have full access.
      </p>
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)",
          marginBottom: 4 }}>Member Directory</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
          {filtered.length} approved IIA Ghana members
        </p>
      </div>

      {/* Privacy note */}
      <div style={{ background: "#F0F4FF", border: "1px solid #C7D6F5",
        borderRadius: 12, padding: "12px 16px", marginBottom: 20,
        display: "flex", alignItems: "flex-start", gap: 10 }}>
        <Award size={15} style={{ color: "var(--navy)", flexShrink: 0, marginTop: 2 }} />
        <p style={{ color: "var(--navy)", fontSize: "0.8125rem", lineHeight: 1.6, margin: 0 }}>
          This directory shows name, employer, region and membership category only.
          Contact details are not shared. It is visible to approved members only.
        </p>
      </div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: 20, maxWidth: 440 }}>
        <Search size={15} style={{ position: "absolute", left: 12, top: "50%",
          transform: "translateY(-50%)", color: "var(--text-muted)" }} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, employer or region..."
          style={{ width: "100%", padding: "11px 14px 11px 36px",
            border: "1.5px solid #E2E8F0", borderRadius: 10, fontSize: "0.875rem",
            outline: "none", fontFamily: "inherit", color: "var(--navy)",
            background: "white" }} />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)",
          background: "white", borderRadius: 16, border: "1px solid #E2E8F0" }}>
          No members match your search.
        </div>
      ) : (
        <div style={{ display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
          {filtered.map((m, i) => {
            const initials = `${m.first_name?.[0] ?? ""}${m.last_name?.[0] ?? ""}`.toUpperCase();
            const isFull   = m.membership_category?.includes("Full");
            return (
              <div key={i} style={{ background: "white", borderRadius: 14,
                padding: "20px", border: "1px solid #E2E8F0",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%",
                    background: "var(--navy)", display: "flex", alignItems: "center",
                    justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "white", fontWeight: 800,
                      fontSize: "0.9375rem" }}>{initials}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "var(--navy)",
                      fontSize: "0.9375rem" }}>
                      {m.first_name} {m.last_name}
                    </div>
                    <span style={{ fontSize: "0.6875rem", fontWeight: 700,
                      padding: "2px 8px", borderRadius: 100,
                      color: isFull ? "var(--green-dark)" : "var(--navy)",
                      background: isFull ? "var(--green-pale)" : "var(--navy-pale)" }}>
                      {isFull ? "Full Member" : "Associate"}
                    </span>
                  </div>
                </div>
                {m.job_title && (
                  <div style={{ display: "flex", alignItems: "center", gap: 7,
                    color: "var(--text-muted)", fontSize: "0.8125rem" }}>
                    <Briefcase size={13} strokeWidth={1.75} style={{ flexShrink: 0 }} />
                    {m.job_title}
                  </div>
                )}
                {m.employer && (
                  <div style={{ display: "flex", alignItems: "center", gap: 7,
                    color: "var(--text-secondary)", fontSize: "0.8125rem" }}>
                    <Award size={13} strokeWidth={1.75} style={{ flexShrink: 0 }} />
                    {m.employer}
                  </div>
                )}
                {m.region && (
                  <div style={{ display: "flex", alignItems: "center", gap: 7,
                    color: "var(--text-muted)", fontSize: "0.8125rem" }}>
                    <MapPin size={13} strokeWidth={1.75} style={{ flexShrink: 0 }} />
                    {m.region}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
