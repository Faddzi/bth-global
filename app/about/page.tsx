import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Draft from "@/components/Draft";
import EnquiryBand from "@/components/EnquiryBand";
import StockImage from "@/components/StockImage";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = pageMeta({
  title: "About Us: Manufacturer, Exporter and Trader",
  description:
    "BTH Global is a manufacturer, exporter and trader of apparel, fabrics, belts, bags and leather goods, corporate gifts, trims and labels, ceramics and paints.",
  path: "/about/",
});

// One plain line per category, from the real product folders.
const summary: Record<string, string> = {
  apparel: "T-shirts, shirts, men's and women's innerwear, socks, gym wear and loungewear.",
  fabrics: "Knitted and woven fabrics, from cotton spandex and micro modal to linen, Giza cotton and prints.",
  belts: "Leather belts, including reversible styles, and non-leather belts in elastic, nylon and PU.",
  "leather-goods": "Bags, from backpacks to carry-ons, plus wallets and jackets.",
  "corporate-gifting": "Gift sets and branded promotional products such as bags, wallets, cardholders and keychains.",
  "trims-labels": "Buttons, woven labels, jacron and jeans labels and leather trims.",
  ceramics: "Ceramic products, on enquiry.",
  paints: "Paints, on enquiry.",
};

const steps = [
  ["Send an enquiry", "Tell us the products, quantities and target date. Reference images or a spec sheet help."],
  ["We get in touch", "We review your enquiry and contact you to go through details and pricing."],
  ["Production and export", "We manufacture or source the order and ship it to you."],
];

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-[1440px] px-4 pb-12 pt-14 md:px-8 md:pb-16 md:pt-24">
        <h1 className="font-display text-5xl font-semibold leading-[1.02] md:text-7xl">About BTH Global</h1>
        <Draft as="p" className="mt-6 max-w-3xl text-xl leading-relaxed text-muted md:text-2xl">
          BTH Global is a manufacturer and exporter. We make, source and trade products in eight categories, from apparel and fabrics to leather goods,
          ceramics and paints, for buyers around the world.
        </Draft>
      </section>

      <StockImage
        name="about-fabric-rolls"
        widths={[640, 1100, 1600]}
        alt="Rolls of fabric in many colours stacked on shelves"
        sizes="100vw"
        width={1600}
        height={901}
        priority
        className="aspect-[16/9] w-full object-cover md:aspect-[21/8]"
      />

      <section aria-labelledby="supply-h" className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8 md:py-24">
        <h2 id="supply-h" className="font-display text-4xl font-semibold md:text-5xl">
          What we supply
        </h2>
        <ul className="divide-y divide-line border-y border-line">
          {catalog.map((c) => (
            <li key={c.slug} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
              <Draft as="p" className="text-[17px] leading-relaxed text-muted">
                {summary[c.slug]}
              </Draft>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="work-h" className="border-t border-line bg-sand/60">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8 md:py-24">
          <h2 id="work-h" className="font-display text-4xl font-semibold md:text-5xl">
            How we work
          </h2>
          <ol className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {steps.map(([title, body], i) => (
              <li key={title} className="border-t-2 border-teal-deep pt-4">
                <p className="font-display text-3xl font-semibold text-teal-deep">{i + 1}</p>
                <h3 className="mt-2 text-lg font-medium">{title}</h3>
                <Draft as="p" className="mt-2 text-[16px] leading-relaxed text-muted">
                  {body}
                </Draft>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Materials" className="mx-auto grid max-w-[1440px] gap-4 px-4 py-16 sm:grid-cols-2 md:gap-6 md:px-8 md:py-24">
        <StockImage
          name="about-leather-rolls"
          widths={[640, 1100]}
          alt="Rolls of leather in brown and tan shades"
          sizes="(min-width: 640px) 50vw, 100vw"
          width={1100}
          height={1650}
          className="aspect-[4/5] w-full object-cover"
        />
        <StockImage
          name="about-fabric-workshop"
          widths={[640, 1100]}
          alt="Fabric rolls on a wooden table in a workshop"
          sizes="(min-width: 640px) 50vw, 100vw"
          width={1100}
          height={733}
          className="aspect-[4/5] w-full object-cover"
        />
      </section>


      <EnquiryBand />
    </>
  );
}
