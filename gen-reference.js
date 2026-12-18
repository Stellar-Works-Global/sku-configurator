// Writes the text versions of the SKU data from the same data and rules the configurator uses, so tools
// that can't run JavaScript (other Claude sessions, Claude in Excel) can build or check any SKU:
//   sku-reference.md + sku-materials.md + sku-products-N.md  plain-text reference, each page short enough to read whole
//   sku-codes.html                                           the same tables as HTML with no JavaScript, plus worked examples
//   sku-data.json                                            all tables plus a "rules" object
//   products.csv, materials.csv, woods.csv, retired.csv, material-sets.csv
//   llms.txt                                                 index of the above
// build.mjs --open runs this before writing index.html, so every deploy regenerates them.
//
// Usage: node gen-reference.js src/template.html src/data.js <out-dir> ["<workbook saved date>"]
//   (the date defaults to the one in the template's DATA_LABEL)
const fs = require("fs");
const path = require("path");

const [, , templatePath, dataPath, outDir, savedArg] = process.argv;
if (!templatePath || !dataPath || !outDir) {
  console.error('Usage: node gen-reference.js src/template.html src/data.js <out-dir> ["<workbook saved date>"]');
  process.exit(1);
}
const SITE = "https://stellar-works-global.github.io/sku-configurator/";

// Load the configurator's own engine and data
const t = fs.readFileSync(templatePath, "utf8");
const savedDate = savedArg || (t.match(/const DATA_LABEL = "[^"]*?saved ([^"]+)"/) || [])[1];
if (!savedDate) { console.error("No saved date given and none found in the template's DATA_LABEL"); process.exit(1); }
const engine = t.slice(t.indexOf("// ===== ENGINE START"), t.indexOf("// ===== ENGINE END"));
const cleanNoteSrc = t.match(/const cleanNote = .*;\n/)[0];
const env = {};
new Function("env", fs.readFileSync(dataPath, "utf8") + engine + cleanNoteSrc + `
  loadData(PRODUCT_ROWS, MATERIAL_ROWS, WOOD_ROWS, SPEC_ROWS);
  Object.assign(env, {PRODUCTS, MATERIALS, WOODS, RETIRED_ROWS, MATERIAL_ROWS, WOOD_ROWS, getConfig, fullSku, skuIndex, cleanNote, up, suffixOf});
`)(env);
const {PRODUCTS, MATERIALS, WOODS, RETIRED_ROWS, MATERIAL_ROWS, WOOD_ROWS, getConfig, fullSku, skuIndex, cleanNote, up, suffixOf} = env;

// Material sets: every product with the same material rule offers the same materials
const SET_NAMES = {
  ALL: ["UPH", "Standard upholstery: every Fabric- and Leather-type material without a collection restriction (not saddle leather or paper cord), plus COM (CO)"],
  FABRIC: ["FAB", "Fabric-type materials only (no collection-only ones), plus COM (CO)"],
  LEATHER: ["LEA", "Leather-type materials only (not saddle leather, no collection-only ones), plus COM (CO)"],
  S: ["STONE", "Standard stone (marbles; not travertine, not collection-only stone)"],
  TRAVERTINE: ["TRAV", "Travertine only"],
  "SADDLE LEATHER": ["SADDLE", "Saddle leather only"],
  "PAPER CORD": ["CORD", "Paper cord only"],
};
const collName = k => (MATERIALS.find(m => m.collection_only && up(m.collection_only) === k) || {}).collection_only || (PRODUCTS.find(p => up(p.collection) === k) || {}).collection || k;
function setFor(kind) {
  if (SET_NAMES[kind]) return SET_NAMES[kind];
  if (kind.startsWith("A:")) return ["UPH+" + kind.slice(2), `Standard upholstery (UPH) plus the ${collName(kind.slice(2))}-only materials`];
  if (kind.startsWith("S:")) return ["STONE-" + kind.slice(2), `${collName(kind.slice(2))}-only stone`];
  return [kind.replace(/\s+/g, "-"), `Materials whose name or type matches "${kind}"`];
}
const sets = new Map(); // id -> {desc, codes}
const productRows = PRODUCTS.map(p => {
  const cfg = getConfig(p);
  let setId = "—";
  if (cfg.materials.length) {
    const [id, desc] = setFor(cfg.kind);
    const codes = cfg.materials.map(m => m.code);
    const prev = sets.get(id);
    if (prev && prev.codes.join() !== codes.join()) throw new Error(`Material set ${id} differs between products (${p.base_sku})`);
    sets.set(id, {desc, codes});
    setId = id;
  }
  const stem = cfg.seats.length ? cfg.seats[0].base.slice(0, cfg.seats[0].base.length - cfg.seats[0].code.length) : null;
  const base = cfg.seats.length ? `${stem}{${cfg.seats.map(o => o.code).sort().join("/")}}` : p.base_sku;
  const pattern = base + (cfg.woods.length ? ".{WOOD}" : "") + (cfg.materials.length ? ".{MATERIAL}" : cfg.suffix ? "." + cfg.suffix : "");
  const woods = !cfg.woods.length ? "—" : cfg.woods.length === WOODS.length ? "ALL" : cfg.woods.map(w => w.code).join(", ");
  const count = Math.max(1, cfg.seats.length) * Math.max(1, cfg.woods.length) * Math.max(1, cfg.materials.length);
  const notes = [cleanNote(p.note), cfg.fixed ? `Finish: ${cfg.fixed} (standard, not coded in the SKU)` : ""].filter(Boolean).join(" ");
  return {p, cfg, pattern, woods, setId, count, notes};
});
const setMembership = new Map();
for (const [id, {codes}] of sets) for (const c of codes) setMembership.set(c, [...(setMembership.get(c) || []), id]);
const total = skuIndex().size;

// Worked examples taken from the engine, so they are always right
const pick = (sku, wood, mat, seat) => {
  const p = PRODUCTS.find(x => x.base_sku === sku);
  if (!p) throw new Error(`Example: no product ${sku}`);
  const cfg = getConfig(p);
  const s = seat ? cfg.seats.find(o => o.code === seat) : null;
  const w = wood ? cfg.woods.find(x => x.code === wood) : null;
  const m = mat ? cfg.materials.find(x => x.code === mat) : null;
  if ((cfg.seats.length && !s) || (cfg.woods.length && !w) || (cfg.materials.length && !m)) throw new Error(`Example ${sku} ${[seat, wood, mat].filter(Boolean).join(" ")}: not a valid combination`);
  const parts = [p.name, s && `seat bottom ${s.name} (${s.code})`, w && w.name, m && `${s ? "seat cushion " : ""}${m.name} (${m.code})`].filter(Boolean).join(", ");
  return `- ${parts} → \`${fullSku(p, s, w, m)}\``;
};
const examples = [
  pick("BR-S111", "WN", "AF5083"), pick("AR-S110", null, "CL3010"), pick("AD-T410-WD", "OD", null),
  pick("JN-S210-CV", "WN", "CF7054", "CV3"), pick("FE-S310-LE", "OBL", "SD4001"), pick("FE-S620-PC", "WN", "PR002"),
  pick("VA-CA110", "WS", null), pick("VA-S111", null, null), pick("BU-T110-500", null, "BM.001"),
  pick("AT-T110-450", null, "TR001"), pick("AR-T210", "WN", "AM1005"), pick("BR-S111", "WN", "CO"),
  pick("QT-S121", "WS", "CF7029"), pick("DS-S400-A1", null, null),
];

const esc = v => String(v ?? "").replace(/\|/g, "\\|");
const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map(r => `| ${r.map(esc).join(" | ")} |`)].join("\n");

