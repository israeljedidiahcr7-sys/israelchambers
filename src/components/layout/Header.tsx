import Link from "next/link";
import { FIRM } from "@/lib/firm";

const NAV_LINKS = [
  { href: "/practice/corporate", label: "Corporate" },
  { href: "/practice/litigation", label: "Litigation" },
  { href: "/practice/property", label: "Property" },
  { href: "/practice/retainers", label: "Retainers" },
] as const;

export function Header() {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="flex items-baseline gap-2 focus-visible:outline-brass-500"
          aria-label="Israel Chambers — home"
        >
          <span className="font-serif text-lg font-semibold tracking-tight text-navy-900 sm:text-xl">
            Israel Chambers
          </span>
          <span className="hidden text-[0.65rem] uppercase tracking-[0.16em] text-brass-600 sm:inline">
            Lagos
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-700 transition-colors hover:text-navy-900"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="text-sm font-medium text-ink-700 transition-colors hover:text-navy-900"
          >
            Contact
          </Link>
          <a
            href={FIRM.whatsapp}
            className="inline-flex items-center rounded-sm bg-navy-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-800"
          >
            WhatsApp
          </a>
        </nav>

        <a
          href={FIRM.whatsapp}
          className="rounded-sm border border-navy-900 px-4 py-2 text-sm font-medium text-navy-900 md:hidden"
        >
          Enquire
        </a>
      </div>
    </header>
  );
}
