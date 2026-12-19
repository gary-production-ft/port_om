import type { MetadataRoute } from "next";
import { siteContent } from "@/content/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteContent.seo.title,
    short_name: siteContent.person.shortName,
    description: siteContent.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
  };
}