function ungradedNote() {
  // Fabrics/leathers that the Master SKU List carries without a grade yet (e.g. placeholders for upcoming fabrics)
  const u = MATERIALS.filter(m => !m.grade && !m.collection_only && (m.type === "Fabric" || m.type === "Leather"));
  if (!u.length) return "";
  return `- **Materials without a grade yet**: ${u.length} ${u.length === 1 ? "material is" : "materials are"} in the Master SKU List with no grade or
  price grade (${u[0].code}${u.length > 1 ? "–" + u[u.length - 1].code : ""}, "${u[0].name}"${u.length > 1 ? `–"${u[u.length - 1].name}"` : ""}). They have valid SKUs like any other
  material in their sets, but no price grade yet.
`;
}
function dottedNote() {
  // Codes such as Bund's BM.001 contain a dot, so splitting a SKU on "." would cut them in two
  const d = MATERIALS.filter(m => m.code.includes(".")).map(m => m.code);
  return d.length ? `Some material codes contain a dot themselves (${d.join(", ")}): treat each as one code, so \`BU-T110-500.BM.001\` is
base \`BU-T110-500\` plus material \`BM.001\`, not a material "BM" with a \`.001\` ending.
` : "";
}
function dupNames() {
  const by = new Map();
  for (const m of MATERIALS) by.set(m.name, [...(by.get(m.name) || []), m.code]);
  return [...by].filter(([, c]) => c.length > 1).map(([n, c]) => `${n} (${c.join(" or ")})`).join("; ");
}
function valetFinish() {
  const f = [...new Set(PRODUCTS.filter(p => getConfig(p).fixed).map(p => getConfig(p).fixed))];
  return f.join(", ") || "saddle leather";
}
// Product lists like "Freja: Bench Leather, Stool Leather; Wohlert: Triangle Chair"
function groupNames(ps) {
  const by = new Map();
  for (const p of ps) {
    const short = p.name.startsWith(p.collection + " ") ? p.name.slice(p.collection.length + 1) : p.name;
    by.set(p.collection, [...(by.get(p.collection) || []), short]);
  }
  return [...by].map(([c, n]) => `${c}: ${n.join(", ")}`).join("; ");
}
// Which material sets a template type uses, naming the products when there are only one or two
function setUsage(type) {
  const by = new Map();
  for (const r of productRows.filter(r => r.p.type === type && r.setId !== "—")) by.set(r.setId, [...(by.get(r.setId) || []), r.p]);
  return [...by].sort((a, b) => b[1].length - a[1].length)
    .map(([id, ps]) => `${id} on ${ps.length} ${ps.length === 1 ? "product" : "products"}${ps.length <= 2 ? ` (${ps.map(p => p.name).join(", ")})` : ""}`).join(", ");
}
const seatRows = productRows.filter(r => r.cfg.seats.length);
const seatCollections = [...new Set(seatRows.map(r => r.p.collection))].join(" and ");
const dottedCodes = MATERIALS.filter(m => m.code.includes(".")).map(m => m.code);
const placeholderMaterials = MATERIALS.filter(m => !m.grade && !m.collection_only && (m.type === "Fabric" || m.type === "Leather"));
function onRequestNote() {
  // Price list notes never add options. Journey's notes are about the seat back and bottom, not the cushion segment.
  let journey = "";
  const r = seatRows.find(x => /pricing upon request/i.test(cleanNote(x.p.note)) && x.cfg.materials.some(m => m.type === "Leather"));
  if (r) {
    const leather = r.cfg.materials.find(m => m.type === "Leather");
    const sku = fullSku(r.p, r.cfg.seats[0], r.cfg.woods[0] || null, leather);
    if (!skuIndex().has(up(sku))) throw new Error(`On-request example ${sku} is not a valid SKU`);
    journey = ` ${seatCollections}'s notes (such as "${cleanNote(r.p.note)}") are about the seat back and bottom, not the cushion: the last segment still takes any code in the product's material set, leather or fabric, so ${sku} is valid.`;
  }
  return `A product's allowed woods and material set list every option that has a SKU; a price list note never adds one. A note such as "Oak pricing upon request" names an option that is quoted on request and has no SKU.${journey}`;
}
function blankGradeNote() {
  // Which materials have no grade: never graded by nature (COM, saddle leather...) vs. not graded yet (placeholders)
  const by = new Map();
  for (const m of MATERIALS.filter(m => !m.grade && !placeholderMaterials.includes(m))) {
    const inSets = setMembership.get(m.code) || [];
    const label = getSeatCollections(m) ? `${[...new Set(PRODUCTS.filter(p => getConfig(p).seats.some(o => o.code === m.code)).map(p => p.collection))].join(", ")} seat bottoms`
      : m.type === "Upholstery" ? "COM"
      : inSets.length === 1 ? sets.get(inSets[0]).desc.replace(/ only$/i, "").toLowerCase() : m.type.toLowerCase();
    by.set(label, [...(by.get(label) || []), m.code]);
  }
  const never = [...by].map(([l, c]) => `${l} (${c.sort().join(", ")})`).join("; ");
  const u = placeholderMaterials;
  const yet = u.length ? `${u.length} ${u.length === 1 ? "material has" : "materials have"} no grade yet (${u[0].code}${u.length > 1 ? " to " + u[u.length - 1].code : ""}, "${u[0].name}"${u.length > 1 ? ` to "${u[u.length - 1].name}"` : ""}): they are in the Master SKU List without a grade or price grade yet, and still have valid SKUs` : "";
  return {never, yet};
}

