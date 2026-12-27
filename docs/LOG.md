# Content log

## Stock images and video

All from Pexels. Pexels licence: free for commercial use, no attribution required (https://www.pexels.com/license/). None are shown as BTH Global products.

| Used for | File | Source |
|---|---|---|
| Home hero montage (`public/media/hero-montage-*.mp4`, `hero-poster-*`), 15 cuts, 33.6s loop, graded | Pexels videos 5419081 (yarn), 13923463 (loom), 5514239 (knit fabric), 4162842 (sewing), 8580881 (garment rack), 6764156 (denim), 14888408 (leather cutting), 5759073 (leather stitching), 5758667 (belt making), 8735228 (gift boxes), 12171874 (pottery), 9736771 (glazing), 9177401 (paint pour), 8251885 (paint mixing). Pages: https://www.pexels.com/video/<id>/ |
| About page images | `public/media/about-fabric-rolls-*`, `about-leather-rolls-*`, `about-fabric-workshop-*` | Pexels photos 9824794, 4452516, 4614202 (https://www.pexels.com/photo/<id>/) |
| Home "About" image | `public/media/about-textile-rolls-*` | https://www.pexels.com/photo/rolled-textile-lot-in-shallow-photo-236748/ |

Downloaded but not used yet: `D:\bth global\stock` (weaving clips, photos) and `D:\bth global\stock\montage` (48 candidate clips).

## DRAFT copy awaiting approval

Home
- Hero headline: "Manufacturers and exporters of apparel, fabrics and leather goods"
- Hero line: "Also belts, corporate gifts, trims and labels, ceramics and paints, for buyers around the world."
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

## Placeholders and gaps

- Enquiry form recipient: bthglobalindia@gmail.com (client, 2026-12-27). Config file ready in `deploy/enquiry-config.php`. `public/enquiry.php` reads `enquiry-config.php` from the folder above public_html on Hostinger (`<?php return ['to' => '...', 'from' => 'website@bthglobalindia.com'];`). The `from` mailbox must exist on the domain. On the GitHub staging site the form shows a "preview can't send" message instead of posting.

- Phone, WhatsApp, email, address, social links: not supplied. The site uses the enquiry form only; the mobile bar shows "Send an enquiry" until numbers are confirmed.
- Ceramics and paints: one cover photo each, no products ("Range on request").
- No specs (composition, GSM, sizes, MOQ) for any product.
- "CM Furnishing / CM Knitted / CM Woven" (corporate gifting): meaning of "CM" unknown, names kept as in the files.
- `trims & labels/images.jpg` left out: 225px with a generic file name.
- All client photos are 540px wide; fabric zoom is limited by that.

## Name fixes from file names

goza → Giza, pollycotton → Polycotton, strips/stipes → Stripes, casual sicks → Casual Socks, bottus → Buttons, money → Wallet, pu → PU, Dry-Fit- Polycot → Dry-Fit Polycot. "prints (2)" is a second photo of Shirts / Prints; the two Dry Fit T-shirt files are one product with two photos.
