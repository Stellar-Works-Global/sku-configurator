# Stellar Works SKU Configurator

Internal tool for building and checking Stellar Works product SKUs.

The live site is open (no password). It is kept out of search results with a `noindex` tag.
The configurator needs a browser that runs JavaScript, so a plain-text SKU reference gives the
same products, woods, materials and SKU rules for AI assistants and other tools: `sku-reference.md`
(rules, special cases, woods, material sets) links to `sku-materials.md` and `sku-products-*.md`.
Each page stays under about 28,000 characters so a page reader returns it whole. `llms.txt` lists them all.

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

3. Regenerate the plain-text SKU reference pages and `llms.txt` (for AI assistants and other tools
   that can't run the page's JavaScript; the page links to them):

   ```bash
   node gen-reference.js src/template.html src/data.js . "<Master SKU List saved date>"
   ```

4. Commit and push `index.html`, `llms.txt` and every `sku-*.md` (remove any `sku-products-*.md` the generator no
   longer writes); GitHub Pages redeploys in about a minute.

To put a password back, build with `SITE_PASSWORD='the-password' node build.mjs "../SKU Configurator.html" index.html`
instead. That encrypts the whole page and needs `gate-assets.html` next to `build.mjs`.

## Brand

Styled to the Stellar Works Brand Guidelines: Washi White / Suiseki Grey with Matcha Green as a
highlight, Moulin Medium (all caps, +20 tracking) for titles, Moulin Bold for subtitles, Caslon Doric
for body copy, and the secondary logo in the header.
Fonts are Commercial Type web fonts used under Stellar Works' web license.
