import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Draft from "@/components/Draft";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = pageMeta({
  title: "Contact Us: Send a Product Enquiry",
  description:
    "Send BTH Global an enquiry for apparel, fabrics, belts, bags and leather goods, corporate gifts, trims and labels, ceramics or paints. Tell us what you need.",
  path: "/contact/",
});

const tips = [
  "The products or category you are interested in",
  "Quantities, sizes and colours",
  "When you need the order",
  "Reference images, a tech pack or a spec sheet",
];

export default function Contact() {
  return (
    <section className="mx-auto grid max-w-[1440px] gap-12 px-4 pb-24 pt-14 md:px-8 md:pt-24 lg:grid-cols-[2fr_3fr] lg:gap-20">
      <div>
        <h1 className="font-display text-5xl font-semibold leading-[1.02] md:text-7xl">Send an enquiry</h1>
        <Draft as="p" className="mt-6 max-w-xl text-xl leading-relaxed text-muted">
          Tell us what you are looking for and we will get back to you. You can ask about a single product or a full range.
        </Draft>
        <h2 className="mt-12 text-lg font-medium">What helps us reply</h2>
        <ul className="mt-4 space-y-3 border-t border-line pt-4 text-[17px] text-muted">
          {tips.map((t) => (
            <li key={t} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-teal-deep" />
              {t}
            </li>
          ))}
        </ul>
      </div>
      <EnquiryForm />
    </section>
  );
}
