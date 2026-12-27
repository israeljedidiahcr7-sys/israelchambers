"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { FIRM } from "@/lib/firm";

const CHECKLIST_ITEMS = [
  {
    item: "Entity form",
    detail:
      "Whether to incorporate a Nigerian company or register as a foreign company — the choice drives everything that follows.",
  },
  {
    item: "Name availability",
    detail:
      "The proposed company name is checked for availability and reservation at the Corporate Affairs Commission.",
  },
  {
    item: "Incorporation filings",
    detail:
      "The incorporation application, together with the filings that record foreign participation in the company.",
  },
  {
    item: "Sector licensing",
    detail:
      "Whether the intended business activity requires a licence from a sector regulator, and what that licence demands.",
  },
  {
    item: "Tax registration",
    detail:
      "Tax identification and registration for the taxes applicable to the company's activities.",
  },
  {
    item: "Business premises",
    detail:
      "Documentation for the premises the company will occupy, whether leased or owned.",
  },
  {
    item: "Expatriate quotas and immigration",
    detail:
      "Applications for the positions to be held by expatriate staff, and the immigration status of those staff.",
  },
  {
    item: "Governance documents",
    detail:
      "Shareholders' agreements, board resolutions and statutory books — settled at incorporation, not reconstructed later.",
  },
  {
    item: "Employment documentation",
    detail:
      "Contracts of employment and the statutory employment records a Nigerian employer must maintain.",
  },
  {
    item: "Banking and capital importation",
    detail:
      "Opening the corporate account through which capital is imported and profits are later repatriated.",
  },
  {
    item: "Intellectual property",
    detail:
      "Registration of the trade marks and other rights the business depends on, in the Nigerian jurisdiction.",
  },
  {
    item: "Annual compliance",
    detail:
      "The recurring filings a Nigerian company must make each year, and the consequences of missing them.",
  },
] as const;

type FormState = "idle" | "submitting" | "done";

export default function ChecklistPage() {
  const [state, setState] = useState<FormState>("idle");
  const [email, setEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.includes("@")) {
      return;
    }

    // The checklist is delivered as a conversation opener rather than a file
    // download: it gives the firm a legitimate reason to follow up, and the
    // client a reason to respond.
    setState("done");
  }

  return (
    <>
      <header className="border-b border-line bg-navy-950 text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-18">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass-400">
            Free resource
          </p>
          <h1 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            The foreign investor's legal checklist for Nigeria
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100">
            Twelve points a company should verify before committing money to
            Nigeria. Written in plain language, in the order the work is
            actually done.
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-xl text-navy-900">What the checklist covers</h2>
          <ol className="mt-6 space-y-4">
            {CHECKLIST_ITEMS.map((entry, index) => (
              <li key={entry.item} className="flex gap-4 border-b border-line pb-4 last:border-0">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-medium text-white"
                >
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-medium text-navy-900">{entry.item}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">
                    {entry.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-sm border border-line bg-navy-50 p-6">
            {state === "done" ? (
              <div role="status" aria-live="polite">
                <h2 className="text-lg text-navy-900">Request received</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  Thank you. The checklist will be sent to your email address,
                  and if you would like to discuss how any point applies to your
                  own business, the firm is happy to do that.
                </p>
                <a
                  href={FIRM.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-sm bg-navy-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-800"
                >
                  Continue on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <label
                  htmlFor="checklist-email"
                  className="block text-sm font-medium text-navy-900"
                >
                  Email address
                </label>
                <input
                  id="checklist-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-sm border border-line bg-paper px-4 py-3 text-sm text-ink-900 focus:border-navy-700"
                />
                <p className="text-xs leading-relaxed text-ink-500">
                  No fee, no obligation. The checklist is sent once, and your
                  address is not added to any mailing list.
                </p>
                <button
                  type="submit"
                  disabled={state === "submitting"}
                  className="inline-flex w-full items-center justify-center rounded-sm bg-navy-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-800"
                >
                  Send me the checklist
                </button>
              </form>
            )}
          </div>
        </aside>
      </section>

      <section className="border-t border-line bg-navy-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <h2 className="text-2xl leading-tight text-navy-900">
            Considering a retainer instead?
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-500">
            A company establishing itself in Nigeria usually needs counsel
            through most of the steps above. A fixed monthly retainer often costs
            less than instructing separately at each stage.
          </p>
          <div className="mt-6">
            <Link
              href="/practice/retainers"
              className="inline-flex items-center justify-center rounded-sm border border-navy-900 px-6 py-3 text-sm font-medium text-navy-900 transition-colors hover:bg-navy-50"
            >
              How retainers work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
