import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FIRM, PRACTICE_AREAS, getPractice } from "@/lib/firm";
import { ButtonLink } from "@/components/ui/ButtonLink";

type PracticePageProps = {
  readonly params: Promise<{ slug: string }>;
};

export function generateStaticParams(): { slug: string }[] {
  return PRACTICE_AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: PracticePageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPractice(slug);

  if (!area) {
    return { title: "Practice area not found" };
  }

  return {
    title: `${area.name} — ${area.summary.split(".")[0]}`,
    description: `${area.summary} ${area.audience}`,
    keywords: [...area.keywords],
  };
}

export default async function PracticePage({ params }: PracticePageProps) {
  const { slug } = await params;
  const area = getPractice(slug);

  if (!area) {
    notFound();
  }

  return (
    <>
      <header className="border-b border-line bg-navy-950 text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-18">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass-400">
            Practice area
          </p>
          <h1 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            {area.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100">
            {area.summary}
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="text-xl text-navy-900">Overview</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-700">
            {area.description}
          </p>

          <h2 className="mt-10 text-xl text-navy-900">Services</h2>
          <ul className="mt-4 space-y-3">
            {area.services.map((service) => (
              <li
                key={service}
                className="flex gap-3 text-sm leading-relaxed text-ink-700"
              >
                <span aria-hidden="true" className="mt-1 text-brass-600">
                  —
                </span>
                {service}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-xl text-navy-900">Who this is for</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-700">
            {area.audience}
          </p>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-sm border border-line bg-navy-50 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-600">
              Discuss a matter
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-700">
              Send a summary of the matter and you will be told whether the firm
              can assist, and what the next step would be.
            </p>
            <div className="mt-5 space-y-2">
              <ButtonLink href="/contact" className="w-full">
                Book a consultation
              </ButtonLink>
              <ButtonLink
                href={FIRM.whatsapp}
                variant="outline"
                className="w-full"
              >
                WhatsApp {FIRM.phone}
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-sm border border-line p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
              Other practice areas
            </p>
            <ul className="mt-4 space-y-2">
              {PRACTICE_AREAS.filter((p) => p.slug !== area.slug).map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/practice/${p.slug}`}
                    className="text-sm text-ink-700 transition-colors hover:text-navy-900"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </>
  );
}
