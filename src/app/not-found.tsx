import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 text-center sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-600">
        Page not found
      </p>
      <h1 className="mt-4 text-3xl leading-tight text-navy-900">
        That page does not exist
      </h1>
      <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-500">
        The address may be mistyped, or the page may have moved. The practice
        areas below are the fastest route back.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Home</ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Contact
        </ButtonLink>
      </div>
    </section>
  );
}
