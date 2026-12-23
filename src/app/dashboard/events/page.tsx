"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  CalendarPlus, Trash2, CheckCircle, Clock,
  Loader, AlertCircle, Calendar, Upload,
} from "lucide-react";

const typeOptions = [
  "Annual Conference", "Governance Forum", "Professional Training",
  "Leadership Workshop", "Special Event", "Seminar", "Webinar",
];

export default function EventsAdminPage() {
  const [events, setEvents]     = useState<any[]>([]);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [msg, setMsg]           = useState("");
  const [error, setError]       = useState("");

  const [form, setForm] = useState({
    title: "", event_type: "Professional Training",
    description: "", event_date: "", end_date: "",
    location: "", cpe_credits: "", status: "upcoming",
  });

  const [flyer, setFlyer] = useState<File | null>(null);

  const fetchEvents = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("events")
      .select("*")
      .order("event_date", { ascending: false });
    setEvents(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchEvents(); }, []);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement |
    HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setMsg("");
    if (!form.title.trim() || !form.event_date) {
      setError("Title and start date are required."); return;
    }
    setSaving(true);

    // Upload flyer (optional) to the events bucket
    let imageUrl: string | null = null;
    if (flyer) {
      const ext  = flyer.name.split(".").pop();
      const path = `flyers/${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("events").upload(path, flyer, { upsert: true });
      if (upErr) {
        setSaving(false);
        setError("Flyer upload failed: " + upErr.message);
        return;
      }
      const { data: { publicUrl } } = supabase.storage
        .from("events").getPublicUrl(path);
      imageUrl = publicUrl;
    }

    const { error: insertError } = await supabase.from("events").insert({
      title:        form.title.trim(),
      event_type:   form.event_type,
      description:  form.description.trim() || null,
      event_date:   form.event_date,
      end_date:     form.end_date || null,
      location:     form.location.trim() || null,
      cpe_credits:  form.cpe_credits ? parseInt(form.cpe_credits, 10) : null,
      status:       form.status,
      image_url:    imageUrl,
    });

    setSaving(false);
    if (insertError) { setError(insertError.message); return; }

    setMsg("Event added — it is now live on the public Events page.");
    setForm({
      title: "", event_type: "Professional Training", description: "",
      event_date: "", end_date: "", location: "", cpe_credits: "",
      status: "upcoming",
    });
    setFlyer(null);
    fetchEvents();
  };

  const setStatus = async (id: string, status: string) => {
    await supabase.from("events").update({ status }).eq("id", id);
    fetchEvents();
  };

  const remove = async (id: string) => {
    await supabase.from("events").delete().eq("id", id);
    fetchEvents();
  };

  const fmtDate = (d: string | null) =>
    d ? new Date(d).toLocaleDateString("en-GB", {
      day: "numeric", month: "short", year: "numeric" }) : "—";

  const inputStyle = {
    width: "100%", padding: "10px 14px",
    border: "1.5px solid #E2E8F0", borderRadius: 10,
    fontSize: "0.875rem", outline: "none", color: "#0D2B6E",
    fontFamily: "inherit", background: "white",
  } as const;

  const labelStyle = {
    display: "block", fontWeight: 600, fontSize: "0.8125rem",
    color: "var(--navy)", marginBottom: 6,
  } as const;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>
          Events & Programmes
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
          Add and manage events — they appear instantly on the public Events page.
        </p>
      </div>

      {/* Feedback */}
      {msg && (
        <div style={{ display: "flex", alignItems: "center", gap: 10,
          padding: "12px 16px", background: "#F0FDF4",
          border: "1px solid #BBF7D0", borderRadius: 10, marginBottom: 20 }}>
          <CheckCircle size={16} style={{ color: "#16A34A", flexShrink: 0 }} />
          <span style={{ color: "#15803D", fontSize: "0.875rem" }}>{msg}</span>
        </div>
      )}
      {error && (
        <div style={{ display: "flex", alignItems: "center", gap: 10,
          padding: "12px 16px", background: "#FEF2F2",
          border: "1px solid #FECACA", borderRadius: 10, marginBottom: 20 }}>
          <AlertCircle size={16} style={{ color: "#DC2626", flexShrink: 0 }} />
          <span style={{ color: "#991B1B", fontSize: "0.875rem" }}>{error}</span>
        </div>
      )}

      {/* Add-event form */}
      <div style={{ background: "white", borderRadius: 16,
        border: "1px solid #E2E8F0", padding: "24px", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <CalendarPlus size={18} style={{ color: "var(--green-dark)" }} />
          <span style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
            Add New Event
          </span>
        </div>

        <form onSubmit={handleAdd}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: 16, marginBottom: 16 }} className="lg-grid-2col">
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={labelStyle}>Event Title *</label>
              <input value={form.title} onChange={set("title")} required
                placeholder="e.g. CIA Exam Preparation Course — March Intake"
                style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Event Type</label>
              <select value={form.event_type} onChange={set("event_type")} style={inputStyle}>
                {typeOptions.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Status</label>
              <select value={form.status} onChange={set("status")} style={inputStyle}>
                <option value="upcoming">Upcoming</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Start Date *</label>
              <input type="date" value={form.event_date} onChange={set("event_date")}
                required style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>End Date (optional)</label>
              <input type="date" value={form.end_date} onChange={set("end_date")}
                style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Location</label>
              <input value={form.location} onChange={set("location")}
                placeholder="e.g. Alisa Hotel, Accra" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>CPE Credits (optional)</label>
              <input type="number" min="0" value={form.cpe_credits}
                onChange={set("cpe_credits")} placeholder="e.g. 16" style={inputStyle} />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={labelStyle}>Description</label>
              <textarea value={form.description} onChange={set("description")}
                rows={3} placeholder="Short description shown on the Events page"
                style={{ ...inputStyle, resize: "vertical" }} />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={labelStyle}>Flyer / Picture (optional)</label>
              <label key={flyer ? flyer.name : "empty"} style={{ display: "flex",
                alignItems: "center", gap: 10, cursor: "pointer",
                border: "2px dashed #E2E8F0", borderRadius: 12,
                padding: "14px 16px", background: "#F8FAFC" }}>
                <Upload size={16} style={{ color: "var(--green-dark)", flexShrink: 0 }} />
                <span style={{ color: flyer ? "var(--green-dark)" : "var(--text-muted)",
                  fontSize: "0.8125rem", fontWeight: 600 }}>
                  {flyer ? `${flyer.name} — click to change` :
                    "Choose an image — landscape (wide) flyers look best, e.g. 1200 × 675"}
                </span>
                <input type="file" accept="image/*" style={{ display: "none" }}
                  onChange={e => setFlyer(e.target.files?.[0] || null)} />
              </label>
            </div>
          </div>

          <button type="submit" disabled={saving}
            style={{ display: "inline-flex", alignItems: "center", gap: 8,
              padding: "11px 20px", background: saving ? "var(--green-dark)" : "var(--green)",
              color: "white", border: "none", borderRadius: 10,
              fontSize: "0.875rem", fontWeight: 700, cursor: saving ? "not-allowed" : "pointer",
              fontFamily: "inherit", opacity: saving ? 0.8 : 1 }}>
            {saving
              ? <><Loader size={15} style={{ animation: "spin 0.8s linear infinite" }} /> Saving...</>
              : <><CalendarPlus size={15} /> Add Event</>}
          </button>
        </form>
      </div>

      {/* Events list */}
      <div style={{ background: "white", borderRadius: 16,
        border: "1px solid #E2E8F0", overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9",
          fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
          background: "#F8FAFC", display: "flex", alignItems: "center", gap: 10 }}>
          <Calendar size={16} style={{ color: "var(--navy)" }} />
          All Events ({events.length})
        </div>

        {loading ? (
          <div style={{ padding: 40, textAlign: "center",
            color: "var(--text-muted)", fontSize: "0.875rem" }}>Loading...</div>
        ) : events.length === 0 ? (
          <div style={{ padding: 40, textAlign: "center",
            color: "var(--text-muted)", fontSize: "0.875rem" }}>
            No events yet — add your first one above.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {events.map((ev, i) => (
              <div key={ev.id} style={{ display: "flex", alignItems: "center",
                justifyContent: "space-between", gap: 14, flexWrap: "wrap",
                padding: "16px 20px",
                borderBottom: i < events.length - 1 ? "1px solid #F1F5F9" : "none" }}>
                <div style={{ flex: 1, minWidth: 240 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8,
                    marginBottom: 4, flexWrap: "wrap" }}>
                    <span style={{ fontSize: "0.6875rem", fontWeight: 700,
                      padding: "2px 8px", borderRadius: 100,
                      background: "var(--navy-pale)", color: "var(--navy)" }}>
                      {ev.event_type || "Event"}
                    </span>
                    <span style={{ fontSize: "0.6875rem", fontWeight: 700,
                      padding: "2px 8px", borderRadius: 100,
                      color: ev.status === "upcoming" ? "#1E40AF" :
                             ev.status === "completed" ? "#15803D" : "#991B1B",
                      background: ev.status === "upcoming" ? "#DBEAFE" :
                                  ev.status === "completed" ? "#F0FDF4" : "#FEE2E2" }}>
                      {ev.status}
                    </span>
                    {ev.cpe_credits ? (
                      <span style={{ fontSize: "0.6875rem", fontWeight: 600,
                        padding: "2px 8px", borderRadius: 100,
                        background: "var(--green-pale)", color: "var(--green-dark)" }}>
                        {ev.cpe_credits} CPE
                      </span>
                    ) : null}
                  </div>
                  <div style={{ fontWeight: 600, color: "var(--navy)",
                    fontSize: "0.875rem", marginBottom: 2 }}>{ev.title}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                    {fmtDate(ev.event_date)}{ev.end_date ? ` – ${fmtDate(ev.end_date)}` : ""}
                    {ev.location ? ` · ${ev.location}` : ""}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {ev.status !== "upcoming" ? (
                    <button onClick={() => setStatus(ev.id, "upcoming")}
                      style={{ display: "inline-flex", alignItems: "center", gap: 5,
                        padding: "6px 12px", background: "#DBEAFE",
                        border: "1px solid #93C5FD", borderRadius: 8,
                        color: "#1E40AF", fontSize: "0.75rem", fontWeight: 600,
                        cursor: "pointer", fontFamily: "inherit" }}>
                      <Clock size={13} /> Mark Upcoming
                    </button>
                  ) : (
                    <button onClick={() => setStatus(ev.id, "completed")}
                      style={{ display: "inline-flex", alignItems: "center", gap: 5,
                        padding: "6px 12px", background: "#D1FAE5",
                        border: "1px solid #6EE7B7", borderRadius: 8,
                        color: "#065F46", fontSize: "0.75rem", fontWeight: 600,
                        cursor: "pointer", fontFamily: "inherit" }}>
                      <CheckCircle size={13} /> Mark Completed
                    </button>
                  )}
                  <button onClick={() => remove(ev.id)}
                    style={{ display: "inline-flex", alignItems: "center", gap: 5,
                      padding: "6px 12px", background: "#FEE2E2",
                      border: "1px solid #FCA5A5", borderRadius: 8,
                      color: "#991B1B", fontSize: "0.75rem", fontWeight: 600,
                      cursor: "pointer", fontFamily: "inherit" }}>
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
