"use client";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { CreditCard, CheckCircle, AlertCircle, Upload, Eye, Loader } from "lucide-react";

export default function PortalPaymentsPage() {
  const [member,       setMember]       = useState<any>(null);
  const [loading,      setLoading]      = useState(true);
  const [uploading,    setUploading]    = useState(false);
  const [uploadMsg,    setUploadMsg]    = useState("");
  const [uploadError,  setUploadError]  = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const fetchMember = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;
    let { data } = await supabase.from("members").select("*").eq("user_id", session.user.id).single();
    if (!data) {
      const res = await supabase.from("members").select("*").eq("email", session.user.email).single();
      data = res.data;
    }
    setMember(data);
    setLoading(false);
  };

  useEffect(() => { fetchMember(); }, []);

  const handleReceiptUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !member) return;
    setUploading(true); setUploadError(""); setUploadMsg("");

    const ext  = file.name.split(".").pop();
    const path = `receipts/${member.id}-reg-${Date.now()}.${ext}`;

    const { error: uploadErr } = await supabase.storage
      .from("payment-receipts")
      .upload(path, file, { upsert: true });

    if (uploadErr) {
      setUploadError("Upload failed: " + uploadErr.message);
      setUploading(false); return;
    }

    const { data: { publicUrl } } = supabase.storage
      .from("payment-receipts")
      .getPublicUrl(path);

    const { error: updateErr } = await supabase.from("members")
      .update({ payment_receipt_url: publicUrl })
      .eq("id", member.id);

    if (updateErr) {
      setUploadError("Could not save receipt URL. Please try again.");
    } else {
      setUploadMsg("Receipt uploaded successfully! The Secretariat will verify it shortly.");
      await fetchMember();
    }
    setUploading(false);
  };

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
      No data found. Please complete your membership application first.
    </div>
  );

  const payments = [
    {
      label:  "Registration Fee",
      amount: "GHS 100.00",
      paid:   member.payment_verified,
      method: member.payment_method,
      date:   member.payment_verified_at,
      showUpload: true,
    },
    {
      label:  "Annual Subscription",
      amount: "GHS 900.00",
      paid:   member.subscription_status === "paid",
      method: "Bank Transfer",
      date:   member.subscription_paid_at,
      showUpload: false,
    },
    {
      label:  "Training Levy",
      amount: "GHS 350.00",
      paid:   member.training_levy_paid,
      method: "Bank Transfer",
      date:   null,
      showUpload: false,
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--navy)", marginBottom: 4 }}>
          My Payments
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
          Your payment history and outstanding fees
        </p>
      </div>

      {/* Upload feedback */}
      {uploadMsg && (
        <div style={{ display: "flex", alignItems: "center", gap: 10,
          padding: "12px 16px", background: "#F0FDF4",
          border: "1px solid #BBF7D0", borderRadius: 10, marginBottom: 20 }}>
          <CheckCircle size={16} style={{ color: "#16A34A", flexShrink: 0 }} />
          <span style={{ color: "#15803D", fontSize: "0.875rem" }}>{uploadMsg}</span>
        </div>
      )}
      {uploadError && (
        <div style={{ display: "flex", alignItems: "center", gap: 10,
          padding: "12px 16px", background: "#FEF2F2",
          border: "1px solid #FECACA", borderRadius: 10, marginBottom: 20 }}>
          <AlertCircle size={16} style={{ color: "#DC2626", flexShrink: 0 }} />
          <span style={{ color: "#991B1B", fontSize: "0.875rem" }}>{uploadError}</span>
        </div>
      )}

      {/* Payment cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
        {payments.map(({ label, amount, paid, method, date, showUpload }) => (
          <div key={label} style={{ background: "white", borderRadius: 16,
            padding: "20px 24px",
            border: `1.5px solid ${paid ? "#BBF7D0" : "#FCD34D"}` }}>
            <div style={{ display: "flex", alignItems: "center",
              justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12,
                  background: paid ? "#D1FAE5" : "#FEF3C7",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0 }}>
                  <CreditCard size={20} strokeWidth={1.75}
                    style={{ color: paid ? "#065F46" : "#D97706" }} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--navy)",
                    fontSize: "0.9375rem" }}>{label}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem", marginTop: 2 }}>
                    {paid
                      ? `Paid via ${method || "Bank"}`
                      : "Payment outstanding"}
                    {date ? ` · ${new Date(date).toLocaleDateString("en-GB")}` : ""}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ fontWeight: 800, fontSize: "1.125rem",
                  color: "var(--navy)" }}>{amount}</div>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, padding: "4px 10px",
                  borderRadius: 100,
                  color: paid ? "#065F46" : "#92400E",
                  background: paid ? "#D1FAE5" : "#FEF3C7" }}>
                  {paid ? "✓ Paid" : "Pending"}
                </span>
              </div>
            </div>

            {/* Receipt upload — registration fee only */}
            {showUpload && !paid && (
              <div style={{ marginTop: 16, paddingTop: 16,
                borderTop: "1px solid #F1F5F9" }}>
                <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem",
                  marginBottom: 12 }}>
                  Already paid? Upload your receipt for verification.
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12,
                  flexWrap: "wrap" }}>
                  {member.payment_receipt_url ? (
                    <>
                      <a href={member.payment_receipt_url} target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: "inline-flex", alignItems: "center", gap: 6,
                          padding: "8px 14px", background: "var(--navy-pale)",
                          border: "1px solid var(--navy)", borderRadius: 8,
                          color: "var(--navy)", fontSize: "0.8125rem", fontWeight: 600,
                          textDecoration: "none" }}>
                        <Eye size={14} /> View Uploaded Receipt
                      </a>
                      <button onClick={() => fileRef.current?.click()}
                        disabled={uploading}
                        style={{ display: "inline-flex", alignItems: "center", gap: 6,
                          padding: "8px 14px", background: "white",
                          border: "1px solid #E2E8F0", borderRadius: 8,
                          color: "var(--text-muted)", fontSize: "0.8125rem", fontWeight: 600,
                          cursor: "pointer", fontFamily: "inherit" }}>
                        <Upload size={14} /> Replace Receipt
                      </button>
                    </>
                  ) : (
                    <button onClick={() => fileRef.current?.click()}
                      disabled={uploading}
                      style={{ display: "inline-flex", alignItems: "center", gap: 8,
                        padding: "10px 18px", background: "var(--green)",
                        border: "none", borderRadius: 8, color: "white",
                        fontSize: "0.875rem", fontWeight: 700, cursor: uploading ? "not-allowed" : "pointer",
                        fontFamily: "inherit", opacity: uploading ? 0.7 : 1 }}>
                      {uploading
                        ? <><Loader size={15} style={{ animation: "spin 0.8s linear infinite" }} /> Uploading...</>
                        : <><Upload size={15} /> Upload Payment Receipt</>}
                    </button>
                  )}
                </div>
                <input ref={fileRef} type="file"
                  accept="image/*,.pdf" style={{ display: "none" }}
                  onChange={handleReceiptUpload} />
              </div>
            )}

            {/* Show receipt link if already verified */}
            {showUpload && paid && member.payment_receipt_url && (
              <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #F1F5F9" }}>
                <a href={member.payment_receipt_url} target="_blank" rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: 6,
                    color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600,
                    textDecoration: "none" }}>
                  <Eye size={14} /> View Receipt
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* How to pay */}
      <div style={{ background: "var(--navy)", borderRadius: 16, padding: "24px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <AlertCircle size={18} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
          <div style={{ fontWeight: 700, color: "white" }}>How to Make Payment</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 12, marginBottom: 16 }}>
          {[
            { bank: "MTN MoMo",      acc: "0545849143",    type: "Mobile Money"      },
            { bank: "Ecobank Ghana", acc: "1441002454926", type: "Cedi Account"       },
            { bank: "GCB Bank",      acc: "1051180000078", type: "Ministries Branch"  },
          ].map(({ bank, acc, type }) => (
            <div key={bank} style={{ background: "rgba(255,255,255,0.06)",
              borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ color: "white", fontWeight: 700, fontSize: "0.8125rem" }}>{bank}</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem" }}>{type}</div>
              <div style={{ color: "var(--green-mid)", fontWeight: 600,
                fontSize: "0.8125rem", marginTop: 4 }}>{acc}</div>
            </div>
          ))}
        </div>
        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem", lineHeight: 1.65 }}>
          Account Name: <strong style={{ color: "white" }}>The Institute of Internal Auditors, Ghana</strong><br />
          After payment, upload your receipt above or email it to:{" "}
          <strong style={{ color: "var(--green-mid)" }}>info@iiaghana.com.gh</strong>
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
