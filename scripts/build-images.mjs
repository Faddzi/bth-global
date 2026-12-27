// Builds the catalogue from the client's photo folders.
// Usage: SOURCE_DIR="/path/to/bth global" npm run images
// Writes optimised copies to public/img and the catalogue to content/catalog.json.
// Originals are only read, never changed.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { categories, fix, skip, hidden } from "./catalog.config.mjs";

const SOURCE = process.env.SOURCE_DIR || "/mnt/project-files/bth global";
const OUT = "public/img";
const WIDTHS = [320, 540, 800, 1200];
const EXT = /\.(jpe?g|png|webp|avif)$/i;

const clean = (s) => s.replace(/[\u200b\u200c\u200d\ufeff]/g, "").replace(/\s+/g, " ").trim();
const slugify = (s) => clean(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const titleCase = (s) => s.replace(/(^|[\s(-])([a-z])/g, (_, a, b) => a + b.toUpperCase());

function productName(file) {
  // "Parma__2.jpg" is the second photo of Parma (refined folders).
  const base = clean(path.parse(file).name).replace(/__\d+$/, "");
  const key = base.toLowerCase();
  if (fix[key]) return fix[key];
  if (/[A-Z]/.test(base)) return base; // already named properly
  return titleCase(base.replace(/\s*-\s*/g, "-"));
}

// Sharpened copies of soft photos live in hd/ with the same relative path (always .jpg).
async function pickSource(src) {
  const rel = path.relative(SOURCE, src);
  const hd = path.join(SOURCE, "hd", rel.replace(/\.[a-z]+$/i, ".jpg"));
  try {
    await fs.access(hd);
    return hd;
  } catch {
    return src;
  }
}

async function exportImage(original, outBase) {
  const src = await pickSource(original);
  const img = sharp(src).rotate();
  const meta = await img.metadata();
  const files = {};
  for (const w of WIDTHS) {
    if (w > 540 && meta.width < w) continue; // only make the large size from big sources
    const width = Math.min(w, meta.width);
    const pipe = sharp(src).rotate().resize({ width, withoutEnlargement: true }).flatten({ background: "#ffffff" });
    await pipe.clone().avif({ quality: 55 }).toFile(`${outBase}-${w}.avif`);
    await pipe.clone().webp({ quality: 78 }).toFile(`${outBase}-${w}.webp`);
    files[w] = `${outBase.replace(/^public/, "")}-${w}`;
  }
  const blur = await sharp(src).rotate().resize(12).flatten({ background: "#ffffff" }).webp({ quality: 40 }).toBuffer();
  return {
    src: files[540],
    srcSmall: files[320],
    ...(files[800] ? { srcLarge: files[800] } : {}),
    ...(files[1200] ? { srcXL: files[1200] } : {}),
    width: Math.min(540, meta.width),
    height: Math.round((Math.min(540, meta.width) / meta.width) * meta.height),
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };
}

async function main() {
  await fs.rm(OUT, { recursive: true, force: true });
  const catalog = [];
  for (const cat of categories) {
    await fs.mkdir(path.join(OUT, cat.slug), { recursive: true });
    const cover = await exportImage(path.join(SOURCE, cat.cover), path.join(OUT, cat.slug, `${cat.slug}-cover`));
    const groups = [];
    for (const g of cat.groups) {
      const dir = path.join(SOURCE, g.dir);
      const files = (await fs.readdir(dir)).filter((f) => EXT.test(f)).sort();
      const products = new Map();
      for (const f of files) {
        const rel = `${g.dir}/${f}`;
        if (skip[rel] || hidden[rel]) continue;
        const name = productName(f);
        const slug = `${g.slug === cat.slug ? "" : g.slug + "-"}${slugify(name)}`;
        if (!products.has(slug)) products.set(slug, { slug, name, group: g.slug, images: [], source: [] });
        const p = products.get(slug);
        const n = String(p.images.length + 1).padStart(2, "0");
        p.images.push(await exportImage(path.join(dir, f), path.join(OUT, cat.slug, `${slug}-${n}`)));
        p.source.push(rel);
      }
      groups.push({ slug: g.slug, name: g.name, products: [...products.values()].sort((a, b) => a.name.localeCompare(b.name)) });
    }
    catalog.push({ slug: cat.slug, name: cat.name, fabric: !!cat.fabric, cover, groups });
    console.log(cat.name, groups.map((g) => `${g.name}: ${g.products.length}`).join(", "));
  }
  await fs.mkdir("content", { recursive: true });
  await fs.writeFile("content/catalog.json", JSON.stringify(catalog, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
