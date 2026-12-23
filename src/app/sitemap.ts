import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { verticals } from "@/content/verticals";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
  });

  return [
    entry("", 1),
    ...verticals.map((vertical) => entry(`/${vertical.slug}`, 0.9)),
    ...verticals.flatMap((vertical) =>
      vertical.sectors.map((sector) => entry(`/${vertical.slug}/${sector.slug}`, 0.8)),
    ),
    entry("/it/laptops", 0.8),
    entry("/about", 0.5),
    entry("/contact", 0.7),
  ];
}
