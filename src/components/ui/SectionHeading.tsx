type SectionHeadingProps = {
  readonly eyebrow?: string;
  readonly title: string;
  readonly intro?: string;
  readonly align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brass-600">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-2xl leading-tight text-navy-900 sm:text-3xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 text-base leading-relaxed text-ink-500">{intro}</p>
      ) : null}
    </div>
  );
}
