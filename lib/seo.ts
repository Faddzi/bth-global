import type { Metadata } from "next";
import type { Category, Group, Img, Product } from "@/lib/catalog";

// Canonical links, social previews and structured data always point at the production site,
// so the staging copy never competes with it (staging is also noindex).
export const SITE = "https://bthglobalindia.com";
export const BRAND = "BTH Global";
export const abs = (path: string) => `${SITE}${path}`;
export const imgUrl = (img: Img) => abs(`${img.srcXL ?? img.srcLarge ?? img.src}.webp`);

export function pageMeta({ title, description, path, image, absoluteTitle }: { title: string; description: string; path: string; image?: string; absoluteTitle?: boolean }): Metadata {
  const full = absoluteTitle ? title : `${title} | ${BRAND}`;
  const images = [image ?? abs("/brand/og.png")];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: BRAND, locale: "en", url: path, title: full, description, images },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}

const printed = (n: string) => ({ Prints: "Printed", Checks: "Checked", Stripes: "Striped" })[n] ?? n;

// A descriptive product name for titles, alt text and llms.txt, e.g. "Alaska Italian Reversible Belt".
const suffix: Record<string, (n: string) => string> = {
  "t-shirts": (n) => (/t-shirt|hoodie|tank|top|polo|sweat/i.test(n) ? n : `${printed(n)} T-shirt`),
  shirts: (n) => `${printed(n)} Shirt`,
  "mens-innerwear": (n) => `Men's ${n}`,
  "womens-innerwear": (n) => `Women's ${n}`,
  knitted: (n) => `${n} Knitted Fabric`,
  woven: (n) => (/fabric/i.test(n) ? n : `${printed(n)} Woven Fabric`),
  "italian-reversible": (n) => `${n} Italian Reversible Belt`,
  formal: (n) => (/belt/i.test(n) ? n.replace(/Belt/, "Leather Belt") : `${n} Leather Belt`),
  casual: (n) => (/belt/i.test(n) ? n : `${n} Belt`),
  womens: (n) => (/belt/i.test(n) ? `Women's ${n}` : `Women's ${n} Belt`),
  "womens-wallets": (n) => `Women's ${n}`,
  wallets: (n) => (/wallet/i.test(n) ? `Men's ${n}` : n),
  jackets: (n) => n,
  "trims-labels": (n) => (/label|trim/i.test(n) ? n : `Garment ${n}`),
  "one-piece-closets": (n) => `${n} One-Piece Western Toilet`,
  "wall-hung-closets": (n) => `${n} Wall-Hung Western Toilet`,
  "water-closets": (n) => (/anglo/i.test(n) ? n.replace("Anglo Indian", "Anglo-Indian Toilet") : `${n.replace("E.W.C. ", "")} Floor-Mounted Western Toilet`.replace("Concealed Floor-Mounted", "Concealed-Trap Floor-Mounted")),
  "urinals-pans": (n) => (/pan/i.test(n) ? n.replace(/Pan( \d)?$/, "Pan Indian Toilet$1") : /urin/i.test(n) ? n : `${n} Urinal`),
  "designer-closets": (n) => `${n} Designer Western Toilet`,
  "table-top-basins": (n) => `${n} Table-Top Wash Basin`,
  "counter-basins": (n) => `${n} Counter Wash Basin`,
  "one-piece-basins": (n) => `${n} One-Piece Wash Basin`,
  "pedestal-basins": (n) => `${n} Pedestal Wash Basin`,
  "wall-hung-basins": (n) => (/half/i.test(n) ? `${n} Pedestal Wash Basin` : /corner/i.test(n) ? `${n} Wash Basin` : `${n} Wall-Hung Wash Basin`),
  "salon-basins": (n) => `${n.replace("Saloon", "Salon")} Hair Wash Basin`,
  "designer-table-top-basins": (n) => `${n} Designer Table-Top Basin`,
  "designer-one-piece-basins": (n) => `${n} Designer One-Piece Basin`,
  "designer-pedestal-basins": (n) => (/set/i.test(n) ? `${n.replace(/^Set /, "")} Designer Pedestal Basin Set`.replace(/ Set (Wooden|Rustic|Double Colour) Designer Pedestal Basin Set/, " $1 Designer Pedestal Basin Set") : `${n} Designer Pedestal Basin`),
};
// Other names buyers use for a range, said once per page (no keyword stuffing).
export const alsoCalled: Record<string, string> = {
  "one-piece-closets": "Also known as a one-piece commode or EWC.",
  "wall-hung-closets": "Also known as a wall-mounted commode.",
  "water-closets": "Western models are also called commodes or EWCs; Anglo-Indian toilets can be used seated or squatting.",
  "urinals-pans": "Pans are Indian-style squat toilets.",
  "designer-closets": "A western commode in a coloured or patterned finish.",
  "table-top-basins": "Also called a countertop or vessel basin.",
  "wall-hung-basins": "Also called a wall-mounted washbasin.",
  "salon-basins": "Also called a shampoo or backwash basin.",
  "designer-table-top-basins": "Also called an art basin or vessel basin.",
};

