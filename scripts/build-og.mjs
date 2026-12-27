// Social preview images (JPEG, 1200x630) for every product page, from the first product photo.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const catalog = JSON.parse(fs.readFileSync("content/catalog.json", "utf8"));
let n = 0;
async function og(src, out) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const photo = await sharp(src).resize(630, 630, { fit: "cover" }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#f4f2ee" } })
    .composite([{ input: photo, left: 285, top: 0 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  n++;
}
for (const c of catalog) await og(`public${c.cover.srcXL ?? c.cover.srcLarge ?? c.cover.src}.webp`, `public/og/${c.slug}.jpg`);
for (const c of catalog)
  for (const g of c.groups)
    for (const p of g.products) {
      const img = p.images[0];
      if (!img) continue;
      const src = `public${img.srcXL ?? img.srcLarge ?? img.src}.webp`;
      await og(src, `public/og/${c.slug}/${p.slug}.jpg`);
    }
console.log("og images", n);
