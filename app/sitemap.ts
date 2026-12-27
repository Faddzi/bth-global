import type { MetadataRoute } from "next";
import { READY, getCategory } from "@/lib/catalog";
import { SITE } from "@/lib/seo";

export const dynamic = "force-static";

const built = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "monthly" | "yearly", images?: string[]) => ({ url: `${SITE}${path}`, lastModified: built, changeFrequency, priority, ...(images && { images }) });
  return [
    page("/", 1, "monthly"),
    page("/about/", 0.5, "yearly"),
    page("/contact/", 0.7, "yearly"),
    page("/privacy/", 0.2, "yearly"),
    ...READY.flatMap((slug) => {
      const c = getCategory(slug)!;
      return [
        page(`/products/${slug}/`, 0.9, "monthly", [`${SITE}${c.cover.srcXL ?? c.cover.srcLarge ?? c.cover.src}.webp`]),
        ...c.groups.flatMap((g) => g.products.map((p) => page(`/products/${slug}/${p.slug}/`, 0.6, "monthly", p.images.map((i) => `${SITE}${i.srcXL ?? i.srcLarge ?? i.src}.webp`)))),
      ];
    }),
  ];
}
