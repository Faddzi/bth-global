import Link from "next/link";
import Draft from "@/components/Draft";
import HeroVideo from "@/components/HeroVideo";
import Picture from "@/components/Picture";
import Swatch from "@/components/Swatch";
import { catalog, findProduct, getCategory, productCount, withBase } from "@/lib/catalog";

const featured = [
  ["apparel", "t-shirts-oversized"],
  ["apparel", "shirts-linen"],
  ["apparel", "t-shirts-henley"],
  ["apparel", "socks-performance-socks"],
  ["apparel", "gym-wear-gym-t-shirt"],
  ["apparel", "loungewear-lounge-t-shirt"],
  ["apparel", "shirts-stripes"],
  ["apparel", "mens-innerwear-cotton-boxers"],
] as const;

export default function Home() {
  const knitted = getCategory("fabrics")!.groups.find((g) => g.slug === "knitted")!;
  const picks = featured.map(([c, s]) => findProduct(c, s)).filter((x) => x !== undefined);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-ink md:min-h-[86svh]">
        <HeroVideo />
        <div className="absolute inset-0 bg-[rgba(20,25,28,0.5)]" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-14 pt-32 md:px-8 md:pb-20">
          <h1 className="max-w-4xl font-display text-[2.6rem] font-semibold leading-[1.02] text-white sm:text-6xl lg:text-[5.25rem]">
            <Draft>Manufacturers and exporters of apparel, fabrics and leather goods</Draft>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85 md:text-xl">
            <Draft>Also belts, corporate gifts, trims and labels, ceramics and paints, for buyers around the world.</Draft>
          </p>
          <Link href="/contact/" className="mt-8 inline-block bg-white px-7 py-4 text-base font-medium text-ink hover:bg-sand">
            Send an enquiry
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="cat-h" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <h2 id="cat-h" className="font-display text-4xl font-semibold md:text-5xl">
          Our products
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-12 md:gap-x-6 lg:grid-cols-4 lg:gap-y-12">
          {catalog.map((c) => {
            const n = productCount(c);
            return (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}/`} className="group block">
                  <div className="aspect-square overflow-hidden bg-white">
                    <Picture
                      img={c.cover}
                      alt={`${c.name} by BTH Global`}
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight group-hover:text-teal-deep md:text-[1.75rem]">{c.name}</h3>
                  <p className="mt-0.5 text-[15px] text-muted">{n > 0 ? `${n} products` : "Range on request"}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Featured */}
      <section aria-labelledby="feat-h" className="border-t border-line bg-sand/60 py-16 md:py-24">
        <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-4 px-4 md:px-8">
          <h2 id="feat-h" className="font-display text-4xl font-semibold md:text-5xl">
            Featured apparel
          </h2>
          <Link href="/products/apparel/" className="shrink-0 pb-1 text-[15px] font-medium text-teal-deep underline-offset-4 hover:underline">
            All apparel
          </Link>
        </div>
        <ul className="mx-auto mt-8 flex max-w-[1440px] snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mt-12 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-8">
          {picks.map(({ category, group, product }) => (
            <li key={product.slug} className="w-[68%] shrink-0 snap-start sm:w-[42%] md:w-auto">
              <Link href={`/products/${category.slug}/${product.slug}/`} className="group block">
                <div className="aspect-square overflow-hidden bg-white">
                  <Picture
                    img={product.images[0]}
                    alt={`${product.name}, ${group.name.toLowerCase()}`}
                    sizes="(min-width: 768px) 25vw, 68vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-3 text-[17px] font-medium group-hover:text-teal-deep">{product.name}</h3>
                <p className="text-[15px] text-muted">{group.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Knitted fabrics */}
      <section aria-labelledby="fab-h" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="fab-h" className="font-display text-4xl font-semibold md:text-5xl">
              Knitted fabrics
            </h2>
            <p className="mt-3 max-w-xl text-[17px] text-muted">
              <Draft>{knitted.products.map((p) => p.name).join(", ")}.</Draft>
            </p>
          </div>
          <Link href="/products/fabrics/" className="hidden shrink-0 pb-1 text-[15px] font-medium text-teal-deep underline-offset-4 hover:underline sm:inline">
            All fabrics
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
          {knitted.products.map((p) => (
            <li key={p.slug}>
              <Swatch label={p.name}>
                <Picture img={p.images[0]} alt={`${p.name} knitted fabric, close-up`} sizes="(min-width: 768px) 33vw, 50vw" className="h-full w-full object-cover" />
              </Swatch>
              <Link href={`/products/fabrics/${p.slug}/`} className="mt-3 block text-[17px] font-medium hover:text-teal-deep">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/products/fabrics/" className="mt-8 inline-block text-[15px] font-medium text-teal-deep underline-offset-4 hover:underline sm:hidden">
          All fabrics
        </Link>
      </section>

      {/* About teaser */}
      <section aria-labelledby="about-h" className="border-t border-line">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
          <picture>
            <source
              type="image/avif"
              srcSet={`${withBase("/media/about-textile-rolls-640.avif")} 640w, ${withBase("/media/about-textile-rolls-1100.avif")} 1100w`}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <source
              type="image/webp"
              srcSet={`${withBase("/media/about-textile-rolls-640.webp")} 640w, ${withBase("/media/about-textile-rolls-1100.webp")} 1100w`}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <img
              src={withBase("/media/about-textile-rolls-1100.webp")}
              alt="Rolls of textile in a factory store"
              width={1100}
              height={661}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </picture>
          <div>
            <h2 id="about-h" className="font-display text-4xl font-semibold md:text-5xl">
              About BTH Global
            </h2>
            <Draft as="p" className="mt-5 block max-w-lg text-lg leading-relaxed text-muted">
              BTH Global manufactures, exports and trades apparel, fabrics, belts, bags and leather goods, corporate gifts, trims and labels, ceramics and
              paints. We work with buyers around the world.
            </Draft>
            <Link href="/about/" className="mt-6 inline-block text-[15px] font-medium text-teal-deep underline-offset-4 hover:underline">
              More about us
            </Link>
          </div>
        </div>
      </section>

      {/* Closing enquiry */}
      <section aria-labelledby="cta-h" className="bg-slate text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 px-4 py-16 md:flex-row md:items-end md:justify-between md:px-8 md:py-20">
          <div>
            <h2 id="cta-h" className="font-display text-4xl font-semibold md:text-5xl">
              Tell us what you need
            </h2>
            <Draft as="p" className="mt-4 block max-w-xl text-lg text-white/80">
              Send us the products, quantities and any reference images. You can enquire about one item or a full range.
            </Draft>
          </div>
          <Link href="/contact/" className="shrink-0 bg-white px-7 py-4 text-base font-medium text-ink hover:bg-sand">
            Send an enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
