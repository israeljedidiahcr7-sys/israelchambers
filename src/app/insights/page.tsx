import type { Metadata } from "next";
import Link from "next/link";
import { INSIGHTS } from "@/lib/insights";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Notes & Guidance",
  description:
    "Plain-language guidance on Nigerian corporate, property and commercial law, written for business owners and investors.",
};

export default function InsightsPage() {
  return (
    <>
      <header className="border-b border-line bg-navy-950 text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-18">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass-400">
            Notes &amp; guidance
          </p>
          <h1 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Plain-language guidance on Nigerian law
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100">
            Short notes written for the person who has to make the decision, not
            for other lawyers. General information only — not legal advice.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INSIGHTS.map((insight) => (
            <Link
              key={insight.slug}
              href={`/insights/${insight.slug}`}
              className="group rounded-sm border border-line bg-paper p-6 shadow-card transition-colors hover:border-navy-700"
            >
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-brass-600">
                {insight.readMinutes} min read
              </p>
              <h2 className="mt-3 text-lg leading-snug text-navy-900">
                {insight.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                {insight.description}
              </p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-700">
                Read note →
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-navy-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <SectionHeading
            eyebrow="If your matter is live"
            title="A note is not advice"
            intro="These notes describe the general position. How the law applies to your own documents and dates is a separate question, and one worth asking early."
          />
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-navy-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-800"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