function getSeatCollections(m) {
  // Seat-bottom codes (Journey CV/LE) are not in a material set; say where they are used
  const users = PRODUCTS.filter(p => getConfig(p).seats.some(o => o.code === m.code));
  return users.length ? `${[...new Set(users.map(p => p.collection))].join(", ")} seat bottom only (not a material code)` : "";
}

const materialsPage = `# Stellar Works SKU reference: materials

Part of the Stellar Works SKU reference (${SITE}sku-reference.md), which explains how SKUs are built.
Material sets and their codes are on that main page; which set each product uses is in the Material set column of the Products pages. The "In sets" column here says which sets each code is in.

## Materials

Grade is the material's grade (A+, A, B, C, PU = PU leather); Price grade is the grade used for pricing.

${table(["Code", "Name", "Type", "Grade", "Price grade", "Only for", "In sets"], MATERIALS.map(m => [m.code, m.name, m.type === "Upholstery" ? "COM" : m.type, m.grade || "—", m.price_grade || "—", m.collection_only || "", (setMembership.get(m.code) || []).join(", ") || (getSeatCollections(m) || "—")]))}

## Retired materials

These codes are no longer offered; a SKU using one is not valid.

${table(["Code", "Name", "Type", "Date retired", "Reason"], RETIRED_ROWS.map(r => [r["Material Code"], r["Material Name"], r.Type, r["Date Retired"] || "not given", r.Reason || "not given"]))}
`;
const DATA_FILES = [
  ["sku-codes.html", "every table as plain HTML (no JavaScript), how a SKU is built, and worked examples"],
  ["sku-data.json", "products, materials, woods and retired materials plus a rules object explaining how a SKU is assembled"],
  ["products.csv", "one row per product: base SKU, SKU pattern, allowed woods, material set, seat-bottom options, valid SKU count"],
  ["materials.csv", "one row per material: code, name, type, grade, price grade, collection restriction, material sets"],
  ["material-sets.csv", "one row per material set and code, with the material name"],
  ["woods.csv", "wood codes and names"],
  ["retired.csv", "retired material codes"],
];

// Products are split over pages at collection boundaries so each page stays well under the ~40,000 characters a
// page reader returns verbatim
const PRODUCT_HEAD = ["Collection", "Product", "Base SKU", "Pattern", "Woods", "Material set", "Valid SKUs", "Price list note"];
const productLine = r => [r.p.collection, r.p.name, r.p.base_sku, "`" + r.pattern + "`", r.woods, r.setId, r.count.toLocaleString("en-US"), r.notes];
const MAX_PAGE = 28000;
const productChunks = [];
for (const coll of [...new Set(productRows.map(r => r.p.collection))]) {
  const rows = productRows.filter(r => r.p.collection === coll);
  const last = productChunks[productChunks.length - 1];
  if (last && table(PRODUCT_HEAD, [...last, ...rows].map(productLine)).length < MAX_PAGE - 2500) last.push(...rows);
  else productChunks.push([...rows]);
}
const productPages = productChunks.map((rows, i) => {
  const first = rows[0].p.collection, lastC = rows[rows.length - 1].p.collection;
  const file = `sku-products-${i + 1}.md`, title = `Products ${i + 1} of ${productChunks.length}: ${first} to ${lastC}`;
  const text = `# Stellar Works SKU reference: ${title}

Part of the Stellar Works SKU reference (${SITE}sku-reference.md), which explains how SKUs are built, the special cases,
the wood codes and the codes in each material set. Collections are in alphabetical order; this page has ${first} to ${lastC}.

Woods: "ALL" = every wood code, "—" = no wood segment. Material set: the codes in each set are listed in the Material sets
table on the main page; "—" = no material segment.
Valid SKUs = the number of combinations the Pattern allows (seat-bottom options × woods × materials).

${table(PRODUCT_HEAD, rows.map(productLine))}
`;
  return {file, title, text, desc: `${rows.length} products, collections ${first} to ${lastC}: base SKU, SKU pattern, allowed woods, material set, number of valid SKUs, price list note`};
});
const pages = [
  {file: "sku-materials.md", title: "Materials", text: materialsPage, desc: `all ${MATERIALS.length} materials with code, name, type, grade, price grade, collection restriction and material sets; plus retired materials`},
  ...productPages,
];
const main = `# Stellar Works SKU reference

Plain-text reference for building and checking Stellar Works product SKUs, written so a person or an AI assistant
can work out any SKU without running the interactive configurator at ${SITE}.
This page has the rules and the material sets; the product and material tables are on the linked pages listed under
"Reference pages" at the end (each page is short enough to read in one go).

- Source: Master SKU List.xlsx (saved ${savedDate}). The configurator and these pages are generated from it; together
  they match every SKU on its "Master SKU List" tab.
- ${PRODUCTS.length} products, ${MATERIALS.length} materials, ${WOODS.length} wood finishes, ${total.toLocaleString("en-US")} valid SKUs.

## How to build a SKU

A SKU is up to three segments joined by "." : \`BASE[.WOOD][.MATERIAL]\`. Look the product up in the Products pages
(see "Reference pages") and follow its Pattern:

1. **BASE** is the product's base SKU. For Journey only (Pattern shows \`{CV1/CV2/CV3}\` or \`{LE1/LE2/LE3}\`), the
   seat-bottom choice replaces the last part of the base SKU: \`JN-S210-CV\` becomes \`JN-S210-CV3\` for Canvas Charcoal.
2. **WOOD**: when the product's Woods column is not "—", a wood segment is required. Use a wood code from the Wood
   finishes table; "ALL" means all ${WOODS.length} codes, otherwise only the codes listed. When it is "—", there is no wood segment.
3. **MATERIAL**: when the product's Material set is not "—", a material segment is required. Use a code listed for that
   set in the Material sets table. When it is "—", there is no material segment.
4. If the Pattern ends in \`.001\` instead, the SKU ends in \`.001\` (products with no material choice: wood-only pieces,
   fixed-finish pieces, and a few with neither wood nor material).

Nothing else is ever added. Codes are upper case. Any combination not allowed by the tables is not a valid SKU.

${onRequestNote()}

Some names belong to more than one code: ${dupNames()}. Always take the code from the product's Material set (or, for a
Journey seat bottom, from its Pattern).

Examples:
${examples.join("\n")}

## How to check (decode) a SKU

@@HOW_TO_CHECK@@
Material sets with similar names are different sets: use the product's own set exactly (UPH and UPH+QT are not the same).

## Special cases

- **COM** (customer's own material): material code \`CO\`. The SKU stays \`.CO\` until the factory makes the material;
  keep the customer's fabric name or reference separately.
- **Journey**: the seat bottom (canvas CV1–3 or saddle leather LE1–3) replaces the end of the base SKU, and the last
  segment is the seat cushion, chosen from the Material set like any upholstery. The price list notes ("Seat back and
  bottom in canvas only" / "in saddle leather only") describe the seat back and bottom, not the cushion.
@@VALET@@
- **Freja leather / woven leather and Wohlert Triangle**: saddle leather colour is the last segment (SD4001 black,
  SD4002 nude, SD4003 brown). **Freja paper cord and Wohlert Church Chair**: paper cord colour is the last segment
  (PR001 natural, PR002 black).
- **Stone**: stone tables take a stone code; some also take wood first (see Pattern). Bund side tables use their own
  stone codes (BM.001, VM.001); Atelier side tables are travertine only.
- **Collection-only materials**: a material with a collection in the Materials page's "Only for" column is offered
  only on that collection (for example QT's Swallow Grid, CF7029).
${ungradedNote()}
## Wood finishes

${table(["Code", "Name"], WOODS.map(w => [w.code, w.name]))}

## Material sets

${table(["Set", "What it contains", "Codes"], [...sets].map(([id, {desc, codes}]) => [id, desc, `${codes.length} codes: ${codes.join(", ")}`]))}

## Reference pages

Read the page that holds what you need; each one is complete on its own.

${pages.map(pg => `- [${pg.title}](${SITE}${pg.file}): ${pg.desc}`).join("\n")}

The same data in other formats:
${DATA_FILES.map(([f, d]) => `- [${f}](${SITE}${f}): ${d}`).join("\n")}
`;
const llms = `# Stellar Works SKU Configurator

> Internal Stellar Works tool for building and checking furniture product SKUs (base SKU, wood finish, upholstery/stone/leather code).

The interactive configurator at ${SITE} needs a browser that runs JavaScript. To build or check a SKU from text,
start with the plain-text reference. Its main page has the rules and links to the product and material pages:

- [SKU reference](${SITE}sku-reference.md): how SKUs are built, special cases, wood finishes, material sets, and links to the pages below.
${pages.map(pg => `- [${pg.title}](${SITE}${pg.file}): ${pg.desc}`).join("\n")}

The same data in other formats:
${DATA_FILES.map(([f, d]) => `- [${f}](${SITE}${f}): ${d}`).join("\n")}
`;

