import Link from "next/link";
import Picture from "@/components/Picture";
import type { Product } from "@/lib/catalog";

// Square tile. When a product has a second photo (another colourway), it shows on hover.
export default function ProductCard({ product, category, groupName, sizes, priority }: { product: Product; category: string; groupName?: string; sizes: string; priority?: boolean }) {
  const [a, b] = product.images;
  return (
    <Link href={`/products/${category}/${product.slug}/`} className="group block">
      <div className="relative aspect-square overflow-hidden bg-[#f4f2ee]">
        <Picture img={a} alt={product.name} sizes={sizes} priority={priority} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        {b && (
          <div aria-hidden="true" className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none">
            <Picture img={b} alt="" sizes={sizes} className="h-full w-full object-cover" />
          </div>
        )}
      </div>
      <h3 className="mt-3 text-[17px] font-medium leading-snug group-hover:text-teal-deep">{product.name}</h3>
      {groupName && <p className="text-[15px] text-muted">{groupName}</p>}
    </Link>
  );
}
