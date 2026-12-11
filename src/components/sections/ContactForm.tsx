"use client";

import { ChevronDown, Mail, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/Button";
import { mailtoHref, projectTypes, whatsappHref } from "@/content/site";

/**
 * Contact form with no backend: it validates, composes the message, then
 * hands it to the visitor's email app (mailto) or WhatsApp (wa.me) to send.
 */

const empty = { name: "", email: "", company: "", projectType: "", details: "" };
type Values = typeof empty;
type Errors = Partial<Record<keyof Values, string>>;
type Channel = "email" | "whatsapp";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.projectType) e.projectType = "Please choose a project type.";
  if (v.details.trim().length < 20) e.details = "Tell us a little more (at least 20 characters).";
  return e;
}

function compose(v: Values) {
  const subject = `New project inquiry: ${v.projectType}${v.company.trim() ? ` · ${v.company.trim()}` : ""}`;
  const body = [
    "Hi Yatalabs,",
    "",
    v.details.trim(),
    "",
    "—",
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    v.company.trim() ? `Company: ${v.company.trim()}` : null,
    `Project type: ${v.projectType}`,
  ]
    .filter((l) => l !== null)
    .join("\n");
  return { subject, body };
}

const fieldBase =
  "peer w-full rounded-none border-0 border-b bg-transparent px-0 pt-7 pb-3 text-base text-fg outline-none " +
  "transition-colors duration-300 placeholder:text-transparent focus:border-crimson focus-visible:outline-none";

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sentVia, setSentVia] = useState<Channel | null>(null);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    // clear a field's error as soon as it is edited
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: Channel = submitter?.value === "whatsapp" ? "whatsapp" : "email";

    const errs = validate(values);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }

    const { subject, body } = compose(values);
    if (channel === "whatsapp") {
      window.open(whatsappHref(`${subject}\n\n${body}`), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailtoHref(subject, body);
    }
    setSentVia(channel);
  }

  const field = (k: keyof Values) => ({
    id: `f-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
    className: `${fieldBase} ${errors[k] ? "border-crimson-text" : "border-line hover:border-dim"}`,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
      <Field label="Name" k="name" error={errors.name} required>
        <input type="text" autoComplete="name" placeholder="Name" required {...field("name")} />
      </Field>
      <Field label="Email" k="email" error={errors.email} required>
        <input type="email" autoComplete="email" placeholder="Email" required {...field("email")} />
      </Field>
      <Field label="Company" k="company" hint="Optional">
        <input type="text" autoComplete="organization" placeholder="Company" {...field("company")} />
      </Field>
      <Field label="Project type" k="projectType" error={errors.projectType} required select filled={!!values.projectType}>
        <select
          required
          {...field("projectType")}
          className={`${field("projectType").className} appearance-none pr-8 ${values.projectType ? "" : "text-transparent"}`}
        >
          <option value="" disabled hidden />
          {projectTypes.map((t) => (
            <option key={t} value={t} className="bg-ink-2 text-fg">
              {t}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Project details" k="details" error={errors.details} required className="sm:col-span-2">
        <textarea rows={4} placeholder="Project details" required {...field("details")} className={`${field("details").className} resize-y`} />
      </Field>

      <div className="mt-8 flex flex-col gap-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[16rem] text-xs leading-relaxed text-dim">
          Opens your email app or WhatsApp with your message ready to send.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" name="channel" value="whatsapp" className={buttonClass("ghost", "md")}>
            <MessageCircle aria-hidden className="size-4" strokeWidth={1.5} />
            WhatsApp
          </button>
          <button type="submit" name="channel" value="email" className={buttonClass("primary", "md")}>
            <Mail aria-hidden className="size-4" strokeWidth={1.5} />
            Start a Project
          </button>
        </div>
      </div>

      <div aria-live="polite" className="sm:col-span-2">
        {sentVia && (
          <p className="mt-6 border-l-2 border-crimson bg-crimson/10 px-4 py-3 text-sm leading-relaxed text-fg">
            {sentVia === "whatsapp"
              ? "WhatsApp opened with your message. Press send there to reach us."
              : "Your email app opened with your message. Press send there to reach us."}{" "}
            Nothing opened?{" "}
            <a
              href={
                sentVia === "whatsapp"
                  ? whatsappHref(`${compose(values).subject}\n\n${compose(values).body}`)
                  : mailtoHref(compose(values).subject, compose(values).body)
              }
              target={sentVia === "whatsapp" ? "_blank" : undefined}
              rel={sentVia === "whatsapp" ? "noopener noreferrer" : undefined}
              className="text-crimson-text underline underline-offset-4"
            >
              Try again
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  k,
  error,
  hint,
  required,
  select,
  filled,
  className = "",
  children,
}: {
  label: string;
  k: string;
  error?: string;
  hint?: string;
  required?: boolean;
  select?: boolean;
  filled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`relative ${className}`}>
      {children}
      {/* Floating label: sits in the field, lifts on focus or when filled */}
      <label
        htmlFor={`f-${k}`}
        className={`pointer-events-none absolute left-0 origin-left text-muted transition-all duration-300 ease-out-expo ${
          filled
            ? "top-1 text-xs tracking-wide peer-focus:text-crimson-text"
            : `top-7 text-base peer-focus:top-1 peer-focus:text-xs peer-focus:tracking-wide peer-focus:text-crimson-text ${
                select ? "" : "peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:tracking-wide"
              }`
        }`}
      >
        {label}
        {required ? <span aria-hidden className="text-crimson-text"> *</span> : null}
        {hint ? <span className="ml-2 text-dim">{hint}</span> : null}
      </label>
      {select && (
        <ChevronDown aria-hidden className="pointer-events-none absolute right-0 bottom-4 size-4 text-muted" strokeWidth={1.5} />
      )}
      <p id={`e-${k}`} className="min-h-6 pt-1.5 text-xs text-crimson-text">
        {error}
      </p>
    </div>
  );
}
