"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import IIALogo from "@/components/IIALogo";
import {
  User, Mail, Phone, MapPin, Briefcase, GraduationCap,
  Award, CreditCard, CheckCircle, ArrowRight, ArrowLeft,
  Upload, Eye, ChevronDown, AlertCircle, FileText,
} from "lucide-react";

/* ─── Types ─── */
type Step = 1 | 2 | 3 | 4 | 5 | 6;

interface FormData {
  // Step 1 — Personal
  firstName: string; lastName: string; otherNames: string;
  dob: string; gender: string; nationality: string;
  photo: File | null;

  // Step 2 — Contact
  email: string; phone: string; altPhone: string;
  homeAddress: string; city: string; region: string;
  postalAddress: string; digitalAddress: string;

  // Step 3 — Employment
  employer: string; jobTitle: string; department: string;
  employerAddress: string; workPhone: string; workEmail: string;
  supervisorName: string; supervisorTitle: string; supervisorEmail: string;
  yearsExperience: string;

  // Step 4 — Qualifications
  highestQualification: string; institution: string; yearGraduated: string;
  otherQualifications: string; professionalCerts: string; certFiles: File[];

  // Step 5 — Membership
  membershipCategory: string; referredBy: string; referralMemberNo: string;
  paymentMethod: string; paymentReceipt: File | null;

  // Step 6 — Declaration
  declareName: string; declareDate: string;
  agreeEthics: boolean; agreeAccuracy: boolean;
}

const initialForm: FormData = {
  firstName: "", lastName: "", otherNames: "",
  dob: "", gender: "", nationality: "",
  photo: null,
  email: "", phone: "", altPhone: "",
  homeAddress: "", city: "", region: "",
  postalAddress: "", digitalAddress: "",
  employer: "", jobTitle: "", department: "",
  employerAddress: "", workPhone: "", workEmail: "",
  supervisorName: "", supervisorTitle: "", supervisorEmail: "",
  yearsExperience: "",
  highestQualification: "", institution: "", yearGraduated: "",
  otherQualifications: "", professionalCerts: "", certFiles: [],
  membershipCategory: "", referredBy: "", referralMemberNo: "",
  paymentMethod: "", paymentReceipt: null,
  declareName: "", declareDate: "",
  agreeEthics: false, agreeAccuracy: false,
};

/* ─── Step config ─── */
const steps = [
  { id: 1, label: "Personal",      icon: User        },
  { id: 2, label: "Contact",       icon: Phone       },
  { id: 3, label: "Employment",    icon: Briefcase   },
  { id: 4, label: "Qualifications",icon: GraduationCap },
  { id: 5, label: "Membership",    icon: Award       },
  { id: 6, label: "Declaration",   icon: CheckCircle },
];

/* ─── Helpers ─── */
const inputStyle: React.CSSProperties = {
  width: "100%", padding: "11px 14px",
  border: "1.5px solid var(--border)", borderRadius: 10,
  fontSize: "0.9rem", outline: "none", color: "var(--navy)",
  background: "white", fontFamily: "inherit",
  transition: "border-color 0.15s",
};
const labelStyle: React.CSSProperties = {
  display: "block", fontWeight: 600, fontSize: "0.8125rem",
  color: "var(--navy)", marginBottom: 6,
};
const sectionHead = (title: string, icon: React.ElementType) => {
  const Icon = icon;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10,
      marginBottom: 24, paddingBottom: 14, borderBottom: "2px solid var(--green-pale)" }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--green-pale)",
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon size={18} strokeWidth={1.75} style={{ color: "var(--green-dark)" }} />
      </div>
      <h3 style={{ fontWeight: 700, color: "var(--navy)", fontSize: "1rem" }}>{title}</h3>
    </div>
  );
};

const Field = ({ label, required = false, children, span = false }: {
  label: string; required?: boolean; children: React.ReactNode; span?: boolean;
}) => (
  <div style={{ gridColumn: span ? "1 / -1" : "auto" }}>
    <label style={labelStyle}>
      {label} {required && <span style={{ color: "var(--green-dark)" }}>*</span>}
    </label>
    {children}
  </div>
);

