"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Search, Mail, CheckCircle, Download, Loader, Send } from "lucide-react";

const PAGE_SIZE = 15;

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [filtered, setFiltered]   = useState<any[]>([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState("");
  const [selected, setSelected]   = useState<any | null>(null);
  const [page, setPage]           = useState(1);

  const [replyText, setReplyText] = useState("");
  const [replyBusy, setReplyBusy] = useState(false);
  const [replyMsg,  setReplyMsg]  = useState("");

  useEffect(() => { fetchEnquiries(); }, []);

  useEffect(() => {
    if (!search) { setFiltered(enquiries); return; }
    const q = search.toLowerCase();
    setFiltered(enquiries.filter(e =>
      e.full_name?.toLowerCase().includes(q) ||
      e.email?.toLowerCase().includes(q) ||
      e.subject?.toLowerCase().includes(q)
    ));
  }, [search, enquiries]);

  useEffect(() => { setPage(1); }, [search]);

  const fetchEnquiries = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    setEnquiries(data || []);
    setFiltered(data || []);
    setLoading(false);
  };

  const markRead = async (id: string) => {
    await supabase.from("enquiries").update({ status: "read" }).eq("id", id);
    fetchEnquiries();
  };

  const sendReply = async () => {
    if (!selected || !replyText.trim()) return;
    setReplyBusy(true); setReplyMsg("");
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch("/api/enquiries/reply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
      },
      body: JSON.stringify({ enquiryId: selected.id, reply: replyText }),
    });
    const data = await res.json();
    setReplyBusy(false);
    if (!data.success) {
      setReplyMsg("Could not save the reply: " + (data.error || "try again."));
      return;
    }
    setReplyMsg(data.emailSent
      ? "Reply sent and enquiry marked as replied."
      : "Reply saved and enquiry marked as replied. Email delivery starts once the institute domain is verified.");
    setReplyText("");
    setSelected({ ...selected, status: "replied", replied_by: session?.user?.email });
    fetchEnquiries();
  };

  const exportToCSV = () => {
    const headers = ["Name", "Email", "Subject", "Message", "Status", "Date"];
    const rows = filtered.map(e => [
      e.full_name, e.email, e.subject, `"${e.message?.replace(/"/g, '""')}"`,
      e.status, new Date(e.created_at).toLocaleDateString()
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `enquiries-${Date.now()}.csv`; a.click();
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>Enquiries</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
            {enquiries.filter(e => e.status === "unread").length} unread · {enquiries.length} total
          </p>
        </div>
        <button onClick={exportToCSV}
          style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px",
            background: "var(--navy)", color: "white", border: "none", borderRadius: 10,
            cursor: "pointer", fontSize: "0.875rem", fontWeight: 600, fontFamily: "inherit" }}>
          <Download size={15} /> Export CSV
        </button>
      </div>

      <div style={{ position: "relative", marginBottom: 20, maxWidth: 400 }}>
        <Search size={15} style={{ position: "absolute", left: 12, top: "50%",
          transform: "translateY(-50%)", color: "var(--text-muted)" }} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search enquiries..."
          style={{ width: "100%", padding: "10px 12px 10px 36px", border: "1px solid #E2E8F0",
            borderRadius: 10, fontSize: "0.875rem", outline: "none",
            fontFamily: "inherit", color: "var(--navy)" }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 380px" : "1fr",
        gap: 20, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {loading ? (
            <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)",
              background: "white", borderRadius: 16 }}>Loading...</div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: 48, textAlign: "center", color: "var(--text-muted)",
              background: "white", borderRadius: 16 }}>No enquiries yet</div>
          ) : filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(e => (
            <div key={e.id} onClick={() => { setSelected(e); markRead(e.id); }}
              style={{ background: "white", borderRadius: 14, padding: "18px 20px",
                border: `1.5px solid ${e.status === "unread" ? "var(--green)" : "#E2E8F0"}`,
                cursor: "pointer", transition: "all 0.15s",
                boxShadow: selected?.id === e.id ? "0 0 0 2px var(--green)" : "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
                      {e.full_name}
                    </span>
                    {e.status === "unread" && (
                      <span style={{ width: 8, height: 8, borderRadius: "50%",
                        background: "var(--green)", flexShrink: 0 }} />
                    )}
                  </div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginBottom: 6 }}>
                    {e.email}
                  </div>
                  <div style={{ fontWeight: 600, color: "var(--navy)", fontSize: "0.875rem",
                    marginBottom: 4 }}>{e.subject || "No subject"}</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.8125rem",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    maxWidth: "80%" }}>{e.message}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                    {new Date(e.created_at).toLocaleDateString("en-GB")}
                  </div>
                  <span style={{ fontSize: "0.6875rem", fontWeight: 600, marginTop: 6,
                    display: "inline-block", padding: "2px 8px", borderRadius: 100,
                    color: e.status === "unread" ? "var(--green-dark)" : "var(--text-muted)",
                    background: e.status === "unread" ? "var(--green-pale)" : "#F3F4F6" }}>
                    {e.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detail panel */}
        {selected && (
          <div style={{ background: "white", borderRadius: 16, border: "1px solid #E2E8F0",
            overflow: "hidden", position: "sticky", top: 80 }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
              display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 700, color: "var(--navy)" }}>Enquiry Detail</div>
              <button onClick={() => setSelected(null)}
                style={{ background: "none", border: "none", cursor: "pointer",
                  color: "var(--text-muted)", fontSize: "1.25rem" }}>×</button>
            </div>
            <div style={{ padding: 20 }}>
              {[
                { label: "From",    value: selected.full_name },
                { label: "Email",   value: selected.email },
                { label: "Subject", value: selected.subject || "No subject" },
                { label: "Date",    value: new Date(selected.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }) },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between",
                  padding: "10px 0", borderBottom: "1px solid #F8FAFC" }}>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem", fontWeight: 600 }}>{label}</span>
                  <span style={{ color: "var(--navy)", fontSize: "0.8125rem", maxWidth: "60%", textAlign: "right" }}>{value}</span>
                </div>
              ))}
              <div style={{ marginTop: 16 }}>
                <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Message</div>
                <div style={{ color: "var(--navy)", fontSize: "0.9rem", lineHeight: 1.75,
                  background: "#F8FAFC", borderRadius: 10, padding: 14 }}>{selected.message}</div>
              </div>

              {/* Reply box */}
              <div style={{ marginTop: 16 }}>
                <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                  Reply
                </div>
                <textarea value={replyText} onChange={e => setReplyText(e.target.value)}
                  placeholder="Type your reply to the enquirer..."
                  style={{ width: "100%", padding: "11px 14px", border: "1.5px solid #E2E8F0",
                    borderRadius: 10, fontSize: "0.875rem", outline: "none",
                    color: "var(--navy)", fontFamily: "inherit", minHeight: 110,
                    resize: "vertical" }} />
                <button onClick={sendReply} disabled={replyBusy || !replyText.trim()}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center",
                    gap: 8, width: "100%", marginTop: 10, padding: "11px 16px",
                    background: replyBusy ? "var(--green-dark)" : "var(--green)",
                    color: "white", border: "none", borderRadius: 10,
                    fontSize: "0.875rem", fontWeight: 700, fontFamily: "inherit",
                    cursor: replyBusy || !replyText.trim() ? "not-allowed" : "pointer",
                    opacity: replyBusy || !replyText.trim() ? 0.7 : 1 }}>
                  {replyBusy
                    ? <><Loader size={15} style={{ animation: "spin 0.8s linear infinite" }} /> Sending...</>
                    : <><Send size={15} /> Send Reply</>}
                </button>
                {replyMsg && (
                  <p style={{ color: "var(--green-dark)", fontSize: "0.8125rem",
                    lineHeight: 1.6, marginTop: 8 }}>{replyMsg}</p>
                )}
                <a href={`mailto:${selected.email}?subject=Re: ${selected.subject || "Your Enquiry to IIA Ghana"}`}
                  style={{ display: "block", textAlign: "center", marginTop: 10,
                    color: "var(--text-muted)", fontSize: "0.75rem", textDecoration: "none" }}>
                  or reply from your own email client instead
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filtered.length > PAGE_SIZE && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
          gap: 10, marginTop: 20 }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            style={{ padding: "8px 16px", background: "white", border: "1px solid #E2E8F0",
              borderRadius: 10, cursor: page === 1 ? "not-allowed" : "pointer",
              color: "var(--navy)", fontFamily: "inherit", fontSize: "0.8125rem",
              fontWeight: 600, opacity: page === 1 ? 0.5 : 1 }}>
            ← Previous
          </button>
          <span style={{ color: "var(--text-muted)", fontSize: "0.8125rem", fontWeight: 600 }}>
            Page {page} of {Math.ceil(filtered.length / PAGE_SIZE)}
          </span>
          <button onClick={() => setPage(p => p + 1)}
            disabled={page >= Math.ceil(filtered.length / PAGE_SIZE)}
            style={{ padding: "8px 16px", background: "white", border: "1px solid #E2E8F0",
              borderRadius: 10,
              cursor: page >= Math.ceil(filtered.length / PAGE_SIZE) ? "not-allowed" : "pointer",
              color: "var(--navy)", fontFamily: "inherit", fontSize: "0.8125rem",
              fontWeight: 600, opacity: page >= Math.ceil(filtered.length / PAGE_SIZE) ? 0.5 : 1 }}>
            Next →
          </button>
        </div>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
