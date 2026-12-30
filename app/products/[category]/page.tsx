import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Draft from "@/components/Draft";
import EnquiryBand from "@/components/EnquiryBand";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import Picture from "@/components/Picture";
import StockImage from "@/components/StockImage";
import { READY, getCategory, isReady } from "@/lib/catalog";
import JsonLd from "@/components/JsonLd";
import { categoryAbout, groupAbout } from "@/lib/copy";
import { abs, breadcrumbs, categorySeo, pageMeta, productLabel } from "@/lib/seo";

// Categories without product photos: the client's cover plus stock photos (logged in docs/LOG.md).
const showcase: Record<string, { name: string; alt: string }[]> = {
  ceramics: [
    { name: "ceramics-shelves", alt: "Handmade ceramic cups and bowls on wooden shelves" },
    { name: "ceramics-bowls", alt: "White ceramic bowls on a wooden table" },
  ],
  paints: [
    { name: "paints-swatches", alt: "Paint colour swatch strips" },
    { name: "paints-roller", alt: "A paint roller laying a white coat over yellow" },
  ],
};

export const dynamicParams = false;
export const generateStaticParams = () => READY.map((category) => ({ category }));

// Short, factual intros. Logged as draft copy in docs/LOG.md.
const intro: Record<string, { title: string; description: string; lead: string }> = {
  belts: {
    title: "Leather and non-leather belts",
    description: "Italian reversible, formal and casual leather belts, women's belts and elastic, nylon and PU belts from BTH Global.",
    lead: "Italian reversible, formal and casual leather belts, women's belts and non-leather belts in elastic, nylon and PU.",
  },
  apparel: {
    title: "Apparel: T-shirts, shirts, innerwear and more",
    description: "T-shirts, shirts, men's and women's innerwear, socks, gym wear and loungewear from BTH Global.",
    lead: "T-shirts, shirts, men's and women's innerwear, socks, gym wear and loungewear.",
  },
  fabrics: {
    title: "Knitted and woven fabrics",
    description: "Knitted and woven fabrics from BTH Global: cotton spandex, micro modal, single jersey, linen, Giza cotton, prints and more.",
    lead: "Knitted fabrics such as cotton spandex, micro modal and single jersey, and woven fabrics from linen and Giza cotton to checks, stripes and prints.",
  },
  "corporate-gifting": {
    title: "Corporate gifting and promotional products",
    description: "Corporate gift sets and promotional products such as belts, wallets, cardholders, folders, keychains and watch cases from BTH Global.",
    lead: "Gift sets and promotional products, including belts, wallets, cardholders, folders, keychains and watch cases.",
  },
  "trims-labels": {
    title: "Trims and labels",
    description: "Buttons, jacron and jeans labels and leather trims from BTH Global.",
    lead: "Buttons, jacron and jeans labels and leather trims.",
  },
  ceramics: {
    title: "Ceramic sanitaryware",
    description: "Toilets, wash basins, pedestal basins, urinals and designer basins in ceramic from BTH Global.",
    lead: "Ceramic sanitaryware: one-piece, wall-hung and floor-mounted toilets, table-top, counter, pedestal and wall-hung wash basins, urinals, and designer pieces in colours and patterns.",
  },
  paints: {
    title: "Paints",
    description: "Paints from BTH Global, supplied to your requirements. Send an enquiry.",
    lead: "We supply paints to your requirements. Tell us the type, colours and quantities you need.",
  },
  "leather-goods": {
    title: "Leather bags, wallets and jackets",
    description: "Leather backpacks, laptop and messenger bags, duffles, men's and women's wallets and jackets from BTH Global.",
    lead: "Leather backpacks, laptop and messenger bags, duffles and travel bags, men's and women's wallets, and jackets.",
  },
};

type Params = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  const seo = categorySeo[category];
  return pageMeta({ title: seo?.title ?? c?.name ?? "", description: seo?.description ?? intro[category]?.description ?? "", path: `/products/${category}/`, image: abs(`/og/${category}.jpg`) });
}

