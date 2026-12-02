import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/marketing-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/features",
    "/pricing",
    "/faq",
    "/guides/instagram-reels-comment-to-dm",
    "/contact",
    "/terms",
    "/privacy",
    "/data-deletion",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
