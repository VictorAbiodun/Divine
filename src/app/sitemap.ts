import type { MetadataRoute } from "next";
import { MYTHOLOGIES, NIGERIAN_TRADITIONS } from "@/data/mythologies";
import { ALL_FIGURES } from "@/data/figures";
import { getSiteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/mythologies`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/test/nigerian`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
  ];

  const mythologyRoutes: MetadataRoute.Sitemap = MYTHOLOGIES.flatMap((m) => [
    {
      url: `${baseUrl}/mythology/${m.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: m.featured ? 0.95 : 0.8,
    },
    {
      url: `${baseUrl}/test/${m.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: m.featured ? 0.95 : 0.78,
    },
  ]);

  const traditionRoutes: MetadataRoute.Sitemap = NIGERIAN_TRADITIONS.map((t) => ({
    url: `${baseUrl}/tradition/${t.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const figureRoutes: MetadataRoute.Sitemap = ALL_FIGURES.map((f) => ({
    url: `${baseUrl}/archetype/${f.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: f.mythologyId === "nigerian" ? 0.82 : 0.7,
  }));

  return [
    ...staticRoutes,
    ...mythologyRoutes,
    ...traditionRoutes,
    ...figureRoutes,
  ];
}
