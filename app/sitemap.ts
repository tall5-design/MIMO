import type { MetadataRoute } from "next";
import { CAMPAIGNS, slugFor } from "@/lib/campaigns";
import { POSTS } from "@/lib/blog";
import { locales } from "@/lib/i18n/config";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mimofb.com";

const STATIC_PATHS = [
  "",
  "/work",
  "/services",
  "/process",
  "/pricing",
  "/about",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const l of locales) {
    for (const path of STATIC_PATHS) {
      entries.push({
        url: `${BASE}/${l}${path}`,
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
        alternates: {
          languages: {
            en: `${BASE}/en${path}`,
            zh: `${BASE}/zh${path}`,
            "x-default": `${BASE}/en${path}`,
          },
        },
      });
    }

    for (const c of CAMPAIGNS) {
      entries.push({
        url: `${BASE}/${l}/work/${slugFor(c.name)}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }

    for (const p of POSTS) {
      entries.push({
        url: `${BASE}/${l}/blog/${p.slug}`,
        lastModified: new Date(p.publishedAt),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