export const productLabel = (g: Group, p: Product) => (suffix[g.slug] ?? ((n: string) => n))(p.name).replace("Leather Leather", "Leather");

// What each category is, in search terms. Used in titles and descriptions.
export const categorySeo: Record<string, { title: string; description: string; noun: string }> = {
  apparel: {
    title: "T-shirts, Shirts & Innerwear Manufacturer & Exporter",
    description: "BTH Global manufactures and exports apparel: T-shirts, shirts, men's and women's innerwear, socks, gym wear and loungewear. Send an enquiry for pricing.",
    noun: "apparel",
  },
  fabrics: {
    title: "Knitted & Woven Fabrics Manufacturer and Exporter",
    description: "Knitted and woven fabrics from BTH Global: cotton spandex, micro modal, single jersey, linen, Giza cotton, checks, prints and more. Send an enquiry.",
    noun: "knitted and woven fabrics",
  },
  belts: {
    title: "Leather Belts Manufacturer and Exporter",
    description: "Italian reversible, formal and casual leather belts, women's belts and elastic, nylon and PU belts, made and exported by BTH Global. Send an enquiry.",
    noun: "leather and non-leather belts",
  },
  "leather-goods": {
    title: "Leather Bags, Wallets & Jackets Manufacturer",
    description: "Leather bags, men's and women's wallets and leather jackets from BTH Global, manufacturer and exporter. Send an enquiry for pricing and details.",
    noun: "leather bags, wallets and jackets",
  },
  "corporate-gifting": {
    title: "Corporate Gifts & Promotional Products Supplier",
    description: "Corporate gift sets and promotional belts, wallets, cardholders, folders, keychains and watch cases from BTH Global. Send an enquiry for your order.",
    noun: "corporate gifts and promotional products",
  },
  "trims-labels": {
    title: "Garment Trims & Labels Supplier",
    description: "Garment trims and labels from BTH Global: buttons, jacron labels, jeans labels and leather trims. Send an enquiry with your requirements.",
    noun: "garment trims and labels",
  },
  ceramics: {
    title: "Sanitaryware Supplier: Western Toilets & Wash Basins",
    description: "Ceramic sanitaryware from BTH Global: one-piece and wall-hung western toilets (commodes), Indian pans, table-top, pedestal and wall-hung wash basins, urinals and designer basins.",
    noun: "ceramic sanitaryware",
  },
  paints: {
    title: "Paints Supplier and Exporter",
    description: "Paints from BTH Global, supplied and exported to your requirements. Send an enquiry with the type, colours and quantity you need.",
    noun: "paints",
  },
};

export function productMeta(c: Category, g: Group, p: Product): Metadata {
  const label = productLabel(g, p);
  const title = label === p.name ? `${p.name} | ${g.name}` : label;
  const noun = categorySeo[c.slug]?.noun ?? c.name.toLowerCase();
  const aka = alsoCalled[g.slug];
  const description = aka
    ? `${label} from BTH Global, manufacturer and exporter of ${noun}. ${aka} Send an enquiry for pricing.`
    : `${label} from BTH Global, manufacturer and exporter of ${noun}. Send an enquiry with your quantity, sizes and colours for pricing.`;
  return pageMeta({ title, description, path: `/products/${c.slug}/${p.slug}/`, image: abs(`/og/${c.slug}/${p.slug}.jpg`) });
}

// Structured data
export const organization = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: BRAND,
  url: `${SITE}/`,
  logo: abs("/brand/icon-512.png"),
  description: "Manufacturer and exporter of apparel, fabrics, belts, bags and leather goods, corporate gifts, trims and labels, ceramics and paints.",
  contactPoint: { "@type": "ContactPoint", contactType: "sales", url: abs("/contact/"), availableLanguage: "English" },
};

export const website = { "@type": "WebSite", "@id": `${SITE}/#website`, name: BRAND, url: `${SITE}/`, publisher: { "@id": `${SITE}/#organization` }, inLanguage: "en" };

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});
