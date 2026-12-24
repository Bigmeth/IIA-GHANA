"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import IIALogo from "@/components/IIALogo";
import { submitApplication } from "@/lib/submitApplication";
import { supabase } from "@/lib/supabase";
import {
  User, Mail, Phone, MapPin, Briefcase, GraduationCap,
  Award, CreditCard, CheckCircle, ArrowRight, ArrowLeft,
  Upload, Eye, ChevronDown, AlertCircle, FileText, Info,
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
  employerDeclaration: File | null;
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
  employerDeclaration: null,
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
  const [step, setStep]           = useState<Step>(1);
  const [form, setForm]           = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState("");
  const [errors, setErrors]       = useState<string[]>([]);
  const [submitting,    setSubmitting]    = useState(false);
  const [submitProgress, setSubmitProgress] = useState("");
  const [currentYear] = useState(() => new Date().getFullYear());
  useEffect(() => {
    setRefNumber(`IIA-GH-${Date.now().toString().slice(-6)}`);
  }, []);

  /* Pre-fill form from logged-in user session */
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        const meta = session.user.user_metadata;
        setForm(prev => ({
          ...prev,
          firstName: meta?.first_name || prev.firstName,
          lastName:  meta?.last_name  || prev.lastName,
          email:     session.user.email || prev.email,
          phone:     meta?.phone || prev.phone,
        }));
      }
    });
  }, []);

  const set = (key: keyof FormData) => (val: string | boolean | File | null) =>
    setForm(prev => ({ ...prev, [key]: val }));

  /* ── Compute & sync membershipCategory into form state ── */
  useEffect(() => {
    const hasDegreePlus = ["Bachelor's Degree","Postgraduate Diploma","Master's Degree","PhD / Doctorate"].includes(form.highestQualification);
    const hasHND        = form.highestQualification === "HND";
    const hasTwoPlus    = ["2 – 5 years","5 – 10 years","More than 10 years"].includes(form.yearsExperience);

    let category = "";
    if ((hasDegreePlus || hasHND) && hasTwoPlus) {
      category = hasDegreePlus ? "Full Member (IIA Ghana + Global)" : "Full Member (IIA Ghana Only)";
    } else if ((hasDegreePlus || hasHND) && !hasTwoPlus) {
      category = "Associate Member (IIA Ghana)";
    } else {
      category = "To Be Determined";
    }

    if (category !== form.membershipCategory) {
      setForm(prev => ({ ...prev, membershipCategory: category }));
    }
  }, [form.highestQualification, form.yearsExperience, form.membershipCategory]);

  /* ── Per-step validation ── */
  const validate = (s: Step): string[] => {
    const e: string[] = [];
    if (s === 1) {
      if (!form.firstName.trim())  e.push("First Name is required.");
      if (!form.lastName.trim())   e.push("Surname is required.");
      if (!form.dob)               e.push("Date of Birth is required.");
      if (!form.gender)            e.push("Gender is required.");
      if (!form.nationality)       e.push("Nationality is required.");
    }
    if (s === 2) {
      if (!form.email.trim())      e.push("Email Address is required.");
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
                                   e.push("Please enter a valid email address.");
      if (!form.phone.trim())      e.push("Phone Number is required.");
      if (!form.homeAddress.trim())e.push("Home Address is required.");
      if (!form.city.trim())       e.push("City / Town is required.");
      if (!form.region)            e.push("Region is required.");
    }
    if (s === 3) {
      if (!form.employer.trim())   e.push("Employer / Organisation is required.");
      if (!form.jobTitle.trim())   e.push("Job Title is required.");
      if (!form.yearsExperience)   e.push("Years of Experience is required.");
    }
    if (s === 4) {
      if (!form.highestQualification) e.push("Highest Academic Qualification is required.");
      if (!form.institution.trim())   e.push("Institution / University is required.");
      if (!form.yearGraduated.trim()) {
        e.push("Year of Graduation is required.");
      } else {
        const yr = parseInt(form.yearGraduated, 10);
        if (isNaN(yr) || yr < 1950 || yr > currentYear)
          e.push(`Year of Graduation must be between 1950 and ${currentYear}.`);
      }
    }
    if (s === 5) {
      if (!form.paymentMethod)        e.push("Please select a Payment Method.");
      if (!form.paymentReceipt)       e.push("Please upload your Payment Receipt (GHS 100.00) before proceeding.");
    }
    if (s === 6) {
      if (!form.declareName.trim())   e.push("Please enter your full name as a digital signature.");
      if (!form.declareDate)          e.push("Please enter the declaration date.");
      if (!form.agreeEthics)          e.push("You must agree to abide by the IIA Code of Ethics.");
      if (!form.agreeAccuracy)        e.push("You must confirm the accuracy of your information.");
      if (!form.employerDeclaration)  e.push("Please upload your signed Employer Declaration Form.");
    }
    return e;
  };

  const next = () => {
    const errs = validate(step);
    if (errs.length > 0) { setErrors(errs); window.scrollTo({ top: 0 }); return; }
    setErrors([]);
    if (step < 6) setStep((step + 1) as Step);
    window.scrollTo({ top: 0 });
  };

  const prev = () => {
    setErrors([]);
    if (step > 1) setStep((step - 1) as Step);
    window.scrollTo({ top: 0 });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(6);
    if (errs.length > 0) { setErrors(errs); window.scrollTo({ top: 0 }); return; }
    setErrors([]);
    setSubmitting(true);
    setSubmitProgress("Preparing your application...");
    const result = await submitApplication(form, (msg) => setSubmitProgress(msg));
    setSubmitting(false);
    setSubmitProgress("");
    if (!result.success) {
      setErrors([result.error || "Submission failed. Please try again."]);
      window.scrollTo({ top: 0 });
      return;
    }
    if (result.refNumber) setRefNumber(result.refNumber);
    setSubmitted(true);
    window.scrollTo({ top: 0 });
  };

  const pct = ((step - 1) / 5) * 100;

  if (submitted) return (
    <>
      <SuccessScreen refNumber={refNumber} form={form} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </>
  );

  return (
    <div style={{ minHeight: "100vh", background: "var(--green-tint)" }}>

      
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

        
        <div style={{ height: 4, background: "rgba(255,255,255,0.1)" }}>
          <div style={{ height: "100%", background: "var(--green)",
            width: `${pct}%`, transition: "width 0.4s ease" }} />
        </div>
      </div>

      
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

      
      <div className="container" style={{ paddingTop: 40, paddingBottom: 60, maxWidth: 860 }}>

        
        {errors.length > 0 && (
          <div style={{
            background: "#FEF2F2", border: "1.5px solid #FECACA",
            borderRadius: 14, padding: "16px 20px", marginBottom: 20,
            display: "flex", alignItems: "flex-start", gap: 12,
          }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "#FEE2E2",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <AlertCircle size={18} strokeWidth={2} style={{ color: "#DC2626" }} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "#991B1B", fontSize: "0.875rem", marginBottom: 6 }}>
                Please fix the following before continuing:
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 4 }}>
                {errors.map((err, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 7 }}>
                    <span style={{ color: "#DC2626", fontSize: "0.875rem", lineHeight: 1.5 }}>• {err}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ background: "white", borderRadius: 20, padding: "40px 44px",
            border: "1px solid var(--border)", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>

            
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

                      
                      <option disabled>── Africa ──────────────────</option>
                      <option value="Algerian">Algeria</option>
                      <option value="Angolan">Angola</option>
                      <option value="Beninese">Benin</option>
                      <option value="Botswanan">Botswana</option>
                      <option value="Burkinabe">Burkina Faso</option>
                      <option value="Burundian">Burundi</option>
                      <option value="Cape Verdean">Cabo Verde</option>
                      <option value="Cameroonian">Cameroon</option>
                      <option value="Central African">Central African Republic</option>
                      <option value="Chadian">Chad</option>
                      <option value="Comorian">Comoros</option>
                      <option value="Congolese (DRC)">Congo, DR (DRC)</option>
                      <option value="Congolese">Congo, Republic of</option>
                      <option value="Djiboutian">Djibouti</option>
                      <option value="Egyptian">Egypt</option>
                      <option value="Equatorial Guinean">Equatorial Guinea</option>
                      <option value="Eritrean">Eritrea</option>
                      <option value="Swazi">Eswatini (Swaziland)</option>
                      <option value="Ethiopian">Ethiopia</option>
                      <option value="Gabonese">Gabon</option>
                      <option value="Gambian">Gambia</option>
                      <option value="Ghanaian">Ghana</option>
                      <option value="Guinean">Guinea</option>
                      <option value="Guinea-Bissauan">Guinea-Bissau</option>
                      <option value="Ivorian">Ivory Coast (Côte d'Ivoire)</option>
                      <option value="Kenyan">Kenya</option>
                      <option value="Lesothan">Lesotho</option>
                      <option value="Liberian">Liberia</option>
                      <option value="Libyan">Libya</option>
                      <option value="Malagasy">Madagascar</option>
                      <option value="Malawian">Malawi</option>
                      <option value="Malian">Mali</option>
                      <option value="Mauritanian">Mauritania</option>
                      <option value="Mauritian">Mauritius</option>
                      <option value="Moroccan">Morocco</option>
                      <option value="Mozambican">Mozambique</option>
                      <option value="Namibian">Namibia</option>
                      <option value="Nigerian">Nigeria</option>
                      <option value="Nigerien">Niger</option>
                      <option value="Rwandan">Rwanda</option>
                      <option value="Sahrawi">Sahrawi (Western Sahara)</option>
                      <option value="São Toméan">São Tomé and Príncipe</option>
                      <option value="Senegalese">Senegal</option>
                      <option value="Seychellois">Seychelles</option>
                      <option value="Sierra Leonean">Sierra Leone</option>
                      <option value="Somali">Somalia</option>
                      <option value="South African">South Africa</option>
                      <option value="South Sudanese">South Sudan</option>
                      <option value="Sudanese">Sudan</option>
                      <option value="Tanzanian">Tanzania</option>
                      <option value="Togolese">Togo</option>
                      <option value="Tunisian">Tunisia</option>
                      <option value="Ugandan">Uganda</option>
                      <option value="Zambian">Zambia</option>
                      <option value="Zimbabwean">Zimbabwe</option>

                      
                      <option disabled>── Americas ─────────────────</option>
                      <option value="Antiguan">Antigua and Barbuda</option>
                      <option value="Argentine">Argentina</option>
                      <option value="Bahamian">Bahamas</option>
                      <option value="Barbadian">Barbados</option>
                      <option value="Belizean">Belize</option>
                      <option value="Bolivian">Bolivia</option>
                      <option value="Brazilian">Brazil</option>
                      <option value="Canadian">Canada</option>
                      <option value="Chilean">Chile</option>
                      <option value="Colombian">Colombia</option>
                      <option value="Costa Rican">Costa Rica</option>
                      <option value="Cuban">Cuba</option>
                      <option value="Dominican">Dominica</option>
                      <option value="Dominican Republic">Dominican Republic</option>
                      <option value="Ecuadorian">Ecuador</option>
                      <option value="Salvadoran">El Salvador</option>
                      <option value="Grenadian">Grenada</option>
                      <option value="Guatemalan">Guatemala</option>
                      <option value="Guyanese">Guyana</option>
                      <option value="Haitian">Haiti</option>
                      <option value="Honduran">Honduras</option>
                      <option value="Jamaican">Jamaica</option>
                      <option value="Mexican">Mexico</option>
                      <option value="Nicaraguan">Nicaragua</option>
                      <option value="Panamanian">Panama</option>
                      <option value="Paraguayan">Paraguay</option>
                      <option value="Peruvian">Peru</option>
                      <option value="Kittitian">Saint Kitts and Nevis</option>
                      <option value="Saint Lucian">Saint Lucia</option>
                      <option value="Vincentian">Saint Vincent and the Grenadines</option>
                      <option value="Surinamese">Suriname</option>
                      <option value="Trinidadian">Trinidad and Tobago</option>
                      <option value="American">United States of America</option>
                      <option value="Uruguayan">Uruguay</option>
                      <option value="Venezuelan">Venezuela</option>

                      
                      <option disabled>── Asia ─────────────────────</option>
                      <option value="Afghan">Afghanistan</option>
                      <option value="Armenian">Armenia</option>
                      <option value="Azerbaijani">Azerbaijan</option>
                      <option value="Bahraini">Bahrain</option>
                      <option value="Bangladeshi">Bangladesh</option>
                      <option value="Bhutanese">Bhutan</option>
                      <option value="Bruneian">Brunei</option>
                      <option value="Cambodian">Cambodia</option>
                      <option value="Chinese">China</option>
                      <option value="Cypriot">Cyprus</option>
                      <option value="Georgian">Georgia</option>
                      <option value="Indian">India</option>
                      <option value="Indonesian">Indonesia</option>
                      <option value="Iranian">Iran</option>
                      <option value="Iraqi">Iraq</option>
                      <option value="Israeli">Israel</option>
                      <option value="Japanese">Japan</option>
                      <option value="Jordanian">Jordan</option>
                      <option value="Kazakh">Kazakhstan</option>
                      <option value="Korean (North)">Korea, North</option>
                      <option value="Korean (South)">Korea, South</option>
                      <option value="Kuwaiti">Kuwait</option>
                      <option value="Kyrgyz">Kyrgyzstan</option>
                      <option value="Laotian">Laos</option>
                      <option value="Lebanese">Lebanon</option>
                      <option value="Malaysian">Malaysia</option>
                      <option value="Maldivian">Maldives</option>
                      <option value="Mongolian">Mongolia</option>
                      <option value="Myanmarese">Myanmar (Burma)</option>
                      <option value="Nepali">Nepal</option>
                      <option value="Omani">Oman</option>
                      <option value="Pakistani">Pakistan</option>
                      <option value="Palestinian">Palestine</option>
                      <option value="Filipino">Philippines</option>
                      <option value="Qatari">Qatar</option>
                      <option value="Saudi Arabian">Saudi Arabia</option>
                      <option value="Singaporean">Singapore</option>
                      <option value="Sri Lankan">Sri Lanka</option>
                      <option value="Syrian">Syria</option>
                      <option value="Taiwanese">Taiwan</option>
                      <option value="Tajik">Tajikistan</option>
                      <option value="Thai">Thailand</option>
                      <option value="Timorese">Timor-Leste</option>
                      <option value="Turkish">Turkey</option>
                      <option value="Turkmen">Turkmenistan</option>
                      <option value="Emirati">United Arab Emirates</option>
                      <option value="Uzbek">Uzbekistan</option>
                      <option value="Vietnamese">Vietnam</option>
                      <option value="Yemeni">Yemen</option>

                      
                      <option disabled>── Europe ───────────────────</option>
                      <option value="Albanian">Albania</option>
                      <option value="Andorran">Andorra</option>
                      <option value="Austrian">Austria</option>
                      <option value="Belarusian">Belarus</option>
                      <option value="Belgian">Belgium</option>
                      <option value="Bosnian">Bosnia and Herzegovina</option>
                      <option value="British">British (United Kingdom)</option>
                      <option value="Bulgarian">Bulgaria</option>
                      <option value="Croatian">Croatia</option>
                      <option value="Czech">Czech Republic</option>
                      <option value="Danish">Denmark</option>
                      <option value="Estonian">Estonia</option>
                      <option value="Finnish">Finland</option>
                      <option value="French">France</option>
                      <option value="German">Germany</option>
                      <option value="Greek">Greece</option>
                      <option value="Hungarian">Hungary</option>
                      <option value="Icelander">Iceland</option>
                      <option value="Irish">Ireland</option>
                      <option value="Italian">Italy</option>
                      <option value="Kosovar">Kosovo</option>
                      <option value="Latvian">Latvia</option>
                      <option value="Liechtensteiner">Liechtenstein</option>
                      <option value="Lithuanian">Lithuania</option>
                      <option value="Luxembourger">Luxembourg</option>
                      <option value="Maltese">Malta</option>
                      <option value="Moldovan">Moldova</option>
                      <option value="Monegasque">Monaco</option>
                      <option value="Montenegrin">Montenegro</option>
                      <option value="Dutch">Netherlands</option>
                      <option value="Macedonian">North Macedonia</option>
                      <option value="Norwegian">Norway</option>
                      <option value="Polish">Poland</option>
                      <option value="Portuguese">Portugal</option>
                      <option value="Romanian">Romania</option>
                      <option value="Russian">Russia</option>
                      <option value="Sammarinese">San Marino</option>
                      <option value="Serbian">Serbia</option>
                      <option value="Slovak">Slovakia</option>
                      <option value="Slovenian">Slovenia</option>
                      <option value="Spanish">Spain</option>
                      <option value="Swedish">Sweden</option>
                      <option value="Swiss">Switzerland</option>
                      <option value="Ukrainian">Ukraine</option>
                      <option value="Vatican">Vatican City</option>

                      
                      <option disabled>── Oceania ──────────────────</option>
                      <option value="Australian">Australia</option>
                      <option value="Fijian">Fiji</option>
                      <option value="I-Kiribati">Kiribati</option>
                      <option value="Marshallese">Marshall Islands</option>
                      <option value="Micronesian">Micronesia</option>
                      <option value="Nauruan">Nauru</option>
                      <option value="New Zealander">New Zealand</option>
                      <option value="Niuean">Niue</option>
                      <option value="Palauan">Palau</option>
                      <option value="Papua New Guinean">Papua New Guinea</option>
                      <option value="Samoan">Samoa</option>
                      <option value="Solomon Islander">Solomon Islands</option>
                      <option value="Tongan">Tonga</option>
                      <option value="Tuvaluan">Tuvalu</option>
                      <option value="Ni-Vanuatu">Vanuatu</option>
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

            
            {step === 5 && (() => {
              /* ── Auto-determine membership category ── */
              const hasDegreePlus = ["Bachelor's Degree","Postgraduate Diploma","Master's Degree","PhD / Doctorate"].includes(form.highestQualification);
              const hasHND        = form.highestQualification === "HND";
              const hasTwoPlus    = ["2 – 5 years","5 – 10 years","More than 10 years"].includes(form.yearsExperience);

              const isFullMember  = (hasDegreePlus || hasHND) && hasTwoPlus;
              const isAssociate   = (hasDegreePlus || hasHND) && !hasTwoPlus;
              const categoryLabel = isFullMember ? "Full Member" : isAssociate ? "Associate Member" : "To Be Determined";
              const iiaScope      = isFullMember && hasDegreePlus ? "IIA Ghana + IIA Global" : "IIA Ghana Only";
              const scopeColor    = isFullMember && hasDegreePlus ? "var(--green-dark)" : "var(--navy)";

              return (
                <>
                  {sectionHead("Membership Category & Payment", Award)}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
                    className="lg-grid-2col">

                    
                    <div style={{ gridColumn: "1 / -1" }}>
                      <label style={labelStyle}>Your Membership Category</label>
                      <div style={{
                        background: isFullMember ? "var(--navy)" : "var(--green-tint)",
                        border: `2px solid ${isFullMember ? "var(--green)" : "var(--border)"}`,
                        borderRadius: 16, padding: "24px 28px",
                      }}>
                        <div style={{ display: "flex", alignItems: "flex-start",
                          justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                          <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                              <div style={{ width: 36, height: 36, borderRadius: 10,
                                background: isFullMember ? "rgba(91,191,62,0.2)" : "var(--green-pale)",
                                display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Award size={18} strokeWidth={1.75}
                                  style={{ color: isFullMember ? "var(--green-mid)" : "var(--green-dark)" }} />
                              </div>
                              <div>
                                <div style={{ fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-0.02em",
                                  color: isFullMember ? "white" : "var(--navy)" }}>
                                  {categoryLabel}
                                </div>
                                <div style={{ fontSize: "0.8125rem", fontWeight: 600, color: scopeColor,
                                  background: isFullMember ? "rgba(91,191,62,0.15)" : "var(--navy-pale)",
                                  padding: "2px 10px", borderRadius: 100, display: "inline-block", marginTop: 4 }}>
                                  {iiaScope}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ color: isFullMember ? "rgba(255,255,255,0.5)" : "var(--text-muted)",
                              fontSize: "0.75rem", marginBottom: 4 }}>Registration Fee</div>
                            <div style={{ fontWeight: 800, fontSize: "1.75rem", letterSpacing: "-0.03em",
                              color: isFullMember ? "var(--green-mid)" : "var(--green-dark)" }}>
                              GHS 100.00
                            </div>
                            <div style={{ color: isFullMember ? "rgba(255,255,255,0.4)" : "var(--text-muted)",
                              fontSize: "0.75rem" }}>One-time only</div>
                          </div>
                        </div>

                        
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                          {[
                            { label: "Highest Qualification", value: form.highestQualification || "—" },
                            { label: "Years of Experience",   value: form.yearsExperience || "—" },
                          ].map(({ label, value }) => (
                            <div key={label} style={{
                              background: isFullMember ? "rgba(255,255,255,0.06)" : "white",
                              borderRadius: 10, padding: "10px 14px",
                              border: `1px solid ${isFullMember ? "rgba(255,255,255,0.1)" : "var(--border-soft)"}`,
                            }}>
                              <div style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.08em",
                                textTransform: "uppercase", marginBottom: 3,
                                color: isFullMember ? "rgba(255,255,255,0.4)" : "var(--text-muted)" }}>
                                {label}
                              </div>
                              <div style={{ fontWeight: 600, fontSize: "0.875rem",
                                color: isFullMember ? "white" : "var(--navy)" }}>{value}</div>
                            </div>
                          ))}
                        </div>

                        
                        <div style={{
                          background: isFullMember ? "rgba(91,191,62,0.1)" : "rgba(255,255,255,0.7)",
                          borderRadius: 10, padding: "10px 14px",
                          border: `1px solid ${isFullMember ? "rgba(91,191,62,0.2)" : "var(--border-soft)"}`,
                          display: "flex", alignItems: "flex-start", gap: 8,
                        }}>
                          <CheckCircle size={15} strokeWidth={2.5} style={{
                            color: isFullMember ? "var(--green-mid)" : "var(--green-dark)",
                            flexShrink: 0, marginTop: 2 }} />
                          <span style={{ fontSize: "0.8125rem", lineHeight: 1.65,
                            color: isFullMember ? "rgba(255,255,255,0.7)" : "var(--text-secondary)" }}>
                          {isFullMember
                              ? "Based on your degree and 2+ years of experience, you qualify for Full Membership of both IIA Ghana and IIA Global."
                              : isAssociate && hasHND
                              ? "HND holders qualify for Associate Membership of IIA Ghana only. A first degree or higher with 2+ years of experience is required for Full Membership."
                              : isAssociate
                              ? "Based on your qualifications, you qualify for Associate Membership of IIA Ghana only. You need 2 or more years of experience to qualify for Full Membership."
                              : "Your membership category will be determined by the Secretariat based on your submitted qualifications and experience."}
                          </span>
                        </div>
                      </div>

                      
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginTop: 14,
                        padding: "12px 16px", background: "var(--navy-pale)", borderRadius: 10,
                        border: "1px solid var(--border)" }}>
                        <Info size={15} strokeWidth={2} style={{ color: "var(--navy)", flexShrink: 0, marginTop: 2 }} />
                        <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.65 }}>
                          Annual subscription fees and other charges will be communicated to you by the
                          IIA Ghana Secretariat after your application has been reviewed and approved.
                        </p>
                      </div>
                    </div>

                    
                    <Field label="Referred By (IIA Ghana Member)">
                      <Input value={form.referredBy} onChange={set("referredBy")} placeholder="Full name of referring member" />
                    </Field>
                    <Field label="Referral Member Number">
                      <Input value={form.referralMemberNo} onChange={set("referralMemberNo")} placeholder="e.g. IIA-GH-XXXX" />
                    </Field>

                    
                    <div style={{ gridColumn: "1 / -1" }}>
                      <label style={{ ...labelStyle, fontSize: "0.9rem", marginBottom: 10 }}>
                        Step 1 — Choose Your Payment Method <span style={{ color: "var(--green-dark)" }}>*</span>
                      </label>
                      <div className="payment-method-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
                        {[
                          { value: "Mobile Money (MTN)", label: "MTN MoMo",  img: "/mtn-logo.webp"    },
                          { value: "Ecobank Transfer",   label: "Ecobank",   img: "/ecobank-logo.png" },
                          { value: "GCB Bank Transfer",  label: "GCB Bank",  img: "/gcb-logo.jpg"     },
                        ].map(({ value, label, img }) => {
                          const selected = form.paymentMethod === value;
                          return (
                            <button key={value} type="button"
                              onClick={() => set("paymentMethod")(value)}
                              style={{
                                display: "flex", flexDirection: "column", alignItems: "center",
                                gap: 8, padding: "16px 12px", borderRadius: 12, cursor: "pointer",
                                border: `2px solid ${selected ? "var(--green)" : "var(--border)"}`,
                                background: selected ? "var(--green-pale)" : "white",
                                transition: "all 0.15s", fontFamily: "inherit",
                              }}>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={img} alt={label}
                                  style={{ width: 90, height: 44, objectFit: "contain", borderRadius: 6 }} />
                              <span style={{ fontSize: "0.78rem", fontWeight: selected ? 700 : 500,
                                color: selected ? "var(--green-dark)" : "var(--navy)", textAlign: "center" }}>
                                {label}
                              </span>
                              {selected && (
                                <CheckCircle size={14} strokeWidth={2.5} style={{ color: "var(--green-dark)" }} />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                      {/* ── Cheque notice ── */}
                      <div style={{ marginTop: 14, display: "flex", alignItems: "flex-start", gap: 12,
                        padding: "16px 18px", background: "var(--navy-pale)",
                        borderRadius: 12, border: "1px solid var(--border)" }}>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--navy)",
                          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <FileText size={18} strokeWidth={1.75} style={{ color: "white" }} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.875rem", marginBottom: 4 }}>
                            Paying by Cheque?
                          </div>
                          <p style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", lineHeight: 1.7, marginBottom: 6 }}>
                            Make your cheque payable to <strong>The Institute of Internal Auditors, Ghana</strong> and
                            submit it in person to the IIA Ghana Secretariat office:
                          </p>
                          <div style={{ background: "white", borderRadius: 8, padding: "10px 14px",
                            border: "1px solid var(--border-soft)", display: "inline-block" }}>
                            <div style={{ fontWeight: 700, color: "var(--navy)", fontSize: "0.8125rem" }}>
                              IIA Ghana Secretariat
                            </div>
                            <div style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", marginTop: 2 }}>
                              Association Building, Civil Servants Housing, 2nd Floor
                            </div>
                            <div style={{ color: "var(--text-secondary)", fontSize: "0.8125rem" }}>
                              Accra, Ghana
                            </div>
                            <div style={{ marginTop: 6, display: "flex", gap: 16, flexWrap: "wrap" }}>
                              <span style={{ color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600 }}>
                                📞 +233 302 684 879
                              </span>
                              <span style={{ color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600 }}>
                                ✉️ info@iiaghana.com.gh
                              </span>
                            </div>
                          </div>
                          <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 8, lineHeight: 1.6 }}>
                            After submitting your cheque, please upload a photo of the cheque stub or payment slip below as your receipt.
                          </p>
                        </div>
                      </div>

                    
                    {form.paymentMethod && (
                      <div style={{ gridColumn: "1 / -1" }}>
                        <label style={{ ...labelStyle, fontSize: "0.9rem", marginBottom: 10 }}>
                          Step 2 — Send Payment (GHS 100.00)
                        </label>
                        <div style={{ background: "var(--navy)", borderRadius: 16, padding: "24px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                            <CreditCard size={18} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                            <span style={{ color: "white", fontWeight: 700, fontSize: "0.9375rem" }}>
                              {form.paymentMethod} — GHS 100.00
                            </span>
                          </div>

                          
                          {form.paymentMethod === "Mobile Money (MTN)" && (
                            <div>
                              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.8125rem", lineHeight: 1.7, marginBottom: 16 }}>
                                Send <strong style={{ color: "var(--green-mid)" }}>GHS 100.00</strong> via MTN Mobile Money to:
                              </p>
                              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "16px 20px", marginBottom: 12 }}>
                                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem", marginBottom: 4 }}>MTN MoMo Number</div>
                                <div style={{ color: "var(--green-mid)", fontWeight: 800, fontSize: "1.75rem", letterSpacing: "0.08em" }}>
                                  0545849143
                                </div>
                                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8125rem", marginTop: 4 }}>
                                  Account Name: <strong style={{ color: "white" }}>The Institute of Internal Auditors, Ghana</strong>
                                </div>
                              </div>
                              <div style={{ background: "rgba(255,193,7,0.12)", border: "1px solid rgba(255,193,7,0.3)",
                                borderRadius: 10, padding: "10px 14px" }}>
                                <p style={{ color: "#FCD34D", fontSize: "0.8rem", lineHeight: 1.65 }}>
                                  💡 After sending, take a <strong>screenshot of the MoMo confirmation message</strong> and upload it below as your receipt.
                                </p>
                              </div>
                            </div>
                          )}



                          
                          {form.paymentMethod === "Ecobank Transfer" && (
                            <div>
                              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.8125rem", lineHeight: 1.7, marginBottom: 16 }}>
                                Transfer <strong style={{ color: "var(--green-mid)" }}>GHS 100.00</strong> to:
                              </p>
                              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "16px 20px", marginBottom: 12 }}>
                                <div style={{ color: "white", fontWeight: 700, fontSize: "0.8125rem", marginBottom: 4 }}>Ecobank Ghana</div>
                                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem" }}>Cedi Account — Head Office, Accra</div>
                                <div style={{ color: "var(--green-mid)", fontWeight: 600, fontSize: "0.9rem", marginTop: 6 }}>Acc: 1441002454926</div>
                                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8125rem", marginTop: 4 }}>
                                  Account Name: <strong style={{ color: "white" }}>The Institute of Internal Auditors, Ghana</strong>
                                </div>
                              </div>
                              <div style={{ background: "rgba(255,193,7,0.12)", border: "1px solid rgba(255,193,7,0.3)",
                                borderRadius: 10, padding: "10px 14px" }}>
                                <p style={{ color: "#FCD34D", fontSize: "0.8rem", lineHeight: 1.65 }}>
                                  💡 After transfer, download or screenshot the <strong>bank transaction confirmation</strong> and upload it below.
                                </p>
                              </div>
                            </div>
                          )}

                          
                          {form.paymentMethod === "GCB Bank Transfer" && (
                            <div>
                              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.8125rem", lineHeight: 1.7, marginBottom: 16 }}>
                                Transfer <strong style={{ color: "var(--green-mid)" }}>GHS 100.00</strong> to:
                              </p>
                              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "16px 20px", marginBottom: 12 }}>
                                <div style={{ color: "white", fontWeight: 700, fontSize: "0.8125rem", marginBottom: 4 }}>GCB Bank Limited</div>
                                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem" }}>Ministries Branch</div>
                                <div style={{ color: "var(--green-mid)", fontWeight: 600, fontSize: "0.9rem", marginTop: 6 }}>Acc: 1051180000078</div>
                                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8125rem", marginTop: 4 }}>
                                  Account Name: <strong style={{ color: "white" }}>The Institute of Internal Auditors, Ghana</strong>
                                </div>
                              </div>
                              <div style={{ background: "rgba(255,193,7,0.12)", border: "1px solid rgba(255,193,7,0.3)",
                                borderRadius: 10, padding: "10px 14px" }}>
                                <p style={{ color: "#FCD34D", fontSize: "0.8rem", lineHeight: 1.65 }}>
                                  💡 After transfer, download or screenshot the <strong>bank transaction confirmation</strong> and upload it below.
                                </p>
                              </div>
                            </div>
                          )}

                          
                          {form.paymentMethod === "Cheque" && (
                            <div>
                              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.8125rem", lineHeight: 1.7, marginBottom: 16 }}>
                                Make a cheque of <strong style={{ color: "var(--green-mid)" }}>GHS 100.00</strong> payable to:
                              </p>
                              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "16px 20px", marginBottom: 12 }}>
                                <div style={{ color: "white", fontWeight: 700, fontSize: "0.9rem" }}>
                                  The Institute of Internal Auditors, Ghana
                                </div>
                                <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem", marginTop: 6, lineHeight: 1.6 }}>
                                  Deliver the cheque to the IIA Ghana Secretariat office.<br />
                                  Contact: <strong style={{ color: "var(--green-mid)" }}>+233-20-2777400</strong> or <strong style={{ color: "var(--green-mid)" }}>info@iiaghana.com.gh</strong>
                                </div>
                              </div>
                              <div style={{ background: "rgba(255,193,7,0.12)", border: "1px solid rgba(255,193,7,0.3)",
                                borderRadius: 10, padding: "10px 14px" }}>
                                <p style={{ color: "#FCD34D", fontSize: "0.8rem", lineHeight: 1.65 }}>
                                  💡 Take a photo of the cheque stub / payment slip and upload it below as your receipt.
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    
                    {form.paymentMethod && (
                      <div style={{ gridColumn: "1 / -1" }}>
                        <label style={{ ...labelStyle, fontSize: "0.9rem", marginBottom: 10 }}>
                          Step 3 — Upload Payment Receipt / Screenshot <span style={{ color: "var(--green-dark)" }}>*</span>
                        </label>
                        <FileUpload
                          label="Upload your payment screenshot or receipt (PDF, JPG, PNG)"
                          accept=".pdf,image/jpeg,image/png"
                          file={form.paymentReceipt}
                          onChange={f => set("paymentReceipt")(f)}
                        />

                        
                        {form.paymentReceipt && form.paymentReceipt.type.startsWith("image/") && (
                          <div style={{ marginTop: 12, borderRadius: 12, overflow: "hidden",
                            border: "2px solid var(--green)", maxWidth: 320 }}>
                            <div style={{ background: "var(--green-pale)", padding: "6px 12px",
                              fontSize: "0.75rem", fontWeight: 700, color: "var(--green-dark)" }}>
                              Receipt Preview
                            </div>
                            
                            <img
                              src={URL.createObjectURL(form.paymentReceipt)}
                              alt="Payment receipt preview"
                              style={{ width: "100%", display: "block", maxHeight: 300, objectFit: "contain",
                                background: "#f9f9f9" }}
                            />
                          </div>
                        )}

                        
                        {form.paymentReceipt && form.paymentReceipt.type === "application/pdf" && (
                          <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10,
                            padding: "10px 14px", background: "var(--green-pale)",
                            borderRadius: 10, border: "1.5px solid var(--green)" }}>
                            <FileText size={18} style={{ color: "var(--green-dark)", flexShrink: 0 }} />
                            <div>
                              <div style={{ fontWeight: 700, color: "var(--green-dark)", fontSize: "0.8125rem" }}>
                                PDF Receipt Uploaded
                              </div>
                              <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                                {form.paymentReceipt.name}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    
                    <div style={{ gridColumn: "1 / -1" }}>
                      <div style={{
                        display: "flex", alignItems: "center", gap: 12, padding: "14px 18px",
                        borderRadius: 12,
                        background: (form.paymentMethod && form.paymentReceipt)
                          ? "var(--green-pale)" : "#FEF3C7",
                        border: `1.5px solid ${(form.paymentMethod && form.paymentReceipt)
                          ? "var(--green)" : "#F59E0B"}`,
                      }}>
                        {(form.paymentMethod && form.paymentReceipt) ? (
                          <>
                            <CheckCircle size={20} strokeWidth={2.5} style={{ color: "var(--green-dark)", flexShrink: 0 }} />
                            <div>
                              <div style={{ fontWeight: 700, color: "var(--green-dark)", fontSize: "0.875rem" }}>
                                Payment confirmed — you may proceed
                              </div>
                              <div style={{ color: "var(--text-secondary)", fontSize: "0.8125rem", marginTop: 2 }}>
                                Method: {form.paymentMethod} · Receipt: {form.paymentReceipt.name}
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            <AlertCircle size={20} strokeWidth={2.5} style={{ color: "#D97706", flexShrink: 0 }} />
                            <div>
                              <div style={{ fontWeight: 700, color: "#92400E", fontSize: "0.875rem" }}>
                                Payment required before you can continue
                              </div>
                              <div style={{ color: "#78350F", fontSize: "0.8125rem", marginTop: 2 }}>
                                {!form.paymentMethod
                                  ? "Select a payment method above to see instructions."
                                  : "Complete your payment and upload the receipt / screenshot above."}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              );
            })()}
            
            {step === 6 && (
              <>
                {sectionHead("Review & Declaration", Eye)}

                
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
                      { label: "Category",    value: form.membershipCategory || "To Be Determined" },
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

                {/* Employer Declaration Form */}
                <div style={{ background: "var(--navy)", borderRadius: 16,
                  padding: "24px", marginBottom: 24, border: "2px solid var(--green)" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 20 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10,
                      background: "rgba(91,191,62,0.15)", flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <FileText size={20} strokeWidth={1.75} style={{ color: "var(--green-mid)" }} />
                    </div>
                    <div>
                      <div style={{ color: "white", fontWeight: 700, fontSize: "1rem", marginBottom: 4 }}>
                        Employer Declaration Form <span style={{ color: "var(--green-mid)" }}>*</span>
                      </div>
                      <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.875rem", lineHeight: 1.65 }}>
                        Your organisation must complete and sign the IIA Ghana Employer Declaration Form
                        to confirm they support and endorse your membership application.
                        Download the template, have it signed and stamped by your supervisor or HR, then upload the signed copy below.
                      </p>
                    </div>
                  </div>
                  <a href="/declaration-template.html" target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: 8,
                      padding: "10px 18px", background: "rgba(91,191,62,0.15)",
                      border: "1px solid rgba(91,191,62,0.3)", borderRadius: 10,
                      color: "var(--green-mid)", fontWeight: 600, fontSize: "0.875rem",
                      textDecoration: "none", marginBottom: 16 }}>
                    <Upload size={15} strokeWidth={2} />
                    Download Declaration Form Template (PDF)
                  </a>
                  <div>
                    <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8125rem",
                      fontWeight: 600, marginBottom: 8 }}>Upload Signed Declaration Form</div>
                    <FileUpload
                      label="Upload signed employer declaration (PDF, JPG, PNG)"
                      accept=".pdf,image/jpeg,image/png"
                      file={form.employerDeclaration}
                      onChange={f => set("employerDeclaration")(f)}
                    />
                    {form.employerDeclaration && (
                      <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10,
                        padding: "10px 14px", background: "rgba(91,191,62,0.12)",
                        borderRadius: 10, border: "1px solid rgba(91,191,62,0.3)" }}>
                        <CheckCircle size={16} strokeWidth={2.5} style={{ color: "var(--green-mid)" }} />
                        <div>
                          <div style={{ color: "var(--green-mid)", fontWeight: 700, fontSize: "0.8125rem" }}>
                            Declaration form uploaded
                          </div>
                          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>
                            {form.employerDeclaration.name}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div style={{ marginTop: 16, padding: "12px 14px",
                    background: "rgba(255,193,7,0.1)", border: "1px solid rgba(255,193,7,0.25)",
                    borderRadius: 10 }}>
                    <p style={{ color: "#FCD34D", fontSize: "0.8rem", lineHeight: 1.65 }}>
                      Instructions: Download the template above, print and have it signed and stamped by your Line Manager or HR Department, scan or photograph the signed form, then upload it here before submitting.
                    </p>
                  </div>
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
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                {submitting && submitProgress && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8,
                    color: "var(--green-dark)", fontSize: "0.8125rem", fontWeight: 600 }}>
                    <div style={{ width: 14, height: 14, border: "2px solid rgba(61,158,37,0.3)",
                      borderTopColor: "var(--green-dark)", borderRadius: "50%",
                      animation: "spin 0.8s linear infinite", flexShrink: 0 }} />
                    {submitProgress}
                  </div>
                )}
                <button type="submit" className="btn btn-md btn-green" disabled={submitting}
                  style={{ opacity: submitting ? 0.7 : 1, cursor: submitting ? "not-allowed" : "pointer" }}>
                  {submitting
                    ? <><div style={{ width: 15, height: 15, border: "2px solid rgba(255,255,255,0.3)",
                          borderTopColor: "white", borderRadius: "50%",
                          animation: "spin 0.8s linear infinite" }} />{" "}Please wait...</>
                    : <><CheckCircle size={16} />{" "}Submit Application</>}
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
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
          Thank you, <strong>{form.firstName} {form.lastName}</strong>. Your membership application and registration fee payment of GHS 100.00 have been received by IIA Ghana. The Secretariat will review your application and send a provisional acceptance letter to your email if accepted.
        </p>

        
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px",
          background: "var(--green-pale)", border: "1.5px solid var(--green)",
          borderRadius: 12, marginBottom: 28, textAlign: "left" }}>
          <CheckCircle size={18} strokeWidth={2.5} style={{ color: "var(--green-dark)", flexShrink: 0 }} />
          <div>
            <div style={{ fontWeight: 700, color: "var(--green-dark)", fontSize: "0.875rem" }}>
              Registration Fee: GHS 100.00 — Paid
            </div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: 2 }}>
              Payment Method: {form.paymentMethod} · Receipt submitted for verification
            </div>
          </div>
        </div>        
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





