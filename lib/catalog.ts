import data from "@/content/catalog.json";

export type Img = { src: string; srcSmall: string; srcLarge?: string; srcXL?: string; width: number; height: number; blur: string };
export type Product = { slug: string; name: string; group: string; images: Img[]; source: string[] };
export type Group = { slug: string; name: string; products: Product[] };
export type Category = { slug: string; name: string; fabric: boolean; cover: Img; groups: Group[] };

export const catalog = data as Category[];

export const getCategory = (slug: string) => catalog.find((c) => c.slug === slug);

export const productCount = (c: Category) => c.groups.reduce((n, g) => n + g.products.length, 0);

export function findProduct(category: string, slug: string) {
  const c = getCategory(category);
  for (const g of c?.groups ?? []) {
    const p = g.products.find((x) => x.slug === slug);
    if (p) return { category: c!, group: g, product: p };
  }
  return undefined;
}

export const withBase = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

// Category pages are built and approved one at a time. Only these get pages for now.
export const READY = ["apparel", "fabrics", "belts", "leather-goods", "corporate-gifting", "trims-labels", "ceramics", "paints"];
export const isReady = (slug: string) => READY.includes(slug);
