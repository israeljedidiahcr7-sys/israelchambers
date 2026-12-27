/**
 * Firm identity and practice data.
 * Single source of truth so contact details never drift across the site.
 * RPC 2023 compliance: descriptions are factual and sober — no superiority
 * claims, no case results, no client testimonials.
 */

export const FIRM = {
  name: "Israel Chambers",
  tagline: "Legal counsel for companies and individuals doing business in Nigeria",
  positioning:
    "Legal partner for foreign and growing companies doing business in Nigeria.",
  phone: "0802 681 108 2",
  phoneRaw: "08026811082",
  phoneInternational: "+2348026811082",
  whatsapp: "https://wa.me/2348026811082",
  city: "Lagos",
  country: "Nigeria",
  jurisdictionNote:
    "Based in Lagos, Nigeria. Instructions are accepted from clients across Nigeria and from foreign companies operating or investing in the country.",
} as const;

export const CONTACT_EMAIL = "info@israelchambers.com";

export type PracticeSlug =
  | "corporate"
  | "litigation"
  | "property"
  | "retainers";

export type PracticeArea = {
  readonly slug: PracticeSlug;
  readonly name: string;
  readonly shortName: string;
  readonly summary: string;
  readonly description: string;
  readonly services: readonly string[];
  readonly audience: string;
  readonly keywords: readonly string[];
};

export const PRACTICE_AREAS: readonly PracticeArea[] = [
  {
    slug: "corporate",
    name: "Corporate & Commercial Law",
    shortName: "Corporate",
    summary:
      "Company formation, contracts and regulatory compliance for businesses operating in Nigeria.",
    description:
      "Advice and documentation for the commercial life of a business — from incorporation through governance, contracts, financing and regulatory compliance. Work is handled for Nigerian companies and for foreign companies establishing or expanding a presence in Nigeria.",
    services: [
      "Company incorporation and CAC filings",
      "Shareholders' and partnership agreements",
      "Commercial contracts and commercial law advisory",
      "Regulatory compliance and licensing applications",
      "Corporate restructuring and due diligence",
      "Foreign company registration and business entry advice",
    ],
    audience: "Companies, founders, and foreign investors entering or operating in Nigeria.",
    keywords: [
      "company incorporation Nigeria",
      "CAC registration lawyer Lagos",
      "corporate lawyer Nigeria",
      "foreign company registration Nigeria",
    ],
  },
  {
    slug: "litigation",
    name: "Litigation & Dispute Resolution",
    shortName: "Litigation",
    summary:
      "Representation before Nigerian courts and in negotiated settlement of commercial disputes.",
    description:
      "Conduct of civil and commercial disputes before the Nigerian courts, together with negotiated settlement and alternative dispute resolution where that serves the client's interest better than a trial. Matters are handled at first instance and on appeal.",
    services: [
      "Civil and commercial litigation",
      "Debt recovery and contract enforcement",
      "Land and property disputes",
      "Employment and labour matters",
      "Appellate representation",
      "Negotiated settlement and dispute resolution",
    ],
    audience:
      "Businesses and individuals involved in commercial, land or contractual disputes.",
    keywords: [
      "litigation lawyer Lagos",
      "commercial dispute lawyer Nigeria",
      "debt recovery Nigeria lawyer",
    ],
  },
  {
    slug: "property",
    name: "Property & Real Estate",
    shortName: "Property",
    summary:
      "Title verification, conveyancing and property documentation for buyers and developers.",
    description:
      "Documentation and due diligence for property transactions in Lagos and across Nigeria. Every transaction turns on the state of the title, so verification is treated as the foundation of the work rather than a formality.",
    services: [
      "Title search and land title verification",
      "Sale, purchase and lease documentation",
      "Governor's consent and land registration",
      "Deed of assignment and perfection of title",
      "Property due diligence for developers and investors",
      "Advice on land disputes and encumbrances",
    ],
    audience:
      "Buyers, developers, investors and diaspora Nigerians acquiring property in Nigeria.",
    keywords: [
      "land title verification Lagos",
      "property lawyer Nigeria",
      "governor's consent Lagos",
      "deed of assignment lawyer Nigeria",
    ],
  },
  {
    slug: "retainers",
    name: "Retainerships",
    shortName: "Retainers",
    summary:
      "Ongoing legal cover for companies, at a predictable monthly cost, local or international.",
    description:
      "A retainer places counsel on continuous call for a fixed monthly fee, so a business receives advice as issues arise instead of negotiating each instruction separately. Retainers are available to Nigerian companies and to foreign companies with operations or interests in Nigeria.",
    services: [
      "Unlimited routine advice and document review",
      "Contract drafting and vetting",
      "Regulatory and compliance monitoring",
      "Fixed-fee advisory for corporate secretarial matters",
      "Priority scheduling and a named point of contact",
      "Coordination of counsel in other jurisdictions",
    ],
    audience:
      "Local and foreign companies that prefer predictable legal cost over ad-hoc billing.",
    keywords: [
      "legal retainer Nigeria",
      "retainer lawyer Lagos",
      "monthly legal services Nigeria company",
    ],
  },
];

export function getPractice(slug: string): PracticeArea | undefined {
  return PRACTICE_AREAS.find((p) => p.slug === slug);
}

export const SITE_URL = "https://israelchambers.com";
