// Cross-Module Interaction Bridges (v3 Question-Tree Linked)
window.PFR_BRIDGES = [
  {
    "id": "B01",
    "from": "M01_A3",
    "to": "M10_Q2",
    "label": "FC 256 Cutoff → Escalona Sale Date",
    "detail": "Vested-right protection under NCC 4 & FC 256 governs whether a unilateral CPG sale is voidable (<Aug 3, 1988) or void (≥Aug 3, 1988) in M10."
  },
  {
    "id": "B02",
    "from": "M01_A5",
    "to": "M07_A4",
    "label": "Custom Contrary to Law (Anaban 2021)",
    "detail": "NCC 11–12 voids indigenous customary divorce (Ibaloi) since no statute authorizes dissolving a civil marriage by custom."
  },
  {
    "id": "B03",
    "from": "M02_A2",
    "to": "M07_Q1",
    "label": "Nationality Principle → Divorce Question",
    "detail": "NCC Art. 15 binds Filipinos abroad (Tenchavez), feeding directly into M07's root question: 'Is there absolute divorce in the Philippines?'"
  },
  {
    "id": "B04",
    "from": "M02_A6",
    "to": "M05_A3",
    "label": "Pulido En Banc: Direct Defense in Bigamy",
    "detail": "Under Pulido v. People (2021 En Banc), a void ab initio marriage can be raised directly in criminal bigamy without a prior Art. 40 civil decree."
  },
  {
    "id": "B05",
    "from": "M03_A3",
    "to": "M04_A1",
    "label": "RA 11596 Child Marriage (<18 Void)",
    "detail": "Minority (<18) is an absolute absence of legal capacity rendering the marriage void ab initio (FC 35(1)) and criminalized under RA 11596."
  },
  {
    "id": "B06",
    "from": "M04_A1",
    "to": "M05_Q1",
    "label": "Essential Absent → Void Marriage Audit",
    "detail": "Total absence of an essential requisite routes straight into M05 to determine status of children & property regime."
  },
  {
    "id": "B07",
    "from": "M04_A2",
    "to": "M06_Q1",
    "label": "Defective Essential → Annulment Tree",
    "detail": "A defect in legal capacity (18–21 no parental consent) or consent routes straight into M06's Voidable Marriage tree."
  },
  {
    "id": "B08",
    "from": "M04_A6",
    "to": "M07_Q1",
    "label": "Valid Mixed Marriage → Foreign Divorce?",
    "detail": "A validly celebrated mixed marriage (in PH or abroad under FC 26(1)) may later test M07's absolute divorce exception under FC 26(2)."
  },
  {
    "id": "B09",
    "from": "M05_A1",
    "to": "M11_A2",
    "label": "Art. 36 Void → FC 147 (Never ACP/CPG!)",
    "detail": "CRITICAL INTERACTION: Marriages declared void under Art. 36 NEVER create ACP/CPG—they liquidate under FC 147 equal co-ownership (Valdes; Diño; Chan Tee Ten, 2025)."
  },
  {
    "id": "B10",
    "from": "M05_A4",
    "to": "M11_A2",
    "label": "Void (No Impediment / Art. 53) → FC 147",
    "detail": "Void marriages without legal impediment (FC 35(2),(3),(5),(6), Art. 53) route directly to FC 147 equal co-ownership."
  },
  {
    "id": "B11",
    "from": "M05_A5",
    "to": "M11_Q3",
    "label": "Void (Bigamous / 37 / 38 / 44) → FC 148 Proof",
    "detail": "CRITICAL INTERACTION: Void marriages with legal impediment route into M11's FC 148 strict actual-contribution test."
  },
  {
    "id": "B12",
    "from": "M05_A3",
    "to": "M10_Q1",
    "label": "Art. 40 & Art. 41/42 → FC 50 / 43(2) Liq.",
    "detail": "Unlike Art. 36, void subsequent marriages under Art. 40 and terminated Art. 41/42 marriages trigger FC 50 & 43(2) ACP/CPG liquidation/forfeiture (EXCEPT Art. 44 dual bad faith → FC 148!)."
  },
  {
    "id": "B13",
    "from": "M06_A3",
    "to": "M10_Q1",
    "label": "Annulment Dissolves Valid ACP/CPG (FC 50)",
    "detail": "CRITICAL INTERACTION: Because a voidable marriage is VALID until annulled, a real ACP/CPG existed—dissolved & liquidated under FC 50/102/129 with bad-faith forfeiture!"
  },
  {
    "id": "B14",
    "from": "M06_A4",
    "to": "M05_A4",
    "label": "Art. 53 Trap → Void FC 35(6) (FC 147 / 54)",
    "detail": "Remarrying without recording annulment/partition/presumptive legitimes voids the 2nd marriage under FC 35(6) & 53 (children legitimate under FC 54; property under FC 147)."
  },
  {
    "id": "B15",
    "from": "M07_A1",
    "to": "M16_A4",
    "label": "Recognized Foreign Divorce → Rule 108 Annotation",
    "detail": "Once decree & foreign law are proved under FC 26(2), petitioner annotates civil status via adversarial Rule 108 (Ordaneza; Johansen, 2021)."
  },
  {
    "id": "B16",
    "from": "M07_A2",
    "to": "M10_A5",
    "label": "Unrecognized Foreign Divorce → JSP (FC 135(6))",
    "detail": "In Noveras v. Noveras (2014), because the California divorce was unproved, spouses stayed married in PH and obtained Judicial Separation of Property under FC 135(6)."
  },
  {
    "id": "B17",
    "from": "M08_A4",
    "to": "M10_A5",
    "label": "Legal Sep → Dissolves ACP/CPG + Complete Sep",
    "detail": "Legal separation dissolves ACP/CPG, forfeits guilty spouse's net profits (Quiao), and shifts future property relations to Complete Separation (FC 63(2), 66)."
  },
  {
    "id": "B18",
    "from": "M08_A2",
    "to": "M14_Q1",
    "label": "VAWC Economic Abuse ↔ Support Duty",
    "detail": "Willful deprivation of marital/child support triggers both civil Support enforcement (M14) and criminal VAWC Economic Abuse (RA 9262)."
  },
  {
    "id": "B19",
    "from": "M09_A2",
    "to": "M10_Q1",
    "label": "No/Void Prenup → Default ACP (FC 75)",
    "detail": "Absent a valid written marriage settlement before celebration, ACP governs marriages ≥Aug 3, 1988 (CPG if <Aug 3, 1988)."
  },
  {
    "id": "B20",
    "from": "M09_A5",
    "to": "M11_Q2",
    "label": "FC 87 Void Donations Extends to FC 147/148",
    "detail": "Inter-spousal donation ban extends equally to unmarried cohabiting partners under FC 147/148 (Matabuena; Arcaba)."
  },
  {
    "id": "B21",
    "from": "M10_A4",
    "to": "M12_A3",
    "label": "Spouse's Death → Family Home 10-Yr Lock (FC 159)",
    "detail": "Even when death dissolves ACP/CPG (FC 103/130), the Family Home cannot be partitioned for 10 years or while a minor beneficiary lives there (FC 159; Arriola)."
  },
  {
    "id": "B22",
    "from": "M05_A1",
    "to": "M13_Q1",
    "label": "FC 54 & Tangarorang (2025): Art. 36 Children Legitimate",
    "detail": "Children conceived/born before final Art. 36 judgment—AND legitimated children (Republic v. Tangarorang, Feb. 5, 2025)—retain legitimate status!"
  },
  {
    "id": "B23",
    "from": "M13_A1",
    "to": "M16_A5",
    "label": "Ordoña (2021): No Rule 108 to Impugn Legitimacy",
    "detail": "Mother cannot bypass FC 167 & 170 by filing a Rule 108 petition to erase husband's name and declare marital child illegitimate."
  },
  {
    "id": "B24",
    "from": "M13_A3",
    "to": "M15_A2",
    "label": "Non-Marital Child → Mother's Sole PA (FC 176)",
    "detail": "Even after father's recognition & RA 9255 surname use, sole parental authority stays with the mother (Briones; Grande; Masbate)."
  },
  {
    "id": "B25",
    "from": "M13_A3",
    "to": "M14_A2",
    "label": "Filiation Status → FC 197 Separate-Property Fund",
    "detail": "Legitimate children's support is directly charged to ACP/CPG; illegitimate children's support is charged primarily to obligor's separate property (FC 197)."
  }
];
