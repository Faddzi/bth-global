import { READY, getCategory } from "@/lib/catalog";
import { SITE, categorySeo, productLabel } from "@/lib/seo";
import { faqs } from "@/lib/copy";

export const text = (body: string) => new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });

const intro = `# BTH Global

> BTH Global is a manufacturer, exporter and trader of apparel, knitted and woven fabrics, leather and non-leather belts, bags and leather goods, corporate gifts and promotional products, garment trims and labels, ceramics and paints, serving buyers around the world. Enquiries are taken through the form at ${SITE}/contact/.
`;

export function llms(full: boolean) {
  const lines = [intro, "## Main pages", "", `- [Home](${SITE}/): overview of all product categories`, `- [About](${SITE}/about/): who BTH Global is and how an order works`, `- [Send an enquiry](${SITE}/contact/): enquiry form for pricing, samples and orders`, "", "## Product categories", ""];
  for (const slug of READY) {
    const c = getCategory(slug)!;
    lines.push(`- [${c.name}](${SITE}/products/${slug}/): ${categorySeo[slug]?.description ?? ""}`);
  }
  if (full) {
    for (const slug of READY) {
      const c = getCategory(slug)!;
      const groups = c.groups.filter((g) => g.products.length);
      if (!groups.length) continue;
      lines.push("", `## ${c.name}`);
      for (const g of groups) {
        lines.push("", `### ${g.name}`, "");
        for (const p of g.products) lines.push(`- [${productLabel(g, p)}](${SITE}/products/${slug}/${p.slug}/)`);
      }
    }
  } else {
    lines.push("", "## Optional", "", `- [Full product list](${SITE}/llms-full.txt): every product page on the site`, `- [Privacy policy](${SITE}/privacy/)`);
  }
  lines.push("", "## Common questions", "");
  for (const f of faqs) lines.push(`- ${f.q} ${f.a}`);
  return lines.join("\n") + "\n";
}
