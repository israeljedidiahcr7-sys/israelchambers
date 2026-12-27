import type { Metadata } from "next";
import { FIRM } from "@/lib/firm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About Israel Chambers",
  description:
    "Israel Chambers is a solo legal practice in Lagos, Nigeria, advising on corporate, commercial, litigation and property law, and acting on retainer for local and foreign companies.",
};

const PRINCIPLES = [
  {
    title: "Advice that can be acted on",
    body: "A legal opinion that only restates the statute is of limited use. Advice sets out the options, the risk attached to each, and a recommendation.",
  },
  {
    title: "Fees stated before work begins",
    body: "Where a matter can be scoped in advance, the fee is agreed in writing before any work starts. Where it cannot, the basis of charging is explained first.",
  },
  {
    title: "Plain language",
    body: "Documents and advice are written to be understood by the person who has to act on them, not only by other lawyers.",
  },
  {
    title: "Confidentiality",
    body: "Client information is handled as confidential, and no detail of a client's matter is discussed or published.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <header className="border-b border-line bg-navy-950 text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-18">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass-400">
            The firm
          </p>
          <h1 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            A solo practice, deliberately
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100">
            Israel Chambers is a Lagos-based legal practice handling corporate,
            commercial, property and litigation matters, and acting on retainer
            for local and foreign companies.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-xl text-navy-900">The practice</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-700">
              The firm is a sole practice. That shape is intentional rather than
              incidental: the lawyer briefed on a matter is the lawyer who does
              the work, and the client always knows who is accountable for it.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-700">
              Instructions are accepted from clients across Nigeria, and from
              foreign companies operating or investing in the country. Where a
              matter requires counsel in another jurisdiction, that coordination
              is handled as part of the engagement.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-700">
              {FIRM.jurisdictionNote}
            </p>
          </div>

          <div>
            <SectionHeading
              eyebrow="Location and contact"
              title="Based in Lagos"
              intro="Enquiries are answered directly, and a consultation can be booked by phone or WhatsApp."
            />
            <div className="mt-6 space-y-3 rounded-sm border border-line p-6">
              <p className="text-sm text-ink-700">
                <span className="font-medium text-navy-900">Telephone</span>{" "}
                {FIRM.phone}
              </p>
              <p className="text-sm text-ink-700">
                <span className="font-medium text-navy-900">WhatsApp</span>{" "}
                {FIRM.phone}
              </p>
              <p className="text-sm text-ink-700">
                <span className="font-medium text-navy-900">Location</span>{" "}
                {FIRM.city}, {FIRM.country}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-navy-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <SectionHeading
            eyebrow="How instructions are handled"
            title="Working principles"
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {PRINCIPLES.map((principle) => (
              <div key={principle.title} className="border-l-2 border-brass-500 pl-5">
                <h3 className="text-base font-semibold text-navy-900">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8">
        <h2 className="mx-auto max-w-xl text-2xl leading-tight text-navy-900">
          Considering a retainer?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink-500">
          For companies with recurring legal needs, a fixed monthly fee usually
          costs less than instruction-by-instruction billing.
        </p>
        <div className="mt-8">
          <ButtonLink href="/practice/retainers">How retainers work</ButtonLink>
        </div>
      </section>
    </>
  );
}
