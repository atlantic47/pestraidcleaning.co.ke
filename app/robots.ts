import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /_next/ must stay crawlable: it holds the CSS and JS Google needs to render pages.
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://pestraidcleaning.co.ke/sitemap.xml",
    host: "https://pestraidcleaning.co.ke",
  };
}
