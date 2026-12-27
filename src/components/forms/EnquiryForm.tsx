"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ENQUIRY_REASONS } from "@/lib/validation";
import { FIRM } from "@/lib/firm";

type FormState = "idle" | "submitting" | "success" | "error";

type FieldErrors = Partial<Record<"name" | "email" | "phone" | "reason" | "message" | "consent", string>>;

const INITIAL_ERRORS: FieldErrors = {};

export function EnquiryForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<FieldErrors>(INITIAL_ERRORS);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setErrors(INITIAL_ERRORS);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      reason: String(formData.get("reason") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
    };

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        ok: boolean;
        whatsappUrl?: string;
        fieldErrors?: FieldErrors;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrors(data.fieldErrors ?? { message: data.error });
        setState("error");
        return;
      }

      setWhatsappUrl(data.whatsappUrl ?? FIRM.whatsapp);
      setState("success");
    } catch {
      setState("error");
      setErrors({
        message:
          "Something went wrong sending your enquiry. Please try WhatsApp instead.",
      });
    }
  }

  if (state === "success") {
    return (
      <div
        className="rounded-sm border border-line bg-navy-50 p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <h3 className="text-xl text-navy-900">Enquiry received</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-700">
          Thank you. Open WhatsApp to send the details straight to the firm —
          this is the fastest way to get a response.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappUrl ?? FIRM.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-sm bg-navy-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-800"
          >
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setState("idle");
              setWhatsappUrl(null);
            }}
            className="rounded-sm border border-navy-900 px-6 py-3 text-sm font-medium text-navy-900 transition-colors hover:bg-navy-50"
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Full name"
          error={errors.name}
        >
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            className={inputClass(Boolean(errors.name))}
          />
        </Field>

        <Field id="email" label="Email address" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            className={inputClass(Boolean(errors.email))}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="phone" label="Phone number" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={errors.phone ? true : undefined}
            className={inputClass(Boolean(errors.phone))}
          />
        </Field>

        <Field id="reason" label="What do you need help with?" error={errors.reason}>
          <select
            id="reason"
            name="reason"
            required
            aria-invalid={errors.reason ? true : undefined}
            defaultValue=""
            className={inputClass(Boolean(errors.reason))}
          >
            <option value="" disabled>
              Select a matter
            </option>
            {ENQUIRY_REASONS.map((reason) => (
              <option key={reason} value={reason}>
                {reason}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        id="message"
        label="Describe your matter"
        error={errors.message}
        hint="A short summary is enough. Please do not include confidential information at this stage."
      >
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-invalid={errors.message ? true : undefined}
          className={`${inputClass(Boolean(errors.message))} resize-y`}
        />
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={errors.consent ? true : undefined}
            className="mt-1 h-4 w-4 rounded-sm border-line accent-brass-600"
          />
          <span>
            I understand this enquiry does not create a solicitor–client
            relationship, and I have not included confidential information.{" "}
          </span>
        </label>
        {errors.consent ? (
          <p className="mt-2 text-xs text-red-700">{errors.consent}</p>
        ) : null}
      </div>

      {state === "error" && errors.message ? (
        <p
          className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {errors.message}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "submitting"}
          className="inline-flex items-center justify-center rounded-sm bg-navy-900 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "submitting" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-xs leading-relaxed text-ink-500">
          Or reach the firm directly on{" "}
          <a
            href={FIRM.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-navy-900 underline decoration-brass-400 underline-offset-4"
          >
            WhatsApp
          </a>
          .
        </p>
      </div>
    </form>
  );
}

const INPUT_BASE =
  "w-full rounded-sm border bg-paper px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:border-navy-700";

function inputClass(hasError: boolean): string {
  return hasError
    ? `${INPUT_BASE} border-red-500`
    : `${INPUT_BASE} border-line`;
}

type FieldProps = {
  readonly id: string;
  readonly label: string;
  readonly error?: string;
  readonly hint?: string;
  readonly children: React.ReactNode;
};

function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-navy-900">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-2 text-xs leading-relaxed text-ink-500">{hint}</p> : null}
      {error ? (
        <p className="mt-2 text-xs font-medium text-red-700">{error}</p>
      ) : null}
    </div>
  );
}
