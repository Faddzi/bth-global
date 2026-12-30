import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import Draft from "@/components/Draft";
import EnquiryBand from "@/components/EnquiryBand";
import HeroVideo from "@/components/HeroVideo";
import { getCategory, withBase } from "@/lib/catalog";

export const metadata: Metadata = pageMeta({
  title: "BTH Global | Apparel, Fabric & Leather Goods Manufacturer",
  absoluteTitle: true,
  description:
    "BTH Global manufactures and exports apparel, knitted and woven fabrics, leather belts, bags and wallets, corporate gifts, trims and labels, ceramics and paints. Send an enquiry.",
  path: "/",
});

const tiles = [
  { slug: "apparel", alt: "A stack of folded cotton T-shirts", span: "col-span-2 md:col-span-7", aspect: "aspect-[4/3] md:aspect-auto md:h-[560px]", sizes: "(min-width: 768px) 58vw, 100vw", pos: "center 60%" },
  { slug: "fabrics", alt: "Rolled fabrics in many colours", span: "md:col-span-5", aspect: "aspect-[3/4] md:aspect-auto md:h-[560px]", sizes: "(min-width: 768px) 42vw, 50vw", pos: "center" },
  { slug: "belts", alt: "Hands fastening a brass belt buckle", span: "md:col-span-4", aspect: "aspect-[3/4] md:aspect-auto md:h-[520px]", sizes: "(min-width: 768px) 33vw, 50vw", pos: "center 45%" },
  { slug: "leather-goods", alt: "A tan leather bag on a dark backdrop", span: "md:col-span-4", aspect: "aspect-[3/4] md:aspect-auto md:h-[520px]", sizes: "(min-width: 768px) 33vw, 50vw", pos: "center 70%" },
  { slug: "corporate-gifting", alt: "Black gift boxes tied with white ribbon", span: "md:col-span-4", aspect: "aspect-[3/4] md:aspect-auto md:h-[520px]", sizes: "(min-width: 768px) 33vw, 50vw", pos: "center" },
  { slug: "trims-labels", alt: "A leather patch label stitched onto denim", span: "md:col-span-5", aspect: "aspect-[3/4] md:aspect-auto md:h-[560px]", sizes: "(min-width: 768px) 42vw, 50vw", pos: "60% center" },
  { slug: "ceramics", alt: "A ceramic basin in a green tiled bathroom", span: "md:col-span-7", aspect: "aspect-[3/4] md:aspect-auto md:h-[560px]", sizes: "(min-width: 768px) 58vw, 50vw", pos: "center 72%" },
  { slug: "paints", alt: "Open tins of brightly coloured paint", span: "col-span-2 md:col-span-12", aspect: "aspect-[4/3] md:aspect-auto md:h-[480px]", sizes: "100vw", pos: "center" },
] as const;

function Shot({ name, alt, sizes, pos, fill }: { name: string; alt: string; sizes: string; pos: string; fill?: boolean }) {
  const set = (ext: string) => [640, 1100, 1600, 2200].map((w) => `${withBase(`/media/home-${name}-${w}.${ext}`)} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={withBase(`/media/home-${name}-1100.webp`)}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: pos }}
        className={`absolute inset-0 h-full w-full object-cover ${fill ? "" : "transition-transform duration-700 ease-out group-hover:scale-[1.05]"}`}
      />
    </picture>
  );
}


export default function Home() {

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-ink md:min-h-[86svh]">
        <HeroVideo />
        <div className="absolute inset-0 bg-[rgba(20,25,28,0.5)]" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-14 pt-32 md:px-8 md:pb-20">
          <h1 className="max-w-4xl font-display text-[2.6rem] font-semibold leading-[1.02] text-white sm:text-6xl lg:text-[5.25rem]">
            <Draft>Manufacturers &amp; exporters</Draft>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85 md:text-xl">
            <Draft>Apparel, fabrics, leather goods and more.</Draft>
          </p>
          <Link href="/contact/" className="mt-8 inline-block bg-white px-7 py-4 text-base font-medium text-ink hover:bg-sand">
            Send an enquiry
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="cat-h" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <h2 id="cat-h" className="font-display text-4xl font-semibold md:text-6xl">
          Our products
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-12 md:gap-5">
          {tiles.map((t) => {
            const c = getCategory(t.slug)!;
            return (
              <li key={t.slug} className={t.span}>
                <Link href={`/products/${c.slug}/`} className="group relative block h-full overflow-hidden bg-ink">
                  <div className={`relative ${t.aspect}`}>
                    <Shot name={t.slug} alt={t.alt} sizes={t.sizes} pos={t.pos} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(14,18,20,0.82)] via-[rgba(14,18,20,0.12)] to-transparent" aria-hidden="true" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-7">
                      <h3 className="font-display text-[1.6rem] font-semibold leading-[1.05] text-white md:text-[2.5rem]">{c.name}</h3>
                      <span
                        aria-hidden="true"
                        className="mb-1 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 text-xl text-white transition-colors duration-300 group-hover:bg-white group-hover:text-ink md:flex"
                      >
                        &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Craft */}
      <section aria-labelledby="craft-h" className="bg-ink text-white">
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
          <div className="relative min-h-[420px] md:min-h-[720px]">
            <Shot name="craft" alt="Setting a brass buckle on a leather belt with a hand press" sizes="(min-width: 768px) 50vw, 100vw" pos="center 60%" fill />
          </div>
          <div className="flex flex-col justify-center px-6 py-16 md:px-16 lg:px-24">
            <h2 id="craft-h" className="font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
              About BTH Global
            </h2>
            <Draft as="p" className="mt-6 block max-w-lg text-lg leading-relaxed text-white/75">
              BTH Global manufactures, exports and trades apparel, fabrics, belts, bags and leather goods, corporate gifts, trims and labels, ceramics and
              paints. We work with buyers around the world.
            </Draft>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/about/" className="inline-block border border-white/70 px-7 py-4 text-base font-medium hover:bg-white hover:text-ink">
                More about us
              </Link>
              <Link href="/contact/" className="inline-block bg-white px-7 py-4 text-base font-medium text-ink hover:bg-sand">
                Send an enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Thread band */}
      <section aria-label="Thread cones" className="relative h-[46svh] min-h-[320px] overflow-hidden md:h-[70svh]">
        <Shot name="threads" alt="Cones of coloured thread" sizes="100vw" pos="center" fill />
      </section>

      <EnquiryBand />
    </>
  );
}
