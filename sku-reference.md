# Stellar Works SKU reference

Plain-text reference for building and checking Stellar Works product SKUs, written so a person or an AI assistant
can work out any SKU without running the interactive configurator at https://stellar-works-global.github.io/sku-configurator/.

- Source: Master SKU List.xlsx (saved 2026-12-07). The configurator and this file are generated from it; together they
  match every SKU on its "Master SKU List" tab.
- 357 products, 229 materials, 7 wood finishes, 236,714 valid SKUs.

## How to build a SKU

A SKU is up to three segments joined by "." : `BASE[.WOOD][.MATERIAL]`. Look the product up in the Products table
below and follow its Pattern:

1. **BASE** is the product's base SKU. For Journey only (Pattern shows `{CV1/CV2/CV3}` or `{LE1/LE2/LE3}`), the
   seat-bottom choice replaces the last part of the base SKU: `JN-S210-CV` becomes `JN-S210-CV3` for Canvas Charcoal.
2. **WOOD**: when the product's Woods column is not "—", a wood segment is required. Use a wood code from the Wood
   finishes table; "ALL" means all 7 codes, otherwise only the codes listed. When it is "—", there is no wood segment.
3. **MATERIAL**: when the product's Material set is not "—", a material segment is required. Use a code listed for that
   set in the Material sets table. When it is "—", there is no material segment.
4. If the Pattern ends in `.001` instead, the SKU ends in `.001` (products with no material choice: wood-only pieces,
   fixed-finish pieces, and a few with neither wood nor material).

Nothing else is ever added. Codes are upper case. Any combination not allowed by the tables is not a valid SKU.

Price list notes such as "Oak pricing upon request" or "Leather pricing upon request" describe options that are quoted
on request only: they have no SKU in this reference. The Woods and Material set columns list every option that has one.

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

Split it on "." and match the first segment to a base SKU in the Products table (for Journey, a base ending in
CV1–3 or LE1–3). Then check each remaining segment against that product's Pattern: a wood code from its Woods column,
a material code from its Material set, or `.001`. A SKU using a code listed under Retired materials is not valid.
Some material codes contain a dot themselves (BM.001, VM.001): treat each as one code, so `BU-T110-500.BM.001` is
base `BU-T110-500` plus material `BM.001`, not a material "BM" with a `.001` ending.
Material sets with similar names are different sets: use the product's own set exactly (UPH and UPH+QT are not the same).

## Special cases

