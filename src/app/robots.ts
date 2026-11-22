import type { MetadataRoute } from "next";

import { env } from "@/lib/env";

// Deny by default; every indexable route and the assets Google needs to render are allowed explicitly.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
      allow: [
        "/$",
        "/_next/static/",
        "/_next/image",
        "/images/",
        "/icon/",
        "/apple-icon",
        "/opengraph-image",
        "/twitter-image",
        "/sitemap.xml",
      ],
    },
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
