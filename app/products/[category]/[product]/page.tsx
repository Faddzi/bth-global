import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Gallery from "@/components/Gallery";
import ProductCard from "@/components/ProductCard";
import { READY, findProduct, getCategory, isReady } from "@/lib/catalog";
import JsonLd from "@/components/JsonLd";
import { groupAbout } from "@/lib/copy";
import { alsoCalled, breadcrumbs, categorySeo, productLabel, productMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () =>
  READY.flatMap((category) => getCategory(category)!.groups.flatMap((g) => g.products.map((p) => ({ category, product: p.slug }))));

type Params = { params: Promise<{ category: string; product: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category, product } = await params;
  const f = findProduct(category, product);
  if (!f) return {};
  return productMeta(f.category, f.group, f.product);
}

export default async function ProductPage({ params }: Params) {
  const { category, product } = await params;
  const f = findProduct(category, product);
  if (!f || !isReady(category)) notFound();
  const { category: c, group: g, product: p } = f;
  const more = g.products.filter((x) => x.slug !== p.slug).slice(0, 4);
  const enquire = `/contact/?category=${c.slug}&product=${encodeURIComponent(`${p.name} (${g.name})`)}`;

  const label = productLabel(g, p);
  const ld = breadcrumbs([
    { name: "Home", path: "/" },
    { name: c.name, path: `/products/${c.slug}/` },
    { name: label, path: `/products/${c.slug}/${p.slug}/` },
  ]);

  return (
    <>
      <JsonLd data={ld} />
      <section className="mx-auto max-w-[1440px] px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: c.name, href: `/products/${c.slug}/` }, { name: g.name, href: `/products/${c.slug}/#${g.slug}` }, { name: p.name }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-[11fr_9fr] lg:gap-16">
          <Gallery images={p.images} name={label} />
          <div className="lg:pt-6">
            <p className="text-[15px] font-medium text-teal-deep">{g.name}</p>
            <h1 className="mt-2 font-display text-5xl font-semibold leading-[1.05] md:text-6xl">{label}</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              {label} is part of the {g.name} range from BTH Global, manufacturer and exporter of {categorySeo[c.slug]?.noun ?? c.name.toLowerCase()}.
              {groupAbout[g.slug] && <> {groupAbout[g.slug]}</>}
              {alsoCalled[g.slug] && <> {alsoCalled[g.slug]}</>}
            </p>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
              Tell us the quantity, sizes and colours you need, and we will come back to you with details and pricing.
            </p>
            <Link href={enquire} className="mt-8 inline-block bg-teal-deep px-8 py-4 text-base font-medium text-white hover:bg-ink">
              Enquire about this product
            </Link>
            <p className="mt-6 text-[15px] text-muted">
              <Link href={`/products/${c.slug}/#${g.slug}`} className="underline underline-offset-4 hover:text-teal-deep">
                See all {g.name}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section aria-labelledby="more-h" className="border-t border-line bg-sand/60">
          <div className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
            <h2 id="more-h" className="font-display text-4xl font-semibold md:text-5xl">More {g.name}</h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-10 md:gap-x-6 lg:grid-cols-4">
              {more.map((x) => (
                <li key={x.slug}>
                  <ProductCard product={x} category={c.slug} sizes="(min-width: 1024px) 25vw, 50vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
