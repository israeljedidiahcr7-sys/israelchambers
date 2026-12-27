# Israel Chambers — Firm Website

Production website for Israel Chambers, a Lagos-based legal practice covering
corporate and commercial law, litigation, property and retainerships.

Built with Next.js (App Router), React 19, TypeScript (strict) and Tailwind CSS.

## Run locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Production

```bash
pnpm build
pnpm start
```

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm type-check` | TypeScript check with `strict: true` |
| `pnpm test` | Run the Vitest suite |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home — positioning, practice areas, retainer pitch, contact |
| `/practice/corporate` | Corporate & commercial law |
| `/practice/litigation` | Litigation & dispute resolution |
| `/practice/property` | Property & real estate |
| `/practice/retainers` | Retainerships |
| `/insights` | Plain-language guidance notes |
| `/insights/[slug]` | Individual note (SEO landing page) |
| `/checklists/foreign-investor-nigeria` | Lead magnet — investor checklist |
| `/about` | The firm and how instructions are handled |
| `/contact` | Enquiry form and direct contact details |
| `/api/enquiry` | POST — validates enquiries, returns WhatsApp handoff |
| `/sitemap.xml` | Generated from practice areas and notes |
| `/robots.txt` | Generated |

## Enquiry handling

The contact form posts to `/api/enquiry`. The handler validates the submission
and returns a pre-filled WhatsApp deep link so the enquiry reaches the firm's
WhatsApp in the same tap — the channel most Nigerian clients actually use.

Email delivery is optional and enabled by environment variable:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | If set, enquiries are also emailed to the firm |

If `RESEND_API_KEY` is unset the form still works: the client is handed off to
WhatsApp and the email step is skipped. Set `CONTACT_EMAIL` in
`src/lib/firm.ts` to the firm's real inbox before going live.

## Professional conduct

Site copy is written to stay within the Rules of Professional Conduct for Legal
Practitioners 2023: no claims of superiority, no published case results, no
testimonial-style inducement. `tests/content.test.ts` asserts that prohibited
phrasing never appears in practice or insight copy — it will fail a build if
such a claim is ever added.

## Structure

```
src/
  app/                  routes, layout, API handler, metadata, sitemap
  components/
    layout/             header, footer
    forms/              enquiry form
    ui/                 button, section heading
  lib/
    firm.ts             firm identity, contact details, practice areas
    insights.ts         guidance note content
    validation.ts       enquiry schema and WhatsApp link builder
tests/                  Vitest unit, content and API tests
```
