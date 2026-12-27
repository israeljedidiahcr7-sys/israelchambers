import { describe, expect, it } from "vitest";
import { FIRM, PRACTICE_AREAS, getPractice } from "@/lib/firm";
import { INSIGHTS, getInsight } from "@/lib/insights";

describe("firm contact details", () => {
  it("carries the firm's name and Lagos phone number", () => {
    expect(FIRM.name).toBe("Israel Chambers");
    expect(FIRM.phoneRaw).toBe("08026811082");
  });

  it("builds a correctly formed international WhatsApp link", () => {
    expect(FIRM.whatsapp).toBe("https://wa.me/2348026811082");
  });

  it("formats the international dialling form of the number", () => {
    expect(FIRM.phoneInternational).toBe("+2348026811082");
  });
});

describe("practice areas", () => {
  it("covers the four areas the firm actually practises", () => {
    expect(PRACTICE_AREAS.map((area) => area.slug)).toEqual([
      "corporate",
      "litigation",
      "property",
      "retainers",
    ]);
  });

  it("gives every practice area the content a page needs", () => {
    for (const area of PRACTICE_AREAS) {
      expect(area.name.length, area.slug).toBeGreaterThan(3);
      expect(area.summary.length, area.slug).toBeGreaterThan(30);
      expect(area.services.length, area.slug).toBeGreaterThanOrEqual(4);
      expect(area.keywords.length, area.slug).toBeGreaterThan(0);
    }
  });

  it("retrieves a practice area by slug and rejects an unknown one", () => {
    expect(getPractice("property")?.name).toBe("Property & Real Estate");
    expect(getPractice("conveyancing-uncle-bola")).toBeUndefined();
  });

  it("avoids prohibited superiority claims in practice copy", () => {
    const prohibited = ["best lawyer", "number one", "guaranteed", "we win", "top rated"];
    const copy = PRACTICE_AREAS.flatMap((area) => [
      area.summary,
      area.description,
      area.audience,
    ]).join(" ").toLowerCase();

    for (const phrase of prohibited) {
      expect(copy.includes(phrase), phrase).toBe(false);
    }
  });
});

describe("insight notes", () => {
  it("publishes at least three guidance notes", () => {
    expect(INSIGHTS.length).toBeGreaterThanOrEqual(3);
  });

  it("gives every note substantive sections and key points", () => {
    for (const insight of INSIGHTS) {
      expect(insight.sections.length, insight.slug).toBeGreaterThanOrEqual(4);
      expect(insight.keyPoints.length, insight.slug).toBeGreaterThanOrEqual(3);
    }
  });

  it("retrieves a note by slug and rejects an unknown one", () => {
    expect(getInsight("legal-retainer-explained")?.slug).toBe(
      "legal-retainer-explained",
    );
    expect(getInsight("nonexistent-note")).toBeUndefined();
  });

  it("avoids prohibited superiority claims in the notes", () => {
    const prohibited = ["best lawyer", "number one", "guaranteed outcome", "we win"];
    const copy = INSIGHTS
      .flatMap((insight) => [
        insight.title,
        insight.description,
        ...insight.sections.map((section) => section.body),
      ])
      .join(" ")
      .toLowerCase();

    for (const phrase of prohibited) {
      expect(copy.includes(phrase), phrase).toBe(false);
    }
  });
});