const Input = ({ value, onChange, type = "text", placeholder = "", required = false }: {
  value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; required?: boolean;
}) => (
  <input
    type={type} value={value} placeholder={placeholder} required={required}
    onChange={e => onChange(e.target.value)}
    style={inputStyle}
    onFocus={e => { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--green)"; }}
    onBlur={e =>  { (e.currentTarget as HTMLInputElement).style.borderColor = "var(--border)"; }}
  />
);

const Select = ({ value, onChange, children, required = false }: {
  value: string; onChange: (v: string) => void;
  children: React.ReactNode; required?: boolean;
}) => (
  <div style={{ position: "relative" }}>
    <select
      value={value} required={required}
      onChange={e => onChange(e.target.value)}
      style={{ ...inputStyle, appearance: "none", cursor: "pointer", paddingRight: 36 }}
      onFocus={e => { (e.currentTarget as HTMLSelectElement).style.borderColor = "var(--green)"; }}
      onBlur={e =>  { (e.currentTarget as HTMLSelectElement).style.borderColor = "var(--border)"; }}
    >
      {children}
    </select>
    <ChevronDown size={15} style={{ position: "absolute", right: 12, top: "50%",
      transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
  </div>
);

const FileUpload = ({ label, accept, onChange, file }: {
  label: string; accept: string;
  onChange: (f: File) => void; file: File | null;
}) => (
  <label style={{ display: "block", cursor: "pointer" }}>
    <div style={{
      border: "2px dashed var(--border)", borderRadius: 12, padding: "20px",
      textAlign: "center", background: "var(--green-tint)",
      transition: "border-color 0.15s, background 0.15s",
    }}
      onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "var(--green)"; el.style.background = "var(--green-pale)"; }}
      onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "var(--border)"; el.style.background = "var(--green-tint)"; }}>
      <Upload size={22} strokeWidth={1.75} style={{ color: "var(--green-dark)", margin: "0 auto 8px" }} />
      {file ? (
        <div>
          <div style={{ color: "var(--green-dark)", fontWeight: 600, fontSize: "0.875rem" }}>{file.name}</div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 2 }}>Click to change</div>
        </div>
      ) : (
        <div>
          <div style={{ color: "var(--navy)", fontWeight: 600, fontSize: "0.875rem" }}>{label}</div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 2 }}>Click to browse or drag & drop</div>
        </div>
      )}
    </div>
    <input type="file" accept={accept} style={{ display: "none" }}
      onChange={e => { if (e.target.files?.[0]) onChange(e.target.files[0]); }} />
  </label>
);

