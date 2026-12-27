import { withBase, type Img } from "@/lib/catalog";

type Props = {
  img: Img;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

// Images are pre-optimised to AVIF and WebP by scripts/build-images.mjs,
// because a static export can't run the next/image optimiser.
export default function Picture({ img, alt, sizes, className, priority }: Props) {
  const set = (ext: string) =>
    `${withBase(img.srcSmall)}.${ext} 320w, ${withBase(img.src)}.${ext} 540w` + (img.srcLarge ? `, ${withBase(img.srcLarge)}.${ext} 800w` : "") +
    (img.srcXL ? `, ${withBase(img.srcXL)}.${ext} 1200w` : "");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${withBase(img.src)}.webp`}
        alt={alt}
        width={img.width}
        height={img.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={className}
        style={{ backgroundImage: `url(${img.blur})`, backgroundSize: "cover" }}
      />
    </picture>
  );
}
