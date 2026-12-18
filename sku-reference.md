# Stellar Works SKU reference

Plain-text reference for building and checking Stellar Works product SKUs, written so a person or an AI assistant
can work out any SKU without running the interactive configurator at https://stellar-works-global.github.io/sku-configurator/.
This page has the rules and the material sets; the product and material tables are on the linked pages listed under
"Reference pages" at the end (each page is short enough to read in one go).

- Source: Master SKU List.xlsx (saved Dec 7 2026). The configurator and these pages are generated from it; together
  they match every SKU on its "Master SKU List" tab.
- 357 products, 229 materials, 7 wood finishes, 236,714 valid SKUs.

## How to build a SKU

A SKU is up to three segments joined by "." : `BASE[.WOOD][.MATERIAL]`. Look the product up in the Products pages
(see "Reference pages") and follow its Pattern:

1. **BASE** is the product's base SKU. For Journey only (Pattern shows `{CV1/CV2/CV3}` or `{LE1/LE2/LE3}`), the
   seat-bottom choice replaces the last part of the base SKU: `JN-S210-CV` becomes `JN-S210-CV3` for Canvas Charcoal.
2. **WOOD**: when the product's Woods column is not "—", a wood segment is required. Use a wood code from the Wood
   finishes table; "ALL" means all 7 codes, otherwise only the codes listed. When it is "—", there is no wood segment.
3. **MATERIAL**: when the product's Material set is not "—", a material segment is required. Use a code listed for that
   set in the Material sets table. When it is "—", there is no material segment.
4. If the Pattern ends in `.001` instead, the SKU ends in `.001` (products with no material choice: wood-only pieces,
   fixed-finish pieces, and a few with neither wood nor material).

Nothing else is ever added. Codes are upper case. Any combination not allowed by the tables is not a valid SKU.

A product's allowed woods and material set list every option that has a SKU; a price list note never adds one. A note such as "Oak pricing upon request" names an option that is quoted on request and has no SKU. Journey's notes (such as "Seat back and bottom in canvas only. Leather pricing upon request.") are about the seat back and bottom, not the cushion: the last segment still takes any code in the product's material set, leather or fabric, so JN-S211-CV3.WN.CL3010 is valid.

Some names belong to more than one code: Black Marquina Marble (BM.001 or BM1002); Canvas Charcoal (CF7054 or CV3); Canvas Natural (CF7038 or CV1); Canvas Oatmeal (CF7053 or CV2); Saddle Leather Black (SD4001 or LE1); Saddle Leather Brown (SD4003 or LE3); Saddle Leather Nude (SD4002 or LE2); White Volakas Marble (VM.001 or AM1002). Always take the code from the product's Material set (or, for a
Journey seat bottom, from its Pattern).

Examples:
- Alva Lounge Chair, Natural Walnut, Calma 53 (AF5083) → `BR-S111.WN.AF5083`
- Arc Club Chair, Bellagio 2 Black 7925 (CL3010) → `AR-S110.CL3010`
- Arden Dining Table Wood, Dark Brown Oak → `AD-T410-WD.OD.001`
- Journey Dining Chair Canvas, seat bottom Canvas Charcoal (CV3), Natural Walnut, seat cushion Canvas Charcoal (CF7054) → `JN-S210-CV3.WN.CF7054`
- Freja Counter Stool Leather, Black Oak, Saddle Leather Black (SD4001) → `FE-S310-LE.OBL.SD4001`
- Freja Bench Paper Cord, Natural Walnut, Black Paper Cord (PR002) → `FE-S620-PC.WN.PR002`
- Valet Bar Cart, Soap Finished Walnut → `VA-CA110.WS.001`
- Valet Lounge Chair → `VA-S111.001`
- Bund Side Table Small, Black Marquina Marble (BM.001) → `BU-T110-500.BM.001`
- Atelier Side Table Small, Brushed Silver Travertine (TR001) → `AT-T110-450.TR001`
- Arc Coffee Table, Natural Walnut, Indian Green Marble (AM1005) → `AR-T210.WN.AM1005`
- Alva Lounge Chair, Natural Walnut, COM (CO) → `BR-S111.WN.CO`
- QT Lounge Chair, Soap Finished Walnut, Swallow Grid 8291-04 (CF7029) → `QT-S121.WS.CF7029`
- Discipline Sofa Side Table → `DS-S400-A1.001`

## How to check (decode) a SKU

