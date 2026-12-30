import type { MetadataRoute } from "next";
import { navigation } from "@/data/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://fundacionviveamazonia.org";
  return navigation.map((item) => ({
    url: `${base}${item.href === "/" ? "" : item.href}`,
    lastModified: "2026-12-29",
    changeFrequency: item.href === "/" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
