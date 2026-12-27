import type { MetadataRoute } from "next";
import { withBase } from "@/lib/catalog";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BTH Global",
    short_name: "BTH Global",
    description: "Manufacturer and exporter of apparel, fabrics, belts, bags and leather goods, corporate gifts, trims and labels, ceramics and paints.",
    start_url: withBase("/"),
    display: "browser",
    background_color: "#f7f4ee",
    theme_color: "#f7f4ee",
    icons: [
      { src: withBase("/brand/favicon-32.png"), sizes: "32x32", type: "image/png" },
      { src: withBase("/brand/apple-touch-icon.png"), sizes: "180x180", type: "image/png" },
      { src: withBase("/brand/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
