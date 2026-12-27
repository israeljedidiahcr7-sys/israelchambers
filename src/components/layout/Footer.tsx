import Link from "next/link";
import { FIRM, PRACTICE_AREAS } from "@/lib/firm";

const COMPLIANCE_NOTE =
  "This website provides general information only and does not constitute legal advice. Communications through this site do not create a solicitor–client relationship until terms of engagement are agreed.";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-navy-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <p className="font-serif text-lg font-semibold text-navy-900">
            {FIRM.name}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-500">
            {FIRM.positioning}
          </p>
          <p className="mt-4 text-sm text-ink-700">
            {FIRM.city}, {FIRM.country}
          </p>
          <a
            href={`tel:${FIRM.phoneInternational}`}
            className="mt-1 block text-sm font-medium text-navy-900 hover:underline"
          >
            {FIRM.phone}
          </a>
        </div>

        <nav aria-label="Practice areas">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
            Practice
          </p>
          <ul className="mt-4 space-y-2">
            {PRACTICE_AREAS.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/practice/${area.slug}`}
                  className="text-sm text-ink-700 transition-colors hover:text-navy-900"
                >
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Firm information">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
            Firm
          </p>
          <ul className="mt-4 space-y-2">
            <li>
              <Link
                href="/about"
                className="text-sm text-ink-700 transition-colors hover:text-navy-900"
              >
                About the firm
              </Link>
            </li>
            <li>
              <Link
                href="/insights"
                className="text-sm text-ink-700 transition-colors hover:text-navy-900"
              >
                Notes &amp; guidance
              </Link>
            </li>
            <li>
              <Link
                href="/checklists/foreign-investor-nigeria"
                className="text-sm text-ink-700 transition-colors hover:text-navy-900"
              >
                Investor checklist
              </Link>
            </li>
            <li>
              <a
                href={FIRM.whatsapp}
                className="text-sm text-ink-700 transition-colors hover:text-navy-900"
              >
                WhatsApp enquiry
              </a>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-sm text-ink-700 transition-colors hover:text-navy-900"
              >
                Book a consultation
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
          <p className="text-xs leading-relaxed text-ink-500">{COMPLIANCE_NOTE}</p>
          <p className="mt-3 text-xs text-ink-500">
            © {new Date().getFullYear()} {FIRM.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