const files = [["sku-reference.md", main], ...pages.map(pg => [pg.file, pg.text]), ["llms.txt", llms]];

// ---------- machine-readable files: sku-data.json, CSVs, sku-codes.html ----------
// Everything here is plain ASCII and generated from the engine + data, so it can't drift from the configurator.
const rawMaterial = new Map(MATERIAL_ROWS.map(r => [String(r["Material Code"] || "").trim(), r]));
const rawWood = new Map(WOOD_ROWS.map(r => [String(r.Wood_Code || "").trim(), r]));
const seatFor = m => [...new Set(PRODUCTS.filter(p => getConfig(p).seats.some(o => o.code === m.code)).map(p => p.collection))];

function skuNote(r) {
  const note = cleanNote(r.p.note);
  const m = note.match(/(\w+) pricing upon request/i);
  if (!m) return "";
  const word = m[1].toLowerCase();
  const offered = [...r.cfg.woods.filter(w => w.name.toLowerCase().includes(word)), ...r.cfg.materials.filter(x => x.code !== "CO" && x.type.toLowerCase() === word)];
  if (r.cfg.seats.length) {
    if (!offered.length) throw new Error(`${r.p.base_sku}: seat-bottom note no longer matches the cushion set`);
    const sku = fullSku(r.p, r.cfg.seats[0], r.cfg.woods[0] || null, offered.find(x => x.type));
    if (!skuIndex().has(up(sku))) throw new Error(`sku_note example ${sku} is not valid`);
    return `The price list note is about the seat back and bottom (seat_bottom_options), not the cushion: the last segment takes any code in material_set, including ${word}, e.g. ${sku}.`;
  }
  if (offered.length) throw new Error(`${r.p.base_sku}: note "${note}" says ${word} is on request, but it has SKUs (${offered.map(x => x.code).join(", ")})`);
  return `${m[1]} is quoted on request and has no SKU; allowed_woods and material_set list every option that has one.`;
}
const productRecords = productRows.map(r => ({
  collection: r.p.collection,
  product: r.p.name,
  base_sku: r.p.base_sku,
  template_type: r.p.type,
  sku_pattern: r.pattern,
  allowed_woods: r.cfg.woods.map(w => w.code),
  material_set: r.setId === "—" ? "" : r.setId,
  seat_bottom_options: r.cfg.seats.map(o => o.code),
  ends_in_001: !!r.cfg.suffix,
  standard_finish_not_in_sku: r.cfg.fixed || "",
  valid_sku_count: r.count,
  stone_has_wood: r.p.stone_has_wood,
  material_filter: r.p.material_filter,
  wood_filter: r.p.wood_filter,
  price_list_note: cleanNote(r.p.note),
  sku_note: skuNote(r),
}));
const materialRecords = MATERIALS.map(m => ({
  code: m.code,
  name: m.name,
  type: m.type,
  upholstery_type_code: String(rawMaterial.get(m.code)?.Upholstery_Type_Code || "").trim(),
  grade: m.grade,
  price_grade: m.price_grade,
  collection_only: m.collection_only,
  material_sets: setMembership.get(m.code) || [],
  seat_bottom_for: seatFor(m),
}));
const woodRecords = WOODS.map(w => ({code: w.code, name: w.name, price_lookup_code: String(rawWood.get(w.code)?.Wood_Price_Look_Up_Code || "").trim()}));
const retiredRecords = RETIRED_ROWS.map(r => ({
  code: r["Material Code"], name: r["Material Name"], type: r.Type || "", upholstery_type_code: r.Upholstery_Type_Code || "",
  grade: r.Grade_True || "", price_grade: r.Grade_Price_Look_Up || "", collection_only: r.Collection_Only || "",
  date_retired: r["Date Retired"] || "", reason: r.Reason || "",
}));

