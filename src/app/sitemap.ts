import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { LANDING_PAGES } from "@/data/landings";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    "",
    "faq",
    "faq.html",
    "privacy-policy",
    "privacy-policy.html",
    "terms",
    "terms.html",
    "refund-policy",
    "refund-policy.html",
    "blog",
    ...LANDING_PAGES.map((p) => p.slug),
    ...BLOG_POSTS.map((p) => `blog/${p.slug}`),
  ];

  return pages.map((path) => ({
    url: path ? `${SITE.url}/${path}` : SITE.url,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("blog") ? 0.6 : 0.8,
  }));
}
