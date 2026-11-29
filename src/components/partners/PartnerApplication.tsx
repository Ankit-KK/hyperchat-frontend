import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, LockKeyhole } from "lucide-react";

type Field = "organization" | "type" | "name" | "email" | "country" | "website" | "social" | "creators" | "description";
type Errors = Partial<Record<Field, string>>;
const labels: Record<Field, string> = { organization: "Organization name", type: "Organization type", name: "Representative’s full name", email: "Contact email", country: "Country", website: "Website (optional)", social: "Primary social media link", creators: "Approximate number of creators", description: "Tell us about your organization" };
const limits: Partial<Record<Field, number>> = { organization: 120, name: 100, email: 254, country: 80, website: 500, social: 500, description: 2000 };
export function validatePartnerApplication(data: FormData): Errors {
  const errors: Errors = {};
  for (const field of Object.keys(labels) as Field[]) {
    const value = String(data.get(field) || "").trim();
    if (!value && field !== "website") errors[field] = `Enter ${field === "type" ? "an organization type" : labels[field].toLowerCase()}.`;
    if (limits[field] && value.length > limits[field]!) errors[field] = `Use ${limits[field]} characters or fewer.`;
    if (field === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors[field] = "Enter a valid email address.";
    if ((field === "website" || field === "social") && value) {
      try { const url = new URL(value); if (!["https:", "http:"].includes(url.protocol) || !url.hostname.includes(".") || url.username || url.password) throw new Error(); }
      catch { errors[field] = "Enter a full http:// or https:// link."; }
    }
    if (field === "creators" && value && (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) > 1000000)) errors[field] = "Enter a whole number from 0 to 1,000,000.";
    if (field === "type" && value && !["Creator agency", "Esports organization", "Talent manager", "Creator network", "Other organization"].includes(value)) errors[field] = "Choose an organization type.";
  }
  return errors;
}
export default function PartnerApplication() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({}), [notice, setNotice] = useState("");
  const check = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validatePartnerApplication(new FormData(event.currentTarget));
    setErrors(next);
    const first = Object.keys(next)[0];
    setNotice(first ? "Please correct the marked fields. Nothing has been sent." : "Details checked on this device only. Applications are not open; nothing has been submitted or saved.");
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };
  const field = (name: Field, type = "text", autoComplete?: string) => <div className={`partner-field ${name === "description" ? "partner-field-wide" : ""}`} key={name}>
    <label htmlFor={`partner-${name}`}>{labels[name]}{name !== "website" && <span aria-hidden="true"> *</span>}</label>
    {name === "type" ? <select id={`partner-${name}`} name={name} required defaultValue="" aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `partner-${name}-error` : undefined}><option value="" disabled>Select type</option>{["Creator agency", "Esports organization", "Talent manager", "Creator network", "Other organization"].map(value => <option key={value}>{value}</option>)}</select>
      : name === "description" ? <textarea id={`partner-${name}`} name={name} rows={4} required maxLength={2000} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `partner-${name}-error` : undefined} />
      : <input id={`partner-${name}`} name={name} type={type} autoComplete={autoComplete} required={name !== "website"} maxLength={limits[name]} placeholder={type === "url" ? "https://" : undefined} min={type === "number" ? 0 : undefined} max={type === "number" ? 1000000 : undefined} step={type === "number" ? 1 : undefined} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `partner-${name}-error` : undefined} />}
    {errors[name] && <p className="partner-field-error" id={`partner-${name}-error`}>{errors[name]}</p>}
  </div>;
  return <form className="partner-form" ref={form} onSubmit={check} noValidate aria-labelledby="partner-application-title" onChange={event => {
    if (notice) setNotice("");
    const target = event.target;
    const name = target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement ? target.name as Field : undefined;
    // Recheck only a field already flagged; don't leave corrected inputs red.
    if (name && errors[name]) {
      const next = validatePartnerApplication(new FormData(event.currentTarget));
      setErrors(previous => { const result = { ...previous }; if (next[name]) result[name] = next[name]; else delete result[name]; return result; });
    }
  }}>
    <div className="partner-form-notice"><LockKeyhole size={18} aria-hidden="true" /><p><strong>Applications are not open yet.</strong> Explore the form and check your details locally. Nothing is sent or saved by HyperChat.</p></div>
    <p className="partner-form-help">Fields marked * will be required when applications open.</p>
    <fieldset><legend>Your organization</legend><div className="partner-fields">{field("organization", "text", "organization")}{field("type")}{field("country", "text", "country-name")}{field("creators", "number")}{field("website", "url", "url")}{field("social", "url")}{field("description")}</div></fieldset>
    <fieldset><legend>Your point of contact</legend><div className="partner-fields">{field("name", "text", "name")}{field("email", "email", "email")}</div></fieldset>
    <label className="partner-terms"><input type="checkbox" disabled aria-describedby="partner-terms-note" />Accept Partner Program terms (available when applications open)</label>
    <p id="partner-terms-note" className="partner-form-help">Partner-specific terms and consent will be provided before submission is enabled. Read our <a href="/privacy-policy">Privacy Policy</a>.</p>
    <div className="partner-form-actions"><button className="button dark" type="submit">Check details locally <ArrowUpRight size={16} aria-hidden="true" /></button><button type="button" disabled aria-describedby="partner-closed-note">Submit application</button></div>
    <p id="partner-closed-note" className="partner-form-help">Submission unavailable · applications will be reviewed manually once they open.</p>
    <p className="partner-form-status" role="status" aria-live="polite">{notice}</p>
  </form>;
}
