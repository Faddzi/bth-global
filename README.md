# BTH Global website

The site for bthglobalindia.com. Built with Next.js (App Router), TypeScript and Tailwind CSS, and exported as static files. Hostinger Single Web Hosting can't run Node.js, so `next build` writes plain HTML, CSS and JS to `out/`.

## Staging

Every push to `main` or `claude/project-thread-q2i9ro` builds the site and publishes it to the `gh-pages` branch, served by GitHub Pages at https://faddzi.github.io/bth-global/ . Staging is marked `noindex` and shows a **DRAFT** tag on copy waiting for approval.

## Products and photos

Products come from the client's photo folders (`D:\bth global`). `scripts/catalog.config.mjs` maps each folder to a category and fixes spelling in file names. To add a product, drop its photo in the right folder and run:

```
SOURCE_DIR="/path/to/bth global" npm run images
```

This writes AVIF and WebP copies to `public/img/` and the catalogue to `content/catalog.json`. Originals are only read.

## Local development

```
npm ci
npm run dev
```

See `docs/LOG.md` for stock image licences, draft copy and placeholders.