Take the text before the first '.' and find the product whose base SKU equals it exactly (for Journey: the base SKU with the part after its last '-' replaced by one of its seat-bottom codes, e.g. JN-S211-CV2). Never match on a prefix: AR-S430 and AR-S430-L are different products. The rest must follow that product's Pattern: a wood code from its Woods column (ALL = every wood code), then a code from its Material set, or 001. BM.001 and VM.001 contain a dot and count as one code: BU-T110-560.BM.001 is base BU-T110-560 plus material BM.001. A SKU that uses a code from the retired materials table is not valid.
Material sets with similar names are different sets: use the product's own set exactly (UPH and UPH+QT are not the same).

## Special cases

- **COM** (customer's own material): material code `CO`. The SKU stays `.CO` until the factory makes the material;
  keep the customer's fabric name or reference separately.
- **Journey**: the seat bottom (canvas CV1–3 or saddle leather LE1–3) replaces the end of the base SKU, and the last
  segment is the seat cushion, chosen from the Material set like any upholstery. The price list notes ("Seat back and
  bottom in canvas only" / "in saddle leather only") describe the seat back and bottom, not the cushion.
- **Valet**: Valet: Valet, Bar Cart, Bench, Coffee Table, Lounge Chair, Magazine Rack, Mixology Shelf: these come in one standard finish (Saddle Leather Brown) that is not coded in the SKU, so they end in .001 and adding a material code makes the SKU invalid. Valet: Desk Shelf, Display Shelf & Magazine Rack, HIFI Console, Shelf are wood-only and also end in .001. Valet: Club Chair, Sofa take a material from their set (UPH) like any upholstered product.
- **Freja leather / woven leather and Wohlert Triangle**: saddle leather colour is the last segment (SD4001 black,
  SD4002 nude, SD4003 brown). **Freja paper cord and Wohlert Church Chair**: paper cord colour is the last segment
  (PR001 natural, PR002 black).
- **Stone**: stone tables take a stone code; some also take wood first (see Pattern). Bund side tables use their own
  stone codes (BM.001, VM.001); Atelier side tables are travertine only.
- **Collection-only materials**: a material with a collection in the Materials page's "Only for" column is offered
  only on that collection (for example QT's Swallow Grid, CF7029).
- **Materials without a grade yet**: 64 materials are in the Master SKU List with no grade or
  price grade (AF1000–AF1063, "Fabric 113"–"Fabric 176"). They have valid SKUs like any other
  material in their sets, but no price grade yet.

## Wood finishes

| Code | Name |
|---|---|
| WN | Natural Walnut |
| WS | Soap Finished Walnut |
| ON | Natural Oak |
| OBL | Black Oak |
| OB | Onyx Oak |
| OG | Grey Oak |
| OD | Dark Brown Oak |

## Material sets

| Set | What it contains | Codes |
|---|---|---|
| UPH | Standard upholstery: every Fabric- and Leather-type material without a collection restriction (not saddle leather or paper cord), plus COM (CO) | 204 codes: CF7099, CF7102, CF7100, CF7101, CL3010, CL3012, CL3013, CL3014, AF5080, AF5081, AF5082, AF5083, CF7054, CF7038, CF7053, PF5067, PF5086, PF5087, CO, BL2003, BL2002, BL2001, BL2004, AF5002, AF5003, AF5061, CF7021, CF7022, CF7024, CF7023, CF7095, CF7097, CF7096, CF7098, CF7077, CF7074, CF7075, CF7073, CF7078, CF7076, PF5088, PF5091, PF5089, PF5090, BF6066, BF6041, BF6046, BF6043, BF6042, BF6054, BF6005, BF6007, BF6112, BF6106, CF7004, CF7006, CF7003, CF7005, CF7007, CF7008, CF7009, CF7010, BF6121, BF6016, BF6015, BF6113, BL2007, BL2006, BL2005, BL2008, CF7103, CF7106, CF7105, CF7104, BF6088, BF6089, BF6090, BF6091, AL1001, AL1004, AL1002, AL1003, AF5076, AF5077, AF5078, AF5079, PL8001, PL8002, PL8003, PL8004, PL8005, PL8006, BF6128, BF6129, BF6131, BF6130, BF6020, BF6110, BF6023, BF6060, CF7011, CF7012, CF7013, CF7014, AF5069, AF5070, AF5068, AF5071, AF5010, AF5011, AF5012, AF5013, BF6103, BF6134, BF6099, BF6132, BF6102, BF6116, AL1013, AL1011, AL1012, AL1010, CF7108, CF7109, CF7110, CF7111, CF7112, CF7107, CF7058, CF7079, CF7081, CF7080, AF5075, AF5074, AF5072, AF5073, BL2032, BL2033, BL2034, BL2031, AF1000, AF1001, AF1002, AF1003, AF1004, AF1005, AF1006, AF1007, AF1008, AF1009, AF1010, AF1011, AF1012, AF1013, AF1014, AF1015, AF1016, AF1017, AF1018, AF1019, AF1020, AF1021, AF1022, AF1023, AF1024, AF1025, AF1026, AF1027, AF1028, AF1029, AF1030, AF1031, AF1032, AF1033, AF1034, AF1035, AF1036, AF1037, AF1038, AF1039, AF1040, AF1041, AF1042, AF1043, AF1044, AF1045, AF1046, AF1047, AF1048, AF1049, AF1050, AF1051, AF1052, AF1053, AF1054, AF1055, AF1056, AF1057, AF1058, AF1059, AF1060, AF1061, AF1062, AF1063 |
| STONE | Standard stone (marbles; not travertine, not collection-only stone) | 9 codes: AM1006, BM1002, AM1003, BM1001, BM1003, AM1005, AM1001, AM1004, AM1002 |
| FAB | Fabric-type materials only (no collection-only ones), plus COM (CO) | 174 codes: CF7099, CF7102, CF7100, CF7101, AF5080, AF5081, AF5082, AF5083, CF7054, CF7038, CF7053, PF5067, PF5086, PF5087, CO, AF5002, AF5003, AF5061, CF7021, CF7022, CF7024, CF7023, CF7095, CF7097, CF7096, CF7098, CF7077, CF7074, CF7075, CF7073, CF7078, CF7076, PF5088, PF5091, PF5089, PF5090, BF6066, BF6041, BF6046, BF6043, BF6042, BF6054, BF6005, BF6007, BF6112, BF6106, CF7004, CF7006, CF7003, CF7005, CF7007, CF7008, CF7009, CF7010, BF6121, BF6016, BF6015, BF6113, CF7103, CF7106, CF7105, CF7104, BF6088, BF6089, BF6090, BF6091, AF5076, AF5077, AF5078, AF5079, BF6128, BF6129, BF6131, BF6130, BF6020, BF6110, BF6023, BF6060, CF7011, CF7012, CF7013, CF7014, AF5069, AF5070, AF5068, AF5071, AF5010, AF5011, AF5012, AF5013, BF6103, BF6134, BF6099, BF6132, BF6102, BF6116, CF7108, CF7109, CF7110, CF7111, CF7112, CF7107, CF7058, CF7079, CF7081, CF7080, AF5075, AF5074, AF5072, AF5073, AF1000, AF1001, AF1002, AF1003, AF1004, AF1005, AF1006, AF1007, AF1008, AF1009, AF1010, AF1011, AF1012, AF1013, AF1014, AF1015, AF1016, AF1017, AF1018, AF1019, AF1020, AF1021, AF1022, AF1023, AF1024, AF1025, AF1026, AF1027, AF1028, AF1029, AF1030, AF1031, AF1032, AF1033, AF1034, AF1035, AF1036, AF1037, AF1038, AF1039, AF1040, AF1041, AF1042, AF1043, AF1044, AF1045, AF1046, AF1047, AF1048, AF1049, AF1050, AF1051, AF1052, AF1053, AF1054, AF1055, AF1056, AF1057, AF1058, AF1059, AF1060, AF1061, AF1062, AF1063 |
| TRAV | Travertine only | 2 codes: TR002, TR001 |
| STONE-BUND | Bund-only stone | 2 codes: BM.001, VM.001 |
| SADDLE | Saddle leather only | 3 codes: SD4001, SD4003, SD4002 |
| CORD | Paper cord only | 2 codes: PR002, PR001 |
| LEA | Leather-type materials only (not saddle leather, no collection-only ones), plus COM (CO) | 31 codes: CL3010, CL3012, CL3013, CL3014, CO, BL2003, BL2002, BL2001, BL2004, BL2007, BL2006, BL2005, BL2008, AL1001, AL1004, AL1002, AL1003, PL8001, PL8002, PL8003, PL8004, PL8005, PL8006, AL1013, AL1011, AL1012, AL1010, BL2032, BL2033, BL2034, BL2031 |
| UPH+QT | Standard upholstery (UPH) plus the QT-only materials | 205 codes: CF7099, CF7102, CF7100, CF7101, CL3010, CL3012, CL3013, CL3014, AF5080, AF5081, AF5082, AF5083, CF7054, CF7038, CF7053, PF5067, PF5086, PF5087, CO, BL2003, BL2002, BL2001, BL2004, AF5002, AF5003, AF5061, CF7021, CF7022, CF7024, CF7023, CF7095, CF7097, CF7096, CF7098, CF7077, CF7074, CF7075, CF7073, CF7078, CF7076, PF5088, PF5091, PF5089, PF5090, BF6066, BF6041, BF6046, BF6043, BF6042, BF6054, BF6005, BF6007, BF6112, BF6106, CF7004, CF7006, CF7003, CF7005, CF7007, CF7008, CF7009, CF7010, BF6121, BF6016, BF6015, BF6113, BL2007, BL2006, BL2005, BL2008, CF7103, CF7106, CF7105, CF7104, BF6088, BF6089, BF6090, BF6091, AL1001, AL1004, AL1002, AL1003, AF5076, AF5077, AF5078, AF5079, PL8001, PL8002, PL8003, PL8004, PL8005, PL8006, BF6128, BF6129, BF6131, BF6130, BF6020, BF6110, BF6023, BF6060, CF7011, CF7012, CF7013, CF7014, AF5069, AF5070, AF5068, AF5071, AF5010, AF5011, AF5012, AF5013, BF6103, BF6134, BF6099, BF6132, BF6102, BF6116, CF7029, AL1013, AL1011, AL1012, AL1010, CF7108, CF7109, CF7110, CF7111, CF7112, CF7107, CF7058, CF7079, CF7081, CF7080, AF5075, AF5074, AF5072, AF5073, BL2032, BL2033, BL2034, BL2031, AF1000, AF1001, AF1002, AF1003, AF1004, AF1005, AF1006, AF1007, AF1008, AF1009, AF1010, AF1011, AF1012, AF1013, AF1014, AF1015, AF1016, AF1017, AF1018, AF1019, AF1020, AF1021, AF1022, AF1023, AF1024, AF1025, AF1026, AF1027, AF1028, AF1029, AF1030, AF1031, AF1032, AF1033, AF1034, AF1035, AF1036, AF1037, AF1038, AF1039, AF1040, AF1041, AF1042, AF1043, AF1044, AF1045, AF1046, AF1047, AF1048, AF1049, AF1050, AF1051, AF1052, AF1053, AF1054, AF1055, AF1056, AF1057, AF1058, AF1059, AF1060, AF1061, AF1062, AF1063 |

## Reference pages

Read the page that holds what you need; each one is complete on its own.

- [Materials](https://stellar-works-global.github.io/sku-configurator/sku-materials.md): all 229 materials with code, name, type, grade, price grade, collection restriction and material sets; plus retired materials
- [Products 1 of 2: Alva to Risom](https://stellar-works-global.github.io/sku-configurator/sku-products-1.md): 241 products, collections Alva to Risom: base SKU, SKU pattern, allowed woods, material set, number of valid SKUs, price list note
- [Products 2 of 2: Seiton to Ynez](https://stellar-works-global.github.io/sku-configurator/sku-products-2.md): 116 products, collections Seiton to Ynez: base SKU, SKU pattern, allowed woods, material set, number of valid SKUs, price list note

The same data in other formats:
- [sku-codes.html](https://stellar-works-global.github.io/sku-configurator/sku-codes.html): every table as plain HTML (no JavaScript), how a SKU is built, and worked examples
- [sku-data.json](https://stellar-works-global.github.io/sku-configurator/sku-data.json): products, materials, woods and retired materials plus a rules object explaining how a SKU is assembled
- [products.csv](https://stellar-works-global.github.io/sku-configurator/products.csv): one row per product: base SKU, SKU pattern, allowed woods, material set, seat-bottom options, valid SKU count
- [materials.csv](https://stellar-works-global.github.io/sku-configurator/materials.csv): one row per material: code, name, type, grade, price grade, collection restriction, material sets
- [material-sets.csv](https://stellar-works-global.github.io/sku-configurator/material-sets.csv): one row per material set and code, with the material name
- [woods.csv](https://stellar-works-global.github.io/sku-configurator/woods.csv): wood codes and names
- [retired.csv](https://stellar-works-global.github.io/sku-configurator/retired.csv): retired material codes