// Worked examples, resolved through the configurator's own rules. The build fails if one can't be resolved.
const WORKED = [
  {request: "SE-C110-H, Onyx Oak", base: "SE-C110-H", wood: "Onyx Oak"},
  {request: "FN-S211, Natural Walnut, Leather B, York 7024", base: "FN-S211", wood: "Natural Walnut", material: "York Creek 7024"},
  {request: "YN-S510, COM/COL", base: "YN-S510", material: "COM"},
  {request: "BU-T110-560, White Marble (Volakas)", base: "BU-T110-560", material: "White Volakas Marble"},
  {request: "TA-S440, Fabric A, Cifrado 0121 (no wood option)", base: "TA-S440", material: "Cifrado 0121"},
];
const workedExamples = WORKED.map(x => {
  const p = PRODUCTS.find(q => q.base_sku === x.base);
  if (!p) throw new Error(`Worked example: no product ${x.base}`);
  const cfg = getConfig(p);
  const one = (list, name, what) => {
    const hits = list.filter(i => i.name === name);
    if (hits.length !== 1) throw new Error(`Worked example ${x.base}: ${hits.length} ${what} named "${name}"`);
    return hits[0];
  };
  const wood = cfg.woods.length ? one(cfg.woods, x.wood, "woods") : null;
  const mat = cfg.materials.length ? one(cfg.materials, x.material, "materials") : null;
  if (!cfg.woods.length && x.wood) throw new Error(`Worked example ${x.base}: product takes no wood`);
  if (!cfg.materials.length && x.material) throw new Error(`Worked example ${x.base}: product takes no material`);
  if (cfg.seats.length) throw new Error(`Worked example ${x.base}: seat-bottom products need a seat option`);
  const sku = fullSku(p, null, wood, mat);
  if (!skuIndex().has(up(sku))) throw new Error(`Worked example ${x.base}: ${sku} is not a valid SKU`);
  const steps = [`base ${p.base_sku} (${p.name}, ${p.type})`];
  steps.push(wood ? `wood ${wood.code} = ${wood.name}` : "no wood segment (this product takes no wood)");
  if (mat) steps.push(`material ${mat.code} = ${mat.name}${mat.type === "Upholstery" ? " (customer's own material)" : `, ${mat.type}${mat.grade ? `, grade ${mat.grade}` : ""}${mat.price_grade && mat.price_grade !== mat.grade ? `, priced at grade ${mat.price_grade}` : ""}`}`);
  else steps.push(cfg.suffix ? `ends in .${cfg.suffix} (no material segment)` : "no material segment");
  return {request: x.request, product: p.name, base_sku: p.base_sku, wood: wood ? wood.code : "", wood_name: wood ? wood.name : "",
    material: mat ? mat.code : "", material_name: mat ? mat.name : "", sku_pattern: productRows.find(r => r.p === p).pattern, full_sku: sku, steps};
});

// ----- rule text, all derived from the data so it stays true when the workbook changes
const plural = (n, word) => `${n} ${n === 1 ? word : word + "s"}`;
const typeExample = type => { const r = productRows.find(q => q.p.type === type && q.cfg.materials.length + q.cfg.woods.length > 0 && !q.cfg.seats.length) || productRows.find(q => q.p.type === type); return r ? `${r.p.base_sku} -> ${r.pattern}` : ""; };
const typeCount = type => PRODUCTS.filter(p => p.type === type).length;
const rowsIn = (type, setId) => productRows.filter(r => r.p.type === type && r.setId === setId);
const fixedRows = productRows.filter(r => r.cfg.fixed);
const seatCodes = [...new Set(seatRows.map(r => `${r.cfg.seats.map(o => o.code).sort().join("/")}`))].join(" or ");
const seatStem = seatRows[0] ? {base: seatRows[0].p.base_sku, to: seatRows[0].cfg.seats[seatRows[0].cfg.seats.length - 1].base} : null;
const woodRule = (() => {
  const special = [...new Set(productRows.filter(r => r.p.type === "WOOD" && r.setId !== "—").map(r => r.setId))]
    .map(id => `${id} (${sets.get(id).desc.toLowerCase()}: ${[...sets.get(id).codes].sort().join(", ")}) on ${groupNames(rowsIn("WOOD", id).map(r => r.p))}`);
  const fixed = fixedRows.filter(r => r.p.type === "WOOD");
  return `BASE.WOOD.001 for wood-only pieces.` +
    (special.length ? ` When the product has a material set, its code is the last segment instead of 001 (BASE.WOOD.MATERIAL): ${special.join("; ")}.` : "") +
    (fixed.length ? ` Pieces with a standard finish that is not in the SKU stay BASE.WOOD.001 and take no material code: ${groupNames(fixed.map(r => r.p))} (${[...new Set(fixed.map(r => r.cfg.fixed))].join(", ")}).` : "");
})();
const stoneRule = (() => {
  const withWood = productRows.filter(r => r.p.type === "STONE" && r.cfg.woods.length);
  const bySet = [...new Set(productRows.filter(r => r.p.type === "STONE").map(r => r.setId))]
    .map(id => `${id} (${[...sets.get(id).codes].sort().join(", ")}) on ${groupNames(rowsIn("STONE", id).map(r => r.p))}`);
  return `BASE.STONE, or BASE.WOOD.STONE when the product also takes wood (${withWood.length ? groupNames(withWood.map(r => r.p)) : "none"}). Stone codes come from the product's material set: ${bySet.join("; ")}.` +
    (dottedCodes.length ? ` ${dottedCodes.join(" and ")} contain a dot and count as one code.` : "");
})();
const miscRows = productRows.filter(r => r.p.type === "MISC");
const TEMPLATE_RULES = {
  WOOD_UPHOLSTERY: `BASE.WOOD.MATERIAL. Wood from the product's allowed woods; material from the product's own material set: ${setUsage("WOOD_UPHOLSTERY")}.` +
    (seatRows.length ? ` ${seatCollections} products also replace the end of the base SKU with a seat-bottom code (${seatCodes}).` : ""),
  WOOD: woodRule,
  UPHOLSTERY: `BASE.MATERIAL. No wood segment; material from the product's material set: ${setUsage("UPHOLSTERY")}.`,
  STONE: stoneRule,
  WOOD_SINGLE: `BASE.WOOD.MATERIAL, with the material limited to the product's material set: ${setUsage("WOOD_SINGLE")}.`,
  MISC: `BASE.001. No wood and no material segment: ${miscRows.map(r => r.p.name).join(", ")}.` +
    miscRows.filter(r => r.cfg.fixed).map(r => ` The ${r.p.name}'s standard finish (${r.cfg.fixed}) is not in the SKU.`).join(""),
};
for (const t of new Set(PRODUCTS.map(p => p.type))) if (!TEMPLATE_RULES[t]) throw new Error(`No rule text for template type ${t}`);

