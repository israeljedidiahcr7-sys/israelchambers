import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INSIGHTS, getInsight } from "@/lib/insights";
import { ButtonLink } from "@/components/ui/ButtonLink";

type InsightPageProps = {
  readonly params: Promise<{ slug: string }>;
};

export function generateStaticParams(): { slug: string }[] {
  return INSIGHTS.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({
  params,
}: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);

  if (!insight) {
    return { title: "Note not found" };
  }

  return {
    title: insight.title,
    description: insight.description,
  };
}

export default async function InsightPage({ params }: InsightPageProps) {
  const { slug } = await params;
  const insight = getInsight(slug);

  if (!insight) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-600">
          Note · {insight.readMinutes} min read
        </p>
        <h1 className="mt-4 text-2xl leading-tight text-navy-900 sm:text-3xl">
          {insight.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-500">
          {insight.description}
        </p>
      </header>

      <div className="mt-10 space-y-8">
        {insight.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-lg leading-snug text-navy-900">
              {section.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-700">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      <section className="mt-12 rounded-sm border border-brass-100 bg-brass-100/40 p-6">
        <h2 className="text-base font-semibold text-navy-900">Key points</h2>
        <ul className="mt-3 space-y-2">
          {insight.keyPoints.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-700">
              <span aria-hidden="true" className="mt-1 text-brass-600">
                —
              </span>
              {point}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-line pt-8">
        <p className="text-sm leading-relaxed text-ink-500">
          This note is general information and is not legal advice on your own
          circumstances. {insight.audience}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <ButtonLink href="/contact">Discuss a matter</ButtonLink>
          <ButtonLink href="/insights" variant="outline">
            All notes
          </ButtonLink>
        </div>
      </section>
    </article>
  );
}
