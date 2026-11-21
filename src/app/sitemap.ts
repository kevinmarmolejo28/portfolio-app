import type { MetadataRoute } from "next";

import { env } from "@/lib/env";

// lastModified is the date the page's content last changed materially, never the deploy date.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${env.siteUrl}/`,
      lastModified: new Date("2026-11-21"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