// Field names differ between the JSON (keys) and the HTML page (column headings)
const VOCAB = {
  json: {table: "the products table", pattern: "sku_pattern", woods: "allowed_woods", set: "material_set", sets: "rules.material_sets (also listed per material in the materials table)", e001: "ends_in_001 is true", seats: "seat_bottom_options"},
  html: {table: "the Products table", pattern: "SKU pattern", woods: "Allowed woods", set: "Material set", sets: "the Material sets table", e001: "the SKU pattern ends in .001", seats: "the codes in braces in its SKU pattern"},
};
const howToBuild = v => [
  `Find the product in ${v.table} and use its ${v.pattern}; it is authoritative for that product.`,
  `BASE: the product's base SKU.` + (seatStem ? ` For ${seatCollections} only, replace the text after the last '-' with the chosen seat-bottom code from ${v.seats}: ${seatStem.base} -> ${seatStem.to}.` : ""),
  `WOOD: required when ${v.woods} is not empty; use one of those codes (wood codes table). No wood segment otherwise.`,
  `MATERIAL: required when ${v.set} is not empty; use a code listed for that set in ${v.sets}. No material segment otherwise.`,
  `If ${v.e001}, the SKU ends in .001 instead of a material code.`,
  `Join the segments with '.'. Codes are upper case. Nothing else is ever added.`,
];
const prefixPair = (() => {
  const bases = PRODUCTS.map(p => p.base_sku);
  const b = bases.find(x => bases.some(o => o.startsWith(x + "-")));
  return b ? [b, bases.find(o => o.startsWith(b + "-"))] : null;
})();
const dottedExample = (() => {
  const r = productRows.find(x => x.cfg.materials.some(m => m.code.includes(".")));
  if (!r) return "";
  const m = r.cfg.materials.find(x => x.code.includes("."));
  const sku = fullSku(r.p, null, r.cfg.woods[0] || null, m);
  return ` ${dottedCodes.join(" and ")} contain a dot and count as one code: ${sku} is base ${r.p.base_sku} plus material ${m.code}.`;
})();
const howToCheck = v => `Take the text before the first '.' and find the product whose base SKU equals it exactly` +
  (seatStem ? ` (for ${seatCollections}: the base SKU with the part after its last '-' replaced by one of its seat-bottom codes, e.g. ${seatStem.to})` : "") + `.` +
  (prefixPair ? ` Never match on a prefix: ${prefixPair[0]} and ${prefixPair[1]} are different products.` : "") +
  ` The rest must follow that product's ${v.pattern}: a wood code from its ${v.woods}, then a code from its ${v.set}, or 001.${dottedExample}` +
  ` A SKU that uses a code from the retired materials table is not valid.`;
const grades = blankGradeNote();
const collectionOnly = (() => {
  const by = new Map();
  for (const m of MATERIALS.filter(m => m.collection_only)) by.set(m.collection_only, [...(by.get(m.collection_only) || []), m.code]);
  return [...by].map(([c, codes]) => `${c}: ${codes.sort().join(", ")}`).join("; ");
})();
const valetLike = (() => {
  if (!fixedRows.length) return "";
  const colls = new Set(fixedRows.map(r => r.p.collection));
  const others = productRows.filter(r => colls.has(r.p.collection) && !r.cfg.fixed);
  const woodOnly = others.filter(r => r.setId === "—"), withSet = others.filter(r => r.setId !== "—");
  return `${groupNames(fixedRows.map(r => r.p))}: these come in one standard finish (${[...new Set(fixedRows.map(r => r.cfg.fixed))].join(", ")}) that is not coded in the SKU, so they end in .001 and adding a material code makes the SKU invalid.` +
    (woodOnly.length ? ` ${groupNames(woodOnly.map(r => r.p))} are wood-only and also end in .001.` : "") +
    (withSet.length ? ` ${groupNames(withSet.map(r => r.p))} take a material from their set (${[...new Set(withSet.map(r => r.setId))].join(", ")}) like any upholstered product.` : "");
})();
const specialCases = [
  "COM (customer's own material, also used for COL/customer's own leather): material code CO. The SKU stays .CO until the factory makes the material; keep the customer's fabric name or reference separately.",
  ...(seatRows.length ? [`${seatCollections}: the seat bottom (${seatCodes}) replaces the end of the base SKU; the last segment is the seat cushion from the product's material set.`] : []),
  onRequestNote(),
  ...(valetLike ? [valetLike] : []),
  `Collection-only materials are offered only on that collection: ${collectionOnly}.`,
  ...(dupNames() ? [`Some names belong to two codes: ${dupNames()}. Always take the code from the product's material set (or, for a seat bottom, from its seat-bottom codes).`] : []),
  `Materials with a blank grade: ${[grades.never ? `never graded: ${grades.never}` : "", grades.yet].filter(Boolean).join(". ")}.`,
];