- **COM** (customer's own material): material code `CO`. The SKU stays `.CO` until the factory makes the material;
  keep the customer's fabric name or reference separately.
- **Journey**: the seat bottom (canvas CV1–3 or saddle leather LE1–3) replaces the end of the base SKU, and the last
  segment is the seat cushion, chosen from the Material set like any upholstery. The price list notes ("Seat back and
  bottom in canvas only" / "in saddle leather only") describe the seat back and bottom, not the cushion.
- **Valet**: the saddle-leather Valet pieces come in one standard leather (Saddle Leather Brown) that is not coded in the
  SKU, so they end in `.001` (e.g. `VA-CA110.WN.001`, `VA-S111.001`). No other leather colour is offered on them, and
  adding a saddle leather code makes the SKU invalid. Valet's upholstered pieces (Valet Club Chair, Valet Sofa) take a normal
  upholstery code like any other upholstered product.
- **Freja leather / woven leather and Wohlert Triangle**: saddle leather colour is the last segment (SD4001 black,
  SD4002 nude, SD4003 brown). **Freja paper cord and Wohlert Church Chair**: paper cord colour is the last segment
  (PR001 natural, PR002 black).
- **Stone**: stone tables take a stone code; some also take wood first (see Pattern). Bund side tables use their own
  stone codes (BM.001, VM.001); Atelier side tables are travertine only.
- **Collection-only materials**: a material with a collection in the Materials table's "Only for" column is offered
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
| UPH | Standard upholstery: every fabric and leather without a collection restriction, plus COM (CO) | 204 codes: CF7099, CF7102, CF7100, CF7101, CL3010, CL3012, CL3013, CL3014, AF5080, AF5081, AF5082, AF5083, CF7054, CF7038, CF7053, PF5067, PF5086, PF5087, CO, BL2003, BL2002, BL2001, BL2004, AF5002, AF5003, AF5061, CF7021, CF7022, CF7024, CF7023, CF7095, CF7097, CF7096, CF7098, CF7077, CF7074, CF7075, CF7073, CF7078, CF7076, PF5088, PF5091, PF5089, PF5090, BF6066, BF6041, BF6046, BF6043, BF6042, BF6054, BF6005, BF6007, BF6112, BF6106, CF7004, CF7006, CF7003, CF7005, CF7007, CF7008, CF7009, CF7010, BF6121, BF6016, BF6015, BF6113, BL2007, BL2006, BL2005, BL2008, CF7103, CF7106, CF7105, CF7104, BF6088, BF6089, BF6090, BF6091, AL1001, AL1004, AL1002, AL1003, AF5076, AF5077, AF5078, AF5079, PL8001, PL8002, PL8003, PL8004, PL8005, PL8006, BF6128, BF6129, BF6131, BF6130, BF6020, BF6110, BF6023, BF6060, CF7011, CF7012, CF7013, CF7014, AF5069, AF5070, AF5068, AF5071, AF5010, AF5011, AF5012, AF5013, BF6103, BF6134, BF6099, BF6132, BF6102, BF6116, AL1013, AL1011, AL1012, AL1010, CF7108, CF7109, CF7110, CF7111, CF7112, CF7107, CF7058, CF7079, CF7081, CF7080, AF5075, AF5074, AF5072, AF5073, BL2032, BL2033, BL2034, BL2031, AF1000, AF1001, AF1002, AF1003, AF1004, AF1005, AF1006, AF1007, AF1008, AF1009, AF1010, AF1011, AF1012, AF1013, AF1014, AF1015, AF1016, AF1017, AF1018, AF1019, AF1020, AF1021, AF1022, AF1023, AF1024, AF1025, AF1026, AF1027, AF1028, AF1029, AF1030, AF1031, AF1032, AF1033, AF1034, AF1035, AF1036, AF1037, AF1038, AF1039, AF1040, AF1041, AF1042, AF1043, AF1044, AF1045, AF1046, AF1047, AF1048, AF1049, AF1050, AF1051, AF1052, AF1053, AF1054, AF1055, AF1056, AF1057, AF1058, AF1059, AF1060, AF1061, AF1062, AF1063 |
| STONE | Standard stone (marbles; not travertine, not collection-only stone) | 9 codes: AM1006, BM1002, AM1003, BM1001, BM1003, AM1005, AM1001, AM1004, AM1002 |
| FAB | Fabrics only, plus COM (CO) | 174 codes: CF7099, CF7102, CF7100, CF7101, AF5080, AF5081, AF5082, AF5083, CF7054, CF7038, CF7053, PF5067, PF5086, PF5087, CO, AF5002, AF5003, AF5061, CF7021, CF7022, CF7024, CF7023, CF7095, CF7097, CF7096, CF7098, CF7077, CF7074, CF7075, CF7073, CF7078, CF7076, PF5088, PF5091, PF5089, PF5090, BF6066, BF6041, BF6046, BF6043, BF6042, BF6054, BF6005, BF6007, BF6112, BF6106, CF7004, CF7006, CF7003, CF7005, CF7007, CF7008, CF7009, CF7010, BF6121, BF6016, BF6015, BF6113, CF7103, CF7106, CF7105, CF7104, BF6088, BF6089, BF6090, BF6091, AF5076, AF5077, AF5078, AF5079, BF6128, BF6129, BF6131, BF6130, BF6020, BF6110, BF6023, BF6060, CF7011, CF7012, CF7013, CF7014, AF5069, AF5070, AF5068, AF5071, AF5010, AF5011, AF5012, AF5013, BF6103, BF6134, BF6099, BF6132, BF6102, BF6116, CF7108, CF7109, CF7110, CF7111, CF7112, CF7107, CF7058, CF7079, CF7081, CF7080, AF5075, AF5074, AF5072, AF5073, AF1000, AF1001, AF1002, AF1003, AF1004, AF1005, AF1006, AF1007, AF1008, AF1009, AF1010, AF1011, AF1012, AF1013, AF1014, AF1015, AF1016, AF1017, AF1018, AF1019, AF1020, AF1021, AF1022, AF1023, AF1024, AF1025, AF1026, AF1027, AF1028, AF1029, AF1030, AF1031, AF1032, AF1033, AF1034, AF1035, AF1036, AF1037, AF1038, AF1039, AF1040, AF1041, AF1042, AF1043, AF1044, AF1045, AF1046, AF1047, AF1048, AF1049, AF1050, AF1051, AF1052, AF1053, AF1054, AF1055, AF1056, AF1057, AF1058, AF1059, AF1060, AF1061, AF1062, AF1063 |
| TRAV | Travertine only | 2 codes: TR002, TR001 |
| STONE-BUND | BUND-only stone | 2 codes: BM.001, VM.001 |
| SADDLE | Saddle leather only | 3 codes: SD4001, SD4003, SD4002 |
| CORD | Paper cord only | 2 codes: PR002, PR001 |
| LEA | Leathers only, plus COM (CO) | 31 codes: CL3010, CL3012, CL3013, CL3014, CO, BL2003, BL2002, BL2001, BL2004, BL2007, BL2006, BL2005, BL2008, AL1001, AL1004, AL1002, AL1003, PL8001, PL8002, PL8003, PL8004, PL8005, PL8006, AL1013, AL1011, AL1012, AL1010, BL2032, BL2033, BL2034, BL2031 |
| UPH+QT | Standard upholstery (UPH) plus the QT-only materials | 205 codes: CF7099, CF7102, CF7100, CF7101, CL3010, CL3012, CL3013, CL3014, AF5080, AF5081, AF5082, AF5083, CF7054, CF7038, CF7053, PF5067, PF5086, PF5087, CO, BL2003, BL2002, BL2001, BL2004, AF5002, AF5003, AF5061, CF7021, CF7022, CF7024, CF7023, CF7095, CF7097, CF7096, CF7098, CF7077, CF7074, CF7075, CF7073, CF7078, CF7076, PF5088, PF5091, PF5089, PF5090, BF6066, BF6041, BF6046, BF6043, BF6042, BF6054, BF6005, BF6007, BF6112, BF6106, CF7004, CF7006, CF7003, CF7005, CF7007, CF7008, CF7009, CF7010, BF6121, BF6016, BF6015, BF6113, BL2007, BL2006, BL2005, BL2008, CF7103, CF7106, CF7105, CF7104, BF6088, BF6089, BF6090, BF6091, AL1001, AL1004, AL1002, AL1003, AF5076, AF5077, AF5078, AF5079, PL8001, PL8002, PL8003, PL8004, PL8005, PL8006, BF6128, BF6129, BF6131, BF6130, BF6020, BF6110, BF6023, BF6060, CF7011, CF7012, CF7013, CF7014, AF5069, AF5070, AF5068, AF5071, AF5010, AF5011, AF5012, AF5013, BF6103, BF6134, BF6099, BF6132, BF6102, BF6116, CF7029, AL1013, AL1011, AL1012, AL1010, CF7108, CF7109, CF7110, CF7111, CF7112, CF7107, CF7058, CF7079, CF7081, CF7080, AF5075, AF5074, AF5072, AF5073, BL2032, BL2033, BL2034, BL2031, AF1000, AF1001, AF1002, AF1003, AF1004, AF1005, AF1006, AF1007, AF1008, AF1009, AF1010, AF1011, AF1012, AF1013, AF1014, AF1015, AF1016, AF1017, AF1018, AF1019, AF1020, AF1021, AF1022, AF1023, AF1024, AF1025, AF1026, AF1027, AF1028, AF1029, AF1030, AF1031, AF1032, AF1033, AF1034, AF1035, AF1036, AF1037, AF1038, AF1039, AF1040, AF1041, AF1042, AF1043, AF1044, AF1045, AF1046, AF1047, AF1048, AF1049, AF1050, AF1051, AF1052, AF1053, AF1054, AF1055, AF1056, AF1057, AF1058, AF1059, AF1060, AF1061, AF1062, AF1063 |

## Materials

Grade is the material's grade (A+, A, B, C, PU = PU leather); Price grade is the grade used for pricing.

| Code | Name | Type | Grade | Price grade | Only for | In sets |
|---|---|---|---|---|---|---|
| AM1006 | Agira Marble | Stone | A | A |  | STONE |
| CF7099 | Autumn 0101 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7102 | Autumn 0191 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7100 | Autumn 0751 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7101 | Autumn 0791 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CL3010 | Bellagio 2 Black 7925 | Leather | C | C |  | UPH, LEA, UPH+QT |
| CL3012 | Bellagio 2 Cream 8805 | Leather | C | C |  | UPH, LEA, UPH+QT |
| CL3013 | Bellagio 2 Dark Brown 4501 | Leather | C | C |  | UPH, LEA, UPH+QT |
| CL3014 | Bellagio 2 Quartz 5070 | Leather | C | C |  | UPH, LEA, UPH+QT |
| BM.001 | Black Marquina Marble | Stone | B | B | Bund | STONE-BUND |
| BM1002 | Black Marquina Marble | Stone | B | B |  | STONE |
| PR002 | Black Paper Cord | Paper Cord | — | — |  | CORD |
| AM1003 | Blue Galaxy Marble | Stone | A | A |  | STONE |
| TR002 | Brushed Noce Travertine | Stone | — | — |  | TRAV |
| TR001 | Brushed Silver Travertine | Stone | — | — |  | TRAV |
| AF5080 | Calma 02 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5081 | Calma 07 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5082 | Calma 51 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5083 | Calma 53 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| BM1001 | Camellia White Marble | Stone | B | B |  | STONE |
| CF7054 | Canvas Charcoal | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CV3 | Canvas Charcoal | Fabric | — | — | Journey | Journey seat bottom only (not a material code) |
| CF7038 | Canvas Natural | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CV1 | Canvas Natural | Fabric | — | — | Journey | Journey seat bottom only (not a material code) |
| CF7053 | Canvas Oatmeal | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CV2 | Canvas Oatmeal | Fabric | — | — | Journey | Journey seat bottom only (not a material code) |
| BM1003 | China Dark Emperador Marble | Stone | B | B |  | STONE |
| PF5067 | Cifrado 0121 | Fabric | A+ | A |  | UPH, FAB, UPH+QT |
| PF5086 | Cifrado 0231 | Fabric | A+ | A |  | UPH, FAB, UPH+QT |
| PF5087 | Cifrado 0771 | Fabric | A+ | A |  | UPH, FAB, UPH+QT |
| CO | COM | COM | — | COM |  | UPH, FAB, LEA, UPH+QT |
| BL2003 | Crystal Baltic 3814 | Leather | B | B |  | UPH, LEA, UPH+QT |
| BL2002 | Crystal Black 9893 | Leather | B | B |  | UPH, LEA, UPH+QT |
| BL2001 | Crystal Chestnut 8042 | Leather | B | B |  | UPH, LEA, UPH+QT |
| BL2004 | Crystal Wolf 3386 | Leather | B | B |  | UPH, LEA, UPH+QT |
| AF5002 | Divina Melange 3 0120 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5003 | Divina Melange 3 0170 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5061 | Divina Melange 3 0731 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| CF7021 | Era CSE02 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7022 | Era CSE13 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7024 | Era CSE14 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7023 | Era CSE45 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7095 | Guest 0210 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7097 | Guest 0270 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7096 | Guest 0360 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7098 | Guest 0780 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| AM1005 | Indian Green Marble | Stone | A | A |  | STONE |
| CF7077 | Jade 101 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7074 | Jade 501 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7075 | Jade 508 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7073 | Jade 612 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7078 | Jade 800 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7076 | Jade 910 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| PF5088 | Keiga 0112 | Fabric | A+ | A |  | UPH, FAB, UPH+QT |
| PF5091 | Keiga 0182 | Fabric | A+ | A |  | UPH, FAB, UPH+QT |
| PF5089 | Keiga 0242 | Fabric | A+ | A |  | UPH, FAB, UPH+QT |
| PF5090 | Keiga 0382 | Fabric | A+ | A |  | UPH, FAB, UPH+QT |
| BF6066 | L493 Sanfor Flax 0024 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6041 | L493 Sanfor Natural 0023 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6046 | L493 Sanfor Nickel 3475 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6043 | L493 Sanfor Oatmeal 0003 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6042 | L493 Sanfor Oyster 0021 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6054 | L493 Sanfor Putty 3479 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| AM1001 | Lilac Marble | Stone | A | A |  | STONE |
| BF6005 | Main Line Flax MLF20 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6007 | Main Line Flax MLF36 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6112 | Main Line Flax MLF49 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6106 | Main Line Flax MLF53 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| CF7004 | Manhattan 600 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7006 | Manhattan 801 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7003 | Manhattan 804 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7005 | Manhattan 805 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7007 | Medley 60003 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7008 | Medley 60004 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7009 | Medley 60999 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7010 | Medley 61002 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| BF6121 | Messenger 063 Squall | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6016 | Messenger 077 Ash | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6015 | Messenger 081 Husk | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6113 | Messenger 087 Everglade | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BL2007 | Milano Black 2522 | Leather | B | B |  | UPH, LEA, UPH+QT |
| BL2006 | Milano Brown 0972 | Leather | B | B |  | UPH, LEA, UPH+QT |
| BL2005 | Milano Ivory 5020 | Leather | B | B |  | UPH, LEA, UPH+QT |
| BL2008 | Milano Quartz 2123 | Leather | B | B |  | UPH, LEA, UPH+QT |
| CF7103 | Myra 180001 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7106 | Myra 380005 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7105 | Myra 380021 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7104 | Myra 389003 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| PR001 | Natural Paper Cord | Paper Cord | — | — |  | CORD |
| BF6088 | Naveli 0133 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6089 | Naveli 0393 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6090 | Naveli 0443 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6091 | Naveli 0723 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| AL1001 | Newcastle Black New 65 | Leather | A | A |  | UPH, LEA, UPH+QT |
| AL1004 | Newcastle Charcoal New 1365 | Leather | A | A |  | UPH, LEA, UPH+QT |
| AL1002 | Newcastle Dark Brown New 25 | Leather | A | A |  | UPH, LEA, UPH+QT |
| AL1003 | Newcastle Green New 35 | Leather | A | A |  | UPH, LEA, UPH+QT |
| AF5076 | Noah 05 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5077 | Noah 35 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5078 | Noah 47 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5079 | Noah 53 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| PL8001 | Omega Black | Leather | PU | C |  | UPH, LEA, UPH+QT |
| PL8002 | Omega Dark Brown | Leather | PU | C |  | UPH, LEA, UPH+QT |
| PL8003 | Omega Grey | Leather | PU | C |  | UPH, LEA, UPH+QT |
| PL8004 | Omega Ice | Leather | PU | C |  | UPH, LEA, UPH+QT |
| PL8005 | Omega Tabac | Leather | PU | C |  | UPH, LEA, UPH+QT |
| PL8006 | Omega Toffee | Leather | PU | C |  | UPH, LEA, UPH+QT |
| BF6128 | Re-Wool 2 0128 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6129 | Re-Wool 2 0377 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6131 | Re-Wool 2 0797 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6130 | Re-Wool 2 0977 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6020 | Remix 3 0133 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6110 | Remix 3 0152 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6023 | Remix 3 0356 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6060 | Remix 3 0906 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| CF7011 | Revive 1 0164 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7012 | Revive 1 0184 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7013 | Revive 1 0194 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7014 | Revive 1 0324 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| SD4001 | Saddle Leather Black | Saddle Leather | — | — |  | SADDLE |
| LE1 | Saddle Leather Black | Leather | — | — | Journey | Journey seat bottom only (not a material code) |
| SD4003 | Saddle Leather Brown | Saddle Leather | — | — |  | SADDLE |
| LE3 | Saddle Leather Brown | Leather | — | — | Journey | Journey seat bottom only (not a material code) |
| SD4002 | Saddle Leather Nude | Saddle Leather | — | — |  | SADDLE |
| LE2 | Saddle Leather Nude | Leather | — | — | Journey | Journey seat bottom only (not a material code) |
| AF5069 | Savanna 0122 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5070 | Savanna 0152 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5068 | Savanna 0202 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5071 | Savanna 0292 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5010 | Steelcut Trio 3 0124 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5011 | Steelcut Trio 3 0213 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5012 | Steelcut Trio 3 0383 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5013 | Steelcut Trio 3 0796 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| BF6103 | Sunhill Amethyst SH-31 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6134 | Sunhill Dark Grey Spinel SH-39 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6099 | Sunhill Imperial SH-08 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6132 | Sunhill Keshi Pearl SH-01 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6102 | Sunhill Peridot SH-16 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| BF6116 | Sunhill Smokey Crystal SH-38 | Fabric | B | B |  | UPH, FAB, UPH+QT |
| CF7029 | Swallow Grid 8291-04 | Fabric | C | C | QT | UPH+QT |
| AL1013 | Tapas Basalt TP8034 | Leather | A | A |  | UPH, LEA, UPH+QT |
| AL1011 | Tapas Beaver TP8030 | Leather | A | A |  | UPH, LEA, UPH+QT |
| AL1012 | Tapas Capers TP8048 | Leather | A | A |  | UPH, LEA, UPH+QT |
| AL1010 | Tapas Dry Leaf TP8052 | Leather | A | A |  | UPH, LEA, UPH+QT |
| CF7108 | Thames 102 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7109 | Thames 602 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7110 | Thames 800 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7111 | Thames 804 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7112 | Thames 805 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7107 | Thames 902 | Fabric | C | C |  | UPH, FAB, UPH+QT |
| AM1004 | Verde Alpi Marble | Stone | A | A |  | STONE |
| VM.001 | White Volakas Marble | Stone | A | A | Bund | STONE-BUND |
| AM1002 | White Volakas Marble | Stone | A | A |  | STONE |
| CF7058 | Wool Roll H2267-1A | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7079 | Wool Roll H2267-3A | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7081 | Wool Roll H3219-2A | Fabric | C | C |  | UPH, FAB, UPH+QT |
| CF7080 | Wool Roll H3219-7A | Fabric | C | C |  | UPH, FAB, UPH+QT |
| AF5075 | Yoredale UDA 01 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5074 | Yoredale UDA 06 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5072 | Yoredale UDA 29 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| AF5073 | Yoredale UDA 36 | Fabric | A | A |  | UPH, FAB, UPH+QT |
| BL2032 | York Cloudy Sky 7035 | Leather | B | B |  | UPH, LEA, UPH+QT |
| BL2033 | York Creek 7024 | Leather | B | B |  | UPH, LEA, UPH+QT |
| BL2034 | York Pine Forest 7029 | Leather | B | B |  | UPH, LEA, UPH+QT |
| BL2031 | York Snow Fox 7068 | Leather | B | B |  | UPH, LEA, UPH+QT |
| AF1000 | Fabric 113 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1001 | Fabric 114 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1002 | Fabric 115 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1003 | Fabric 116 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1004 | Fabric 117 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1005 | Fabric 118 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1006 | Fabric 119 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1007 | Fabric 120 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1008 | Fabric 121 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1009 | Fabric 122 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1010 | Fabric 123 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1011 | Fabric 124 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1012 | Fabric 125 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1013 | Fabric 126 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1014 | Fabric 127 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1015 | Fabric 128 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1016 | Fabric 129 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1017 | Fabric 130 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1018 | Fabric 131 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1019 | Fabric 132 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1020 | Fabric 133 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1021 | Fabric 134 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1022 | Fabric 135 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1023 | Fabric 136 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1024 | Fabric 137 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1025 | Fabric 138 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1026 | Fabric 139 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1027 | Fabric 140 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1028 | Fabric 141 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1029 | Fabric 142 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1030 | Fabric 143 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1031 | Fabric 144 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1032 | Fabric 145 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1033 | Fabric 146 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1034 | Fabric 147 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1035 | Fabric 148 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1036 | Fabric 149 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1037 | Fabric 150 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1038 | Fabric 151 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1039 | Fabric 152 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1040 | Fabric 153 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1041 | Fabric 154 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1042 | Fabric 155 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1043 | Fabric 156 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1044 | Fabric 157 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1045 | Fabric 158 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1046 | Fabric 159 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1047 | Fabric 160 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1048 | Fabric 161 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1049 | Fabric 162 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1050 | Fabric 163 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1051 | Fabric 164 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1052 | Fabric 165 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1053 | Fabric 166 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1054 | Fabric 167 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1055 | Fabric 168 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1056 | Fabric 169 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1057 | Fabric 170 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1058 | Fabric 171 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1059 | Fabric 172 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1060 | Fabric 173 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1061 | Fabric 174 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1062 | Fabric 175 | Fabric | — | — |  | UPH, FAB, UPH+QT |
| AF1063 | Fabric 176 | Fabric | — | — |  | UPH, FAB, UPH+QT |

## Products

Woods: "ALL" = every wood code, "—" = no wood segment. Material set: see Material sets, "—" = no material segment.
Valid SKUs = the number of combinations the Pattern allows (seat-bottom options × woods × materials).

| Collection | Product | Base SKU | Pattern | Woods | Material set | Valid SKUs | Price list note |
|---|---|---|---|---|---|---|---|
| Alva | Alva Lounge Chair | BR-S111 | `BR-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Alva | Alva Ottoman | BR-S510 | `BR-S510.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Alva | Alva Sofa | BR-S421 | `BR-S421.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Club Chair | AR-S110 | `AR-S110.{MATERIAL}` | — | UPH | 204 |  |
| Arc | Arc Coffee Table | AR-T210 | `AR-T210.{WOOD}.{MATERIAL}` | ALL | STONE | 63 |  |
| Arc | Arc Lounge Chair | AR-S111 | `AR-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Lounge Chair High Back | AR-S121 | `AR-S121.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Lounge Chair High Back with Tablet | AR-S122 | `AR-S122.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Lounge Chair with Tablet | AR-S112 | `AR-S112.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa One-Seater High Back Middle | AR-S411-M | `AR-S411-M.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa One-Seater Middle | AR-S431-M | `AR-S431-M.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa Three-Seater | AR-S420 | `AR-S420.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa Two-Seater | AR-S430 | `AR-S430.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa Two-Seater High Back | AR-S410 | `AR-S410.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa Two-Seater High Back Left | AR-S410-L | `AR-S410-L.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa Two-Seater High Back Middle | AR-S410-M | `AR-S410-M.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa Two-Seater High Back Right | AR-S410-R | `AR-S410-R.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa Two-Seater Left | AR-S430-L | `AR-S430-L.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa Two-Seater Middle | AR-S430-M | `AR-S430-M.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arc | Arc Sofa Two-Seater Right | AR-S430-R | `AR-S430-R.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Arden | Arden Dining Table Washi Paper | AD-T410-WA | `AD-T410-WA.{WOOD}.001` | ALL | — | 7 |  |
| Arden | Arden Dining Table Wood | AD-T410-WD | `AD-T410-WD.{WOOD}.001` | ALL | — | 7 |  |
| Atelier | Atelier Armrest Tray | AT-T510 | `AT-T510.{WOOD}.001` | ALL | — | 7 |  |
| Atelier | Atelier Center Leg | AT-S411 | `AT-S411.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Center Skirt | AT-S410 | `AT-S410.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Center Tray Leg | AT-T521 | `AT-T521.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Center Tray Skirt | AT-T520 | `AT-T520.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Chaise Lounge Left Leg | AT-S431-L | `AT-S431-L.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Chaise Lounge Left Skirt | AT-S430-L | `AT-S430-L.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Chaise Lounge Right Leg | AT-S431-R | `AT-S431-R.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Chaise Lounge Right Skirt | AT-S430-R | `AT-S430-R.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Coffee Table Large | AT-T210-1200 | `AT-T210-1200.{WOOD}.001` | ALL | — | 7 |  |
| Atelier | Atelier Coffee Table Small | AT-T210-800 | `AT-T210-800.{WOOD}.001` | ALL | — | 7 |  |
| Atelier | Atelier Corner Leg | AT-S421 | `AT-S421.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Corner Skirt | AT-S420 | `AT-S420.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Corner Tray Leg | AT-T531 | `AT-T531.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Corner Tray Skirt | AT-T530 | `AT-T530.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Ottoman Half Leg | AT-S521 | `AT-S521.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Ottoman Half Skirt | AT-S530 | `AT-S530.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Ottoman Leg | AT-S511 | `AT-S511.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Ottoman Skirt | AT-S510 | `AT-S510.{WOOD}.{MATERIAL}` | ALL | FAB | 1,218 | Leather pricing upon request. |
| Atelier | Atelier Side Table Large | AT-T110-600 | `AT-T110-600.{MATERIAL}` | — | TRAV | 2 | Only available in Travertine. |
| Atelier | Atelier Side Table Small | AT-T110-450 | `AT-T110-450.{MATERIAL}` | — | TRAV | 2 | Only available in Travertine. |
| Aya | Aya Dining Armchair | AY-S211 | `AY-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Aya | Aya Dining Chair | AY-S210 | `AY-S210.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Aya | Aya Dining Table W1800 | AY-T410-1800 | `AY-T410-1800.{WOOD}.001` | ALL | — | 7 |  |
| Aya | Aya Dining Table W2400 | AY-T410-2400 | `AY-T410-2400.{WOOD}.001` | ALL | — | 7 |  |
| Aya | Aya Lounge Chair | AY-S111 | `AY-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Blink | Blink Bar Stool | BL-S610-750 | `BL-S610-750.{MATERIAL}` | — | UPH | 204 |  |
| Blink | Blink Cafe Table | BL-T310-750-WD | `BL-T310-750-WD.{WOOD}.001` | ALL | — | 7 |  |
| Blink | Blink Coffee Table Oval | BL-T220-1775-WD | `BL-T220-1775-WD.{WOOD}.001` | ALL | — | 7 |  |
| Blink | Blink Console | BL-T710 | `BL-T710.{WOOD}.001` | ALL | — | 7 |  |
| Blink | Blink Counter Stool | BL-S610-610 | `BL-S610-610.{MATERIAL}` | — | UPH | 204 |  |
| Blink | Blink Dining Chair | BL-S210 | `BL-S210.{MATERIAL}` | — | UPH | 204 |  |
| Blink | Blink Lounge Chair | BL-S410 | `BL-S410.{MATERIAL}` | — | UPH | 204 |  |
| Blink | Blink Sofa Two-Seater | BL-S420 | `BL-S420.{MATERIAL}` | — | UPH | 204 |  |
| Blink | Blink Vanity | BL-T720 | `BL-T720.{WOOD}.001` | ALL | — | 7 |  |
| Blink | Blink Vanity Stool | BL-S610-470 | `BL-S610-470.{MATERIAL}` | — | UPH | 204 |  |
| Boyd | Boyd Bar Chair | BR-S310-760 | `BR-S310-760.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Boyd | Boyd Counter Chair | BR-S310-610 | `BR-S310-610.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Boyd | Boyd Dining Chair | BR-S220 | `BR-S220.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Boyd | Boyd Dining Table Round | BR-T420-R760-WD | `BR-T420-R760-WD.{WOOD}.001` | ALL | — | 7 |  |
| Boyd | Boyd Dining Table Square | BR-T420-S760-WD | `BR-T420-S760-WD.{WOOD}.001` | ALL | — | 7 |  |
| Bruno | Bruno Lounge Chair | BN-S111 | `BN-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Bund | Bund Bar Chair | BU-S310-750 | `BU-S310-750.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Bund | Bund Counter Chair | BU-S310-610 | `BU-S310-610.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Bund | Bund Dining Chair | BU-S210 | `BU-S210.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Bund | Bund Lounge Chair | BU-S111 | `BU-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Bund | Bund Side Table Large | BU-T110-560 | `BU-T110-560.{MATERIAL}` | — | STONE-BUND | 2 |  |
| Bund | Bund Side Table Small | BU-T110-500 | `BU-T110-500.{MATERIAL}` | — | STONE-BUND | 2 |  |
| Cabinet of Curiosity | Cabinet of Curiosity Dress | COC-C120 | `COC-C120.{WOOD}.001` | ALL | — | 7 |  |
| Cabinet of Curiosity | Cabinet of Curiosity Read | COC-C100 | `COC-C100.{WOOD}.001` | ALL | — | 7 |  |
| Carlo | Carlo Cotton Club Bench | CF-S121 | `CF-S121.{MATERIAL}` | — | UPH | 204 |  |
| Carlo | Carlo Cotton Club Lounge Chair | CF-S111 | `CF-S111.{MATERIAL}` | — | UPH | 204 |  |
| Carlo | Carlo Ran Library | CF-SF110 | `CF-SF110.{WOOD}.001` | ALL | — | 7 |  |
| Charlie | Charlie Bar Chair | CE-S311-750 | `CE-S311-750.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Charlie | Charlie Bench | CE-S611 | `CE-S611.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Charlie | Charlie Dining Chair | CE-S211 | `CE-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Chillax | Chillax Lounge Chair | CH-S131 | `CH-S131.{WOOD}.{MATERIAL}` | WN, WS | UPH | 408 | Oak pricing upon request. |
| Chillax | Chillax Lounge Chair High Back | CH-S141 | `CH-S141.{WOOD}.{MATERIAL}` | WN, WS | UPH | 408 | Oak pricing upon request. |
| Crawford | Crawford Dining Chair Soft | CR-S220 | `CR-S220.{MATERIAL}` | — | UPH | 204 |  |
| Crawford | Crawford Dining Chair Upholstered | CR-S210-UP | `CR-S210-UP.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Crawford | Crawford Dining Chair Wood | CR-S210-WD | `CR-S210-WD.{WOOD}.001` | ALL | — | 7 |  |
| Crawford | Crawford Dining Table | CR-T410-1600 | `CR-T410-1600.{WOOD}.001` | ALL | — | 7 |  |
| Crawford | Crawford Lazy Susan | CR-T400-A3 | `CR-T400-A3.{WOOD}.001` | ALL | — | 7 |  |
| Crawford | Crawford Lounge Chair | CR-S111-R2 | `CR-S111-R2.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Crawford | Crawford Sofa | CR-S421-R2 | `CR-S421-R2.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Discipline | Discipline Sofa Corner Left | DS-S420-L | `DS-S420-L.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Discipline | Discipline Sofa Corner Right | DS-S420-R | `DS-S420-R.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Discipline | Discipline Sofa Half Back Left | DS-S430-L | `DS-S430-L.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Discipline | Discipline Sofa Half Back Right | DS-S430-R | `DS-S430-R.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Discipline | Discipline Sofa Side Table | DS-S400-A1 | `DS-S400-A1.001` | — | — | 1 |  |
| Discipline | Discipline Sofa Straight | DS-S410 | `DS-S410.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Dowry | Dowry Cabinet I | DO-C110 | `DO-C110.{WOOD}.001` | ALL | — | 7 |  |
| Dowry | Dowry Cabinet II | DO-C120 | `DO-C120.{WOOD}.001` | ALL | — | 7 |  |
| Dowry | Dowry Cabinet III | DO-C130 | `DO-C130.{WOOD}.001` | ALL | — | 7 |  |
| Eclipse | Eclipse Coffee Table Large | WG-T210-L | `WG-T210-L.{WOOD}.{MATERIAL}` | ALL | STONE | 63 |  |
| Eclipse | Eclipse Coffee Table Small | WG-T210-S | `WG-T210-S.{WOOD}.{MATERIAL}` | ALL | STONE | 63 |  |
| Eclipse | Eclipse Side Table | WG-T110 | `WG-T110.{WOOD}.{MATERIAL}` | ALL | STONE | 63 |  |
| Exchange | Exchange Bar Chair | EX-S311-R3-750 | `EX-S311-R3-750.{WOOD}.001` | ALL | — | 7 |  |
| Exchange | Exchange Counter Chair | EX-S311-R3-610 | `EX-S311-R3-610.{WOOD}.001` | ALL | — | 7 |  |
| Exchange | Exchange Dining Chair | EX-S211-R3 | `EX-S211-R3.{WOOD}.001` | ALL | — | 7 |  |
| Exchange | Exchange Dining Chair High Back | EX-S231-R3 | `EX-S231-R3.{WOOD}.001` | ALL | — | 7 |  |
| Exchange | Exchange Dining Chair, Bar Chair, Back Cushion | EX-S200-A1 | `EX-S200-A1.{MATERIAL}` | — | UPH | 204 |  |
| Exchange | Exchange Dining, Bar, High Back Chair Seat Cushion | EX-S200-A2 | `EX-S200-A2.{MATERIAL}` | — | UPH | 204 |  |
| Exchange | Exchange Lounge Chair | EX-S111-R3 | `EX-S111-R3.{WOOD}.001` | ALL | — | 7 |  |
| Exchange | Exchange Lounge Chair Back Cushion | EX-S100-A1 | `EX-S100-A1.{MATERIAL}` | — | UPH | 204 |  |
| Exchange | Exchange Lounge Chair Seat Cushion | EX-S100-A2 | `EX-S100-A2.{MATERIAL}` | — | UPH | 204 |  |
| Frank | Frank Dining Chair | FN-S211 | `FN-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Freja | Freja Bar Stool Leather | FE-S320-LE | `FE-S320-LE.{WOOD}.{MATERIAL}` | ALL | SADDLE | 21 | Only available in saddle leather. |
| Freja | Freja Bar Stool Paper Cord | FE-S320-PC | `FE-S320-PC.{WOOD}.{MATERIAL}` | ALL | CORD | 14 | Paper cord seat. |
| Freja | Freja Bar Stool Woven Leather | FE-S320-LS | `FE-S320-LS.{WOOD}.{MATERIAL}` | ALL | SADDLE | 21 | Only available in saddle leather. |
| Freja | Freja Bench Leather | FE-S620-LE | `FE-S620-LE.{WOOD}.{MATERIAL}` | ALL | SADDLE | 21 | Only available in saddle leather. |
| Freja | Freja Bench Paper Cord | FE-S620-PC | `FE-S620-PC.{WOOD}.{MATERIAL}` | ALL | CORD | 14 | Paper cord seat. |
| Freja | Freja Bench Woven Leather | FE-S620-LS | `FE-S620-LS.{WOOD}.{MATERIAL}` | ALL | SADDLE | 21 | Only available in saddle leather. |
| Freja | Freja Counter Stool Leather | FE-S310-LE | `FE-S310-LE.{WOOD}.{MATERIAL}` | ALL | SADDLE | 21 | Only available in saddle leather. |
| Freja | Freja Counter Stool Paper Cord | FE-S310-PC | `FE-S310-PC.{WOOD}.{MATERIAL}` | ALL | CORD | 14 | Paper cord seat. |
| Freja | Freja Counter Stool Woven Leather | FE-S310-LS | `FE-S310-LS.{WOOD}.{MATERIAL}` | ALL | SADDLE | 21 | Only available in saddle leather. |
| Freja | Freja Stool Leather | FE-S610-LE | `FE-S610-LE.{WOOD}.{MATERIAL}` | ALL | SADDLE | 21 | Only available in saddle leather. |
| Freja | Freja Stool Paper Cord | FE-S610-PC | `FE-S610-PC.{WOOD}.{MATERIAL}` | ALL | CORD | 14 | Paper cord seat. |
| Freja | Freja Stool Woven Leather | FE-S610-LS | `FE-S610-LS.{WOOD}.{MATERIAL}` | ALL | SADDLE | 21 | Only available in saddle leather. |
| Hugo | Hugo Bar Chair | WG-S310-750 | `WG-S310-750.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Hugo | Hugo Counter Chair | WG-S310-660 | `WG-S310-660.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Hugo | Hugo Dining Armchair | WG-S211 | `WG-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Hugo | Hugo Dining Chair | WG-S210 | `WG-S210.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Hugo | Hugo Dining Chair Slim | WG-S210-S | `WG-S210-S.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Industry | Industry Bar Chair | IN-S310-750 | `IN-S310-750.{MATERIAL}` | — | UPH | 204 |  |
| Industry | Industry Counter Chair | IN-S310-610 | `IN-S310-610.{MATERIAL}` | — | UPH | 204 |  |
| Industry | Industry Dining Armchair | IN-S211 | `IN-S211.{MATERIAL}` | — | UPH | 204 |  |
| Industry | Industry Dining Chair | IN-S210 | `IN-S210.{MATERIAL}` | — | UPH | 204 |  |
| Industry | Industry Lounge Chair | IN-S111 | `IN-S111.{MATERIAL}` | — | UPH | 204 |  |
| Infinity | Infinity Ottoman | IF-S510 | `IF-S510.{MATERIAL}` | — | UPH | 204 |  |
| Infinity | Infinity Sofa Arm Left | IF-S450-L | `IF-S450-L.{MATERIAL}` | — | UPH | 204 |  |
| Infinity | Infinity Sofa Arm Right | IF-S450-R | `IF-S450-R.{MATERIAL}` | — | UPH | 204 |  |
| Infinity | Infinity Sofa Backless | IF-S430 | `IF-S430.{MATERIAL}` | — | UPH | 204 |  |
| Infinity | Infinity Sofa Corner | IF-S420 | `IF-S420.{MATERIAL}` | — | UPH | 204 |  |
| Infinity | Infinity Sofa End Left | IF-S440-L | `IF-S440-L.{MATERIAL}` | — | UPH | 204 |  |
| Infinity | Infinity Sofa End Right | IF-S440-R | `IF-S440-R.{MATERIAL}` | — | UPH | 204 |  |
| Infinity | Infinity Sofa Straight | IF-S410 | `IF-S410.{MATERIAL}` | — | UPH | 204 |  |
| Inter | Inter Coat Hanger | IT-V110 | `IT-V110.{WOOD}.001` | ALL | — | 7 |  |
| Inter | Inter Console | IT-T310 | `IT-T310.{WOOD}.001` | ALL | — | 7 |  |
| James | James Bar Cart | JA-CA110 | `JA-CA110.{WOOD}.001` | WN, WS | — | 2 | Oak pricing upon request. |
| James | James Folding Stool | JA-S610 | `JA-S610.{WOOD}.{MATERIAL}` | WN, WS | UPH | 408 | Oak pricing upon request. |
| Jona | Jona Dining Armchair | JO-S211 | `JO-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Jona | Jona Dining Chair | JO-S210 | `JO-S210.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Journey | Journey Dining Armchair Canvas | JN-S211-CV | `JN-S211-{CV1/CV2/CV3}.{WOOD}.{MATERIAL}` | ALL | UPH | 4,284 | Seat back and bottom in canvas only. Leather pricing upon request. |
| Journey | Journey Dining Armchair Leather | JN-S211-LE | `JN-S211-{LE1/LE2/LE3}.{WOOD}.{MATERIAL}` | ALL | UPH | 4,284 | Seat back and bottom in saddle leather only. Fabric pricing upon request. |
| Journey | Journey Dining Chair Canvas | JN-S210-CV | `JN-S210-{CV1/CV2/CV3}.{WOOD}.{MATERIAL}` | ALL | UPH | 4,284 | Seat back and bottom in canvas only. Leather pricing upon request. |
| Journey | Journey Dining Chair Leather | JN-S210-LE | `JN-S210-{LE1/LE2/LE3}.{WOOD}.{MATERIAL}` | ALL | UPH | 4,284 | Seat back and bottom in saddle leather only. Fabric pricing upon request. |
| Kite | Kite Lounge Chair Deep | KT-S110-D | `KT-S110-D.{MATERIAL}` | — | UPH | 204 |  |
| Kite | Kite Lounge Chair Deep High Back | KT-S120-D | `KT-S120-D.{MATERIAL}` | — | UPH | 204 |  |
| Kite | Kite Lounge Chair Narrow | KT-S110-N | `KT-S110-N.{MATERIAL}` | — | UPH | 204 |  |
| Kite | Kite Lounge Chair Narrow High Back | KT-S120-N | `KT-S120-N.{MATERIAL}` | — | UPH | 204 |  |
| Laval | Laval Dining Chair | LA-S220 | `LA-S220.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Laval | Laval Writing Desk | LA-T721 | `LA-T721.{WOOD}.{MATERIAL}` | ALL | LEA | 217 | Available in leather only. |
| Lenox | Lenox Dining Table | BR-T410-2100 | `BR-T410-2100.{WOOD}.001` | ALL | — | 7 |  |
| Lunar | Lunar Bar Chair | LN-S311-750 | `LN-S311-750.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Lunar | Lunar Coffee Table | LN-T210-1200-02 | `LN-T210-1200-02.{WOOD}.001` | ALL | — | 7 |  |
| Lunar | Lunar Coffee Table Square | LN-T220-800-02 | `LN-T220-800-02.{WOOD}.001` | ALL | — | 7 |  |
| Lunar | Lunar Dining Chair Large | LN-S221-L | `LN-S221-L.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Lunar | Lunar Dining Chair Small | LN-S221-S | `LN-S221-S.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Lunar | Lunar Dining Table W1600 | LN-T410-1600 | `LN-T410-1600.{WOOD}.001` | ALL | — | 7 |  |
| Lunar | Lunar Dining Table W1800 | LN-T410-1800 | `LN-T410-1800.{WOOD}.001` | ALL | — | 7 |  |
| Lunar | Lunar Dining Table W2100 | LN-T410-2100 | `LN-T410-2100.{WOOD}.001` | ALL | — | 7 |  |
| Lunar | Lunar Dining Table W2400 | LN-T410-2400 | `LN-T410-2400.{WOOD}.001` | ALL | — | 7 |  |
| Lunar | Lunar Lounge Chair High Back | LN-S121 | `LN-S121.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Lunar | Lunar Lounge Chair Large | LN-S111-L | `LN-S111-L.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Lunar | Lunar Lounge Chair Small | LN-S121-S | `LN-S121-S.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Lunar | Lunar Side Table | LN-T110-500-02 | `LN-T110-500-02.{WOOD}.001` | ALL | — | 7 |  |
| Lunar | Lunar Sofa | LN-S411 | `LN-S411.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Lyrical | Lyrical Side Table High | LY-T110-550 | `LY-T110-550.{WOOD}.001` | ALL | — | 7 |  |
| Lyrical | Lyrical Side Table Large | LY-T110-700 | `LY-T110-700.{WOOD}.001` | ALL | — | 7 |  |
| Lyrical | Lyrical Side Table Small | LY-T110-450 | `LY-T110-450.{WOOD}.001` | ALL | — | 7 |  |
| Mandarin | Mandarin Bench | MA-S610 | `MA-S610.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Mandarin | Mandarin Dining Chair | MA-S211 | `MA-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Mandarin | Mandarin Dining Table W2100 | MA-T410-2100 | `MA-T410-2100.{WOOD}.001` | ALL | — | 7 |  |
| Mandarin | Mandarin Dining Table W2400 | MA-T410-2400 | `MA-T410-2400.{WOOD}.001` | ALL | — | 7 |  |
| Mandarin | Mandarin Lounge Chair | MA-S111 | `MA-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Marea | Marea Coffee Table | MR-T210-980 | `MR-T210-980.{WOOD}.001` | ALL | — | 7 |  |
| Marea | Marea Dining Armchair | MR-S211 | `MR-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Marea | Marea Dining Chair | MR-S210 | `MR-S210.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Marea | Marea Dining Table | MR-T410-1600 | `MR-T410-1600.{WOOD}.001` | ALL | — | 7 |  |
| Marea | Marea Lounge Chair | MR-S111 | `MR-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Marea | Marea Ottoman | MR-S510 | `MR-S510.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Marea | Marea Side Table | MR-T110-400 | `MR-T110-400.{WOOD}.001` | ALL | — | 7 |  |
| Ming | Ming Dining Chair | MI-S211 | `MI-S211.{WOOD}.001` | ALL | — | 7 |  |
| Mr. B | Mr. B Bar Chair Swivel | MB-S310-750 | `MB-S310-750.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Mr. B | Mr. B Bench | MB-S121 | `MB-S121.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Mr. B | Mr. B Dining Chair | MB-S210 | `MB-S210.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Mr. B | Mr. B Lounge Chair | MB-S111 | `MB-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Nagi | Nagi HiFi Cabinet Leather | NA-C110-LE | `NA-C110-LE.{WOOD}.{MATERIAL}` | ALL | LEA | 217 | Not in 2026 price list; leather only per user. |
| Nagi | Nagi HiFi Cabinet Vinyl Leather | NA-C111-LE | `NA-C111-LE.{WOOD}.{MATERIAL}` | ALL | LEA | 217 | Not in 2026 price list; leather only per user. |
| Nagi | Nagi HiFi Cabinet Vinyl Wood | NA-C111-WD | `NA-C111-WD.{WOOD}.001` | ALL | — | 7 |  |
| Nagi | Nagi HiFi Cabinet Wood | NA-C110-WD | `NA-C110-WD.{WOOD}.001` | ALL | — | 7 |  |
| Nagi | Nagi HiFi Console Leather | NA-C120-LE | `NA-C120-LE.{WOOD}.{MATERIAL}` | ALL | LEA | 217 | Not in 2026 price list; leather only per user. |
| Nagi | Nagi HiFi Console Vinyl Leather | NA-C121-LE | `NA-C121-LE.{WOOD}.{MATERIAL}` | ALL | LEA | 217 | Not in 2026 price list; leather only per user. |
| Nagi | Nagi HiFi Console Vinyl Wood | NA-C121-WD | `NA-C121-WD.{WOOD}.001` | ALL | — | 7 |  |
| Nagi | Nagi HiFi Console Wood | NA-C120-WD | `NA-C120-WD.{WOOD}.001` | ALL | — | 7 |  |
| Ougi | Ougi Bar Chair | OG-S310-750 | `OG-S310-750.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Ougi | Ougi Club Chair | OG-S110 | `OG-S110.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Ougi | Ougi Dining Chair Full Back | OG-S210-F | `OG-S210-F.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Ougi | Ougi Dining Chair Half Back | OG-S210-H | `OG-S210-H.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Ougi | Ougi Dining Table W1800 | OG-T410-1800 | `OG-T410-1800.{WOOD}.001` | ALL | — | 7 |  |
| Ougi | Ougi Dining Table W2100 | OG-T410-2100 | `OG-T410-2100.{WOOD}.001` | ALL | — | 7 |  |
| Ougi | Ougi Dining Table W2400 | OG-T410-2400 | `OG-T410-2400.{WOOD}.001` | ALL | — | 7 |  |
| Ougi | Ougi Lounge Chair | OG-S111 | `OG-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Pagoda | Pagoda Dining Chair Cane | PA-S240-WD | `PA-S240-WD.{WOOD}.001` | ALL | — | 7 |  |
| Pagoda | Pagoda Dining Chair Upholstered | PA-S230-WD | `PA-S230-WD.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Pesca | Pesca One-Seater Swivel | PE-S410 | `PE-S410.{MATERIAL}` | — | UPH | 204 |  |
| Qi | Qi Ottoman | QI-S510 | `QI-S510.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Qi | Qi Pillow Large | QI-S400-A2 | `QI-S400-A2.{MATERIAL}` | — | UPH | 204 |  |
| Qi | Qi Pillow Small | QI-S400-A1 | `QI-S400-A1.{MATERIAL}` | — | UPH | 204 |  |
| Qi | Qi Sofa One-Seater | QI-S410 | `QI-S410.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Qi | Qi Sofa Three-Seater | QI-S430 | `QI-S430.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Qi | Qi Sofa Two-Seater | QI-S420 | `QI-S420.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| QT | QT Lounge Chair | QT-S121 | `QT-S121.{WOOD}.{MATERIAL}` | WN, WS | UPH+QT | 410 | Oak pricing upon request. |
| Ren | Ren Bench | RN-S121 | `RN-S121.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Ren | Ren Coffee Table | RN-T210-540 | `RN-T210-540.{WOOD}.001` | ALL | — | 7 |  |
| Ren | Ren Conference Table | RN-T610-3500 | `RN-T610-3500.{WOOD}.001` | ALL | — | 7 |  |
| Ren | Ren Dining Armchair | RN-S211 | `RN-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Ren | Ren Dining Chair | RN-S210 | `RN-S210.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Ren | Ren Dining Table Round | RN-T420-1100 | `RN-T420-1100.{WOOD}.001` | ALL | — | 7 |  |
| Ren | Ren Dining Table W1800 | RN-T411-1800 | `RN-T411-1800.{WOOD}.001` | ALL | — | 7 |  |
| Ren | Ren Dining Table W2100 | RN-T411-2100 | `RN-T411-2100.{WOOD}.001` | ALL | — | 7 |  |
| Ren | Ren Dining Table W2600 | RN-T411-2600 | `RN-T411-2600.{WOOD}.001` | ALL | — | 7 |  |
| Ren | Ren Lounge Chair Large | RN-S111-L | `RN-S111-L.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Ren | Ren Lounge Chair Small | RN-S111-S | `RN-S111-S.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Ren | Ren Side Table | RN-T110-450 | `RN-T110-450.{WOOD}.001` | ALL | — | 7 |  |
| Risom | Risom C140 Dining Armchair | RI-S211-CA | `RI-S211-CA.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Risom | Risom C141 Dining Chair | RI-S210-CA | `RI-S210-CA.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Risom | Risom C142 Dining Armchair | RI-S211-UP | `RI-S211-UP.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Risom | Risom C143 Dining Chair | RI-S210-UP | `RI-S210-UP.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Risom | Risom C180 Dining Armchair | RI-S231 | `RI-S231.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Risom | Risom C275 Dining Chair | RI-S220-WD | `RI-S220-WD.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Risom | Risom C276 Dining Chair | RI-S220-UP | `RI-S220-UP.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Risom | Risom C375 Bar Chair | RI-S310-WD | `RI-S310-WD.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Risom | Risom C376 Bar Chair | RI-S310-UP | `RI-S310-UP.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Risom | Risom Desk | RI-T710 | `RI-T710.{WOOD}.001` | ALL | — | 7 |  |
| Risom | Risom Lounge Chair | RI-S111 | `RI-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Risom | Risom Shelf | RI-SF110 | `RI-SF110.{WOOD}.001` | ALL | — | 7 |  |
| Risom | Risom U380 Lounge Chair | RI-S121 | `RI-S121.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Seiton | Seiton Cabinet High | SE-C110-H | `SE-C110-H.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Cabinet Low | SE-C110-L | `SE-C110-L.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 2 | SE-SF120 | `SE-SF120.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 2-2 Left | SE-SF122-L | `SE-SF122-L.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 2-2 Right | SE-SF122-R | `SE-SF122-R.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 3 | SE-SF130 | `SE-SF130.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 3-1 Left | SE-SF131-L | `SE-SF131-L.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 3-1 Right | SE-SF131-R | `SE-SF131-R.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 3-2 Left | SE-SF132-L | `SE-SF132-L.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 3-2 Right | SE-SF132-R | `SE-SF132-R.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 3-3 Left | SE-SF133-L | `SE-SF133-L.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 3-3 Right | SE-SF133-R | `SE-SF133-R.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 4 | SE-SF140 | `SE-SF140.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 4-2 Left | SE-SF142-L | `SE-SF142-L.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 4-2 Right | SE-SF142-R | `SE-SF142-R.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 5 | SE-SF150 | `SE-SF150.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 5-1 Left | SE-SF151-L | `SE-SF151-L.{WOOD}.001` | ALL | — | 7 |  |
| Seiton | Seiton Shelf 5-1 Right | SE-SF151-R | `SE-SF151-R.{WOOD}.001` | ALL | — | 7 |  |
| Sloane | Sloane Dining Armchair | BR-S211 | `BR-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Sloane | Sloane Dining Chair | BR-S210 | `BR-S210.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Slow | Slow Bench | SL-S121 | `SL-S121.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Slow | Slow Coffee Table | SL-T210-800 | `SL-T210-800.{WOOD}.001` | ALL | — | 7 |  |
| Slow | Slow Coffee Table Oval | SL-T220 | `SL-T220.{WOOD}.001` | ALL | — | 7 |  |
| Slow | Slow Dining Armchair | SL-S211 | `SL-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Slow | Slow Dining Chair | SL-S210 | `SL-S210.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Slow | Slow Dining Table | SL-T410-1250 | `SL-T410-1250.{WOOD}.001` | ALL | — | 7 |  |
| Slow | Slow Folding Tray Table | SL-T230 | `SL-T230.{WOOD}.001` | ALL | — | 7 |  |
| Slow | Slow Lounge Chair | SL-S111 | `SL-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Slow | Slow Shelf 2 | SL-SF110-2 | `SL-SF110-2.{WOOD}.001` | ALL | — | 7 |  |
| Slow | Slow Shelf 3 | SL-SF110-3 | `SL-SF110-3.{WOOD}.001` | ALL | — | 7 |  |
| Slow | Slow Shelf 4 | SL-SF110-4 | `SL-SF110-4.{WOOD}.001` | ALL | — | 7 |  |
| Slow | Slow Shelf 5 | SL-SF110-5 | `SL-SF110-5.{WOOD}.001` | ALL | — | 7 |  |
| SW | SW Daybed | SW-B110 | `SW-B110.{WOOD}.{MATERIAL}` | ON, OBL, OB, OG, OD | UPH | 1,020 | Walnut pricing upon request. |
| SW | SW Sofa One-Seater | SW-S401 | `SW-S401.{WOOD}.{MATERIAL}` | ON, OBL, OB, OG, OD | UPH | 1,020 | Walnut pricing upon request. |
| SW | SW Sofa Three-Seater | SW-S421 | `SW-S421.{WOOD}.{MATERIAL}` | ON, OBL, OB, OG, OD | UPH | 1,020 | Walnut pricing upon request. |
| SW | SW Sofa Two-Seater | SW-S411 | `SW-S411.{WOOD}.{MATERIAL}` | ON, OBL, OB, OG, OD | UPH | 1,020 | Walnut pricing upon request. |
| Taiko | Taiko Coffee Table High | TK-T120-445 | `TK-T120-445.{WOOD}.001` | ALL | — | 7 |  |
| Taiko | Taiko Coffee Table Large | TK-T120-645 | `TK-T120-645.{WOOD}.001` | ALL | — | 7 |  |
| Taiko | Taiko Coffee Table Small | TK-T120-565 | `TK-T120-565.{WOOD}.001` | ALL | — | 7 |  |
| Taylor | Taylor Bar Chair | TA-S310-750 | `TA-S310-750.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Taylor | Taylor Counter Chair | TA-S310-610 | `TA-S310-610.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Taylor | Taylor Dining Armchair | TA-S211 | `TA-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Taylor | Taylor Dining Chair | TA-S210 | `TA-S210.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Taylor | Taylor Dining Table | TA-T410 | `TA-T410.{WOOD}.001` | ALL | — | 7 |  |
| Taylor | Taylor Lounge Chair | TA-S112 | `TA-S112.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Taylor | Taylor Sofa Curved | TA-S440 | `TA-S440.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa Half Back Left | TA-S423-L | `TA-S423-L.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa Half Back Right | TA-S423-R | `TA-S423-R.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa Half Back Small Left | TA-S422-L | `TA-S422-L.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa Half Back Small Right | TA-S422-R | `TA-S422-R.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa Left | TA-S420-L | `TA-S420-L.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa One-Seater | TA-S410-L | `TA-S410-L.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa One-Seater Small | TA-S410-S | `TA-S410-S.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa One-Seater Swivel | TA-S411-L | `TA-S411-L.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa One-Seater Swivel Small | TA-S411-S | `TA-S411-S.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa Right | TA-S420-R | `TA-S420-R.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa Small Left | TA-S421-L | `TA-S421-L.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Sofa Small Right | TA-S421-R | `TA-S421-R.{MATERIAL}` | — | UPH | 204 |  |
| Taylor | Taylor Valet | TA-V110 | `TA-V110.{WOOD}.001` | ALL | — | 7 |  |
| Teddy | Teddy Fold Lounge Chair | WG-S120 | `WG-S120.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Teddy | Teddy Fold Ottoman | WG-S510 | `WG-S510.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Teddy | Teddy Lounge Chair | WG-S110 | `WG-S110.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Timothy | Timothy Dining Armchair | TI-S211 | `TI-S211.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Timothy | Timothy Dining Table W2100 | TI-T410-2100 | `TI-T410-2100.{WOOD}.001` | ALL | — | 7 |  |
| Timothy | Timothy Dining Table W2400 | TI-T410-2400 | `TI-T410-2400.{WOOD}.001` | ALL | — | 7 |  |
| Utility | Utility Bar Chair | UT-S310-760 | `UT-S310-760.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Bar Stool | UT-S610-760 | `UT-S610-760.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Cafe Table Bar | UT-T310-1050 | `UT-T310-1050.{WOOD}.001` | ALL | — | 7 |  |
| Utility | Utility Cafe Table Counter | UT-T310-900 | `UT-T310-900.{WOOD}.001` | ALL | — | 7 |  |
| Utility | Utility Counter Chair | UT-S310-610 | `UT-S310-610.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Counter Stool | UT-S610-610 | `UT-S610-610.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Daybed | UT-B110 | `UT-B110.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Dining Armchair High Back | UT-S221 | `UT-S221.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Dining Armchair Upholstered | UT-S211-UP | `UT-S211-UP.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Dining Armchair Wood | UT-S211-WD | `UT-S211-WD.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Dining Chair High Back | UT-S220 | `UT-S220.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Dining Chair Upholstered | UT-S210-UP | `UT-S210-UP.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Dining Chair Wood | UT-S210-WD | `UT-S210-WD.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Dining Table W1800 | UT-T410-1800 | `UT-T410-1800.{WOOD}.001` | ALL | — | 7 |  |
| Utility | Utility Dining Table W2100 | UT-T410-2100 | `UT-T410-2100.{WOOD}.001` | ALL | — | 7 |  |
| Utility | Utility Lounge Chair | UT-S111 | `UT-S111.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Lounge Chair Full Back | UT-S111-F | `UT-S111-F.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Lounge Chair Half Back | UT-S111-H | `UT-S111-H.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Mirror Large | UT-M120-L | `UT-M120-L.{WOOD}.001` | ALL | — | 7 |  |
| Utility | Utility Mirror Round Large | UT-M110-L | `UT-M110-L.{WOOD}.001` | ALL | — | 7 |  |
| Utility | Utility Mirror Round Small | UT-M110-S | `UT-M110-S.{WOOD}.001` | ALL | — | 7 |  |
| Utility | Utility Mirror Small | UT-M120-S | `UT-M120-S.{WOOD}.001` | ALL | — | 7 |  |
| Utility | Utility Sofa Two-Seater | UT-S121 | `UT-S121.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Sofa Two-Seater Full Back | UT-S121-F | `UT-S121-F.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Utility | Utility Stool | UT-S610-460 | `UT-S610-460.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Valet | Valet | VA-V110 | `VA-V110.{WOOD}.001` | WN, WS | — | 2 | Available in saddle leather only. Oak pricing upon request. Finish: Saddle Leather Brown (standard, not coded in the SKU) |
| Valet | Valet Bar Cart | VA-CA110 | `VA-CA110.{WOOD}.001` | WN, WS | — | 2 | Available in saddle leather only. Oak pricing upon request. Finish: Saddle Leather Brown (standard, not coded in the SKU) |
| Valet | Valet Bench | VA-S610 | `VA-S610.{WOOD}.001` | WN, WS | — | 2 | Available in saddle leather only. Oak pricing upon request. Finish: Saddle Leather Brown (standard, not coded in the SKU) |
| Valet | Valet Club Chair | VA-S411 | `VA-S411.{MATERIAL}` | — | UPH | 204 |  |
| Valet | Valet Coffee Table | VA-T210 | `VA-T210.{WOOD}.001` | WN, WS | — | 2 | Available in saddle leather only. Oak pricing upon request. Finish: Saddle Leather Brown (standard, not coded in the SKU) |
| Valet | Valet Desk Shelf | VA-SF150 | `VA-SF150.{WOOD}.001` | WN, WS | — | 2 | Oak pricing upon request. |
| Valet | Valet Display Shelf & Magazine Rack | VA-SF130 | `VA-SF130.{WOOD}.001` | WN, WS | — | 2 | Oak pricing upon request. |
| Valet | Valet HIFI Console | VA-SF120 | `VA-SF120.{WOOD}.001` | WN, WS | — | 2 | Oak pricing upon request. |
| Valet | Valet Lounge Chair | VA-S111 | `VA-S111.001` | — | — | 1 | Available in saddle leather only. Finish: Saddle Leather Brown (standard, not coded in the SKU) |
| Valet | Valet Magazine Rack | VA-SF110 | `VA-SF110.{WOOD}.001` | WN, WS | — | 2 | Available in saddle leather only. Oak pricing upon request. Finish: Saddle Leather Brown (standard, not coded in the SKU) |
| Valet | Valet Mixology Shelf | VA-SF140 | `VA-SF140.{WOOD}.001` | WN, WS | — | 2 | Available in saddle leather only. Oak pricing upon request. Finish: Saddle Leather Brown (standard, not coded in the SKU) |
| Valet | Valet Shelf | VA-SF160 | `VA-SF160.{WOOD}.001` | WN, WS | — | 2 | Oak pricing upon request. |
| Valet | Valet Sofa | VA-S421 | `VA-S421.{MATERIAL}` | — | UPH | 204 |  |
| Villon | Villon Dining Table Round | BR-T430-R760-WD | `BR-T430-R760-WD.{WOOD}.001` | ALL | — | 7 |  |
| Villon | Villon Dining Table Square | BR-T430-S760-WD | `BR-T430-S760-WD.{WOOD}.001` | ALL | — | 7 |  |
| Wohlert | Wohlert Bar Chair | VW-S310 | `VW-S310.{WOOD}.001` | ALL | — | 7 |  |
| Wohlert | Wohlert Church Chair | VW-S240 | `VW-S240.{WOOD}.{MATERIAL}` | ALL | CORD | 14 | Paper cord seat. |
| Wohlert | Wohlert Louisiana Chair | VW-S220 | `VW-S220.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Wohlert | Wohlert Louisiana Side Table | VW-T110 | `VW-T110.{WOOD}.001` | ALL | — | 7 |  |
| Wohlert | Wohlert Louisiana Stool | VW-S620 | `VW-S620.{WOOD}.{MATERIAL}` | ALL | UPH | 1,428 |  |
| Wohlert | Wohlert Piano Chair | VW-S210-WD | `VW-S210-WD.{WOOD}.001` | ALL | — | 7 |  |
| Wohlert | Wohlert Triangle Chair | VW-S110 | `VW-S110.{WOOD}.{MATERIAL}` | ALL | SADDLE | 21 | Available in saddle leather only. |
| Wohlert | Wohlert Triangle Ottoman | VW-S510 | `VW-S510.{WOOD}.{MATERIAL}` | ALL | SADDLE | 21 | Available in saddle leather only. |
| Ynez | Ynez Ottoman | YN-S510 | `YN-S510.{MATERIAL}` | — | UPH | 204 |  |
| Ynez | Ynez Sofa One-Seater | YN-S410 | `YN-S410.{MATERIAL}` | — | UPH | 204 |  |
| Ynez | Ynez Sofa Two-Seater | YN-S420 | `YN-S420.{MATERIAL}` | — | UPH | 204 |  |

## Retired materials

These codes are no longer offered; a SKU using one is not valid.

| Code | Name | Type | Date retired | Reason |
|---|---|---|---|---|
| CL3011 | Bellagio 2 Charcoal 4502 | Leather | 2026-10-23 | Not on stellarworks.com materials page |
| PF5102 | Keiga 0142 | Fabric | 2026-10-23 | Not on stellarworks.com materials page |
| PF5099 | Keiga 0982 | Fabric | 2026-10-23 | Not on stellarworks.com materials page |
| BF6101 | Sunhill Greenberyl SH-30 | Fabric | 2026-10-23 | Not on stellarworks.com materials page |
| BF6100 | Sunhill Kashimir SH-12 | Fabric | 2026-10-23 | Not on stellarworks.com materials page |
| AF5062 | Divina Melange 3 0427 | Fabric | not given | not given |
| BF6098 | Sunhill Pearl SH-33 | Fabric | 2026-10-23 | Not on stellarworks.com materials page |
| BF6001 | Melange Nap 0111 | Fabric | not given | not given |
| BF6135 | Melange Nap 0691 | Fabric | not given | not given |
| BF6120 | Melange Nap 0991 | Fabric | not given | not given |
