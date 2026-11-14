"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { Icon } from "./Icon";

// On a static host (e.g. GitHub Pages) set NEXT_PUBLIC_CONTACT_ENDPOINT to a form service URL.
const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/api/contact`;

type Status = { state: "idle" | "sending" | "success" | "error"; message?: string; fields?: Record<string, string> };

const budgets = ["Not sure yet", "Under ₹50,000", "₹50,000 – ₹2,00,000", "₹2,00,000 – ₹5,00,000", "Above ₹5,00,000"];
const timelines = ["Flexible", "Within 1 month", "1–3 months", "3–6 months", "6+ months"];

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const started = useRef(Date.now());
  const err = (name: string) => status.fields?.[name];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      ...Object.fromEntries(fd.entries()),
      services: fd.getAll("services"),
      elapsed: Date.now() - started.current,
    };
    setStatus({ state: "sending" });
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.ok === true || data.success === true)) {
        setStatus({ state: "success" });
        form.reset();
      } else {
        setStatus({ state: "error", message: data.message || "We could not send your message. Please try again.", fields: data.fields });
      }
    } catch {
      setStatus({ state: "error", message: "Network error — your message was not sent. Please check your connection and try again." });
    }
  }

  if (status.state === "success") {
    return (
      <div className="form-result" role="status">
        <span className="icon-chip lg"><Icon name="check" size={24} /></span>
        <h3>Message received</h3>
        <p>Thank you. Your enquiry was delivered to our team and we will respond by email.</p>
        <button type="button" className="btn btn-secondary" onClick={() => { started.current = Date.now(); setStatus({ state: "idle" }); }}>Send another message</button>
      </div>
    );
  }

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, optional = false) => (
    <div className="field">
      <label htmlFor={name}>{label}{optional && <span className="opt">Optional</span>}</label>
      <input id={name} name={name} aria-invalid={err(name) ? true : undefined} aria-describedby={err(name) ? `${name}-err` : undefined} {...props} />
      {err(name) && <p className="field-err" id={`${name}-err`}>{err(name)}</p>}
    </div>
  );

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="form-row">
        {field("name", "Name", { required: true, autoComplete: "name", maxLength: 100 })}
        {field("email", "Business email", { required: true, type: "email", autoComplete: "email", maxLength: 160 })}
      </div>
      <div className="form-row">
        {field("phone", "Phone", { type: "tel", autoComplete: "tel", maxLength: 30 }, true)}
        {field("company", "Company name", { required: true, autoComplete: "organization", maxLength: 120 })}
      </div>
      <div className="field">
        <label htmlFor="industry">Industry</label>
        <select id="industry" name="industry" required defaultValue="">
          <option value="" disabled>Select your industry</option>
          {industries.map((i) => <option key={i.slug}>{i.name}</option>)}
          <option>Other</option>
        </select>
      </div>
      <fieldset className="field">
        <legend>Services required</legend>
        <div className="check-chips">
          {services.map((s) => (
            <label key={s.slug}><input type="checkbox" name="services" value={s.short} /><span>{s.short}</span></label>
          ))}
        </div>
        {err("services") && <p className="field-err">{err("services")}</p>}
      </fieldset>
      <div className="field">
        <label htmlFor="message">Project description</label>
        <textarea id="message" name="message" rows={5} required minLength={20} maxLength={4000} placeholder="What would you like to achieve?" aria-invalid={err("message") ? true : undefined} />
        {err("message") && <p className="field-err">{err("message")}</p>}
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="budget">Budget<span className="opt">Optional</span></label>
          <select id="budget" name="budget" defaultValue=""><option value="">Select</option>{budgets.map((b) => <option key={b}>{b}</option>)}</select>
        </div>
        <div className="field">
          <label htmlFor="timeline">Timeline<span className="opt">Optional</span></label>
          <select id="timeline" name="timeline" defaultValue=""><option value="">Select</option>{timelines.map((b) => <option key={b}>{b}</option>)}</select>
        </div>
      </div>
      {/* Honeypot: hidden from people, tempting for bots */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>I agree to my details being used to respond to this enquiry, as described in the <Link href="/privacy-policy">Privacy Policy</Link>.</span>
      </label>
      {status.state === "error" && (
        <div className="form-alert" role="alert">
          <strong>Not sent.</strong> {status.message}
          {site.email && <> You can also email us at <a href={`mailto:${site.email}`}>{site.email}</a>.</>}
        </div>
      )}
      <button type="submit" className="btn btn-primary btn-lg" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : "Send enquiry"} <Icon name="arrow" size={18} />
      </button>
    </form>
  );
}
