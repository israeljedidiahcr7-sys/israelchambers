/**
 * Plain-language guidance notes. These double as SEO landing pages and as
 * proof of competence. Copy stays factual — RPC 2023 prohibits claims of
 * superiority, published case results and testimonial-style inducement.
 */

export type InsightSlug =
  | "verify-land-title-lagos"
  | "register-foreign-company-nigeria"
  | "legal-retainer-explained";

export type Insight = {
  readonly slug: InsightSlug;
  readonly title: string;
  readonly description: string;
  readonly audience: string;
  readonly readMinutes: number;
  readonly sections: readonly { readonly heading: string; readonly body: string }[];
  readonly keyPoints: readonly string[];
};

export const INSIGHTS: readonly Insight[] = [
  {
    slug: "verify-land-title-lagos",
    title: "How to verify a land title in Lagos before you pay",
    description:
      "The documents to request, where each is checked, and the order in which to check them.",
    audience: "Buyers and investors acquiring property in Lagos.",
    readMinutes: 6,
    sections: [
      {
        heading: "Why title verification comes first",
        body: "A property purchase is only as good as the seller's title. In Lagos, land is frequently sold by persons who lack the power to do so — family land sold without the consent of all principal members, land already sold to another buyer, and land subject to government acquisition are all common. No amount of payment, and no document signed at a lawyer's office, cures a defective root of title. Verification is therefore the first task, not the last.",
      },
      {
        heading: "Documents to request from the seller",
        body: "Ask for the root of title — the earliest document by which the seller's chain of ownership began, such as a grant, a layout assignment or a government allocation. Then ask for every subsequent deed in the chain up to the seller. Where the seller is a company, request the certificate of incorporation and evidence that the signatory is authorised to sell.",
      },
      {
        heading: "Where each document is checked",
        body: "A deed of assignment or conveyance should be registered, and the registration should be verifiable at the land registry. Governor's consent, where the transaction requires it, should be traced to the instrument that granted it. A survey plan should be checked against the land registry's records to confirm the boundaries described in the documents match the land physically on site.",
      },
      {
        heading: "Searches that are commonly skipped",
        body: "Three checks are routinely omitted and each one matters: whether the land falls within an area subject to government acquisition, whether there is any lis pendens — a pending court action touching the land — and whether the person selling is the person named in the title documents. A power of attorney relied on by a seller should itself be verified as subsisting.",
      },
      {
        heading: "Physical inspection",
        body: "Documents can be immaculate while the land itself is occupied. Inspect the site, confirm the beacons or boundaries against the survey plan, and speak to adjoining occupiers. If the land is occupied, establish the basis of that occupation before proceeding — it may be a tenancy, or it may be a dispute waiting to happen.",
      },
    ],
    keyPoints: [
      "Verification precedes payment, not the other way round.",
      "Obtain the root of title and every deed in the chain up to the seller.",
      "Check for government acquisition, lis pendens and the seller's identity.",
      "Physically inspect the land against the survey plan.",
    ],
  },
  {
    slug: "register-foreign-company-nigeria",
    title: "Registering a foreign company in Nigeria: the sequence",
    description:
      "What a foreign investor registers, in what order, and which steps are commonly done too late.",
    audience: "Foreign companies establishing a Nigerian presence.",
    readMinutes: 7,
    sections: [
      {
        heading: "Choose the entry structure first",
        body: "A foreign business may operate in Nigeria through a locally incorporated company, a branch registered as a foreign company, or — in limited sectors — through arrangements with an existing local entity. The choice drives the registration sequence, the tax position and the ability to repatriate funds, so it should be settled before any filing is made.",
      },
      {
        heading: "Company incorporation",
        body: "A Nigerian company is incorporated at the Corporate Affairs Commission. The application fixes the name, the objects, the share capital and the subscribers. For a company with foreign shareholders, incorporation is followed by the filings that record the foreign participation and permit the company to operate as a foreign-invested enterprise.",
      },
      {
        heading: "Sector licensing",
        body: "Some sectors require a licence from a sector regulator before business may lawfully be carried on. Which regulator, and what the licence requires, varies by sector. Operating without a required licence can invalidate contracts and expose directors to penalties, so licensing should be mapped at the same time as incorporation, not after.",
      },
      {
        heading: "Tax registration and banking",
        body: "Tax identification is obtained and the company is registered for the taxes applicable to its activities. A corporate bank account follows, and for a foreign-invested company the banking relationship is also the channel through which capital is imported and profits are repatriated, so the account should be opened with that in view.",
      },
      {
        heading: "What is commonly done too late",
        body: "Immigration and expatriate quotas, business premises documentation, and the internal governance documents — shareholders' agreements, board resolutions, and statutory books — are frequently left until they cause a problem. Each is cheaper to put right at the start than to reconstruct afterwards.",
      },
    ],
    keyPoints: [
      "Settle the entry structure before making any filing.",
      "Map sector licensing at the same time as incorporation.",
      "Open banking with capital importation and repatriation in mind.",
      "Put governance documents in place early, not after a dispute.",
    ],
  },
  {
    slug: "legal-retainer-explained",
    title: "What a legal retainer covers, and when a company needs one",
    description:
      "The difference between a retainer and instruction-by-instruction billing, and how to decide which suits a business.",
    audience: "Companies with recurring legal requirements.",
    readMinutes: 5,
    sections: [
      {
        heading: "The problem a retainer solves",
        body: "Billed by the hour, a business delays asking. A contract goes out with a clause nobody reviewed; a regulatory deadline is noticed late; a dispute is allowed to harden before advice is taken. A retainer removes the cost calculation from the moment of asking, so questions are asked while they are still cheap to answer.",
      },
      {
        heading: "What is typically covered",
        body: "A retainer usually covers routine advice, review and drafting of standard commercial documents, and monitoring of compliance obligations. Litigation, large transactions and specialist regulatory work are commonly scoped and billed separately, and the agreement should say so plainly rather than leave the boundary to argument later.",
      },
      {
        heading: "How the fee is set",
        body: "Retainers are commonly charged at a fixed monthly fee, sometimes with a cap on hours and a defined rate for work beyond it. The right figure depends on how much recurring work the business actually generates, which is why the fee is set against the company's own pattern rather than a standard rate.",
      },
      {
        heading: "Deciding whether it fits",
        body: "A retainer suits a company that needs legal input most months — a growing business with contracts to paper, a company in a regulated sector, or a foreign company managing a Nigerian operation at a distance. A business with a genuine one-off matter is usually better served by a fixed-fee instruction.",
      },
    ],
    keyPoints: [
      "A retainer removes the cost calculation from the moment of asking.",
      "Litigation and major transactions are usually scoped separately.",
      "The fee should reflect the company's actual pattern of work.",
      "Best suited to businesses needing legal input most months.",
    ],
  },
];

export function getInsight(slug: string): Insight | undefined {
  return INSIGHTS.find((insight) => insight.slug === slug);
}
