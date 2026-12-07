import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { getArticles } from "@/lib/insights";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${site.url}/insights`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
    ...getArticles().map((a) => ({ url: `${site.url}/insights/${a.slug}`, lastModified: new Date(a.date), priority: 0.6 })),
  ];
}