export default async function CategoryPage({ params }: Params) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c || !isReady(category)) notFound();
  const groups = c.groups.filter((g) => g.products.length);

  const ld = [
    breadcrumbs([{ name: "Home", path: "/" }, { name: c.name, path: `/products/${c.slug}/` }]),
    {
      "@type": "CollectionPage",
      name: c.name,
      url: abs(`/products/${c.slug}/`),
      description: categorySeo[c.slug]?.description,
      isPartOf: { "@id": abs("/#website") },
      ...(groups.length > 0 && {
        mainEntity: {
          "@type": "ItemList",
          itemListElement: groups.flatMap((g) => g.products).map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/products/${c.slug}/${p.slug}/`), name: productLabel(groups.find((g) => g.products.includes(p))!, p) })),
        },
      }),
    },
  ];

  return (
    <>
      <JsonLd data={ld} />
      <section className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8 md:pt-14">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: c.name }]} />
        <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] md:text-7xl">{c.name}</h1>
        {intro[category] && (
          <Draft as="p" className="mt-5 max-w-2xl text-xl leading-relaxed text-muted">
            {intro[category].lead}
          </Draft>
        )}
      </section>

      {groups.length === 0 && (
        <section aria-label={`${c.name} photos`} className="mx-auto mt-12 grid max-w-[1440px] gap-4 px-4 pb-16 sm:grid-cols-3 md:gap-6 md:px-8 md:pb-24">
          <div className="aspect-[4/5] overflow-hidden bg-white">
            <Picture img={c.cover} alt={c.name} sizes="(min-width: 640px) 33vw, 100vw" priority className="h-full w-full object-cover" />
          </div>
          {(showcase[category] ?? []).map((s) => (
            <StockImage key={s.name} name={s.name} widths={[640, 1100]} alt={s.alt} sizes="(min-width: 640px) 33vw, 100vw" width={1100} height={1375} className="aspect-[4/5] w-full object-cover" />
          ))}
          <div className="sm:col-span-3">
            <Link href={`/contact/?category=${c.slug}`} className="mt-4 inline-block bg-teal-deep px-8 py-4 text-base font-medium text-white hover:bg-ink">
              Send an enquiry about {c.name.toLowerCase()}
            </Link>
          </div>
        </section>
      )}

      {groups.length > 1 && (
        <nav aria-label={`${c.name} ranges`} className="sticky top-16 z-20 mt-10 border-y border-line bg-paper/95 backdrop-blur md:top-20">
          <ul className="mx-auto flex max-w-[1440px] gap-6 overflow-x-auto px-4 md:gap-8 md:px-8">
            {groups.map((g) => (
              <li key={g.slug} className="shrink-0">
                <a href={`#${g.slug}`} className="block py-4 text-[15px] font-medium text-ink hover:text-teal-deep">
                  {g.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {groups.map((g, gi) => (
        <section key={g.slug} id={g.slug} aria-labelledby={`${g.slug}-h`} className="mx-auto max-w-[1440px] scroll-mt-36 px-4 py-14 md:scroll-mt-40 md:px-8 md:py-20">
          <h2 id={`${g.slug}-h`} className={groups.length === 1 && g.name === c.name ? "sr-only" : "font-display text-4xl font-semibold md:text-5xl"}>{g.name}</h2>
          {groupAbout[g.slug] && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{groupAbout[g.slug]}</p>}
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-y-12">
            {g.products.map((p, i) => (
              <li key={p.slug}>
                <ProductCard product={p} category={c.slug} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" priority={gi === 0 && i < 4} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      {categoryAbout[c.slug] && (
        <section aria-labelledby="about-h" className="border-t border-line">
          <div className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
            <h2 id="about-h" className="font-display text-4xl font-semibold md:text-5xl">{categoryAbout[c.slug].heading}</h2>
            <div className="mt-6 max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
              {categoryAbout[c.slug].body.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <EnquiryBand href={`/contact/?category=${c.slug}`} />
    </>
  );
}
