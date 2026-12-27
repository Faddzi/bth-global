import Link from "next/link";
import Draft from "@/components/Draft";

export default function EnquiryBand({ href = "/contact/" }: { href?: string }) {
  return (
    <section aria-labelledby="cta-h" className="bg-slate text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 px-4 py-16 md:flex-row md:items-end md:justify-between md:px-8 md:py-20">
        <div>
          <h2 id="cta-h" className="font-display text-4xl font-semibold md:text-5xl">
            Tell us what you need
          </h2>
          <Draft as="p" className="mt-4 max-w-xl text-lg text-white/80">
            Send us the products, quantities and any reference images. You can enquire about one item or a full range.
          </Draft>
        </div>
        <Link href={href} className="shrink-0 bg-white px-7 py-4 text-base font-medium text-ink hover:bg-sand">
          Send an enquiry
        </Link>
      </div>
    </section>
  );
}
