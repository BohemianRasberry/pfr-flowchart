// Cross-Module Interaction Bridges (Dynamic Multi-Module Overlays)
window.PFR_BRIDGES = [
  {
    "id": "B01",
    "from": "M01_N2",
    "to": "M10_N3",
    "label": "FC 256 Retroactivity Cutoff (Escalona 2022)",
    "detail": "NCC Art. 4 & FC 256 determine whether unilateral CPG disposition is voidable (pre-Aug 3, 1988 under NCC) or void (on/after Aug 3, 1988 under FC 124)."
  },
  {
    "id": "B02",
    "from": "M01_N6",
    "to": "M07_N3",
    "label": "Custom Contrary to Law (Anaban 2021)",
    "detail": "NCC 11–12 bars recognition of indigenous customary divorce since no statute authorizes dissolving a civil marriage by custom."
  },
  {
    "id": "B03",
    "from": "M02_N2",
    "to": "M07_N1",
    "label": "Nationality Rule vs. FC 26(2)",
    "detail": "NCC Art. 15 binds Filipinos abroad (Tenchavez), carved out ONLY by FC 26(2) mixed-marriage divorce (Orbecido; Manalo)."
  },
  {
    "id": "B04",
    "from": "M02_N5",
    "to": "M05_N3",
    "label": "Pulido En Banc: No Prejudicial Q in Bigamy",
    "detail": "Pulido v. People (2021) reversed prior rule: void ab initio marriage can be raised directly as a defense in criminal bigamy without prior Art. 40 decree."
  },
  {
    "id": "B05",
    "from": "M03_N4",
    "to": "M04_N1",
    "label": "RA 11596 Child Marriage (<18 Void)",
    "detail": "Minority (<18) is an absolute absence of legal capacity rendering marriage void ab initio (FC 35(1)) and criminalized under RA 11596."
  },
  {
    "id": "B06",
    "from": "M04_N1",
    "to": "M05_N1",
    "label": "Absence of Requisite → Void (FC 35)",
    "detail": "Total absence of an essential or formal requisite (except good-faith officer or exempt license) routes directly to Void Marriages under FC 4(1) & 35."
  },
  {
    "id": "B07",
    "from": "M04_N1",
    "to": "M06_N1",
    "label": "Defect in Essential Req → Voidable (FC 45)",
    "detail": "A defect in legal capacity (18–21 no parental consent) or consent (fraud, force, insanity, impotence, STD) makes marriage voidable under FC 4(2) & 45."
  },
  {
    "id": "B08",
    "from": "M04_N5",
    "to": "M07_N1",
    "label": "Foreign Marriage → Foreign Divorce",
    "detail": "Valid mixed marriages celebrated abroad (FC 26(1)) or in PH may be dissolved by foreign divorce under FC 26(2)."
  },
  {
    "id": "B09",
    "from": "M05_N5",
    "to": "M11_N1",
    "label": "Void (No Impediment / Art. 36) → FC 147",
    "detail": "CRITICAL INTERACTION: Marriages void under FC 35(2),(3),(5),(6), Art. 36, or Art. 53 NEVER create ACP/CPG—they route directly to FC 147 co-ownership (Valdes; Diño; Chan Tee Ten 2025)."
  },
  {
    "id": "B10",
    "from": "M05_N5",
    "to": "M11_N2",
    "label": "Void (Bigamous / 37 / 38) → FC 148",
    "detail": "CRITICAL INTERACTION: Void marriages with legal impediment (bigamy FC 35(4), incest FC 37, public policy FC 38, dual bad faith FC 44) route to FC 148 strict proven contribution."
  },
  {
    "id": "B11",
    "from": "M05_N3",
    "to": "M10_N4",
    "label": "Art. 40 / 41–44 → FC 50 & ACP/CPG Liq.",
    "detail": "Unlike Art. 36, void marriages under Art. 40 (remarriage without prior nullity decree) and Art. 41–44 trigger Art. 50 & 43(2) liquidation/forfeiture rules."
  },
  {
    "id": "B12",
    "from": "M06_N4",
    "to": "M10_N4",
    "label": "Annulment Dissolves Valid ACP/CPG (FC 50)",
    "detail": "CRITICAL INTERACTION: Because a voidable marriage is VALID until annulled, a real ACP/CPG existed! Annulment dissolves & liquidates it under FC 50/102/129 with bad-faith forfeiture (FC 43(2))."
  },
  {
    "id": "B13",
    "from": "M06_N4",
    "to": "M05_N1",
    "label": "Art. 53 Non-Recording Trap → Void FC 35(6)",
    "detail": "If annulment decree, property partition, & presumptive legitime delivery are NOT recorded under FC 52–53, any subsequent marriage is VOID AB INITIO under FC 35(6)!"
  },
  {
    "id": "B14",
    "from": "M07_N2",
    "to": "M16_N3",
    "label": "Foreign Divorce → Rule 108 Annotation",
    "detail": "After proving divorce decree & foreign law under FC 26(2), petitioner annotates civil status via adversarial Rule 108 proceeding (Ordaneza; Johansen 2021)."
  },
  {
    "id": "B15",
    "from": "M07_N2",
    "to": "M10_N5",
    "label": "Foreign Divorce → Property Dissolution",
    "detail": "Recognized foreign divorce severs marital ties and warrants judicial liquidation/separation of Philippine conjugal/community properties (Noveras; Van Dorn)."
  },
  {
    "id": "B16",
    "from": "M08_N3",
    "to": "M10_N4",
    "label": "Legal Sep → Dissolves ACP/CPG + Forfeiture",
    "detail": "Decree of Legal Separation dissolves ACP/CPG, forfeits guilty spouse's net profits (Quiao v. Quiao), and shifts future regime to Complete Separation (FC 63(2), 66)."
  },
  {
    "id": "M08_B17",
    "from": "M08_N4",
    "to": "M14_N2",
    "label": "Spousal Duty → Support & VAWC Economic Abuse",
    "detail": "Failure to render marital/child support (FC 68/70/195) gives rise to civil Support action (FC 194) and criminal Economic Abuse under RA 9262 (Del Socorro; Sabado)."
  },
  {
    "id": "B18",
    "from": "M09_N1",
    "to": "M10_N1",
    "label": "No Prenup (≥1988) → Default ACP",
    "detail": "Absent a valid written marriage settlement executed before celebration, ACP governs marriages on/after Aug 3, 1988 (FC 75); CPG governs pre-FC marriages (FC 105)."
  },
  {
    "id": "B19",
    "from": "M09_N3",
    "to": "M11_N1",
    "label": "FC 87 Void Donations Extends to FC 147/148",
    "detail": "Donations between common-law partners under FC 147/148 are equally VOID under FC 87 (Matabuena; Arcaba; Ching v. Goyanko)."
  },
  {
    "id": "B20",
    "from": "M10_N4",
    "to": "M12_N3",
    "label": "Spouse's Death → Family Home 10-Yr Lock (FC 159)",
    "detail": "Even when death dissolves ACP/CPG (FC 103/130), the Family Home cannot be partitioned for 10 years or while a minor beneficiary resides therein (FC 159; Arriola)."
  },
  {
    "id": "B21",
    "from": "M05_N5",
    "to": "M13_N1",
    "label": "FC 54 Exception: Art. 36/53 Children = Legitimate",
    "detail": "While void marriages normally produce illegitimate children, FC 54 preserves LEGITIMACY of children conceived/born before final judgment in Art. 36 & Art. 53 marriages."
  },
  {
    "id": "B22",
    "from": "M13_N2",
    "to": "M16_N3",
    "label": "Ordoña (2021): No Rule 108 to Impugn Legitimacy",
    "detail": "Mother cannot bypass FC 167 & 170 by filing a Rule 108 petition to strike husband's name and reclassify a marital child as illegitimate."
  },
  {
    "id": "B23",
    "from": "M13_N3",
    "to": "M15_N1",
    "label": "Illegitimate Child → Mother's Sole PA (FC 176)",
    "detail": "Even after father's recognition & RA 9255 surname use, sole parental authority remains with the mother (Briones; Grande; Masbate)."
  },
  {
    "id": "B24",
    "from": "M13_N1",
    "to": "M14_N2",
    "label": "Filiation Status → Fund for Support (FC 197)",
    "detail": "Legitimate children's support is chargeable to ACP/CPG; illegitimate children's support is chargeable primarily to separate property of parent-obligor (FC 197)."
  },
  {
    "id": "B25",
    "from": "M15_N1",
    "to": "M16_N1",
    "label": "Custody / Summary Relief (FC 238 / AM 22-09-15)",
    "detail": "Urgent parental disputes and summary proceedings under FC 238–253 are immediately final and executory."
  }
];
