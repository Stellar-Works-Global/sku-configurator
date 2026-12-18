# Stellar Works SKU Configurator

Internal tool for building and checking Stellar Works product SKUs.

The live site is open (no password). It is kept out of search results with a `noindex` tag.
The configurator needs a browser that runs JavaScript, so every build also writes the same data for
readers that can't run it (AI assistants, Claude in Excel, other tools), all linked from `index.html`
in plain HTML:

- `sku-codes.html`: every table as plain HTML with no JavaScript, how a SKU is built, worked examples
- `sku-data.json`: products, materials, woods, retired materials, plus a `rules` object
- `products.csv`, `materials.csv`, `material-sets.csv`, `woods.csv`, `retired.csv`
- `sku-reference.md`, `sku-materials.md`, `sku-products-*.md`: plain-text reference, each page under
  about 28,000 characters so a page reader returns it whole
- `llms.txt`: an index of all of the above

## Updating the site

1. Update the app file (`SKU Configurator.html`). It is assembled from `src/` with the brand
   fonts and logos:

   ```bash
   python3 assemble.py src/template.html src/data.js src/brand-style.html "../SKU Configurator.html" gate-assets.html
   ```

2. Build the site. This writes `index.html` and, from `src/data.js` through `gen-reference.js`,
   every file listed above, so they never drift from the configurator:

   ```bash
   node build.mjs --open "../SKU Configurator.html" index.html
   ```

3. Commit and push `index.html`, `llms.txt`, `sku-codes.html`, `sku-data.json`, the CSVs and every
   `sku-*.md` (remove any `sku-products-*.md` the generator no longer writes); GitHub Pages redeploys
   in about a minute.

To put a password back, build with `SITE_PASSWORD='the-password' node build.mjs "../SKU Configurator.html" index.html`
instead. That encrypts the whole page and needs `gate-assets.html` next to `build.mjs`.

## Brand

Styled to the Stellar Works Brand Guidelines: Washi White / Suiseki Grey with Matcha Green as a
highlight, Moulin Medium (all caps, +20 tracking) for titles, Moulin Bold for subtitles, Caslon Doric
for body copy, and the secondary logo in the header.
Fonts are Commercial Type web fonts used under Stellar Works' web license.
