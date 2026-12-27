import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Draft from "@/components/Draft";
import EnquiryBand from "@/components/EnquiryBand";
import ProductCard from "@/components/ProductCard";
import { READY, getCategory, isReady } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => READY.map((category) => ({ category }));

// Short, factual intros. Logged as draft copy in docs/LOG.md.
const intro: Record<string, { title: string; description: string; lead: string }> = {
  belts: {
    title: "Leather and non-leather belts",
    description: "Italian reversible, formal and casual leather belts, women's belts and elastic, nylon and PU belts from BTH Global.",
    lead: "Italian reversible, formal and casual leather belts, women's belts and non-leather belts in elastic, nylon and PU.",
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
  return { title: intro[category]?.title ?? c?.name, description: intro[category]?.description, alternates: { canonical: `/products/${category}/` } };
}

export default async function CategoryPage({ params }: Params) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c || !isReady(category)) notFound();
  const groups = c.groups.filter((g) => g.products.length);

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-4 pt-10 md:px-8 md:pt-14">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: c.name }]} />
        <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] md:text-7xl">{c.name}</h1>
        {intro[category] && (
          <Draft as="p" className="mt-5 max-w-2xl text-xl leading-relaxed text-muted">
            {intro[category].lead}
          </Draft>
        )}
      </section>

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
          <h2 id={`${g.slug}-h`} className="font-display text-4xl font-semibold md:text-5xl">{g.name}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-y-12">
            {g.products.map((p, i) => (
              <li key={p.slug}>
                <ProductCard product={p} category={c.slug} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" priority={gi === 0 && i < 4} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <EnquiryBand href={`/contact/?category=${c.slug}`} />
    </>
  );
}