const VOCAB_MD = {pattern: "Pattern", woods: "Woods column (ALL = every wood code)", set: "Material set", seats: "its Pattern"};
files[0][1] = files[0][1].replace("@@HOW_TO_CHECK@@", howToCheck(VOCAB_MD)).replace("@@VALET@@", valetLike ? `- **${[...new Set(fixedRows.map(r => r.p.collection))].join(", ")}**: ${valetLike}` : "");
for (const [f, text] of files) if (text.includes("@@")) throw new Error(`${f}: unfilled placeholder`);
// Some sentences in sku-reference.md are written by hand. Check every SKU and code they quote against the data, so a
// data change that makes one of them wrong stops the build instead of publishing it.
{
  const codes = new Set([...MATERIALS.map(m => up(m.code)), ...productRows.flatMap(r => r.cfg.seats.map(s => up(s.code || s)))]);
  const valid = skuIndex(), main = files[0][1], bad = [];
  for (const [, tok] of main.matchAll(/`([^`\s]+)`/g)) {
    if (/[{}]/.test(tok) || !/^[A-Z]{2}-/.test(tok)) continue;
    if (tok.includes(".") && !valid.has(up(tok))) bad.push(`SKU ${tok}`);
  }
  for (const [, code, word] of main.matchAll(/\b((?:SD|PR|TR)\d{3,4})\s+(black|nude|brown|natural)\b/gi)) {
    const m = MATERIALS.find(x => up(x.code) === up(code));
    if (!m) bad.push(`code ${code}`); else if (!m.name.toLowerCase().includes(word.toLowerCase())) bad.push(`${code} is "${m.name}", not ${word}`);
  }
  for (const [, code] of main.matchAll(/\b((?:CF|BF|AF|PF|CL|BL|AL|SD|PR|TR|BM|AM|VM)[\d.]{3,6}\d)\b/g)) if (!codes.has(up(code))) bad.push(`code ${code}`);
  if (bad.length) throw new Error(`sku-reference.md quotes codes or SKUs the data no longer has: ${[...new Set(bad)].join("; ")}`);
}

const rules = {
  format: "BASE[.WOOD][.MATERIAL] or BASE[.WOOD].001",
  separator: ".",
  segment_order: [
    "base_sku" + (seatRows.length ? ` (${seatCollections}: base with the part after its last '-' replaced by the seat-bottom code)` : ""),
    "wood code (only if allowed_woods is not empty)",
    "material code (only if material_set is not empty) OR 001 (if ends_in_001)",
  ],
  how_to_build: howToBuild(VOCAB.json),
  how_to_check: howToCheck(VOCAB.json),
  template_types: Object.fromEntries(Object.entries(TEMPLATE_RULES).map(([k, v]) => [k, {rule: v, products: typeCount(k), example: typeExample(k)}])),
  material_sets: Object.fromEntries([...sets].map(([id, {desc, codes}]) => [id, {description: desc, codes}])),
  special_cases: specialCases,
  worked_examples: workedExamples,
};

// Readers that return only ~40,000 characters of a page (and summarize the rest) should use the short pages instead
const SHORT_FILES = ["sku-reference.md", ...pages.map(pg => pg.file), "woods.csv", "materials.csv", "material-sets.csv", "retired.csv"];
const readInParts = size => `This file is about ${Math.round(size / 1000).toLocaleString("en-US")},000 characters as text. If your reader returns only part of it, or a summary, read the same data in shorter files instead: ${SHORT_FILES.map(f => SITE + f).join(", ")}.`;

// Readable but compact JSON: the rules indented, each table record on one line
function jsonOneRecordPerLine(obj) {
  const isObj = v => v && typeof v === "object" && !Array.isArray(v);
  const block = (v, pad) => isObj(v)
    ? `{\n${Object.entries(v).map(([k, x]) => `${pad} ${JSON.stringify(k)}: ${(isObj(x) && Object.values(x).some(isObj)) || (Array.isArray(x) && x.some(isObj)) ? block(x, pad + " ") : JSON.stringify(x)}`).join(",\n")}\n${pad}}`
    : Array.isArray(v) ? `[\n${v.map(r => `${pad} ${JSON.stringify(r)}`).join(",\n")}\n${pad}]` : JSON.stringify(v);
  return block(obj, "") + "\n";
}
const makeJson = note => jsonOneRecordPerLine({
  source: {workbook: "Master SKU List.xlsx", saved: savedDate, configurator: SITE, note: "Generated from the same data and rules as the configurator; every valid SKU it can build is on the Master SKU List.", read_in_parts: note},
  counts: {products: PRODUCTS.length, materials: MATERIALS.length, woods: WOODS.length, retired: RETIRED_ROWS.length, valid_skus: total},
  rules,
  products: productRecords,
  materials: materialRecords,
  woods: woodRecords,
  retired: retiredRecords,
});
let skuDataJson = makeJson(readInParts(200000));
skuDataJson = makeJson(readInParts(skuDataJson.length));

// CSV (RFC 4180), lists joined with ";"
const csvCell = v => { const s = Array.isArray(v) ? v.join(";") : typeof v === "boolean" ? (v ? "TRUE" : "FALSE") : String(v ?? ""); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const toCsv = records => [Object.keys(records[0]).join(","), ...records.map(r => Object.values(r).map(csvCell).join(","))].join("\r\n") + "\r\n";
const nameOf = new Map(MATERIALS.map(m => [m.code, m.name]));
const setRecords = [...sets].flatMap(([id, {codes}]) => codes.map(code => ({material_set: id, code, name: nameOf.get(code)})));

// sku-codes.html: plain tables, no JavaScript
const h = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
// Long tables repeat their header row every 50 rows, so a reader that gets the page in pieces still sees the columns
const htmlTable = (head, rows, repeat = 0) => {
  const headRow = `<tr>${head.map(c => `<th>${h(c)}</th>`).join("")}</tr>`;
  const body = rows.map((r, i) => (repeat && i && i % repeat === 0 ? headRow + "\n" : "") + `<tr>${r.map(c => `<td>${h(c)}</td>`).join("")}</tr>`);
  return `<table>\n<thead>${headRow}</thead>\n<tbody>\n${body.join("\n")}\n</tbody>\n</table>`;
};
const link = f => `<a href="${SITE}${f}">${h(f)}</a>`;
const SECTIONS = [["how", "How a SKU is built"], ["examples", "Worked examples"], ["woods", "Wood codes"], ["material-sets", "Material sets"], ["materials", "Materials"], ["products", "Products"], ["retired", "Retired materials"]];
const makeCodesHtml = sizeNote => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Stellar Works SKU codes</title>
<style>
  body{margin:0 auto;max-width:1240px;padding:24px 16px 64px;font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;color:#202020;background:#f8f8f5}
  h1{font-size:28px;margin:0 0 8px}h2{font-size:20px;margin:36px 0 10px;border-bottom:1px solid #ccc;padding-bottom:4px}
  table{border-collapse:collapse;width:100%;font-size:13px;margin:8px 0}th,td{border:1px solid #d6d6cf;padding:4px 6px;text-align:left;vertical-align:top}
  th{background:#ecece6}code{font-family:ui-monospace,Menlo,Consolas,monospace}a{color:#5c6828}
  .wrap{overflow-x:auto}.note{font-size:13px;color:#555}
</style>
</head>
<body>
<h1>Stellar Works SKU codes</h1>
<p>Every product, wood, material and SKU rule behind the <a href="${SITE}">SKU Configurator</a>, as plain HTML with no JavaScript.
Generated from Master SKU List.xlsx (saved ${h(savedDate)}): ${PRODUCTS.length} products, ${MATERIALS.length} materials, ${WOODS.length} woods, ${total.toLocaleString("en-US")} valid SKUs.</p>
<p class="note">${h(sizeNote)}</p>
<p>Contents: ${SECTIONS.map(([id, t]) => `<a href="#${id}">${h(t)}</a>`).join(" | ")}. The same data as files: ${DATA_FILES.filter(([f]) => f !== "sku-codes.html").map(([f]) => link(f)).join(", ")}, ${link("llms.txt")}; plain-text reference: ${link("sku-reference.md")}.</p>

<h2 id="how">How a SKU is built</h2>
<p>A SKU is up to three segments joined by "." : <code>BASE[.WOOD][.MATERIAL]</code>, or <code>BASE[.WOOD].001</code>.</p>
<ol>
${howToBuild(VOCAB.html).map(s => `<li>${h(s)}</li>`).join("\n")}
</ol>
<p>By template type:</p>
<ul>
${Object.entries(rules.template_types).map(([k, v]) => `<li><strong>${h(k)}</strong> (${plural(v.products, "product")}): ${h(TEMPLATE_RULES[k])} Example pattern: <code>${h(v.example)}</code></li>`).join("\n")}
</ul>
<p>Special cases:</p>
<ul>
${specialCases.map(s => `<li>${h(s)}</li>`).join("\n")}
</ul>
<p>Checking a SKU: ${h(howToCheck(VOCAB.html))}</p>

<h2 id="examples">Worked examples</h2>
<p>Each one is built with the configurator's own rules and is on the Master SKU List.</p>
<div class="wrap">${htmlTable(["Request", "Product", "Pattern", "How it is built", "Full SKU"], workedExamples.map(e => [e.request, `${e.product} (${e.base_sku})`, e.sku_pattern, e.steps.join("; "), e.full_sku]))}</div>
<ul>
${workedExamples.map(e => `<li>${h(e.request)}: <code>${h(e.full_sku)}</code></li>`).join("\n")}
</ul>

<h2 id="woods">Wood codes</h2>
${htmlTable(["Code", "Name", "Price lookup"], woodRecords.map(w => [w.code, w.name, w.price_lookup_code]))}

<h2 id="material-sets">Material sets</h2>
<p>A product's material set says which material codes it can take.</p>
<div class="wrap">${htmlTable(["Set", "What it contains", "Codes"], [...sets].map(([id, {desc, codes}]) => [id, desc, `${codes.length} codes: ${codes.join(", ")}`]))}</div>

<h2 id="materials">Materials</h2>
<p>Grade is the material's grade (A+, A, B, C; PU = PU leather); price grade is the grade used for pricing. ${h(`Blank grade: ${[grades.never ? `never graded: ${grades.never}` : "", grades.yet].filter(Boolean).join(". ")}.`)}</p>
<div class="wrap">${htmlTable(["Code", "Name", "Type", "Grade", "Price grade", "Only for collection", "Material sets", "Seat bottom for"], materialRecords.map(m => [m.code, m.name, m.type === "Upholstery" ? "COM" : m.type, m.grade, m.price_grade, m.collection_only, m.material_sets.join(", "), m.seat_bottom_for.join(", ")]), 50)}</div>

<h2 id="products">Products</h2>
<p>Pattern: <code>{WOOD}</code> = one of the allowed woods, <code>{MATERIAL}</code> = one code from the material set${seatRows.length ? `, ${seatCodes.split(" or ").map(c => `<code>${h(`{${c}}`)}</code>`).join(" or ")} = ${h(seatCollections)} seat-bottom code` : ""}. Blank woods = no wood segment; blank material set = no material segment. Valid SKU count = how many valid SKUs the product has.</p>
<div class="wrap">${htmlTable(["Collection", "Product", "Base SKU", "Template type", "SKU pattern", "Allowed woods", "Material set", "Valid SKU count", "Price list note"], productRecords.map(r => [r.collection, r.product, r.base_sku, r.template_type, r.sku_pattern, r.allowed_woods.length === WOODS.length ? `all (${r.allowed_woods.join(", ")})` : r.allowed_woods.join(", "), r.material_set, r.valid_sku_count.toLocaleString("en-US"), [r.price_list_note, r.standard_finish_not_in_sku ? `Finish: ${r.standard_finish_not_in_sku} (standard, not coded)` : "", r.sku_note ? `SKU note: ${r.sku_note.replace(/seat_bottom_options/g, "seat-bottom codes").replace(/material_set/g, "the material set").replace(/allowed_woods/g, "the allowed woods")}` : ""].filter(Boolean).join(" ")]), 50)}</div>

<h2 id="retired">Retired materials</h2>
<p>No longer offered; a SKU using one of these codes is not valid.</p>
${htmlTable(["Code", "Name", "Type", "Date retired", "Reason"], retiredRecords.map(r => [r.code, r.name, r.type, r.date_retired || "not given", r.reason || "not given"]))}
</body>
</html>
`;
// The size note quotes the page's own length as text (tags removed), so a reader can tell whether it got all of it
const textLength = html => Math.round(1.04 * html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<\/t[dh]>/g, " | ").replace(/<\/tr>/g, "\n")
  .replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, "x").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").length);
