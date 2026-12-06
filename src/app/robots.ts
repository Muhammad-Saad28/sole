import type { MetadataRoute } from "next";
import { SOLEFRESH_CONFIG } from "@/config/solefresh";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SOLEFRESH_CONFIG.brand.siteUrl}/sitemap.xml`,
  };
}
