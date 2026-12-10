import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blogData";

/** Date the pages last changed in substance. Update it when content changes. */
const PAGES_UPDATED = new Date("2026-12-10");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://pestraidcleaning.co.ke";

  const staticRoutes = [
    { url: base, lastModified: PAGES_UPDATED, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${base}/services`, lastModified: PAGES_UPDATED, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${base}/about`, lastModified: PAGES_UPDATED, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${base}/blog`, lastModified: PAGES_UPDATED, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${base}/contact`, lastModified: PAGES_UPDATED, changeFrequency: "monthly" as const, priority: 0.7 },
  ];

  const blogRoutes = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
