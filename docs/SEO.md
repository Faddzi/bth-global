# SEO plan: bthglobalindia.com

Market: worldwide, English. Goal: organic enquiries through the contact form.
Written 27 December 2026, before launch.

## The data

No Search Console export was supplied. The old WordPress site was removed in November 2026, and the new site isn't live yet, so Search Console holds nothing for these pages. That means three parts of the brief can't be done from data yet:

- striking-distance queries (positions 4 to 15),
- cannibalisation between URLs,
- CTR leaks.

No search volume, difficulty, ranking or crawl figure appears in this document. Run the analysis on the first export, about 4 to 6 weeks after launch.

## 1. Query groups by search intent (targets, not measured data)

| Intent | Example queries | Page that should rank |
|---|---|---|
| Commercial, supplier search | leather belts manufacturer, Italian reversible belt exporter, leather belt supplier India | /products/belts/ |
| Commercial, supplier search | T-shirt manufacturer, innerwear manufacturer and exporter, shirt manufacturer | /products/apparel/ |
| Commercial, supplier search | knitted fabric supplier, woven fabric exporter, cotton spandex fabric, micro modal fabric | /products/fabrics/ |
| Commercial, supplier search | leather wallet manufacturer, leather bags exporter, leather jacket manufacturer | /products/leather-goods/ |
| Commercial, B2B gifting | corporate gifts supplier, promotional products supplier, corporate gift sets | /products/corporate-gifting/ |
| Commercial, garment inputs | garment trims supplier, jeans labels, leather trims, jacron labels | /products/trims-labels/ |
| Commercial, long tail | names of single products, e.g. "black croc embossed leather belt", "cotton satin shirt" | each product page |
| Navigational | BTH Global, BTH Global India | home page |
| Transactional | send an enquiry, request a quote | /contact/ |

Each page targets one group, so no two pages compete for the same query. Product pages target long-tail names only. The category page owns the broad term.

## 2. Cannibalisation and CTR

- **Cannibalisation risk:** low by design. Each category has one page, and every product page links back to it. Two risks to watch:
  - Product pages with the same base name in different categories, such as "Cotton Satin" under T-shirts, Shirts and Woven fabric. Their titles now say which one is which (T-shirt, Shirt, Woven Fabric).
  - The staging copy at faddzi.github.io. It is noindex and blocked in its robots.txt, and every canonical link points to bthglobalindia.com, so it can't compete.
- **CTR:** every title and description is unique (checked across all 181 pages). Titles stay under about 60 characters plus the brand. Each description ends with an enquiry prompt.

## 3. Done on the site (staging, built as production)

- **Titles and descriptions:** a unique title and description on every page, with the product type in each product title (for example "Alaska Italian Reversible Belt").
- **Canonical links:** on every page, always pointing at bthglobalindia.com.
- **Social previews:** Open Graph and Twitter cards on every page, with a 1200×630 preview image per category and per product (public/og/).
- **Structured data:**
  - Organization and WebSite on every page.
  - BreadcrumbList on category and product pages.
  - CollectionPage with an ItemList of products on category pages.
  - Product markup was left out on purpose: Google treats Product markup with no price, offer or review as incomplete.
- **Sitemap and robots:** sitemap.xml lists every page with its images. robots.txt allows everything except the form script and points to the sitemap. The staging copy blocks everything.
- **Site files:** llms.txt (site summary), llms-full.txt (every product), ai.txt, humans.txt, .well-known/security.txt and manifest.webmanifest.
- **Image alt text:** product photos use the full product name. Duplicate alt text on cards was removed.
- **Product pages:** one descriptive sentence was added to each.
- **.htaccess for Hostinger:**
  - HTTPS and www → bare-domain redirects.
  - Trailing-slash redirect.
  - Gzip, cache headers and security headers.
  - The 404 page.
- **Lighthouse (mobile, compressed local server):**
  - Home: performance 91.
  - Belts: performance 94.
  - Product page: performance 94.
  - SEO 100 and accessibility 99 to 100 on all pages tested.

### Added on 27 December 2026 (second pass)

- 301 redirects in .htaccess for common old WordPress addresses (about-us, contact-us, privacy-policy, shop, product and product-category pages mapped to the matching category by keyword), 410 Gone for wp-admin, wp-content, feeds and xmlrpc. Tested on Apache: every page returns 200, no redirect loops. The real old URL list is still needed (action 3).
- Category pages: a 100 to 200 word section about each range, and a one-line description under every range heading.
- Product pages: the range description added to every product.
- Contact page: six common questions with answers, marked up as FAQPage, also listed in llms.txt.

## 4. Priority actions

| Priority | Page / query | Issue | Exact fix | Effort |
|---|---|---|---|---|
| 1 | Whole site | Not live, so nothing can rank | Launch on Hostinger, check that https://bthglobalindia.com/robots.txt allows crawling | S |
| 2 | Whole site | No Search Console or Bing data | Verify the domain in Search Console (DNS TXT record in Cloudflare) and Bing Webmaster Tools. Submit https://bthglobalindia.com/sitemap.xml | S |
| 3 | Whole site | Old WordPress URLs may still be in Google | Pattern redirects are in place. After launch, export the old URLs from Search Console (Pages report, "Not found") and add exact 301s for any that still 404 | S |
| 4 | Home | H1 "Manufacturers & exporters" carries no product keyword | Keep the H1 the client chose. The title and description carry the keywords. If rankings for the home page stay weak, add the product types to the H1 | S |
| 5 | Product pages | Little text per page (thin content) | Add real details per product: material, sizes, colours, finishes, MOQ, packing. Only facts BTH Global confirms | L |
| 6 | Category pages | General copy only | Category text is in place. Replace general wording with confirmed facts (materials, customisation, minimum order, lead times) when the client supplies them | M |
| 7 | Whole site | No business details for trust and local search | Add a company address, phone or WhatsApp and a Google Business Profile once the client is ready to publish them | M |
| 8 | Whole site | No backlinks yet | List the business on trade directories the client already uses (IndiaMART, TradeIndia, Alibaba and similar), linking to the matching category page | M |
| 9 | Ceramics, Paints | No product photos or products | Add real product photos and named products. Stock photos are placeholders for these two pages | M |
| 10 | After 6 weeks | Brief tasks 1 and 2 | Export Search Console data and re-run the striking-distance, cannibalisation and CTR analysis | M |

## 5. Verify before acting

- Old WordPress URLs and whether Google still shows them: needs a Search Console export or a `site:bthglobalindia.com` search.
- Which queries the site appears for, and at what position: needs Search Console after launch.
- Real search demand for each target query, by country: needs a keyword tool. Don't pick keywords on assumption.
- Competitors ranking for "leather belts manufacturer", "knitted fabric supplier" and similar: needs a live SERP check in the target countries.
- That Cloudflare isn't blocking search engine crawlers (Bot Fight Mode, security level): check in the Cloudflare dashboard after launch.
- That the .htaccess redirects work behind Cloudflare without a redirect loop: test http://, http://www. and https://www. once live.
- Core Web Vitals on real visitors: Search Console's Core Web Vitals report fills in only after traffic arrives.
- Structured data: run the live URLs through Google's Rich Results Test and the Schema.org validator.