/* ══════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════ */
export default function RegisterPage() {
  const [step, setStep]       = useState<Step>(1);
  const [form, setForm]       = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState("");

  useEffect(() => {
    setRefNumber(`IIA-GH-${Date.now().toString().slice(-6)}`);
  }, []);

  const set = (key: keyof FormData) => (val: string | boolean | File | null) =>
    setForm(prev => ({ ...prev, [key]: val }));

  const next = () => { if (step < 6) setStep((step + 1) as Step); window.scrollTo({ top: 0 }); };
  const prev = () => { if (step > 1) setStep((step - 1) as Step); window.scrollTo({ top: 0 }); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0 });
  };

  const pct = ((step - 1) / 5) * 100;

  if (submitted) return <SuccessScreen refNumber={refNumber} form={form} />;

  return (
    <div style={{ minHeight: "100vh", background: "var(--green-tint)" }}>

      {/* ── Header ── */}
      <div style={{ background: "var(--navy)", borderBottom: "3px solid var(--green)" }}>
        <div className="container" style={{ paddingTop: 20, paddingBottom: 20,
          display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <IIALogo variant="light" size="sm" />
          </Link>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "white", fontWeight: 700, fontSize: "0.9375rem" }}>
              Membership Application
            </div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>
              Step {step} of 6
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ height: 4, background: "rgba(255,255,255,0.1)" }}>
          <div style={{ height: "100%", background: "var(--green)",
            width: `${pct}%`, transition: "width 0.4s ease" }} />
        </div>
      </div>

      {/* ── Step indicators ── */}
      <div style={{ background: "white", borderBottom: "1px solid var(--border)" }}>
        <div className="container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <div style={{ display: "flex", overflowX: "auto" }}>
            {steps.map(({ id, label, icon: Icon }) => {
              const done    = id < step;
              const current = id === step;
              return (
                <div key={id} style={{ display: "flex", alignItems: "center", gap: 8,
                  padding: "14px 20px", whiteSpace: "nowrap",
                  borderBottom: current ? "3px solid var(--green)" : "3px solid transparent",
                  opacity: id > step ? 0.4 : 1, transition: "opacity 0.2s",
                  cursor: id < step ? "pointer" : "default" }}
                  onClick={() => { if (id < step) { setStep(id as Step); window.scrollTo({ top: 0 }); } }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                    background: done ? "var(--green)" : current ? "var(--navy)" : "var(--border)",
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {done
                      ? <CheckCircle size={14} strokeWidth={2.5} color="white" />
                      : <Icon size={13} strokeWidth={2}
                          style={{ color: current ? "white" : "var(--text-muted)" }} />
                    }
                  </div>
                  <span style={{ fontWeight: current ? 700 : 500, fontSize: "0.8125rem",
                    color: current ? "var(--navy)" : done ? "var(--green-dark)" : "var(--text-muted)" }}>
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Form body ── */}
      <div className="container" style={{ paddingTop: 40, paddingBottom: 60, maxWidth: 860 }}>
        <form onSubmit={handleSubmit}>
          <div style={{ background: "white", borderRadius: 20, padding: "40px 44px",
            border: "1px solid var(--border)", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>

            {/* ══ STEP 1 — PERSONAL ══ */}
            {step === 1 && (
              <>
                {sectionHead("Personal Information", User)}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
                  className="lg-grid-2col">

                  <Field label="Surname" required>
                    <Input value={form.lastName} onChange={set("lastName")} placeholder="e.g. Asante" required />
                  </Field>
                  <Field label="First Name" required>
                    <Input value={form.firstName} onChange={set("firstName")} placeholder="e.g. Kwame" required />
                  </Field>
                  <Field label="Other Names" span>
                    <Input value={form.otherNames} onChange={set("otherNames")} placeholder="Middle name(s)" />
                  </Field>
                  <Field label="Date of Birth" required>
                    <Input value={form.dob} onChange={set("dob")} type="date" required />
                  </Field>
                  <Field label="Gender" required>
                    <Select value={form.gender} onChange={set("gender")} required>
                      <option value="">— Select —</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Prefer not to say</option>
                    </Select>
                  </Field>
                  <Field label="Nationality" required span>
                    <Select value={form.nationality} onChange={set("nationality")} required>
                      <option value="">— Select Country —</option>
                      <option>Ghanaian</option>
                      <option disabled>──────────</option>
                      <option>Afghan</option><option>Albanian</option><option>Algerian</option>
                      <option>American</option><option>Andorran</option><option>Angolan</option>
                      <option>Argentine</option><option>Armenian</option><option>Australian</option>
                      <option>Austrian</option><option>Azerbaijani</option><option>Bahamian</option>
                      <option>Bahraini</option><option>Bangladeshi</option><option>Barbadian</option>
                      <option>Belarusian</option><option>Belgian</option><option>Belizean</option>
                      <option>Beninese</option><option>Bhutanese</option><option>Bolivian</option>
                      <option>Bosnian</option><option>Botswanan</option><option>Brazilian</option>
                      <option>British</option><option>Bruneian</option><option>Bulgarian</option>
                      <option>Burkinabe</option><option>Burundian</option><option>Cambodian</option>
                      <option>Cameroonian</option><option>Canadian</option><option>Cape Verdean</option>
                      <option>Central African</option><option>Chadian</option><option>Chilean</option>
                      <option>Chinese</option><option>Colombian</option><option>Comorian</option>
                      <option>Congolese</option><option>Costa Rican</option><option>Croatian</option>
                      <option>Cuban</option><option>Cypriot</option><option>Czech</option>
                      <option>Danish</option><option>Djiboutian</option><option>Dominican</option>
                      <option>Dutch</option><option>Ecuadorian</option><option>Egyptian</option>
                      <option>Emirati</option><option>Equatorial Guinean</option><option>Eritrean</option>
                      <option>Estonian</option><option>Ethiopian</option><option>Fijian</option>
                      <option>Filipino</option><option>Finnish</option><option>French</option>
                      <option>Gabonese</option><option>Gambian</option><option>Georgian</option>
                      <option>German</option><option>Greek</option><option>Grenadian</option>
                      <option>Guatemalan</option><option>Guinean</option><option>Guinea-Bissauan</option>
                      <option>Guyanese</option><option>Haitian</option><option>Honduran</option>
                      <option>Hungarian</option><option>Icelander</option><option>Indian</option>
                      <option>Indonesian</option><option>Iranian</option><option>Iraqi</option>
                      <option>Irish</option><option>Israeli</option><option>Italian</option>
                      <option>Ivorian</option><option>Jamaican</option><option>Japanese</option>
                      <option>Jordanian</option><option>Kazakh</option><option>Kenyan</option>
                      <option>Korean (North)</option><option>Korean (South)</option><option>Kuwaiti</option>
                      <option>Kyrgyz</option><option>Laotian</option><option>Latvian</option>
                      <option>Lebanese</option><option>Lesothan</option><option>Liberian</option>
                      <option>Libyan</option><option>Liechtensteiner</option><option>Lithuanian</option>
                      <option>Luxembourger</option><option>Macedonian</option><option>Malagasy</option>
                      <option>Malawian</option><option>Malaysian</option><option>Maldivian</option>
                      <option>Malian</option><option>Maltese</option><option>Mauritanian</option>
                      <option>Mauritian</option><option>Mexican</option><option>Moldovan</option>
                      <option>Monegasque</option><option>Mongolian</option><option>Montenegrin</option>
                      <option>Moroccan</option><option>Mozambican</option><option>Namibian</option>
                      <option>Nepali</option><option>New Zealander</option><option>Nicaraguan</option>
                      <option>Nigerian</option><option>Nigerien</option><option>Norwegian</option>
                      <option>Omani</option><option>Pakistani</option><option>Palauan</option>
                      <option>Palestinian</option><option>Panamanian</option><option>Papua New Guinean</option>
                      <option>Paraguayan</option><option>Peruvian</option><option>Polish</option>
                      <option>Portuguese</option><option>Qatari</option><option>Romanian</option>
                      <option>Russian</option><option>Rwandan</option><option>Salvadoran</option>
                      <option>Samoan</option><option>Saudi Arabian</option><option>Senegalese</option>
                      <option>Serbian</option><option>Sierra Leonean</option><option>Singaporean</option>
                      <option>Slovak</option><option>Slovenian</option><option>Somali</option>
                      <option>South African</option><option>South Sudanese</option><option>Spanish</option>
                      <option>Sri Lankan</option><option>Sudanese</option><option>Surinamese</option>
                      <option>Swazi</option><option>Swedish</option><option>Swiss</option>
                      <option>Syrian</option><option>Taiwanese</option><option>Tajik</option>
                      <option>Tanzanian</option><option>Thai</option><option>Timorese</option>
                      <option>Togolese</option><option>Trinidadian</option><option>Tunisian</option>
                      <option>Turkish</option><option>Turkmen</option><option>Ugandan</option>
                      <option>Ukrainian</option><option>Uruguayan</option><option>Uzbek</option>
                      <option>Venezuelan</option><option>Vietnamese</option><option>Yemeni</option>
                      <option>Zambian</option><option>Zimbabwean</option>
                    </Select>
                  </Field>

                  <Field label="Passport-Sized Photograph" span>
                    <FileUpload
                      label="Upload passport photo (JPG, PNG — max 2MB)"
                      accept="image/jpeg,image/png"
                      file={form.photo}
                      onChange={f => set("photo")(f)}
                    />
                  </Field>
                </div>
              </>
            )}

            {/* ══ STEP 2 — CONTACT ══ */}
            {step === 2 && (
              <>
                {sectionHead("Contact Information", Phone)}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
                  className="lg-grid-2col">
                  <Field label="Email Address" required>
                    <Input value={form.email} onChange={set("email")} type="email" placeholder="you@example.com" required />
                  </Field>
                  <Field label="Phone Number" required>
                    <Input value={form.phone} onChange={set("phone")} type="tel" placeholder="+233 ..." required />
                  </Field>
                  <Field label="Alternative Phone">
                    <Input value={form.altPhone} onChange={set("altPhone")} type="tel" placeholder="+233 ..." />
                  </Field>
                  <Field label="City / Town" required>
                    <Input value={form.city} onChange={set("city")} placeholder="e.g. Accra" required />
                  </Field>
                  <Field label="Region" required>
                    <Select value={form.region} onChange={set("region")} required>
                      <option value="">— Select Region —</option>
                      {["Greater Accra","Ashanti","Western","Eastern","Central","Volta",
                        "Northern","Upper East","Upper West","Bono","Bono East","Ahafo",
                        "Savannah","North East","Oti","Western North"].map(r => (
                        <option key={r}>{r}</option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Home Address" required span>
                    <Input value={form.homeAddress} onChange={set("homeAddress")} placeholder="Street / area" required />
                  </Field>
                  <Field label="Postal Address">
                    <Input value={form.postalAddress} onChange={set("postalAddress")} placeholder="P. O. Box ..." />
                  </Field>
                  <Field label="Digital Address (Ghana Post GPS)">
                    <Input value={form.digitalAddress} onChange={set("digitalAddress")} placeholder="e.g. GA-031-9126" />
                  </Field>
                </div>
              </>
            )}

            {/* ══ STEP 3 — EMPLOYMENT ══ */}
            {step === 3 && (
              <>
                {sectionHead("Employment Details", Briefcase)}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
                  className="lg-grid-2col">
                  <Field label="Current Employer / Organisation" required span>
                    <Input value={form.employer} onChange={set("employer")} placeholder="Organisation name" required />
                  </Field>
                  <Field label="Job Title" required>
                    <Input value={form.jobTitle} onChange={set("jobTitle")} placeholder="e.g. Internal Auditor" required />
                  </Field>
                  <Field label="Department / Division">
                    <Input value={form.department} onChange={set("department")} placeholder="e.g. Internal Audit" />
                  </Field>
                  <Field label="Employer Address" span>
                    <Input value={form.employerAddress} onChange={set("employerAddress")} placeholder="Employer's address" />
                  </Field>
                  <Field label="Work Phone">
                    <Input value={form.workPhone} onChange={set("workPhone")} type="tel" placeholder="+233 ..." />
                  </Field>
                  <Field label="Work Email">
                    <Input value={form.workEmail} onChange={set("workEmail")} type="email" placeholder="you@organisation.com" />
                  </Field>
                  <Field label="Years of Experience in Internal Audit / Finance / Accounting" required span>
                    <Select value={form.yearsExperience} onChange={set("yearsExperience")} required>
                      <option value="">— Select —</option>
                      <option>Less than 1 year</option>
                      <option>1 – 2 years</option>
                      <option>2 – 5 years</option>
                      <option>5 – 10 years</option>
                      <option>More than 10 years</option>
                    </Select>
                  </Field>

                  {/* Supervisor info */}
                  <div style={{ gridColumn: "1 / -1", marginTop: 8 }}>
                    <div style={{ background: "var(--navy-pale)", borderRadius: 14,
                      padding: "20px 20px 4px", border: "1px solid var(--border)" }}>
                      <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.875rem",
                        marginBottom: 16 }}>Supervisor / Line Manager Details</div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                        <Field label="Supervisor Full Name">
                          <Input value={form.supervisorName} onChange={set("supervisorName")} placeholder="Full name" />
                        </Field>
                        <Field label="Supervisor Title / Position">
                          <Input value={form.supervisorTitle} onChange={set("supervisorTitle")} placeholder="e.g. Chief Internal Auditor" />
                        </Field>
                        <Field label="Supervisor Email" span>
                          <Input value={form.supervisorEmail} onChange={set("supervisorEmail")} type="email" placeholder="supervisor@organisation.com" />
                        </Field>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ══ STEP 4 — QUALIFICATIONS ══ */}
            {step === 4 && (
              <>
                {sectionHead("Academic & Professional Qualifications", GraduationCap)}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
                  className="lg-grid-2col">
                  <Field label="Highest Academic Qualification" required>
                    <Select value={form.highestQualification} onChange={set("highestQualification")} required>
                      <option value="">— Select —</option>
                      <option>HND</option>
                      <option>Bachelor's Degree</option>
                      <option>Postgraduate Diploma</option>
                      <option>Master's Degree</option>
                      <option>PhD / Doctorate</option>
                      <option>Other</option>
                    </Select>
                  </Field>
                  <Field label="Institution / University" required>
                    <Input value={form.institution} onChange={set("institution")} placeholder="Name of institution" required />
                  </Field>
                  <Field label="Year of Graduation" required>
                    <Input value={form.yearGraduated} onChange={set("yearGraduated")} placeholder="e.g. 2018" required />
                  </Field>
                  <Field label="Other Academic Qualifications">
                    <Input value={form.otherQualifications} onChange={set("otherQualifications")} placeholder="e.g. BCOMIA, BACC" />
                  </Field>

                  <Field label="Professional Certifications / Memberships" span>
                    <Input value={form.professionalCerts} onChange={set("professionalCerts")}
                      placeholder="e.g. CIA, ACCA, CA (Ghana), CRMA, CGAP, CFE" />
                  </Field>

                  {/* Certificate upload */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <div style={{ background: "var(--green-pale)", borderRadius: 14,
                      padding: "20px", border: "1px solid var(--green)", marginTop: 4 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                        <AlertCircle size={16} strokeWidth={2} style={{ color: "var(--green-dark)" }} />
                        <span style={{ fontWeight: 600, color: "var(--navy)", fontSize: "0.875rem" }}>
                          Document Upload Requirements
                        </span>
                      </div>
                      <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem",
                        lineHeight: 1.7, marginBottom: 16 }}>
                        Please upload photocopies of your relevant academic and professional certificates.
                        All certificates will be verified by the Secretariat from the respective institution
                        within <strong>6–12 months</strong> of application. Accepted formats: PDF, JPG, PNG.
                      </p>
                      <FileUpload
                        label="Upload Certificates (PDF, JPG, PNG — multiple files allowed)"
                        accept=".pdf,image/jpeg,image/png"
                        file={form.certFiles[0] || null}
                        onChange={f => setForm(prev => ({ ...prev, certFiles: [f] }))}
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ══ STEP 5 — MEMBERSHIP ══ */}
            {step === 5 && (
              <>
                {sectionHead("Membership Category & Payment", Award)}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
                  className="lg-grid-2col">

                  {/* Category cards */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Membership Category <span style={{ color: "var(--green-dark)" }}>*</span></label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
                      {[
                        { id: "student",    label: "Student",     fee: "GHS 150/yr", desc: "Full-time students in accredited audit / accounting programmes" },
                        { id: "associate",  label: "Associate",   fee: "GHS 800/yr", desc: "Professionals with less than 2 years experience in internal audit" },
                        { id: "full",       label: "Full Member", fee: "GHS 900/yr", desc: "Practitioners with 2+ years experience — first degree or HND required" },
                        { id: "corporate",  label: "Corporate",   fee: "GHS 3,500/yr",desc: "Organisations seeking group membership for their audit teams" },
                      ].map(({ id, label, fee, desc }) => (
                        <div key={id}
                          onClick={() => set("membershipCategory")(id)}
                          style={{
                            border: form.membershipCategory === id
                              ? "2px solid var(--green)" : "1.5px solid var(--border)",
                            borderRadius: 14, padding: "18px 16px", cursor: "pointer",
                            background: form.membershipCategory === id ? "var(--green-pale)" : "white",
                            transition: "all 0.15s",
                          }}>
                          <div style={{ display: "flex", justifyContent: "space-between",
                            alignItems: "flex-start", marginBottom: 6 }}>
                            <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>{label}</div>
                            <div style={{ fontWeight: 800, color: form.membershipCategory === id
                              ? "var(--green-dark)" : "var(--text-muted)", fontSize: "0.875rem" }}>{fee}</div>
                          </div>
                          <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.6 }}>{desc}</p>
                          {form.membershipCategory === id && (
                            <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 8 }}>
                              <CheckCircle size={14} strokeWidth={2.5} style={{ color: "var(--green-dark)" }} />
                              <span style={{ color: "var(--green-dark)", fontSize: "0.75rem", fontWeight: 600 }}>Selected</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Referral */}
                  <Field label="Referred By (IIA Ghana Member)">
                    <Input value={form.referredBy} onChange={set("referredBy")} placeholder="Full name of referring member" />
                  </Field>
                  <Field label="Referral Member Number">
                    <Input value={form.referralMemberNo} onChange={set("referralMemberNo")} placeholder="e.g. IIA-GH-XXXX" />
                  </Field>

                  {/* Payment info */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <div style={{ background: "var(--navy)", borderRadius: 16, padding: "24px 24px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                        <CreditCard size={18} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                        <span style={{ color: "white", fontWeight: 700, fontSize: "0.9375rem" }}>
                          Registration Fee &amp; Payment
                        </span>
                      </div>
                      <div style={{ background: "rgba(91,191,62,0.1)", borderRadius: 10,
                        padding: "10px 16px", marginBottom: 16, display: "flex",
                        justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.875rem" }}>
                          One-time Registration Fee
                        </span>
                        <span style={{ color: "var(--green-mid)", fontWeight: 800, fontSize: "1.125rem" }}>
                          GHS 100.00
                        </span>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                        {[
                          { bank: "Ecobank Ghana", type: "Cedi Account", acc: "1441002454926", branch: "Head Office, Accra" },
                          { bank: "GCB Bank Limited", type: "Ministries Branch", acc: "1051180000078", branch: "Ministries Branch" },
                        ].map(({ bank, type, acc, branch }) => (
                          <div key={bank} style={{ background: "rgba(255,255,255,0.06)",
                            borderRadius: 10, padding: "12px 14px" }}>
                            <div style={{ color: "white", fontWeight: 700, fontSize: "0.8125rem", marginBottom: 6 }}>{bank}</div>
                            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>{type}</div>
                            <div style={{ color: "var(--green-mid)", fontWeight: 600, fontSize: "0.8125rem", marginTop: 4 }}>Acc: {acc}</div>
                            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>{branch}</div>
                          </div>
                        ))}
                      </div>
                      <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem" }}>
                        Account Name: The Institute of Internal Auditors, Ghana
                      </p>
                    </div>
                  </div>

                  {/* Payment method & receipt */}
                  <Field label="Payment Method" required>
                    <Select value={form.paymentMethod} onChange={set("paymentMethod")} required>
                      <option value="">— Select —</option>
                      <option>Ecobank Transfer</option>
                      <option>GCB Bank Transfer</option>
                      <option>Mobile Money (MTN)</option>
                      <option>Mobile Money (Vodafone)</option>
                      <option>Mobile Money (AirtelTigo)</option>
                      <option>Cheque</option>
                    </Select>
                  </Field>
                  <Field label="Upload Payment Receipt" required>
                    <FileUpload
                      label="Upload receipt (PDF, JPG, PNG)"
                      accept=".pdf,image/jpeg,image/png"
                      file={form.paymentReceipt}
                      onChange={f => set("paymentReceipt")(f)}
                    />
                  </Field>
                </div>
              </>
            )}

            {/* ══ STEP 6 — DECLARATION ══ */}
            {step === 6 && (
              <>
                {sectionHead("Review & Declaration", Eye)}

                {/* Summary */}
                <div style={{ background: "var(--green-tint)", borderRadius: 16,
                  padding: "24px", border: "1px solid var(--border-soft)", marginBottom: 28 }}>
                  <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem",
                    marginBottom: 16 }}>Application Summary</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    {[
                      { label: "Full Name",   value: `${form.firstName} ${form.otherNames} ${form.lastName}`.trim() },
                      { label: "Email",       value: form.email },
                      { label: "Phone",       value: form.phone },
                      { label: "Employer",    value: form.employer },
                      { label: "Job Title",   value: form.jobTitle },
                      { label: "Experience",  value: form.yearsExperience },
                      { label: "Qualification", value: form.highestQualification },
                      { label: "Category",    value: form.membershipCategory.toUpperCase() || "—" },
                    ].map(({ label, value }) => (
                      <div key={label} style={{ padding: "8px 12px", background: "white",
                        borderRadius: 8, border: "1px solid var(--border-soft)" }}>
                        <div style={{ color: "var(--text-muted)", fontSize: "0.6875rem",
                          fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</div>
                        <div style={{ color: "var(--navy)", fontSize: "0.875rem",
                          fontWeight: 500, marginTop: 2 }}>{value || "—"}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Declaration text */}
                <div style={{ background: "white", border: "1px solid var(--border)",
                  borderRadius: 14, padding: "20px 24px", marginBottom: 24,
                  maxHeight: 200, overflowY: "auto" }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                    <FileText size={16} style={{ color: "var(--navy)", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.9375rem" }}>
                      Declaration
                    </span>
                  </div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.8 }}>
                    I hereby apply for membership of the Institute of Internal Auditors Ghana and declare that
                    the information provided in this application is true and accurate to the best of my knowledge.
                    I undertake to abide by the Institute's Constitution, By-Laws, and the IIA Code of Ethics.
                    I understand that any false declaration may result in the rejection of my application or
                    termination of my membership. I agree that all certificates submitted will be verified
                    by the Secretariat within 6–12 months of application. I further acknowledge that new
                    members are required to undergo mandatory 8-hour orientation at a cost of GHS 300.00,
                    effective January 2026, prior to the issuance of the IIA Ghana membership certificate.
                  </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
                  className="lg-grid-2col">
                  <Field label="Full Name (as Digital Signature)" required span>
                    <Input value={form.declareName} onChange={set("declareName")}
                      placeholder="Type your full name as signature" required />
                  </Field>
                  <Field label="Date" required>
                    <Input value={form.declareDate} onChange={set("declareDate")} type="date" required />
                  </Field>
                </div>

                {/* Checkboxes */}
                <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
                  {[
                    {
                      key: "agreeEthics" as keyof FormData,
                      text: "I declare that I will abide by the IIA Code of Ethics and the rules and regulations of the Institute of Internal Auditors Ghana.",
                    },
                    {
                      key: "agreeAccuracy" as keyof FormData,
                      text: "I confirm that all information provided in this application is accurate and complete, and I consent to the verification of my submitted documents.",
                    },
                  ].map(({ key, text }) => (
                    <label key={key} style={{ display: "flex", alignItems: "flex-start", gap: 12,
                      cursor: "pointer", padding: "14px 16px", borderRadius: 12,
                      background: (form[key] as boolean) ? "var(--green-pale)" : "var(--green-tint)",
                      border: `1.5px solid ${(form[key] as boolean) ? "var(--green)" : "var(--border-soft)"}`,
                      transition: "all 0.15s" }}>
                      <input type="checkbox" checked={form[key] as boolean}
                        onChange={e => set(key)(e.target.checked)}
                        style={{ marginTop: 2, accentColor: "var(--green)", width: 18, height: 18, flexShrink: 0, cursor: "pointer" }} />
                      <span style={{ color: "var(--navy)", fontSize: "0.875rem", lineHeight: 1.65 }}>{text}</span>
                    </label>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ── Navigation buttons ── */}
          <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "center", marginTop: 24 }}>
            {step > 1 ? (
              <button type="button" onClick={prev} className="btn btn-md"
                style={{ background: "white", color: "var(--navy)", border: "1.5px solid var(--border)" }}>
                <ArrowLeft size={16} /> Previous
              </button>
            ) : (
              <Link href="/membership" className="btn btn-md"
                style={{ background: "white", color: "var(--navy)", border: "1.5px solid var(--border)" }}>
                <ArrowLeft size={16} /> Back to Membership
              </Link>
            )}

            <div style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>
              Step {step} of 6
            </div>

            {step < 6 ? (
              <button type="button" onClick={next} className="btn btn-md btn-green">
                Continue <ArrowRight size={16} />
              </button>
            ) : (
              <button type="submit"
                disabled={!form.agreeEthics || !form.agreeAccuracy || !form.declareName}
                className="btn btn-md btn-green"
                style={{ opacity: (!form.agreeEthics || !form.agreeAccuracy || !form.declareName) ? 0.5 : 1 }}>
                Submit Application <CheckCircle size={16} />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   SUCCESS SCREEN
══════════════════════════════════════════════ */
function SuccessScreen({ refNumber, form }: { refNumber: string; form: FormData }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--navy)", display: "flex",
      alignItems: "center", justifyContent: "center", padding: "40px 24px",
      position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.03,
        backgroundImage: "radial-gradient(circle,rgba(91,191,62,1) 1px,transparent 1px)",
        backgroundSize: "36px 36px", pointerEvents: "none" }} />
      <div style={{ background: "white", borderRadius: 24, padding: "52px 48px",
        maxWidth: 560, width: "100%", textAlign: "center",
        boxShadow: "0 24px 80px rgba(0,0,0,0.3)", position: "relative" }}>

        {/* Success icon */}
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "var(--green)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 24px", boxShadow: "0 8px 24px rgba(91,191,62,0.4)" }}>
          <CheckCircle size={36} strokeWidth={2} color="white" />
        </div>

        <h1 style={{ fontWeight: 800, fontSize: "1.75rem", color: "var(--navy)",
          letterSpacing: "-0.025em", marginBottom: 10 }}>
          Application Submitted!
        </h1>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: 28 }}>
          Thank you, <strong>{form.firstName} {form.lastName}</strong>. Your membership application
          has been received by IIA Ghana. The Secretariat will review your application and
          contact you within <strong>5–10 working days</strong>.
        </p>

        {/* Reference number */}
        <div style={{ background: "var(--green-pale)", border: "2px solid var(--green)",
          borderRadius: 14, padding: "16px 20px", marginBottom: 28 }}>
          <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
            Your Application Reference Number
          </div>
          <div style={{ color: "var(--navy)", fontWeight: 800, fontSize: "1.5rem",
            letterSpacing: "0.05em" }}>{refNumber}</div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 4 }}>
            Please save this number for your records
          </div>
        </div>

        {/* Next steps */}
        <div style={{ background: "var(--green-tint)", borderRadius: 14, padding: "16px 20px",
          textAlign: "left", marginBottom: 28 }}>
          <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.875rem", marginBottom: 10 }}>
            What happens next?
          </div>
          {[
            "A confirmation email will be sent to " + form.email,
            "The Secretariat will verify your documents (6–12 months)",
            "A provisional acceptance letter will be issued if requirements are met",
            "You will be required to pay your annual subscription fee",
            "New members attend mandatory 8-hour orientation (eff. Jan 2026)",
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 7 }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: "var(--green)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                <span style={{ color: "white", fontSize: "0.65rem", fontWeight: 800 }}>{i + 1}</span>
              </div>
              <span style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.65 }}>{item}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <Link href="/" className="btn btn-md btn-green">
            Back to Homepage <ArrowRight size={15} />
          </Link>
          <Link href="/membership" className="btn btn-md"
            style={{ background: "white", color: "var(--navy)", border: "1.5px solid var(--border)" }}>
            Membership Info
          </Link>
        </div>

        <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 20 }}>
          Questions? Contact us at{" "}
          <a href="mailto:info@iiaghana.com.gh"
            style={{ color: "var(--green-dark)", textDecoration: "none", fontWeight: 600 }}>
            info@iiaghana.com.gh
          </a>{" "}
          or call <strong>+233-20-2777400</strong>
        </p>
      </div>
    </div>
  );
}
