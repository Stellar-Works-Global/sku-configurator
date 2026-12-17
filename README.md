# Stellar Works SKU Configurator

Internal tool for building and checking Stellar Works product SKUs.

The live site is open (no password), so people and Claude can use it directly. It is kept
out of search results with a `noindex` tag. The product, material and wood data is in
`index.html` as plain JSON (`PRODUCT_ROWS`, `MATERIAL_ROWS`, `WOOD_ROWS`, `RETIRED_ROWS`).

## Updating the site

1. Update the app file (`SKU Configurator.html`). It is assembled from `src/` with the brand
   fonts and logos:

   ```bash
   python3 assemble.py src/template.html src/data.js src/brand-style.html "../SKU Configurator.html" gate-assets.html
   ```

2. Build the site page:

   ```bash
   node build.mjs --open "../SKU Configurator.html" index.html
   ```

3. Commit and push `index.html`; GitHub Pages redeploys in about a minute.

To put a password back, build with `SITE_PASSWORD='the-password' node build.mjs "../SKU Configurator.html" index.html`
instead. That encrypts the whole page and needs `gate-assets.html` next to `build.mjs`.

## Brand

Styled to the Stellar Works Brand Guidelines: Washi White / Suiseki Grey with Matcha Green as a
highlight, Moulin Medium (all caps, +20 tracking) for titles, Moulin Bold for subtitles, Caslon Doric
for body copy, and the secondary logo in the header.
Fonts are Commercial Type web fonts used under Stellar Works' web license.
