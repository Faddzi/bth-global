import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Staging copy: keep every crawler out so it never competes with the live site.
  if (process.env.NEXT_PUBLIC_STAGING === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/enquiry.php"] },
    sitemap: "https://bthglobalindia.com/sitemap.xml",
    host: "https://bthglobalindia.com",
  };
}
