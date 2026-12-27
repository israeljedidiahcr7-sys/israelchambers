import type { Metadata } from "next";
import Link from "next/link";
import { FIRM, PRACTICE_AREAS } from "@/lib/firm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Israel Chambers | Corporate, Litigation & Property Lawyers in Lagos",
  description:
    "A Lagos-based legal practice advising companies and individuals on corporate, commercial, litigation and property law in Nigeria. Retainerships for local and foreign companies.",
};

const WHY_POINTS = [
  {
    title: "One point of contact",
    body: "A solo practice means the lawyer you brief is the lawyer who does the work. No handoffs, no dilution of accountability.",
  },
  {
    title: "Advice framed commercially",
    body: "Recommendations set out what the law requires, what it permits, and what it costs — so a business can decide rather than merely comply.",
  },
  {
    title: "Local and cross-border instructions",
    body: "Based in Lagos, with instructions accepted across Nigeria and coordination of counsel in other jurisdictions where a matter requires it.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <Hero />
      <PracticeSection />
      <WhySection />
      <ChecklistSection />
      <RetainerSection />
      <ContactCta />
    </>
  );
}

function Hero() {
  return (
    <section className="border-b border-line bg-navy-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-brass-400">
            Legal practice · Lagos, Nigeria
          </p>
          <h1 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Legal counsel for companies doing business in Nigeria
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-100">
            Israel Chambers advises on corporate and commercial matters, property
            transactions and civil disputes — and acts on retainer for local and
            foreign companies that need counsel on continuous call.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink
              href="/contact"
              className="bg-white text-navy-900 hover:bg-navy-50"
            >
              Book a consultation
            </ButtonLink>
            <ButtonLink
              href={FIRM.whatsapp}
              variant="outline"
              className="border-navy-100 text-white hover:bg-navy-800"
            >
              Message on WhatsApp
            </ButtonLink>
          </div>
        </div>

        <div className="rounded-sm border border-navy-700 bg-navy-900 p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-400">
            Direct line
          </p>
          <a
            href={`tel:${FIRM.phoneInternational}`}
            className="mt-3 block font-serif text-2xl text-white hover:underline"
          >
            {FIRM.phone}
          </a>
          <p className="mt-1 text-sm text-navy-100">
            {FIRM.city}, {FIRM.country}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-navy-100">
            {FIRM.jurisdictionNote}
          </p>
        </div>
      </div>
    </section>
  );
}

function PracticeSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="practice-heading">
      <SectionHeading
        eyebrow="Practice areas"
        title="What the firm handles"
        intro="Four related areas of practice, most of which converge on the same client: a business or an individual with a matter in Nigeria that needs to be done correctly the first time."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRACTICE_AREAS.map((area) => (
          <Link
            key={area.slug}
            href={`/practice/${area.slug}`}
            className="group rounded-sm border border-line bg-paper p-6 shadow-card transition-colors hover:border-navy-700"
          >
            <h3 className="text-lg leading-snug text-navy-900">
              {area.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              {area.summary}
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-brass-600">
              View practice →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function WhySection() {
  return (
    <section className="border-y border-line bg-navy-50">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="How the firm works"
          title="Direct, accountable counsel"
          intro="For a business, the value of a lawyer is not the length of the advice but whether the decision gets made. The practice is organised around that."
        />
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {WHY_POINTS.map((point) => (
            <div key={point.title}>
              <h3 className="text-base font-semibold text-navy-900">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChecklistSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="grid gap-8 rounded-sm border border-line p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Free resource"
            title="The foreign investor's legal checklist for Nigeria"
            intro="Twelve points a company should verify before committing money to Nigeria — entity form, licensing, land title, employment, tax registration and repatriation. Written in plain language, one page."
          />
        </div>
        <div className="flex flex-col gap-3">
          <ButtonLink href="/checklists/foreign-investor-nigeria">
            Get the checklist
          </ButtonLink>
          <p className="text-xs leading-relaxed text-ink-500">
            No fee, no obligation. Delivered by email so you can share it with
            your board or your advisers.
          </p>
        </div>
      </div>
    </section>
  );
}

function RetainerSection() {
  return (
    <section className="border-y border-line bg-navy-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Retainerships"
            title="Counsel on continuous call, at a fixed monthly fee"
            intro="Ad-hoc billing discourages the questions a business most needs to ask. A retainer removes that friction: routine advice, contract vetting and compliance monitoring are covered, and instructions are raised as issues arise rather than as they become disputes."
          />
          <div className="mt-8">
            <ButtonLink href="/practice/retainers">
              How retainers work
            </ButtonLink>
          </div>
        </div>

        <ul className="space-y-4 rounded-sm border border-line bg-paper p-6 sm:p-8">
          {[
            "Routine advice and document review",
            "Contract drafting and vetting",
            "Compliance and regulatory monitoring",
            "Priority scheduling",
            "Coordination of counsel in other jurisdictions",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-700">
              <span aria-hidden="true" className="mt-1 text-brass-600">
                —
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ContactCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 sm:py-20">
      <h2 className="mx-auto max-w-2xl text-2xl leading-tight text-navy-900 sm:text-3xl">
        Have a matter to discuss?
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-500">
        Send a short summary of the matter. You will be told whether the firm can
        help, and what the next step would be, before any fee is discussed.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/contact">Book a consultation</ButtonLink>
        <ButtonLink href={FIRM.whatsapp} variant="outline">
          WhatsApp {FIRM.phone}
        </ButtonLink>
      </div>
    </section>
  );
}