let codesHtml = makeCodesHtml(readInParts(100000));
codesHtml = makeCodesHtml(readInParts(textLength(codesHtml)));
if (/<script|\son[a-z]+=|javascript:/i.test(codesHtml)) throw new Error("sku-codes.html must not contain JavaScript");

const dataFiles = [
  ["sku-data.json", skuDataJson],
  ["products.csv", toCsv(productRecords)],
  ["materials.csv", toCsv(materialRecords)],
  ["material-sets.csv", toCsv(setRecords)],
  ["woods.csv", toCsv(woodRecords)],
  ["retired.csv", toCsv(retiredRecords)],
  ["sku-codes.html", codesHtml],
];
for (const [f, text] of dataFiles) if (/[^\x00-\x7f]/.test(text)) throw new Error(`${f} has non-ASCII characters`);
for (const f of SHORT_FILES) {
  const text = [...files, ...dataFiles].find(([n]) => n === f)?.[1];
  if (text === undefined) throw new Error(`Short file ${f} is not generated`);
  if (text.length > 30000) throw new Error(`${f} is ${text.length} characters; short files must stay under 30,000`);
}

// ---------- write everything at once: nothing is written unless every file above was built
const outputs = [...files, ...dataFiles];
const staged = outputs.map(([f, text]) => { const tmp = path.join(outDir, `.${f}.tmp`); fs.writeFileSync(tmp, text); return [tmp, path.join(outDir, f)]; });
for (const old of fs.readdirSync(outDir).filter(f => /^sku-products-\d+\.md$/.test(f) && !outputs.some(([o]) => o === f))) fs.unlinkSync(path.join(outDir, old));
for (const [tmp, dest] of staged) fs.renameSync(tmp, dest);
console.log(outputs.map(([f, text]) => `${f} ${text.length.toLocaleString("en-US")} chars`).join("; "));
console.log(`${PRODUCTS.length} products, ${MATERIALS.length} materials, ${sets.size} material sets, ${total} SKUs`);
console.log("Worked examples: " + workedExamples.map(e => `${e.request} -> ${e.full_sku}`).join(" | "));
