import type { MetadataRoute } from "next";
import { READY, getCategory } from "@/lib/catalog";

export const dynamic = "force-static";

const site = "https://bthglobalindia.com";

// Grows as each page is approved and built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site}/about/`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site}/contact/`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site}/privacy/`, changeFrequency: "yearly", priority: 0.2 },
    ...READY.flatMap((slug) => {
      const c = getCategory(slug)!;
      return [
        { url: `${site}/products/${slug}/`, changeFrequency: "monthly" as const, priority: 0.8 },
        ...c.groups.flatMap((g) => g.products.map((p) => ({ url: `${site}/products/${slug}/${p.slug}/`, changeFrequency: "monthly" as const, priority: 0.6 }))),
      ];
    }),
  ];
}
