import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://legginssit.fi";
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/tietosuojaseloste`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
