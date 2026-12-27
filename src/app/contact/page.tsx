import type { Metadata } from "next";
import { FIRM } from "@/lib/firm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Contact Israel Chambers in Lagos, Nigeria. Send an enquiry about a corporate, property or litigation matter, or about a legal retainer.",
};

const WHAT_HAPPENS = [
  {
    step: "1",
    title: "Send a summary",
    body: "Use the form or WhatsApp. A short description of the matter is enough at this stage.",
  },
  {
    step: "2",
    title: "Initial response",
    body: "You will be told whether the firm can assist, and if so what the next step would be.",
  },
  {
    step: "3",
    title: "Terms agreed before work begins",
    body: "Scope and fee are agreed in writing. No chargeable work starts until then.",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <header className="border-b border-line bg-navy-950 text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-18">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass-400">
            Contact
          </p>
          <h1 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Book a consultation
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100">
            Send a short summary of the matter. You will be told whether the
            firm can help and what the next step would be — no fee is discussed
            before then.
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-xl text-navy-900">Send an enquiry</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-500">
            Please do not include confidential information at this stage. An
            enquiry does not create a solicitor–client relationship until terms
            of engagement are agreed.
          </p>
          <div className="mt-6">
            <EnquiryForm />
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-sm border border-line bg-navy-50 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-600">
              Direct contact
            </p>
            <a
              href={`tel:${FIRM.phoneInternational}`}
              className="mt-3 block font-serif text-xl text-navy-900 hover:underline"
            >
              {FIRM.phone}
            </a>
            <a
              href={FIRM.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-sm font-medium text-navy-900 underline decoration-brass-400 underline-offset-4"
            >
              Message on WhatsApp
            </a>
            <p className="mt-4 text-sm text-ink-500">
              {FIRM.city}, {FIRM.country}
            </p>
          </div>

          <div className="rounded-sm border border-line p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
              What happens next
            </p>
            <ol className="mt-4 space-y-4">
              {WHAT_HAPPENS.map((item) => (
                <li key={item.step} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-medium text-white"
                  >
                    {item.step}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-navy-900">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </section>

      <section className="border-t border-line bg-navy-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <SectionHeading
            eyebrow="Before you make contact"
            title="Useful to have ready"
            intro="Having these to hand shortens the first conversation considerably."
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              "The parties involved, and any company names or RC numbers",
              "Copies of any documents already signed or received",
              "Any deadlines — a court date, a completion date, a filing window",
            ].map((item) => (
              <li
                key={item}
                className="rounded-sm border border-line bg-paper p-5 text-sm leading-relaxed text-ink-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
