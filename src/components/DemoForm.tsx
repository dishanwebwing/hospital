"use client";

import { useRef, useState, type FormEvent } from "react";
import { modules } from "@/config/content";
import { whatsappLink } from "@/config/site";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name", error: "Please enter your name." },
  { name: "hospital", label: "Hospital or clinic name", type: "text", autoComplete: "organization", error: "Please enter your hospital or clinic name." },
  { name: "city", label: "City", type: "text", autoComplete: "address-level2", error: "Please enter your city." },
  { name: "mobile", label: "Mobile number", type: "tel", autoComplete: "tel", error: "Please enter a 10-digit mobile number." },
] as const;
type Name = (typeof fields)[number]["name"];

const needs = ["All modules", ...modules.map((m) => m.short)];

/** Accepts Indian mobile numbers, with or without +91 or a leading 0. */
function cleanMobile(raw: string) {
  if (/[^\d\s()+-]/.test(raw)) return null;
  const match = raw.replace(/\D/g, "").match(/^(?:91|0)?([6-9]\d{9})$/);
  return match ? match[1] : null;
}

const isValid = (name: Name, value: string) =>
  name === "mobile" ? cleanMobile(value) !== null : /\p{L}/u.test(value) && value.trim().length >= 2;

const needsText = (chosen: string[]) =>
  chosen.includes(needs[0]) ? needs[0] : chosen.join(", ") || "Not chosen yet";

export function DemoForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Name, boolean>>>({});
  const [link, setLink] = useState("");

  const check = (name: Name, value: string) => setErrors((e) => ({ ...e, [name]: !isValid(name, value) }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const data = new FormData(form.current!);
    const get = (name: Name) => String(data.get(name) ?? "").trim();
    const bad = fields.filter((f) => !isValid(f.name, get(f.name)));
    setErrors(Object.fromEntries(bad.map((f) => [f.name, true])));
    if (bad.length) {
      setLink("");
      form.current!.querySelector<HTMLInputElement>(`[name=${bad[0].name}]`)?.focus();
      return;
    }
    const url = whatsappLink(
      [
        "Hello, I would like a demo of your hospital management system.",
        "",
        `Name: ${get("name")}`,
        `Hospital: ${get("hospital")}`,
        `City: ${get("city")}`,
        `Mobile: ${cleanMobile(get("mobile"))}`,
        `Needs: ${needsText(data.getAll("needs").map(String))}`,
      ].join("\n"),
    );
    setLink(url);
    window.open(url, "_blank", "noopener");
  };

  return (
    <form ref={form} className="form" noValidate onSubmit={submit} aria-labelledby="demo-form-title">
      <h3 id="demo-form-title">Request a demo</h3>
      <div className="form-grid">
        {fields.map((f) => (
          <div key={f.name} className="field">
            <label htmlFor={`demo-${f.name}`}>{f.label}</label>
            <input
              id={`demo-${f.name}`}
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              maxLength={80}
              required
              aria-invalid={errors[f.name] || undefined}
              aria-describedby={errors[f.name] ? `demo-${f.name}-error` : undefined}
              onBlur={(e) => e.target.value && check(f.name, e.target.value)}
              onChange={(e) => errors[f.name] && check(f.name, e.target.value)}
            />
            {errors[f.name] && <p className="error" id={`demo-${f.name}-error`}>{f.error}</p>}
          </div>
        ))}
      </div>
      <fieldset className="needs">
        <legend>What do you need? <span>Choose any</span></legend>
        <div>
          {needs.map((n) => (
            <label key={n}><input type="checkbox" name="needs" value={n} /><span>{n}</span></label>
          ))}
        </div>
      </fieldset>
      <button className="btn" type="submit">Continue on WhatsApp</button>
      <p className="form-note">
        WhatsApp opens with your message ready to send. This website does not store your details. <a href="/privacy/">Read about privacy</a>
      </p>
      <p className="form-status" role="status">
        {link && <>WhatsApp should now be open in a new tab. If not, <a href={link} target="_blank" rel="noopener">open WhatsApp here</a>.</>}
      </p>
    </form>
  );
}
