import type { MetadataRoute } from "next";
import { siteContent } from "@/content/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteContent.seo.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
