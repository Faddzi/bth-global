import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Grows as each page is approved and built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://bthglobalindia.com/", changeFrequency: "monthly", priority: 1 },
    { url: "https://bthglobalindia.com/about/", changeFrequency: "yearly", priority: 0.5 },
    { url: "https://bthglobalindia.com/contact/", changeFrequency: "yearly", priority: 0.6 },
  ];
}
