import { withBase } from "@/lib/catalog";

// Stock photos pre-sized in public/media as <name>-<width>.(avif|webp). Licences in docs/LOG.md.
type Props = { name: string; widths: number[]; alt: string; sizes: string; width: number; height: number; className?: string; priority?: boolean };

export default function StockImage({ name, widths, alt, sizes, width, height, className, priority }: Props) {
  const set = (ext: string) => widths.map((w) => `${withBase(`/media/${name}-${w}.${ext}`)} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={withBase(`/media/${name}-${widths[widths.length - 1]}.webp`)}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={className}
      />
    </picture>
  );
}
