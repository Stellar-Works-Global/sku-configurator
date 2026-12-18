"""Verify the text versions of the SKU data at a base URL, using curl.

Usage: python3 -I verify-site.py <base-url> <master-sku-list sheet1.tsv>
"""
import csv, io, json, re, subprocess, sys, time

base, sheet1 = sys.argv[1].rstrip("/") + "/", sys.argv[2]
fails = []
RUN = time.time_ns()  # a new query string each run, so the CDN can't hand back an older deploy
def check(ok, msg):
    print(("PASS " if ok else "FAIL ") + msg)
    if not ok: fails.append(msg)

def curl(path):
    r = subprocess.run(["curl", "-s", "-w", "\n%{http_code} %{content_type}", base + path + (f"?v={RUN}" if base.startswith("https") else "")],
                       capture_output=True, text=True)
    body, _, meta = r.stdout.rpartition("\n")
    code, _, ctype = meta.partition(" ")
    return int(code), ctype, body

no_script = lambda html: re.sub(r"<script\b.*?</script>", "", html, flags=re.S | re.I)

# --- sku-codes.html: raw response, no JavaScript, codes and worked examples present
code, ctype, html = curl("sku-codes.html")
check(code == 200, f"sku-codes.html HTTP {code} ({ctype})")
check(len(re.findall(r"<script", html, re.I)) == 0, "sku-codes.html contains no <script> tags")
plain = no_script(html)
data_code, _, js = curl("sku-data.json")
d = json.loads(js)
woods = [w["code"] for w in d["woods"]]
mats = [m["code"] for m in d["materials"]]
missing_w = [w for w in woods if f"<td>{w}</td>" not in plain]
missing_m = [m for m in mats if f"<td>{m}</td>" not in plain]
check(not missing_w, f"all {len(woods)} wood codes appear as table cells outside <script> (missing: {missing_w})")
check(not missing_m, f"all {len(mats)} material codes appear as table cells outside <script> (missing: {missing_m[:5]})")
expected = {"SE-C110-H, Onyx Oak": "SE-C110-H.OB.001", "FN-S211, Natural Walnut, Leather B, York 7024": "FN-S211.WN.BL2033",
            "YN-S510, COM/COL": "YN-S510.CO", "BU-T110-560, White Marble (Volakas)": "BU-T110-560.VM.001",
            "TA-S440, Fabric A, Cifrado 0121 (no wood option)": "TA-S440.PF5067"}
for req, sku in expected.items():
    check(f"<td>{sku}</td>" in plain and req.split(",")[0] in plain, f"worked example {req} -> {sku} appears outside <script>")
check("How a SKU is built" in plain and "Worked examples" in plain, "sections 'How a SKU is built' and 'Worked examples' present")
check('name="robots" content="noindex, nofollow"' in html, "sku-codes.html keeps noindex")
check("If your reader returns only part of it" in plain[:3000], "sku-codes.html says near the top where to read it in shorter files")
check("read_in_parts" in json.loads(curl("sku-data.json")[2])["source"], "sku-data.json says where to read it in shorter files")

# --- JSON and CSVs: HTTP 200 and parse
check(data_code == 200, f"sku-data.json HTTP {data_code}")
check(all(k in d for k in ("rules", "products", "materials", "woods", "retired")), "sku-data.json has rules + 4 tables")
csvs = {}
for f, n in [("products.csv", len(d["products"])), ("materials.csv", len(d["materials"])), ("woods.csv", len(d["woods"])),
             ("retired.csv", len(d["retired"])), ("material-sets.csv", sum(len(s["codes"]) for s in d["rules"]["material_sets"].values()))]:
    c, ct, body = curl(f)
    rows = list(csv.DictReader(io.StringIO(body)))
    csvs[f] = rows
    check(c == 200 and len(rows) == n, f"{f} HTTP {c} ({ct}), header + {len(rows)} rows (expected {n})")

# --- index.html: plain <a href> links to every file, outside script
c, _, idx = curl("index.html")
plain_idx = no_script(idx)
for f in ["sku-codes.html", "sku-data.json", "products.csv", "materials.csv", "material-sets.csv", "woods.csv", "retired.csv", "sku-reference.md", "llms.txt"]:
    check(re.search(r'<a href="[^"]*' + re.escape(f) + '"', plain_idx) is not None, f"index.html links to {f} in plain HTML")
check('name="robots" content="noindex, nofollow"' in idx, "index.html keeps noindex")

# --- completeness: rebuild every SKU from the JSON alone and from the CSVs alone
def expand(products, set_codes, all_woods):
    out = set()
    for p in products:
        pre, seat, w, mat, s001 = re.match(r"^(.*?)(?:\{([^}]*)\})?((?:\.\{WOOD\})?)((?:\.\{MATERIAL\})?)((?:\.001)?)$", p["sku_pattern"]).groups()
        for b in ([pre + x for x in seat.split("/")] if seat else [pre]):
            for wd in (p["woods"] if w else [None]):
                for mt in (set_codes[p["set"]] if mat else [None]):
                    out.add(b + ("." + wd if wd else "") + ("." + mt if mt else "") + s001)
    return out
lines = open(sheet1).read().split("\n"); fi = lines[0].split("\t").index("Full_Sku")
truth = {l.split("\t")[fi].strip().upper() for l in lines[1:] if l.strip()}
from_json = expand([{"sku_pattern": p["sku_pattern"], "woods": p["allowed_woods"], "set": p["material_set"]} for p in d["products"]],
                   {k: v["codes"] for k, v in d["rules"]["material_sets"].items()}, woods)
sets_csv = {}
for r in csvs["material-sets.csv"]: sets_csv.setdefault(r["material_set"], []).append(r["code"])
from_csv = expand([{"sku_pattern": p["sku_pattern"], "woods": [x for x in p["allowed_woods"].split(";") if x], "set": p["material_set"]} for p in csvs["products.csv"]],
                  sets_csv, woods)
check(from_json == truth, f"every SKU rebuilt from sku-data.json alone: {len(from_json)} vs Master SKU List {len(truth)} (missing {len(truth - from_json)}, extra {len(from_json - truth)})")
check(from_csv == truth, f"every SKU rebuilt from the CSVs alone: {len(from_csv)} vs Master SKU List {len(truth)} (missing {len(truth - from_csv)}, extra {len(from_csv - truth)})")
check(d["counts"]["valid_skus"] == len(truth), f"sku-data.json valid_skus count {d['counts']['valid_skus']} = list {len(truth)}")

print(f"\n{'ALL CHECKS PASSED' if not fails else str(len(fails)) + ' FAILED'} for {base}")
sys.exit(1 if fails else 0)
