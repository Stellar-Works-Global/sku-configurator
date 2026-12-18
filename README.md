# Stellar Works SKU Configurator

Internal tool for building and checking Stellar Works product SKUs.

The live site is open (no password): https://stellar-works-global.github.io/sku-configurator/
Its HTML pages carry a `noindex` tag to keep them out of search results. The data files (JSON, CSV,
Markdown, `llms.txt`) can't carry that tag. They're linked from `index.html` (marked `nofollow`) and visible
in the public GitHub repository, so search engines may still find them. Nothing in them is sensitive.

The configurator needs a browser that runs JavaScript, so every build also writes the same data for
readers that can't run it (AI assistants, Claude in Excel, other tools). `index.html` links to these in plain
HTML, with the site address written out as text; the reference's sub-pages are linked from `sku-reference.md`:

- `sku-codes.html`: every table as plain HTML with no JavaScript, how a SKU is built, worked examples
- `sku-data.json`: products, materials, woods, retired materials, plus a `rules` object
- `products.csv`, `materials.csv`, `material-sets.csv`, `woods.csv`, `retired.csv`
- `sku-reference.md`, `sku-materials.md`, `sku-products-*.md`: plain-text reference in short pages
- `llms.txt`: an index of all of the above

Page readers such as Claude's return only about 40,000 characters of a file verbatim and summarize the rest,
and those summaries can be wrong. `sku-codes.html` (about 85,000 characters as text) and `sku-data.json`
(about 210,000) are complete but too long for that, so both say at the top which shorter files to read
instead. The generator fails the build if any of those shorter files (`sku-reference.md`, `sku-materials.md`,
`sku-products-*.md`, `woods.csv`, `materials.csv`, `material-sets.csv`, `retired.csv`) grows past 30,000
characters.

The tables and nearly all rule text in these files (which products use which material set, the special cases,
the worked examples, how to check a SKU) are generated from `src/data.js` and the configurator's own SKU engine,
so they change with the data. The few hand-written sentences in `sku-reference.md` (seat-bottom, saddle leather
and paper cord colours, Bund and Atelier stone, QT's fabric) are checked at build time: every SKU and code they
quote must still exist, or the build stops.

## Updating the site

1. Update the app file (`SKU Configurator.html`). It is assembled from `src/` with the brand
   fonts and logos:

   ```bash
   python3 -I assemble.py src/template.html src/data.js src/brand-style.html "../SKU Configurator.html" gate-assets.html
   ```

2. Build the site:

   ```bash
   node build.mjs --open "../SKU Configurator.html" index.html
   ```

   This first writes every data file listed above from `src/data.js` (through `gen-reference.js`), then
   `index.html`. It stops without writing anything if anything in `src/` changed after the app file was
   assembled (`assemble.py` stamps the app with a hash of `src/`), or if any worked example or file check fails.

3. Publish from a clone of the repository (`gh repo clone Stellar-Works-Global/sku-configurator`):
   copy in `index.html`, `llms.txt`, `sku-codes.html`, `sku-data.json`, the five CSVs, every `sku-*.md`,
   `README.md`, `build.mjs`, `gen-reference.js` and `verify-site.py`; delete any `sku-products-*.md` the
   generator no longer writes; then commit and push. GitHub Pages redeploys in about a minute. (`src/`,
   `assemble.py` and the brand files stay in this OneDrive folder.)

4. Check the deploy:

   ```bash
   python3 -I verify-site.py https://stellar-works-global.github.io/sku-configurator <Master SKU List sheet as TSV>
   ```

   It curls `sku-codes.html`, the JSON and the CSVs (with a new cache-busting query each run), confirms
   the codes and worked examples are in the raw HTML and the plain links are on `index.html`, and rebuilds
   every SKU from the JSON alone and from the CSVs alone against the Master SKU List.

To put a password back, delete the data files above from this folder and from the repository first
(`build.mjs` refuses to build a password page while they are next to it, since they would expose the data),
then build with `SITE_PASSWORD='the-password' node build.mjs "../SKU Configurator.html" index.html`.
That encrypts the whole page and needs `gate-assets.html` next to `build.mjs`.

## Brand

Styled to the Stellar Works Brand Guidelines: Washi White / Suiseki Grey with Matcha Green as a
highlight, Moulin Medium (all caps, +20 tracking) for titles, Moulin Bold for subtitles, Caslon Doric
for body copy, and the secondary logo in the header.
Fonts are Commercial Type web fonts used under Stellar Works' web license.
