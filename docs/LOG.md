# Content log

## Stock images and video

All from Pexels. Pexels licence: free for commercial use, no attribution required (https://www.pexels.com/license/). None are shown as BTH Global products.

| Used for | File | Source |
|---|---|---|
| Home hero montage (`public/media/hero-montage-*.mp4`, `hero-poster-*`), 15 cuts, 33.6s loop, graded | Pexels videos 5419081 (yarn), 13923463 (loom), 5514239 (knit fabric), 4162842 (sewing), 8580881 (garment rack), 6764156 (denim), 14888408 (leather cutting), 5759073 (leather stitching), 5758667 (belt making), 8735228 (gift boxes), 12171874 (pottery), 9736771 (glazing), 9177401 (paint pour), 8251885 (paint mixing). Pages: https://www.pexels.com/video/<id>/ |
| About page images | `public/media/about-fabric-rolls-*`, `about-leather-rolls-*`, `about-fabric-workshop-*` | Pexels photos 9824794, 4452516, 4614202 (https://www.pexels.com/photo/<id>/) |
| Ceramics page (replaceable) | `public/media/ceramics-shelves-*`, `ceramics-bowls-*` | Pexels photos 6611418, 29312155 |
| Paints page (replaceable) | `public/media/paints-swatches-*`, `paints-roller-*` | Pexels photos 10693178, 10533141 |
| Home page product tiles and bands (2026-12-30), `public/media/home-*` | apparel 8346218, fabrics 18359545, belts 6654751, bags 8502482, corporate gifting 5872362, trims 6275959, ceramics 5860599, paints 39414266, craft 6654762, threads 1212179 | Pexels photos (https://www.pexels.com/photo/<id>/) |
| Home "About" image (no longer on the home page) | `public/media/about-textile-rolls-*` | https://www.pexels.com/photo/rolled-textile-lot-in-shallow-photo-236748/ |

Downloaded but not used yet: `D:\bth global\stock` (weaving clips, photos) and `D:\bth global\stock\montage` (48 candidate clips).

## DRAFT copy awaiting approval

Home
- Hero headline: "Manufacturers & exporters" (option 1, picked by the person 2026-12-27)
- Hero line: "Apparel, fabrics, leather goods and more."
- Knitted fabrics intro: the list of knitted fabric names
- About teaser: "BTH Global manufactures, exports and trades apparel, fabrics, belts, bags and leather goods, corporate gifts, trims and labels, ceramics and paints. We work with buyers around the world."
- Enquiry band: "Send us the products, quantities and any reference images. You can enquire about one item or a full range."

About
- Intro: "BTH Global is a manufacturer and exporter. We make, source and trade products in eight categories, from apparel and fabrics to leather goods, ceramics and paints, for buyers around the world."
- "What we supply": one line per category, written from the folder contents
- "How we work": 3 steps (send an enquiry / we get in touch / production and export)

Contact
- Intro: "Tell us what you are looking for and we will get back to you. You can ask about a single product or a full range."
- "What helps us reply": 4 tips (products, quantities, date, reference files)

Belts
- Intro: "Italian reversible, formal and casual leather belts, women's belts and non-leather belts in elastic, nylon and PU."
- Product page line: "Tell us the quantity, sizes and colours you need, and we will come back to you with details and pricing."
- Formal and casual belt names are descriptive (colour, finish), written from the photos. Italian reversible names come from the client's files.

Bags & leather goods
- Intro: "Leather backpacks, laptop and messenger bags, duffles and travel bags, men's and women's wallets, and jackets."
- Product names are descriptive, written from the photos.

Other categories
- Apparel, Fabrics, Corporate gifting, Trims & labels intros: one plain line listing what the photos show.
- Ceramics and Paints: "We supply ... to your requirements" line; no product list because there are no product photos.
- Privacy page: plain description of the enquiry form, email delivery and no tracking cookies.

## Cleaned-up client photos (refined/)

Client photos for finished pages are cleaned before use and kept in `refined/<category>/<group>/<Name>__N.jpg` in the project folder (`__N` = Nth photo of the same product). Each one has its background replaced with an even #f4f2ee backdrop and a soft shadow, and is centred on a 1200px square. Printed labels on the Italian reversible photos are removed, and so is the NOAH maker's stamp on the formal belts (copied leather or inpainting).

Left out (belts): blurry or cluttered shots on blue tarp, shots with a hand or person, a framed collage, a belt with a cK logo, green-backdrop shots with text over the belts, and close-ups that couldn't be cut out cleanly. Left out (leather goods): a handbag with a designer logo plate, a laptop bag held by a hand, a cluttered wallet shot, two shots that couldn't be cut out cleanly, clutch fronts with a branded clasp and NOAH text, and a wallet with a NOAH card inside. Left out (other categories): casual socks with a brand name, the printed "Bag" tote, the ID holder with text, the woven label with brand text, and the 225px trims image. Fabrics are cropped and kept as close-ups; the Giza fabric is cropped above its printed selvedge. Brand names (Crocodile, Samsonite, NOAH) were removed from the bags and wallets used. On 2026-12-27 the five bags whose originals carried Samsonite or Crocodile (Leather Backpack, Leather Backpacks, Leather Messenger Bags, Black and Grey Leather Laptop Bags) were hidden; see `hidden` in scripts/catalog.config.mjs. Never used anywhere: a handwritten accounts page, a supplier invoice and a gym equipment quotation found in `photos/randoms`.

## Placeholders and gaps

- Enquiry form recipient: bthglobalindia@gmail.com (client, 2026-12-27). Config file ready in `deploy/enquiry-config.php`. `public/enquiry.php` reads `enquiry-config.php` from the folder above public_html on Hostinger . The `from` mailbox is an existing mailbox on the domain chosen by the client (2026-12-27); the filled-in file is kept in the project files at `website/deploy/enquiry-config.php`, not in this public repo. On the GitHub staging site the form shows a "preview can't send" message instead of posting.

- Phone, WhatsApp, email, address, social links: not supplied. The site uses the enquiry form only; the mobile bar shows "Send an enquiry" until numbers are confirmed.
- Ceramics and paints: one cover photo each, no products ("Range on request").
- No specs (composition, GSM, sizes, MOQ) for any product.
- "CM Furnishing / CM Knitted / CM Woven" (corporate gifting): meaning of "CM" unknown, names kept as in the files.
- `trims & labels/images.jpg` left out: 225px with a generic file name.
- All client photos are 540px wide; fabric zoom is limited by that.

## Name fixes from file names

goza → Giza, pollycotton → Polycotton, strips/stipes → Stripes, casual sicks → Casual Socks, bottus → Buttons, money → Wallet, pu → PU, Dry-Fit- Polycot → Dry-Fit Polycot. "prints (2)" is a second photo of Shirts / Prints; the two Dry Fit T-shirt files are one product with two photos.

## SEO copy (draft, 2026-12-27)

Longer category text, one line per product range and the common questions on the contact page live in `lib/copy.ts`. They use only general product facts and what the client confirmed (manufacture, export and trade; buyers around the world; enquiries by form). Replace with confirmed details (materials, sizes, minimum order, packing) when the client supplies them.

## Sharpened photos (2026-12-28)

108 client photos had little real detail (often 240 to 540 px of detail stretched larger). No sharper originals exist, so each was enlarged with Real-ESRGAN (x4plus), then colour-matched to the original and given back the original #f4f2ee backdrop. Results live in the project folder at `hd/<same path>.jpg`; `scripts/build-images.mjs` uses them when present. Two results were rejected and keep the original: the Paints cover and CM Furnishing (texture came out wrong). Still worth replacing with better photos: Micro Modal fabric (original is very low quality), the white Cotton shirt (cuff cut off in the original) and the braided stretch belts (buckles cut off). Tools: `/mnt/project-files/website/tools/` (project files).

## 2026-12-30 Ceramics range

- Source: the supplier's bath-ware catalogue the client sent as the Ceramics content. 367 product photos in 14 ranges.
- By the client's choice, the maker's logo was removed from the photos and the maker is not named on the site.
- Backgrounds replaced with the site backdrop. Plastic seat covers left out. No item codes or sizes shown.
- Ceramics page and range copy (lib/copy.ts) is draft and general only.


## Stock product photos (2026-12-30)

At the client's request ("only change/upgrade the images"), the product photos on Apparel, Fabrics and the promotional products in Corporate gifting, plus the covers of Apparel, Fabrics, Corporate gifting and Paints, are free Pexels stock (https://www.pexels.com/license/), square-cropped into the project folder at `stock-products/<category>/<range>/<Name>__1.jpg`. They are illustrations, not photos of BTH Global's own goods; replace with real product photos when available. No faces (client rule). The client's original photos are untouched in `refined/`.

| Product | Source (https://www.pexels.com/photo/<id>/) |
| --- | --- |
| apparel/gym-wear/Gym T-shirt | Pexels 5746084 |
| apparel/gym-wear/Gym Tank Top | Pexels 17706045 |
| apparel/gym-wear/Poly Cotton Based Underwear | Pexels 8874887 |
| apparel/loungewear/Lounge Long Bottom | Pexels 31961165 |
| apparel/loungewear/Lounge Shorts | Pexels 30710089 |
| apparel/loungewear/Lounge T-shirt | Pexels 13535492 |
| apparel/mens-innerwear/Boxer | Pexels 20203365 |
| apparel/mens-innerwear/Brief | Pexels 6590854 |
| apparel/mens-innerwear/Cotton Boxers | Pexels 5301653 |
| apparel/mens-innerwear/Trunks | Pexels 8874933 |
| apparel/mens-innerwear/Vest | Pexels 15072826 |
| apparel/shirts/Cotton | Pexels 28576622 |
| apparel/shirts/Cotton Satin | Pexels 4153098 |
| apparel/shirts/Giza | Pexels 31155535 |
| apparel/shirts/Linen | Pexels 17281873 |
| apparel/shirts/Polycotton | Pexels 9558723 |
| apparel/shirts/Prints | Pexels 35646638 |
| apparel/shirts/Stripes | Pexels 38547176 |
| apparel/shirts/Viscose | Pexels 19895949 |
| apparel/socks/Formal Socks | Pexels 19882187 |
| apparel/socks/Performance Socks | Pexels 7238949 |
| apparel/t-shirts/Cotton Satin | Pexels 6046205 |
| apparel/t-shirts/Crew Neck | Pexels 12025472 |
| apparel/t-shirts/Dry Fit | Pexels 37704849 |
| apparel/t-shirts/Henley | Pexels 14254077 |
| apparel/t-shirts/Hoodie | Pexels 9594669 |
| apparel/t-shirts/Oversized | Pexels 18257675 |
| apparel/t-shirts/Prints | Pexels 36843247 |
| apparel/t-shirts/Tank Tops | Pexels 9594418 |
| apparel/womens-innerwear/Bikini | Pexels 7479438 |
| apparel/womens-innerwear/High Cut | Pexels 11010392 |
| apparel/womens-innerwear/Hipster | Pexels 11010391 |
| apparel/womens-innerwear/Tank Tops | Pexels 9788969 |
| corporate-gifting/promotional/Promotional Belt | Pexels 6654753 |
| corporate-gifting/promotional/Promotional Cardholder | Pexels 32954513 |
| corporate-gifting/promotional/Promotional Folder | Pexels 28086428 |
| corporate-gifting/promotional/Promotional Keychain | Pexels 109361 |
| corporate-gifting/promotional/Promotional Wallet | Pexels 4452509 |
| corporate-gifting/promotional/Promotional Watch Case | Pexels 31642726 |
| covers/apparel | Pexels 8346218 |
| covers/corporate-gifting | Pexels 13583359 |
| covers/fabrics | Pexels 18359545 |
| covers/paints | Pexels 13606561 |
| fabrics/knitted/Cotton Spandex | Pexels 20814217 |
| fabrics/knitted/Dry-Fit Polycot | Pexels 10221742 |
| fabrics/knitted/Micro Modal | Pexels 8465945 |
| fabrics/knitted/Polyester Curtain Upholstery | Pexels 36346049 |
| fabrics/knitted/Single Jersey Cotton | Pexels 36656908 |
| fabrics/knitted/Tencel Spandex | Pexels 7676662 |
| fabrics/woven/Canvas Prints | Pexels 5506209 |
| fabrics/woven/Checks | Pexels 8053590 |
| fabrics/woven/Cotton | Pexels 36293914 |
| fabrics/woven/Cotton Fabric | Pexels 35009244 |
| fabrics/woven/Cotton Linen | Pexels 6461401 |
| fabrics/woven/Cotton Satin | Pexels 16065663 |
| fabrics/woven/Digital Prints | Pexels 4239915 |
| fabrics/woven/Giza | Pexels 35150391 |
| fabrics/woven/Linen | Pexels 7533979 |
| fabrics/woven/Polycotton | Pexels 41309970 |
| fabrics/woven/Prints | Pexels 20531147 |
| fabrics/woven/Stripes | Pexels 36299863 |
| fabrics/woven/Viscose | Pexels 7232404 |
| fabrics/woven/Woven Elastics | Pexels 12585205 |
