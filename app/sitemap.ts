import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/routes";

const SITE = "https://emmanueladedeji.com";

/** Every page, for search engines (served at /sitemap.xml). */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(ROUTES).map((r) => ({
    url: SITE + r.path,
    changeFrequency: "monthly",
    priority: r.path === "/" ? 1 : r.path.split("/").length > 2 ? 0.7 : 0.8,
  }));
}
