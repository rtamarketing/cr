"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const SERVICES = [
  "Kitchen Renovation",
  "First-Floor Renovation",
  "Home Addition",
  "Basement Remodeling",
  "Roofing",
  "Not sure yet",
];

type LeadFormProps = {
  /** When true, render only the form (no aside / heading). Useful for the contact page. */
  bare?: boolean;
};

export function LeadForm({ bare = false }: LeadFormProps = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError(null);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Bad response");
      setStatus("success");
      event.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setError("Something went wrong. Please call us at 856-234-7789 and we&rsquo;ll pick up.");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={bare ? "" : "container-site py-16 sm:py-24 lg:py-32"}
    >
      <div className={bare ? "" : "grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16"}>
        {!bare && (
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="gold-rule" aria-hidden />
              Tell Us About Your Project
            </p>
            <h2 id="contact-heading" className="mt-5 text-[32px] leading-[1.05] sm:mt-6 sm:text-[44px] lg:text-[52px]">
              Let&rsquo;s talk about <span className="italic text-gold-400">your home.</span>
            </h2>
            <p className="mt-6 max-w-md font-sans text-[15px] leading-[1.7] text-charcoal-300 sm:mt-7 sm:leading-[1.75]">
              Send us a few details and we&rsquo;ll get back to you within one business day. We don&rsquo;t share your information with anyone — full stop.
            </p>

            <dl className="mt-8 space-y-5 border-t border-charcoal-100/60 pt-7 font-sans text-[14px] text-charcoal-300 sm:mt-10 sm:pt-8">
              <div className="flex items-baseline gap-4">
                <dt className="w-20 shrink-0 text-[10px] uppercase tracking-eyebrow text-charcoal-200">Phone</dt>
                <dd>
                  <a className="text-charcoal-500 hover:text-gold-400" href="tel:+18562347789">
                    856-234-7789
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline gap-4">
                <dt className="w-20 shrink-0 text-[10px] uppercase tracking-eyebrow text-charcoal-200">Email</dt>
                <dd className="min-w-0">
                  <a className="break-all text-charcoal-500 hover:text-gold-400" href="mailto:creative_remodeling@yahoo.com">
                    creative_remodeling@yahoo.com
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline gap-4">
                <dt className="w-20 shrink-0 text-[10px] uppercase tracking-eyebrow text-charcoal-200">Visit</dt>
                <dd>Cherry Hill showroom — by appointment</dd>
              </div>
            </dl>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className={`bg-ivory-200/40 p-6 sm:p-8 md:p-10 ${bare ? "" : "lg:col-span-7"}`}
          aria-busy={status === "submitting"}
        >
          <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2">
            <Field label="First name" name="firstName" required />
            <Field label="Last name" name="lastName" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone" name="phone" type="tel" required />
            <Field label="Address" name="address" placeholder="Street, town" sm="full" />
            <SelectField label="Service of interest" name="service" options={SERVICES} />
            <SelectField
              label="Project timing"
              name="timing"
              options={[
                "Within 3 months",
                "3 – 6 months out",
                "Later this year",
                "Just gathering ideas",
              ]}
            />

            <Textarea label="Tell us about the project" name="message" sm="full" rows={4} />
          </div>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-sans text-[12px] italic text-charcoal-300">
              We&rsquo;ll never share your info. Project timelines and results may vary.
            </p>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-primary disabled:opacity-60"
            >
              {status === "submitting" ? "Sending…" : "Send Inquiry"}
            </button>
          </div>

          {status === "success" && (
            <p
              role="status"
              className="mt-6 border-l-2 border-gold-400 bg-ivory px-5 py-4 font-serif text-[18px] text-charcoal-500"
            >
              Thank you. We&rsquo;ve got it — Yafit or Christopher will be in touch within one business day.
            </p>
          )}

          {status === "error" && (
            <p
              role="alert"
              className="mt-6 border-l-2 border-red-500 bg-ivory px-5 py-4 font-sans text-[14px] text-red-700"
              dangerouslySetInnerHTML={{ __html: error ?? "Something went wrong." }}
            />
          )}
        </form>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  sm?: "full";
};

function Field({ label, name, type = "text", required, placeholder, sm }: FieldProps) {
  return (
    <label className={`flex flex-col gap-2 ${sm === "full" ? "sm:col-span-2" : ""}`}>
      <span className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">
        {label}
        {required && <span className="ml-1 text-gold-400" aria-hidden>*</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="border-b border-charcoal-200 bg-transparent py-2.5 font-sans text-[15px] text-charcoal-500 outline-none transition-colors placeholder:text-charcoal-200 focus:border-gold-400"
      />
    </label>
  );
}

type SelectProps = {
  label: string;
  name: string;
  options: string[];
};

function SelectField({ label, name, options }: SelectProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">{label}</span>
      <select
        name={name}
        defaultValue=""
        className="border-b border-charcoal-200 bg-transparent py-2.5 font-sans text-[15px] text-charcoal-500 outline-none focus:border-gold-400"
      >
        <option value="" disabled>
          Choose one
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

type TextareaProps = {
  label: string;
  name: string;
  rows?: number;
  sm?: "full";
};

function Textarea({ label, name, rows = 3, sm }: TextareaProps) {
  return (
    <label className={`flex flex-col gap-2 ${sm === "full" ? "sm:col-span-2" : ""}`}>
      <span className="font-sans text-[10px] uppercase tracking-eyebrow text-charcoal-300">{label}</span>
      <textarea
        name={name}
        rows={rows}
        placeholder="Rooms, square footage, what you&rsquo;re hoping to change…"
        className="resize-none border-b border-charcoal-200 bg-transparent py-2.5 font-sans text-[15px] leading-[1.6] text-charcoal-500 outline-none transition-colors placeholder:text-charcoal-200 focus:border-gold-400"
      />
    </label>
  );
}

export default LeadForm;
