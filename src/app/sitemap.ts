import type { MetadataRoute } from "next";
import { PRACTICE_AREAS, SITE_URL } from "@/lib/firm";
import { INSIGHTS } from "@/lib/insights";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.9 },
    { url: `${SITE_URL}/insights`, changeFrequency: "weekly", priority: 0.6 },
    {
      url: `${SITE_URL}/checklists/foreign-investor-nigeria`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];

  const practiceRoutes: MetadataRoute.Sitemap = PRACTICE_AREAS.map((area) => ({
    url: `${SITE_URL}/practice/${area.slug}`,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  const insightRoutes: MetadataRoute.Sitemap = INSIGHTS.map((insight) => ({
    url: `${SITE_URL}/insights/${insight.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...practiceRoutes, ...insightRoutes];
}
