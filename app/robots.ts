import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://legginssit.fi/sitemap.xml",
    host: "https://legginssit.fi",
  };
}
