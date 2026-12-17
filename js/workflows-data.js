// 12 Exhaustive Multi-Layer Thinking Workflows (W01–W12 · Audited v2)
window.PFR_WORKFLOWS = [
  {
    "id": "W01",
    "pillar": "Pillar I: Preliminary Title & Persons",
    "title": "W01 · Effectivity, Retroactivity & Conflict of Laws",
    "subtitle": "Determine whether a law/rule is valid, retroactive, waivable, or governed by foreign law",
    "linkedModules": [
      "M01",
      "M02",
      "M10"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · START",
        "code": "NCC 2, 4, 6, 14–17",
        "title": "What threshold issue governs the legal problem?",
        "prompt": "Identify whether the dispute turns on publication/effectivity, retroactivity of a new law (e.g., FC 256), waiver/repeal, or a foreign element.",
        "provisions": [
          "NCC Art. 2",
          "NCC Art. 4",
          "NCC Art. 6",
          "NCC Arts. 14–17"
        ],
        "cases": [
          "Tañada v. Tuvera",
          "Alexander v. Escalona (2022)"
        ],
        "options": [
          {
            "label": "Publication / Effectivity of Statute or Admin Rule",
            "tag": "NCC 2 · EO 200",
            "next": "s2_pub"
          },
          {
            "label": "Retroactivity & Vested Rights (e.g., FC 256)",
            "tag": "NCC 4 · FC 256",
            "next": "s2_ret"
          },
          {
            "label": "Waiver, Compromise, Repeal or Custom",
            "tag": "NCC 6–7, 11–12",
            "next": "s2_waiv"
          },
          {
            "label": "Foreign Element / Conflict of Laws",
            "tag": "NCC 14–17",
            "next": "s2_conf"
          }
        ]
      },
      "s2_pub": {
        "type": "question",
        "badge": "STEP 2 · PUBLICATION",
        "code": "NCC Art. 2 · EO 200",
        "title": "Was the law or administrative issuance published in full?",
        "prompt": "Check if it affects public rights/obligations or is purely internal.",
        "provisions": [
          "NCC Art. 2",
          "RAC Secs. 18–23",
          "EO 200 Sec. 1"
        ],
        "cases": [
          "Tañada v. Tuvera",
          "DENR Employees Union v. Abad (2021)",
          "Mun. of Tupi v. Faustino (2019)"
        ],
        "options": [
          {
            "label": "NO publication, and it implements/enforces a law affecting the public",
            "tag": "Public Impact",
            "next": "o_pub_void"
          },
          {
            "label": "NO publication, but strictly internal/interpretative memo only",
            "tag": "Internal Only",
            "next": "o_pub_internal"
          },
          {
            "label": "Published in full in OG or newspaper of general circulation",
            "tag": "Complete Pub",
            "next": "o_pub_valid"
          }
        ]
      },
      "o_pub_void": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID",
        "code": "NCC Art. 2 · Tañada · DENR (2021)",
        "title": "Ineffective & Unenforceable for Lack of Publication",
        "prompt": "Complete publication is an indispensable due process requirement. Even administrative circulars enforcing statutes and affecting public benefits (DENR v. Abad, 2021) or local penal ordinances (Mun. of Tupi, 2019) are void without full publication.",
        "provisions": [
          "NCC Art. 2",
          "EO 200",
          "1987 Const. Art. III Sec. 1"
        ],
        "cases": [
          "Tañada v. Tuvera (1986)",
          "Garcillano v. House (2008)",
          "Mun. of Tupi v. Faustino (2019)",
          "DENR Employees Union v. Abad (2021)"
        ],
        "trap": "Exam Trap: The clause 'unless otherwise provided' in NCC 2 applies ONLY to the 15-day waiting period—Congress CANNOT dispense with publication itself!"
      },
      "o_pub_internal": {
        "type": "outcome",
        "badge": "CONCLUSION · EXEMPT",
        "code": "Tañada Exception",
        "title": "Valid Without Publication (Purely Internal)",
        "prompt": "Interpretative regulations and internal letters of instruction regulating ONLY personnel of the agency (without imposing new burdens or stripping rights of the public) do not require publication.",
        "provisions": [
          "NCC Art. 2",
          "RAC Book VII"
        ],
        "cases": [
          "Tañada v. Tuvera (1986)",
          "DENR Employees Union v. Abad (2021)"
        ],
        "trap": "Watch Out: If an 'internal' circular actually deducts/limits employees' statutory benefits or binds third parties, DENR v. Abad (2021) holds it MUST be published."
      },
      "o_pub_valid": {
        "type": "outcome",
        "badge": "CONCLUSION · EFFECTIVE",
        "code": "NCC Art. 2 · RAC Sec. 31",
        "title": "Effective After 15 Days (or Specified Date) & Compute Periods Under RAC 31",
        "prompt": "Takes effect 15 days following complete publication unless statute fixes another date. Ignorance excuses no one (NCC 3). Compute years as 12 calendar months under RAC Sec. 31 (CIR v. Primetown).",
        "provisions": [
          "NCC Arts. 2–3",
          "RAC Sec. 31"
        ],
        "cases": [
          "Umali v. Estanislao",
          "CIR v. Primetown (2007)",
          "CIR v. Aichi Forging (2010)"
        ],
        "trap": "Period Trap: Never use NCC 13's '365 days = 1 year'—RAC Sec. 31 impliedly repealed it to 12 calendar months!"
      },
      "s2_ret": {
        "type": "question",
        "badge": "STEP 2 · RETROACTIVITY",
        "code": "NCC Art. 4 · FC Art. 256",
        "title": "Does retroactive application impair a VESTED RIGHT?",
        "prompt": "FC 256 grants retroactive effect to the Family Code ONLY insofar as it does not prejudice or impair vested or acquired rights.",
        "provisions": [
          "NCC Art. 4",
          "FC Art. 256",
          "RPC Art. 22"
        ],
        "cases": [
          "Bernabe v. Alejo (2002)",
          "Alexander v. Spouses Escalona (2022 En Banc)"
        ],
        "options": [
          {
            "label": "YES — impairs vested right (e.g., pre-FC unilateral CPG sale or NCC 285 recognition right)",
            "tag": "Vested Right Protected",
            "next": "o_ret_no"
          },
          {
            "label": "NO — remedial/curative, favorable penal law, or act occurred ON/AFTER Aug 3, 1988",
            "tag": "Retroactive Allowed",
            "next": "o_ret_yes"
          }
        ]
      },
      "o_ret_no": {
        "type": "outcome",
        "badge": "CONCLUSION · PROSPECTIVE ONLY",
        "code": "NCC Art. 4 · FC 256 · Escalona (2022)",
        "title": "Apply Prior Law (NCC) to Protect Vested Rights",
        "prompt": "Under Bernabe v. Alejo, FC 256 cannot wipe out a child's vested right to file recognition under NCC 285. Under Alexander v. Spouses Escalona (2022 En Banc), a husband's unilateral CPG sale executed BEFORE Aug 3, 1988 remains VOIDABLE (NCC 166/173), NOT void under FC 124.",
        "provisions": [
          "NCC Art. 4",
          "FC Art. 256",
          "NCC Arts. 166, 173"
        ],
        "cases": [
          "Bernabe v. Alejo (2002)",
          "Francisco v. CA (1998)",
          "Alexander v. Spouses Escalona (2022 En Banc)"
        ],
        "trap": "Classic Bar Question: Always check the DATE OF THE SALE/ACT—not just the date of marriage! Marriage before Aug 3, 1988 + sale ON/AFTER Aug 3, 1988 = VOID under FC 124 (Escalona)."
      },
      "o_ret_yes": {
        "type": "outcome",
        "badge": "CONCLUSION · RETROACTIVE APPLIES",
        "code": "FC Art. 256 · RPC Art. 22",
        "title": "New Law / Family Code Applies Retroactively",
        "prompt": "Retroactive effect governs where expressly mandated without impairing vested rights (e.g., FC 124 applies to pre-FC marriages for alienations made ON/AFTER Aug 3, 1988; procedural rules; favorable penal laws for non-habitual criminals).",
        "provisions": [
          "FC Art. 256",
          "RPC Art. 22",
          "FC Art. 105"
        ],
        "cases": [
          "Lupo Atienza v. Brilliantes",
          "Alexander v. Spouses Escalona (2022 En Banc)",
          "Superiora Locale v. Republic (2022)"
        ],
        "trap": "Distinction (Pesca v. Pesca, 2001): Under NCC Art. 8 (legis interpretatio legis vim obtinet), SC interpretations of a statute form part of the law from its original enactment—only when SC abandons an old reliance-inducing doctrine does prospectivity apply!"
      },
      "s2_waiv": {
        "type": "question",
        "badge": "STEP 2 · WAIVER / OPERATIVE FACT",
        "code": "NCC Arts. 5–7, 11–12, 2035",
        "title": "Which specific doctrine is invoked?",
        "prompt": "Check statutory prohibitions against waivers, compromises, customs, or unconstitutional laws.",
        "provisions": [
          "NCC Arts. 5–7",
          "NCC Arts. 11–12",
          "NCC Art. 2035"
        ],
        "cases": [
          "Otamias v. Republic (2016)",
          "Naldo Jr. (2024)",
          "Araullo v. Aquino (2015)",
          "Anaban (2021)"
        ],
        "options": [
          {
            "label": "Waiver / Quitclaim touching public policy, 3rd parties, or NCC 2035",
            "tag": "NCC 6 · 2035",
            "next": "o_waiv_void"
          },
          {
            "label": "Act done in good faith under a law/EO later declared unconstitutional",
            "tag": "NCC 7 · Operative Fact",
            "next": "o_op_fact"
          },
          {
            "label": "Local/Indigenous Custom (e.g., customary divorce)",
            "tag": "NCC 11–12",
            "next": "o_custom"
          }
        ]
      },
      "o_waiv_void": {
        "type": "outcome",
        "badge": "CONCLUSION · WAIVER CHECK",
        "code": "NCC Art. 6 · NCC 2035",
        "title": "Void if Against Public Policy / 3rd Parties / NCC 2035",
        "prompt": "Waivers of future support, civil status, marriage validity, or rights prejudicing 3rd parties are VOID (NCC 6, 2035). However, assigning retirement benefits to fulfill family support is VALID (Otamias v. Republic, 2016); voluntary, reasonable quitclaims are strictly scrutinized (Naldo Jr., 2024).",
        "provisions": [
          "NCC Art. 5",
          "NCC Art. 6",
          "NCC Art. 2035"
        ],
        "cases": [
          "DM Consunji v. CA (2001)",
          "Otamias v. Republic (2016)",
          "Naldo Jr. v. Corporate Protection Services (2024)"
        ],
        "trap": "Exam Trap: A valid waiver requires (1) existing right, (2) knowledge of its existence, and (3) clear, unequivocal intent to relinquish it."
      },
      "o_op_fact": {
        "type": "outcome",
        "badge": "CONCLUSION · EQUITY EXCEPTION",
        "code": "NCC Art. 7 · Araullo (2015)",
        "title": "Doctrine of Operative Fact Applies as Equity Exception",
        "prompt": "While an unconstitutional law/act is void ab initio (NCC 7), the Doctrine of Operative Fact recognizes actual effects produced prior to judicial nullification to avoid undue harshness—but ONLY for good-faith implementers/beneficiaries, NOT authors/proponents in bad faith (Araullo v. Aquino, 2015).",
        "provisions": [
          "NCC Art. 7",
          "1987 Const. Art. XVIII Sec. 3"
        ],
        "cases": [
          "Araullo v. Aquino (2015 En Banc)",
          "Thornton v. Thornton (2004)"
        ],
        "trap": "Remember: Operative Fact is an EXCEPTION of equity—it never validates the unconstitutional law itself."
      },
      "o_custom": {
        "type": "outcome",
        "badge": "CONCLUSION · CUSTOM TEST",
        "code": "NCC Arts. 11–12 · Anaban (2021)",
        "title": "Must Be Proved as a Fact AND Not Contrary to Law",
        "prompt": "Customs cannot be judicially noticed—they must be proved as a fact (NCC 12) and are NEVER enforced if contrary to law (NCC 11). Thus, indigenous customary divorce (Ibaloi) cannot dissolve a civil marriage (Anaban v. Anaban-Alfiler, 2021).",
        "provisions": [
          "NCC Arts. 11–12",
          "1987 Const. Art. XII Sec. 5"
        ],
        "cases": [
          "In Re: Sycip (1979)",
          "Anaban v. Anaban-Alfiler (2021)"
        ],
        "trap": "Contrast: Muslim divorce is recognized ONLY because a statute (PD 1083) expressly authorizes it—NOT merely as custom."
      },
      "s2_conf": {
        "type": "question",
        "badge": "STEP 2 · CONFLICT OF LAWS",
        "code": "NCC Arts. 14–17",
        "title": "What is the subject matter of the cross-border dispute?",
        "prompt": "Classify the connecting factor: criminal/tort, personal status/succession, property situs, or contract form.",
        "provisions": [
          "NCC Art. 14",
          "NCC Art. 15",
          "NCC Art. 16",
          "NCC Art. 17"
        ],
        "cases": [
          "Del Socorro (2014)",
          "Westfall v. Locsin (2024)",
          "Aznar v. Garcia",
          "Vda. de Alcañeses (2021)"
        ],
        "options": [
          {
            "label": "Penal / Public Security / Support Offense in PH (or Intl Org Official)",
            "tag": "NCC 14 · Territoriality",
            "next": "o_conf_terr"
          },
          {
            "label": "Status, Capacity, Family Rights, or Intestate/Testamentary Succession",
            "tag": "NCC 15 & 16(2) · Nationality",
            "next": "o_conf_nat"
          },
          {
            "label": "Title/Transfer of Real or Personal Property, or Contract Formalities",
            "tag": "NCC 16(1) & 17(1)",
            "next": "o_conf_situs"
          }
        ]
      },
      "o_conf_terr": {
        "type": "outcome",
        "badge": "CONCLUSION · TERRITORIALITY",
        "code": "NCC Art. 14 · Processual Presumption",
        "title": "Philippine Law Applies + Functional Immunity / Processual Presumption",
        "prompt": "Aliens in PH are bound by PH penal/public safety laws (e.g., RA 9262 economic abuse for failing to support child; Del Socorro v. Van Wilsem, 2014). Unproved foreign law is presumed identical to PH law (Processual Presumption). International org officials (ADB) enjoy ONLY functional immunity for official acts (case-by-case)—in Westfall v. Locsin (2024 En Banc), dismissal was affirmed because the screening panel's remarks were official.",
        "provisions": [
          "NCC Art. 14",
          "RPC Art. 2"
        ],
        "cases": [
          "Del Socorro v. Van Wilsem (2014)",
          "Westfall v. Locsin (2024)"
        ],
        "trap": "Never forget Processual Presumption: Foreign law is a question of FACT. If unpleaded and unproved, PH courts apply PH law!"
      },
      "o_conf_nat": {
        "type": "outcome",
        "badge": "CONCLUSION · NATIONALITY",
        "code": "NCC Arts. 15 & 16(2) · Renvoi",
        "title": "National Law Governs (Check Renvoi & FC 26(2) Exception)",
        "prompt": "Status, capacity, and intrinsic validity/amount of successional rights follow the decedent's/Filipino's NATIONAL law (NCC 15, 16(2); Bellis). Check if foreign domiciliary conflict rule refers back to PH (Renvoi: Aznar v. Garcia). Note: Foreign tort/crash indemnity is NOT succession—apply 'state with most significant relationship' (Vda. de Alcañeses, 2021). For mixed-marriage foreign divorce, apply FC 26(2) (Manalo).",
        "provisions": [
          "NCC Art. 15",
          "NCC Art. 16(2)",
          "FC Art. 26(2)"
        ],
        "cases": [
          "Aznar v. Garcia (1963)",
          "Bellis v. Bellis (1967)",
          "Vda. de Alcañeses v. Alcañeses (2021)",
          "Republic v. Manalo (2018)"
        ],
        "trap": "Aznar vs. Bellis: Renvoi applied in Aznar ONLY because California had a separate domiciliary rule for non-residents; Texas in Bellis had no conflict rule referring back, so Texas internal law governed."
      },
      "o_conf_situs": {
        "type": "outcome",
        "badge": "CONCLUSION · SITUS & LEX LOCI",
        "code": "NCC Arts. 16(1) & 17",
        "title": "Lex Rei Sitae (Property) & Lex Loci Celebrationis (Form) — Subject to Public Policy",
        "prompt": "Real and personal property follow the law of the place where situated (NCC 16(1)), EXCEPT succession (16(2)). Contract/will formalities follow place of execution (NCC 17(1)), EXCEPT prohibitive PH public policy laws (NCC 17(3)).",
        "provisions": [
          "NCC Art. 16(1)",
          "NCC Art. 17(1)–(3)"
        ],
        "cases": [
          "Tayag v. Benguet Consolidated",
          "Gaspi v. Pacis-Trinidad (2020)"
        ],
        "trap": "Always check NCC 17(3): Foreign acts/judgments cannot override PH prohibitive laws on public order, public policy, and good customs."
      }
    }
  },
  {
    "id": "W02",
    "pillar": "Pillar I: Preliminary Title & Persons",
    "title": "W02 · Persons, Personality, Capacity & Abuse of Rights",
    "subtitle": "Audit unborn/deceased personality, minority/insanity restrictions, and NCC 19–21 breach of promise",
    "linkedModules": [
      "M02",
      "M03"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · START",
        "code": "NCC 19–21, 37–51",
        "title": "What personal-law question is presented?",
        "prompt": "Choose between personality at birth/death, restrictions on capacity to act, or human relations / breach of promise to marry.",
        "provisions": [
          "NCC Arts. 19–21",
          "NCC Arts. 37–43"
        ],
        "cases": [
          "Geluz v. CA",
          "Continental Steel",
          "Wassmer v. Velez"
        ],
        "options": [
          {
            "label": "Unborn Fetus / Simultaneous Death / Survivorship",
            "tag": "NCC 40–43 · ROC 131",
            "next": "s2_life"
          },
          {
            "label": "Minority, Insanity, or Dual Citizenship Restriction",
            "tag": "NCC 38–39 · RA 6809",
            "next": "s2_cap"
          },
          {
            "label": "Abuse of Rights / Breach of Promise to Marry",
            "tag": "NCC 19–21",
            "next": "s2_hr"
          }
        ]
      },
      "s2_life": {
        "type": "question",
        "badge": "STEP 2 · BIRTH & DEATH",
        "code": "NCC Arts. 40–43",
        "title": "Is the issue about a CONCEIVED fetus or SIMULTANEOUS DEATH?",
        "prompt": "Apply NCC 40–41 for unborn children or NCC 43 vs. ROC Rule 131 for survivorship.",
        "provisions": [
          "NCC Arts. 40–43",
          "ROC Rule 131 Sec. 3(jj)"
        ],
        "cases": [
          "Geluz v. CA",
          "Continental Steel v. Montaño (2009)",
          "Joaquin v. Navarro"
        ],
        "options": [
          {
            "label": "Unborn Fetus — claiming wrongful death damages vs. favorable benefit/support",
            "tag": "NCC 40–41",
            "next": "o_fetus"
          },
          {
            "label": "Two persons die in same calamity — SUCCESSION is the issue",
            "tag": "NCC 43",
            "next": "o_death_succ"
          },
          {
            "label": "Two persons die in same calamity — NON-succession issue (e.g., insurance) & no proof",
            "tag": "ROC 131(jj)",
            "next": "o_death_non"
          }
        ]
      },
      "o_fetus": {
        "type": "outcome",
        "badge": "CONCLUSION · PROVISIONAL PERSONALITY",
        "code": "NCC Arts. 40–41 · Geluz vs. Continental Steel",
        "title": "Distinguish Wrongful Death Tort vs. Favorable Rights & CBA Benefits",
        "prompt": "An aborted fetus never born alive acquires NO civil personality to transmit wrongful death damages to parents (Geluz v. CA; though parent may claim personal moral damages for illegal abortion). However, a conceived child IS considered born for ALL favorable purposes like support/donations (Quimiging) and qualifies as a 'dependent' for CBA death benefits even if stillborn (Continental Steel v. Montaño, 2009).",
        "provisions": [
          "NCC Arts. 40–41",
          "PD 603 Art. 5",
          "1987 Const. Art. II Sec. 12"
        ],
        "cases": [
          "Geluz v. CA",
          "Quimiging v. Icao",
          "Continental Steel v. Montaño (2009)"
        ],
        "trap": "Art. 41 Trap: If fetus had <7 months intrauterine life, it is NOT deemed born if it dies within 24 hours of complete delivery from maternal womb!"
      },
      "o_death_succ": {
        "type": "outcome",
        "badge": "CONCLUSION · SIMULTANEOUS DEATH",
        "code": "NCC Art. 43",
        "title": "Presumed Died at the Same Time — No Transmission of Successional Rights",
        "prompt": "Whenever two persons called to succeed each other die and there is doubt as to who died first, whoever alleges prior death must prove it; absent proof, NCC 43 presumes SIMULTANEOUS death (no inheritance passes between them). Applies even if not a calamity!",
        "provisions": [
          "NCC Art. 43"
        ],
        "cases": [
          "Joaquin v. Navarro",
          "Limjoco v. Intestate Estate of Fragante"
        ],
        "trap": "Crucial Distinction: NCC 43 applies ONLY when succession is involved (whether calamity or not). If actual sequence is proved by circumstantial evidence (Joaquin v. Navarro), presumptions do NOT apply!"
      },
      "o_death_non": {
        "type": "outcome",
        "badge": "CONCLUSION · SURVIVORSHIP",
        "code": "ROC Rule 131 Sec. 3(jj)",
        "title": "Apply Age/Sex Survivorship Presumptions (Non-Succession Calamity Only)",
        "prompt": "When succession is NOT involved AND both perished in a calamity with no proof of order: <15 vs >60 → <15 survives; both <15 → older; both >60 → younger; 15–60 → male (or older if same sex); one 15–60 & one <15/>60 → the 15–60 survives.",
        "provisions": [
          "ROC Rule 131 Sec. 3(jj)–(kk)"
        ],
        "cases": [
          "Joaquin v. Navarro"
        ],
        "trap": "Never apply Rule 131(jj) if the issue is inheritance between decedents—always apply NCC Art. 43!"
      },
      "s2_cap": {
        "type": "question",
        "badge": "STEP 2 · CAPACITY RESTRICTIONS",
        "code": "NCC 38–39 · RA 6809 · RA 11596",
        "title": "Which restriction on capacity to act is involved?",
        "prompt": "Presumption of capacity always applies first (Catalan v. Basa).",
        "provisions": [
          "NCC Arts. 37–39",
          "NCC Art. 1327",
          "RA 6809",
          "RA 11596"
        ],
        "cases": [
          "Mercado v. Espiritu",
          "Braganza v. Villa-Abrille",
          "People v. Paña (2020)",
          "Gana-Carait (2022)"
        ],
        "options": [
          {
            "label": "Minor (<18) entered a CONTRACT — check active misrepresentation",
            "tag": "NCC 1327 · Estoppel",
            "next": "o_minor_k"
          },
          {
            "label": "Minor (<18) entered a MARRIAGE",
            "tag": "RA 11596 · FC 35(1)",
            "next": "o_minor_m"
          },
          {
            "label": "Insanity Defense or Guardianship / Dual Citizen by Birth",
            "tag": "Paña (2020) · Gana-Carait",
            "next": "o_insane_dual"
          }
        ]
      },
      "o_minor_k": {
        "type": "outcome",
        "badge": "CONCLUSION · MINOR'S CONTRACT",
        "code": "NCC 1327, 1390, 1399 · Mercado vs. Braganza",
        "title": "Voidable (Unless Estoppel by Active Misrepresentation)",
        "prompt": "Contract by minor is VOIDABLE (NCC 1390) and minor only returns to the extent benefited (NCC 1399). EXCEPTION (Mercado v. Espiritu): Minor is bound by estoppel ONLY if they ACTIVELY misrepresented being of legal age in the deed—mere silence/passive failure to disclose age does NOT create estoppel (Braganza v. Villa-Abrille).",
        "provisions": [
          "NCC Arts. 1327, 1390, 1399, 1489"
        ],
        "cases": [
          "Mercado v. Espiritu",
          "Bambalan v. Maramba",
          "Suan Chiao v. Alcantara",
          "Braganza v. Villa-Abrille"
        ],
        "trap": "Exam Distinction: Active misrepresentation (signing 'of legal age' when physically appearing adult) = Estoppel (Mercado). Passive silence = Still Voidable (Braganza)!"
      },
      "o_minor_m": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID & CRIMINAL",
        "code": "FC 5, 35(1) · RA 11596",
        "title": "Child Marriage (<18) Is VOID AB INITIO & Punishable Under RA 11596",
        "prompt": "Under FC 5 & 35(1) and RA 11596 (Prohibiting Child Marriages), any marriage where either party is below 18 is VOID AB INITIO even with parental consent, and facilitating/solemnizing it is a public crime.",
        "provisions": [
          "FC Arts. 5, 35(1)",
          "RA 11596"
        ],
        "cases": [
          "RA 11596",
          "FC Art. 35(1)"
        ],
        "trap": "Contrast: 18 to below 21 without parental consent is VOIDABLE (FC 45(1)); 21 to 25 without parental advice is VALID (irregularity only, FC 15)."
      },
      "o_insane_dual": {
        "type": "outcome",
        "badge": "CONCLUSION · STRICT PROOF / DUAL CITIZEN",
        "code": "Paña (2020) · Santos (2024) · Gana-Carait (2022)",
        "title": "Strict Proof of Insanity / No RA 9225 Renunciation for Dual Citizens by Birth",
        "prompt": "Insanity requires clear & convincing evidence under the 3-way test (present at offense, primary cause, complete inability to appreciate nature/wrongfulness due to medically proven illness: People v. Paña, 2020 En Banc); lucid-interval contracts remain valid (NCC 1328). Dual citizens BY BIRTH need NOT execute sworn renunciation under RA 9225 (Gana-Carait, 2022). For minor guardianship abroad, UK-based Filipino aunt was appointed under A.M. 03-02-05-SC (Santos v. Republic, 2024 distinguishing Vancil).",
        "provisions": [
          "NCC 38–39, 1328",
          "ROC Rule 101",
          "Const. Art. XII Sec. 11"
        ],
        "cases": [
          "Catalan v. Basa (2007)",
          "People v. Paña (2020 En Banc)",
          "Gana-Carait v. COMELEC (2022)",
          "Santos v. Republic (2024)"
        ],
        "trap": "Gana-Carait Trap: RA 9225 renunciation applies ONLY to former Filipinos who reacquired citizenship—NOT dual citizens at birth!"
      },
      "s2_hr": {
        "type": "question",
        "badge": "STEP 2 · BREACH OF PROMISE",
        "code": "NCC Arts. 19–21",
        "title": "Was the breach of promise to marry accompanied by aggravating wrongful conduct?",
        "prompt": "General rule: Mere breach of promise to marry is NOT actionable. Check the 3 Art. 21 exceptions.",
        "provisions": [
          "NCC Arts. 19, 20, 21",
          "NCC Art. 1403(2)(c)"
        ],
        "cases": [
          "Wassmer v. Velez",
          "Tanjanco v. CA",
          "Baksh v. CA",
          "Guevarra v. Banach (2021)"
        ],
        "options": [
          {
            "label": "YES — Walked out after full wedding prep (Wassmer) OR fraudulent seduction/deceit (Baksh) — AND claimant acted in good faith",
            "tag": "Art. 21 Exception",
            "next": "o_hr_liable"
          },
          {
            "label": "NO — Mere change of heart (Hermosisima), consensual year-long sex (Tanjanco), OR claimant acted in BAD FAITH/FRAUD (Guevarra v. Banach)",
            "tag": "General Rule",
            "next": "o_hr_none"
          }
        ]
      },
      "o_hr_liable": {
        "type": "outcome",
        "badge": "CONCLUSION · DAMAGES UNDER ART. 21",
        "code": "NCC Arts. 19–21 · Wassmer · Baksh · Guevarra",
        "title": "Liable for Actual, Moral & Exemplary Damages (Contra Bonus Mores)",
        "prompt": "Walking out days before a fully arranged wedding (Wassmer v. Velez) or using a fraudulent marriage promise as the proximate cause of sexual surrender (Baksh v. CA) triggers NCC 21 liability—PROVIDED the party claiming damages acted in good faith (clean hands).",
        "provisions": [
          "NCC Arts. 19, 20, 21"
        ],
        "cases": [
          "Wassmer v. Velez",
          "Baksh v. CA",
          "Abanag v. Mabute (2011)",
          "Spouses Dorao v. Spouses David (2023)"
        ],
        "trap": "Statute of Frauds Note (Cabague v. Auxilio): While an oral promise to marry cannot be enforced specifically under NCC 1403(2)(c), actual wedding expenses/improvements made in reliance may be recovered to prevent unjust enrichment!"
      },
      "o_hr_none": {
        "type": "outcome",
        "badge": "CONCLUSION · NOT ACTIONABLE",
        "code": "Hermosisima · Tanjanco · Guevarra v. Banach (2021)",
        "title": "No Action for Damages (Consensual / Bad-Faith Claimant Barred)",
        "prompt": "Consensual intimacy between adults without deceit (Hermosisima; Tanjanco) yields no Art. 21 damages. Crucially, under Guevarra v. Banach (Nov. 24, 2021), a claimant who acted in BAD FAITH/FRAUD (concealing an existing marriage & true identity) CANNOT invoke NCC 19–22 or unjust enrichment to recover damages or gifts (PHP 500k) when the fiancée breaks off the engagement!",
        "provisions": [
          "NCC Art. 21"
        ],
        "cases": [
          "Hermosisima v. CA",
          "Tanjanco v. CA",
          "Guevarra v. Banach (2021)"
        ],
        "trap": "Distinguish: Tanjanco (consensual year-long relationship) vs. Baksh (fraudulent scheme to get virgin woman to surrender herself)."
      }
    }
  },
  {
    "id": "W03",
    "pillar": "Pillar II: Marriage & Breakdown",
    "title": "W03 · Marriage Validity Diagnostic (Essential vs. Formal)",
    "subtitle": "Walk through FC 2–35 step-by-step to classify a marriage as Valid, Voidable, or Void Ab Initio",
    "linkedModules": [
      "M04",
      "M05",
      "M06"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · ESSENTIAL REQ",
        "code": "FC Arts. 2, 4, 5, 35(1)",
        "title": "Are BOTH Essential Requisites (Legal Capacity + Free Consent) present?",
        "prompt": "Parties must be male & female (biological sex at birth per Silverio), ≥18 yrs old, free from impediments (prior marriage/incest/public policy), and freely consenting.",
        "provisions": [
          "FC Arts. 2, 4, 5",
          "FC Arts. 35, 37, 38",
          "RA 11596"
        ],
        "cases": [
          "Silverio v. Republic",
          "Falcis v. Civil Registrar (2019)",
          "Republic v. Albios (2013)"
        ],
        "options": [
          {
            "label": "ABSENT — Below 18, same-sex, bigamous, incestuous (37), public policy (38), or mistake of identity",
            "tag": "Total Absence",
            "next": "o_ess_void"
          },
          {
            "label": "DEFECTIVE — 18–21 no parental consent, insanity, FC 46 fraud, force/intimidation, impotence, or STD",
            "tag": "Defect in Essential",
            "next": "o_ess_voidable"
          },
          {
            "label": "PRESENT & UNDEFECTED — Check Formal Requisites next",
            "tag": "Essential OK",
            "next": "s2_officer"
          }
        ]
      },
      "o_ess_void": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID AB INITIO",
        "code": "FC Arts. 4(1), 35(1)/(4)/(5), 37, 38",
        "title": "Marriage Is VOID AB INITIO (Absence of Essential Requisite)",
        "prompt": "Total absence of legal capacity or consent renders the marriage void from the beginning. Imprescriptible (FC 39); cannot be ratified. Property governed by FC 148 (if impediment) or FC 147 (if mistake of identity).",
        "provisions": [
          "FC Arts. 4(1), 35, 37, 38, 39",
          "RA 11596"
        ],
        "cases": [
          "Silverio v. Republic (2007)",
          "Falcis v. Civil Registrar (2019)"
        ],
        "trap": "Albios Trap (2013): A marriage entered in jest/for US green card where BOTH parties knowingly gave consent before an officer is STILL VALID—motive is not absence of consent!"
      },
      "o_ess_voidable": {
        "type": "outcome",
        "badge": "CONCLUSION · VOIDABLE",
        "code": "FC Arts. 4(2), 45–47",
        "title": "Marriage Is VOIDABLE (Valid Until Annulled)",
        "prompt": "A defect in an essential requisite makes the marriage VALID until annulled via direct action within FC 47 prescriptive periods. Produces valid ACP/CPG and legitimate children (FC 54). Open Workflow W07 for full Annulment & Art. 53 audit.",
        "provisions": [
          "FC Arts. 4(2), 45, 46, 47, 50–54"
        ],
        "cases": [
          "Niñal v. Bayadog",
          "Anaya v. Palaroan",
          "Republic v. Villacorta (2021)"
        ],
        "trap": "Exam Trap: Lack of parental ADVICE (ages 21–25, FC 15) is a mere formal irregularity—marriage is VALID, NOT voidable!"
      },
      "s2_officer": {
        "type": "question",
        "badge": "STEP 2 · FORMAL REQ 1",
        "code": "FC Arts. 3(1), 7, 35(2)",
        "title": "Did the Solemnizing Officer have legal authority (FC 7 / LGC 444)?",
        "prompt": "Check authority AND the Good Faith Exception under FC 35(2).",
        "provisions": [
          "FC Arts. 3(1), 7, 35(2)",
          "LGC Sec. 444(b)(1)(xviii)"
        ],
        "cases": [
          "Navarro v. Domagtoy",
          "Beso v. Daguman",
          "Aranes v. Occiano",
          "Ronulo v. People (2014)"
        ],
        "options": [
          {
            "label": "YES — Authorized (or Judge acting outside venue only → irregularity)",
            "tag": "Authorized",
            "next": "s3_license"
          },
          {
            "label": "NO authority, BUT at least ONE party believed in GOOD FAITH officer was authorized",
            "tag": "FC 35(2) Exception",
            "next": "s3_license"
          },
          {
            "label": "NO authority AND NEITHER party was in good faith",
            "tag": "No Good Faith",
            "next": "o_no_officer"
          }
        ]
      },
      "o_no_officer": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID (FC 35(2))",
        "code": "FC Arts. 3(1), 4(1), 35(2)",
        "title": "VOID AB INITIO for Absence of Solemnizing Officer's Authority",
        "prompt": "Neither party believed in good faith (mistake of fact, NOT ignorance of law per Legarda Vol. 1 p. 48) that the person had authority to solemnize. Marriage is void ab initio under FC 35(2).",
        "provisions": [
          "FC Arts. 3(1), 4(1), 35(2)",
          "RPC Art. 352"
        ],
        "cases": [
          "Villar v. Paraiso",
          "Navarro v. Domagtoy",
          "Aranes v. Occiano"
        ],
        "trap": "Nuance: A judge solemnizing outside territorial jurisdiction is administratively sanctioned (Navarro; Beso), but the marriage itself is generally upheld unless total lack of authority + bad faith (Aranes v. Occiano)."
      },
      "s3_license": {
        "type": "question",
        "badge": "STEP 3 · FORMAL REQ 2",
        "code": "FC Arts. 3(2), 9–21, 27–34, 35(3)",
        "title": "Was there a VALID Marriage License (or a genuine Statutory Exemption)?",
        "prompt": "Check LCR issuance (valid 120 days) or FC 27–34 exemptions (especially Art. 34 5-year cohabitation).",
        "provisions": [
          "FC Arts. 3(2), 20, 27–34, 35(3)"
        ],
        "cases": [
          "Niñal v. Bayadog (2000)",
          "Republic v. Dayot (2008)",
          "Abbas v. Abbas (2013)",
          "Alcantara v. Alcantara (2007)"
        ],
        "options": [
          {
            "label": "Valid license obtained (even with minor irregularity like wrong LCR / no counseling)",
            "tag": "FC 4(3) Valid",
            "next": "s4_ceremony"
          },
          {
            "label": "No license, BUT genuine FC 27–34 exemption (incl. true 5-yr impediment-free cohabitation)",
            "tag": "Exempt",
            "next": "s4_ceremony"
          },
          {
            "label": "NO license & NOT exempt (or FALSIFIED Art. 34 5-year affidavit / LCR 'no record' cert)",
            "tag": "FC 35(3) Void",
            "next": "o_no_license"
          }
        ]
      },
      "o_no_license": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID (FC 35(3))",
        "code": "FC Art. 35(3) · Niñal · Dayot · Abbas",
        "title": "VOID AB INITIO for Absence of Valid Marriage License",
        "prompt": "Falsifying an Art. 34 affidavit (when cohabitation was <5 years or an impediment existed during the 5-year span) is total absence of license, NOT an irregularity (Niñal v. Bayadog; Republic v. Dayot). LCR certification of 'no record despite diligent search' suffices to prove absence (Abbas; Kho; Cariaga, 2021). Also note: an authorized priest who performs a 'blessing' ceremony knowing the couple has no license is criminally liable under RPC Art. 352 (Ronulo v. People, 2014)!",
        "provisions": [
          "FC Arts. 3(2), 4(1), 34, 35(3)"
        ],
        "cases": [
          "Niñal v. Bayadog (2000)",
          "Republic v. Dayot (2008)",
          "Abbas v. Abbas (2013)",
          "Kho v. Republic (2016)",
          "Cariaga v. Republic (2021)",
          "Ronulo v. People (2014)"
        ],
        "trap": "Critical Contrast: Getting a real license from the WRONG municipality (Alcantara) = Irregularity (VALID). Fabricating an Art. 34 affidavit (Dayot) = Total Absence (VOID)!"
      },
      "s4_ceremony": {
        "type": "question",
        "badge": "STEP 4 · FORMAL REQ 3",
        "code": "FC Arts. 3(3), 6, 8, 22",
        "title": "Was an actual Marriage Ceremony performed before the officer & 2 witnesses?",
        "prompt": "Personal appearance + personal declaration taking each other as husband & wife + ≥2 witnesses of legal age.",
        "provisions": [
          "FC Arts. 3(3), 6, 8, 22"
        ],
        "cases": [
          "Martinez v. Tan",
          "Morigo v. People (2004)",
          "Madridejo v. De Leon"
        ],
        "options": [
          {
            "label": "YES — Actual ceremony held (even if wrong venue FC 8 or unrecorded certificate FC 22)",
            "tag": "Ceremony OK",
            "next": "o_valid"
          },
          {
            "label": "NO — Parties merely signed a marriage contract with NO officer & NO ceremony",
            "tag": "Morigo Doctrine",
            "next": "o_no_ceremony"
          }
        ]
      },
      "o_valid": {
        "type": "outcome",
        "badge": "CONCLUSION · VALID MARRIAGE",
        "code": "FC Arts. 1–4(3)",
        "title": "VALID MARRIAGE (Irregularities Do Not Invalidate)",
        "prompt": "All essential and formal requisites are satisfied. Any defect in venue (FC 8), parental advice (FC 15), marriage counseling (FC 16), or failure to register the marriage certificate (FC 22–23) is merely a formal IRREGULARITY that leaves the marriage VALID (FC 4(3)), though responsible parties may be civilly/administratively/criminally liable.",
        "provisions": [
          "FC Arts. 1–4, 8, 15, 16, 22"
        ],
        "cases": [
          "Alcantara v. Alcantara (2007)",
          "Madridejo v. De Leon",
          "People v. Borromeo"
        ],
        "trap": "Exam Trap: A marriage certificate is ONLY primary evidence of marriage—its non-registration does NOT void a validly solemnized marriage!"
      },
      "o_no_ceremony": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID (NO CEREMONY)",
        "code": "FC Arts. 3(3), 6 · Morigo (2004)",
        "title": "VOID AB INITIO for Total Absence of Marriage Ceremony",
        "prompt": "Mere signing of a marriage contract in private without appearing before a solemnizing officer and declaring marital consent is void ab initio (Morigo v. People, 2004). Under Pulido (2021), this can also be raised as a defense in bigamy.",
        "provisions": [
          "FC Arts. 3(3), 4(1), 6"
        ],
        "cases": [
          "Morigo v. People (2004)",
          "Pulido v. People (2021 En Banc)"
        ],
        "trap": "Compare Martinez v. Tan (parties actually signed before Justice of the Peace acknowledging each other as H&W = Valid) vs. Morigo (no officer present at all = Void)."
      }
    }
  },
  {
    "id": "W04",
    "pillar": "Pillar II: Marriage & Breakdown",
    "title": "W04 · Art. 36 Psychological Incapacity Audit (Post-Tan-Andal to 2025)",
    "subtitle": "Apply the Tan-Andal (2021) En Banc standard through Cabutaje, Green & Chan Tee Ten (2025)",
    "linkedModules": [
      "M05",
      "M11",
      "M13"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · NATURE OF DEFECT",
        "code": "FC Art. 36 · Tan-Andal (2021)",
        "title": "Is the failure to perform FC 68–71 obligations due to a durable PERSONALITY STRUCTURE (not mere refusal/difficulty)?",
        "prompt": "Under Tan-Andal v. Andal (2021 En Banc), psychological incapacity is a LEGAL concept—NOT a medical/psychiatric illness. Assess gravity.",
        "provisions": [
          "FC Art. 36",
          "FC Arts. 68–71"
        ],
        "cases": [
          "Santos v. CA (1995)",
          "Tan-Andal v. Andal (2021 En Banc)",
          "Green v. Green (2025)"
        ],
        "options": [
          {
            "label": "YES — Deeply embedded personality structure causes true INABILITY (gravity met)",
            "tag": "Gravity Met",
            "next": "s2_ante"
          },
          {
            "label": "NO — Mere 'difficulty', refusal, neglect, irreconcilable differences, or isolated infidelity",
            "tag": "Fails Gravity",
            "next": "o_fail_gravity"
          }
        ]
      },
      "o_fail_gravity": {
        "type": "outcome",
        "badge": "CONCLUSION · PETITION DENIED",
        "code": "FC Art. 36 · Tan-Andal · Quiogue",
        "title": "Fails Gravity Requirement — Not Psychological Incapacity",
        "prompt": "Mere refusal, neglect, bad temper, financial irresponsibility without structural inability, or simple marital conflict does NOT satisfy Art. 36. Consider Legal Separation (FC 55) or RA 9262 instead.",
        "provisions": [
          "FC Art. 36",
          "FC Art. 55"
        ],
        "cases": [
          "Tan-Andal v. Andal (2021)",
          "Dedicatoria v. Dedicatoria (2022)",
          "Clavecilla v. Clavecilla (2023)"
        ],
        "trap": "Exam Trap: Even after Tan-Andal liberalized Molina, Art. 36 is STILL not 'no-fault divorce'—petitioner must prove clear & convincing inability, not mere unwillingness."
      },
      "s2_ante": {
        "type": "question",
        "badge": "STEP 2 · JURIDICAL ANTECEDENCE",
        "code": "FC Art. 36 · Cabutaje (2025)",
        "title": "Did the personality structure exist PRIOR TO or AT THE TIME OF MARRIAGE (even if manifested later)?",
        "prompt": "Check childhood upbringing, pre-marital history, and collateral testimony. Under Cabutaje (Jan 2025), marriage itself is the litmus test revealing pre-existing makeup.",
        "provisions": [
          "FC Art. 36"
        ],
        "cases": [
          "Tan-Andal v. Andal (2021)",
          "Cabutaje v. Republic (Jan 2025)",
          "Green v. Green (Feb 2025)"
        ],
        "options": [
          {
            "label": "YES — Rooted in pre-marital/childhood traits shown by lay/collateral witnesses",
            "tag": "Antecedent",
            "next": "s3_incur"
          },
          {
            "label": "NO — Condition developed ONLY after marriage due to post-marital stress/affair",
            "tag": "Post-Marital Only",
            "next": "o_fail_ante"
          }
        ]
      },
      "o_fail_ante": {
        "type": "outcome",
        "badge": "CONCLUSION · PETITION DENIED",
        "code": "FC Art. 36 · Statutory Requirement",
        "title": "Fails Juridical Antecedence",
        "prompt": "Art. 36 expressly requires incapacity 'at the time of the celebration of the marriage.' Purely post-marital breakdown without antecedent personality roots fails the statutory test.",
        "provisions": [
          "FC Art. 36"
        ],
        "cases": [
          "Tan-Andal v. Andal (2021)",
          "Boado v. Boado (2024)"
        ],
        "trap": "Key Quote (Cabutaje, 2025): While antecedent roots must be shown, it is NOT required to prove an exact clinical onset date—pre-marital behaviors + marital litmus test suffice."
      },
      "s3_incur": {
        "type": "question",
        "badge": "STEP 3 · LEGAL INCURABILITY & EVIDENCE",
        "code": "Tan-Andal · Cabutaje · Chan Tee Ten (2025)",
        "title": "Is it LEGALLY INCURABLE (relative to this specific spouse) and proved by CLEAR & CONVINCING EVIDENCE?",
        "prompt": "Remember: No psychiatrist or personal exam of respondent is required! Lay witnesses or collateral-source expert reports suffice.",
        "provisions": [
          "FC Art. 36",
          "AM 02-11-10-SC"
        ],
        "cases": [
          "Tan-Andal v. Andal (2021)",
          "Cabutaje v. Republic (2025)",
          "Green v. Green (2025)",
          "Chan Tee Ten v. Tee Ten (2025)"
        ],
        "options": [
          {
            "label": "YES — Couple's personality structures are so incompatible that breakdown is inevitable (proved by clear & convincing lay/collateral evidence)",
            "tag": "All 3 Requisites Met",
            "next": "o_art36_grant"
          },
          {
            "label": "NO — Only uncorroborated self-serving testimony failing clear & convincing standard",
            "tag": "Insufficient Proof",
            "next": "o_fail_proof"
          }
        ]
      },
      "o_art36_grant": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID UNDER ART. 36",
        "code": "FC 36, 54, 147 · Tan-Andal · Chan Tee Ten (2025)",
        "title": "Marriage Declared VOID AB INITIO — Triggering FC 54 & FC 147!",
        "prompt": "All 3 Tan-Andal requisites (Gravity, Juridical Antecedence, Legal/Relative Incurability) are met by clear & convincing evidence. Lack of personal examination of respondent does NOT invalidate expert/collateral testimony (Cabutaje, Jan 2025; Chan Tee Ten, Aug 2025). EFFECTS: (1) Children conceived/born before final judgment remain LEGITIMATE (FC 54); (2) Property liquidated under FC 147 co-ownership (NOT ACP/CPG; Valdes; Chan Tee Ten, 2025); (3) Decree of Nullity issues IMMEDIATELY without awaiting Art. 50–51 liquidation (Diño v. Diño).",
        "provisions": [
          "FC Art. 36",
          "FC Art. 54",
          "FC Art. 147"
        ],
        "cases": [
          "Tan-Andal v. Andal (2021 En Banc)",
          "Diño v. Diño (2011)",
          "Cabutaje v. Republic (2025)",
          "Green v. Green (2025)",
          "Chan Tee Ten v. Tee Ten (2025)"
        ],
        "trap": "Double Bar Trap: (1) Do NOT apply Molina's medical root-cause rule! (2) Do NOT liquidate Art. 36 property under ACP/CPG or delay the decree for Art. 51 presumptive legitimes (Diño; Paterno)!"
      },
      "o_fail_proof": {
        "type": "outcome",
        "badge": "CONCLUSION · DENIED (BURDEN NOT MET)",
        "code": "Tan-Andal Quantum of Proof",
        "title": "Fails Clear and Convincing Evidence Standard",
        "prompt": "Tan-Andal elevated the quantum of proof from mere preponderance to CLEAR AND CONVINCING EVIDENCE (to match presumption of marriage validity). Bare, uncorroborated complaints fail.",
        "provisions": [
          "FC Art. 36",
          "NCC Art. 220"
        ],
        "cases": [
          "Tan-Andal v. Andal (2021)",
          "Laroco v. Laroco (2022)",
          "Republic v. Calingo (2022)"
        ],
        "trap": "Res Judicata Warning (Mallion v. Alcantara): Once denied with finality, petitioner CANNOT refile a new nullity petition on another ground (e.g., lack of license) that already existed!"
      }
    }
  },
  {
    "id": "W05",
    "pillar": "Pillar II: Marriage & Breakdown",
    "title": "W05 · Prior Marriage, Art. 41 Presumptive Death & Pulido Bigamy",
    "subtitle": "Navigate civil validity of subsequent marriage vs. criminal bigamy defense under Pulido (2021)",
    "linkedModules": [
      "M02",
      "M05",
      "M10",
      "M11"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · START",
        "code": "FC Arts. 35(4), 40–44 · RPC 349",
        "title": "What is the status of the FIRST marriage when the 2nd marriage was contracted?",
        "prompt": "Distinguish a valid subsisting first marriage, a missing spouse (Art. 41), and a void ab initio first marriage.",
        "provisions": [
          "FC Arts. 35(4), 40, 41–44",
          "RPC Art. 349"
        ],
        "cases": [
          "Pulido v. People (2021 En Banc)",
          "Republic v. Nolasco",
          "Santos v. Santos (2014)"
        ],
        "options": [
          {
            "label": "1st marriage is VOID AB INITIO, and party remarried WITHOUT prior Art. 40 judicial decree",
            "tag": "Art. 40 vs. Pulido",
            "next": "s2_void1st"
          },
          {
            "label": "1st marriage is VALID, but spouse disappeared (4 yrs / 2 yrs danger of death)",
            "tag": "Art. 41 Route",
            "next": "s2_art41"
          },
          {
            "label": "1st marriage is VALID & spouse is alive/known (no divorce/annulment)",
            "tag": "Subsisting Valid",
            "next": "o_bigamy_guilty"
          }
        ]
      },
      "s2_void1st": {
        "type": "question",
        "badge": "STEP 2 · CIVIL vs. CRIMINAL",
        "code": "FC Art. 40 · Pulido (2021 En Banc)",
        "title": "Are you evaluating CIVIL validity of the 2nd marriage OR CRIMINAL liability for Bigamy?",
        "prompt": "Pulido v. People (2021 En Banc) created a sharp divide between civil law (FC 40) and criminal law (RPC 349)!",
        "provisions": [
          "FC Art. 40",
          "FC Art. 50",
          "RPC Art. 349"
        ],
        "cases": [
          "Pulido v. People (2021 En Banc)",
          "Macalinao v. Macalinao (2024)",
          "Wiegel v. Sempio-Diy"
        ],
        "options": [
          {
            "label": "CIVIL validity of 2nd marriage & property effects",
            "tag": "Civil Law (FC 40)",
            "next": "o_art40_civil"
          },
          {
            "label": "CRIMINAL prosecution for Bigamy (RPC 349)",
            "tag": "Criminal Law (Pulido)",
            "next": "o_pulido_acquit"
          }
        ]
      },
      "o_art40_civil": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID 2ND MARRIAGE",
        "code": "FC Arts. 40, 50, 43(2)",
        "title": "2nd Marriage Is CIVILLY VOID Under Art. 40 (Triggers FC 50 Liquidation!)",
        "prompt": "For purposes of REMARRIAGE, a final judicial declaration of nullity of the void 1st marriage is MANDATORY (FC 40). Without it, the 2nd marriage is civilly void ab initio, and its liquidation follows FC 50 & 43(2) (forfeiture of bad-faith spouse's share in net profits) and FC 52–53 recording.",
        "provisions": [
          "FC Arts. 40, 50, 52, 53, 43(2)"
        ],
        "cases": [
          "Domingo v. CA",
          "Pulido v. People (2021 En Banc)",
          "Macalinao v. Macalinao (2024)"
        ],
        "trap": "Critical Nuance: For purposes OTHER than remarriage (e.g., estate settlement, inheritance), NO prior judicial declaration under Art. 40 is needed (Niñal; Domingo)!"
      },
      "o_pulido_acquit": {
        "type": "outcome",
        "badge": "CONCLUSION · ACQUITTED OF BIGAMY",
        "code": "Pulido v. People (2021 En Banc) · RPC 349",
        "title": "NOT Guilty of Criminal Bigamy — Void Ab Initio 1st Marriage Is a Complete Defense",
        "prompt": "Landmark En Banc reversal in Pulido v. People (2021): Art. 40 applies ONLY to civil remarriage, NOT criminal bigamy! Because RPC 349 requires a valid first marriage, accused may prove in the criminal bigamy trial itself—even WITHOUT a prior Art. 40 court decree—that the 1st (or 2nd) marriage was void ab initio (e.g., no license).",
        "provisions": [
          "RPC Art. 349",
          "FC Art. 40",
          "NCC Art. 36"
        ],
        "cases": [
          "Pulido v. People (2021 En Banc)",
          "Morigo v. People (2004)"
        ],
        "trap": "Distinction Trap: If the 1st marriage was merely VOIDABLE (valid until annulled), remarrying before annulment IS STILL BIGAMY even after Pulido!"
      },
      "s2_art41": {
        "type": "question",
        "badge": "STEP 2 · ART. 41 REQUISITES",
        "code": "FC Arts. 41–44 · Summary Proceeding",
        "title": "Did the present spouse obtain a Summary Judicial Declaration of Presumptive Death with 'Well-Founded Belief'?",
        "prompt": "Must prove: (1) 4 yrs absence (2 yrs if NCC 391 danger); (2) Active, diligent search ('well-founded belief': Nolasco; Quiñonez; Fenol; Ponce-Pilapil 2020); (3) Summary judicial decree BEFORE 2nd marriage.",
        "provisions": [
          "FC Arts. 41, 42, 43, 44",
          "FC Art. 238–253"
        ],
        "cases": [
          "Republic v. Nolasco",
          "Santos v. Santos (2014)",
          "Republic v. Quiñonez (2020)",
          "Republic v. Ponce-Pilapil (2020)"
        ],
        "options": [
          {
            "label": "YES — Obtained decree, and absent spouse LATER REAPPEARED",
            "tag": "FC 42–44 Reappearance",
            "next": "o_art42_reappear"
          },
          {
            "label": "NO decree obtained (or decree obtained via FRAUD while spouse was never missing)",
            "tag": "Void / Rule 47",
            "next": "o_art41_void"
          }
        ]
      },
      "o_art42_reappear": {
        "type": "outcome",
        "badge": "CONCLUSION · AUTOMATIC TERMINATION",
        "code": "FC Arts. 42–44",
        "title": "2nd Marriage Valid Until Terminated by Recording Affidavit of Reappearance",
        "prompt": "Under FC 42, recording a sworn Affidavit of Reappearance in the LCR of the subsequent spouses' residence AUTOMATICALLY terminates the 2nd marriage (UNLESS there is a judgment annulling/declaring void the PREVIOUS 1st marriage). Children of 2nd marriage remain LEGITIMATE (FC 43(1)); property dissolved with bad-faith forfeiture (FC 43(2)). EXCEPTION: If BOTH 2nd-marriage spouses acted in BAD FAITH, 2nd marriage is VOID AB INITIO (FC 44), donations/wills revoked by operation of law, and property falls under FC 148!",
        "provisions": [
          "FC Arts. 41, 42, 43, 44"
        ],
        "cases": [
          "SSS v. Jarque Vda. de Bailon (2006)",
          "Santos v. Santos (2014)"
        ],
        "trap": "Remedies Trap (Santos v. Santos, 2014): If the present spouse committed EXTRINSIC FRAUD to get the Art. 41 decree, the 'absent' spouse should file RULE 47 Annulment of Judgment (making 2nd marriage void ab initio) instead of merely recording an Affidavit of Reappearance (which validates the 2nd marriage up to recording)!"
      },
      "o_art41_void": {
        "type": "outcome",
        "badge": "CONCLUSION · BIGAMOUS & VOID",
        "code": "FC Arts. 35(4), 41 · Santos (2014)",
        "title": "Subsequent Marriage Is VOID AB INITIO (and Risk of Bigamy / Rule 47 Annulment)",
        "prompt": "Without a prior judicial declaration of presumptive death under FC 41, the subsequent marriage is VOID AB INITIO under FC 35(4) & 41, and property falls under FC 148. Note also that under FC 247 (Summary Proceedings), an Art. 41 decree is immediately final—the OSG's remedy to challenge lack of well-founded belief is Rule 65 Certiorari (Republic v. Granada), NOT ordinary appeal.",
        "provisions": [
          "FC Arts. 35(4), 41, 247",
          "ROC Rules 47 & 65"
        ],
        "cases": [
          "Republic v. Granada (2012)",
          "Santos v. Santos (2014)",
          "Matias v. Republic (2018)",
          "Republic v. Fenol (2020)"
        ],
        "trap": "Non-Remarriage Trap (Tadeo-Matias, 2018): NEVER file an FC 41 petition just to claim SSS/pension benefits—Art. 41 is STRICTLY for remarriage!"
      },
      "o_bigamy_guilty": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID & BIGAMOUS",
        "code": "FC 35(4), 148 · RPC 349",
        "title": "2nd Marriage VOID (FC 35(4)) + Criminal Bigamy + Property Under FC 148",
        "prompt": "Contracting a second marriage during a valid subsisting first marriage is void ab initio (FC 35(4)) and constitutes criminal Bigamy (RPC 349)—even if accused converted to Islam after a prior civil marriage (Nollora; Malaki v. People, 2021). Property relations of the 2nd union are strictly governed by FC 148 (share of married spouse accrues to the valid 1st marriage's ACP/CPG).",
        "provisions": [
          "FC Arts. 35(4), 148",
          "RPC Art. 349"
        ],
        "cases": [
          "Nollora v. People (2011)",
          "Malaki v. People (2021)",
          "Fujiki v. Marinay (2013)"
        ],
        "trap": "Muslim Conversion Trap: Converting to Islam AFTER a civil marriage does NOT license a 2nd marriage under PD 1083 (Malaki v. People, 2021)!"
      }
    }
  },
  {
    "id": "W06",
    "pillar": "Pillar II: Marriage & Breakdown",
    "title": "W06 · Foreign Divorce, Muslim Code & Customary Divorce Pathway",
    "subtitle": "Determine whether a foreign, Shari'a, or ethnic divorce dissolves a marriage in the Philippines",
    "linkedModules": [
      "M07",
      "M10",
      "M16"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · TYPE OF DIVORCE",
        "code": "FC 26(2) · PD 1083 · NCC 11",
        "title": "What kind of divorce was obtained?",
        "prompt": "Separate foreign absolute divorce (FC 26(2)), Muslim Code divorce (PD 1083), and indigenous customary divorce.",
        "provisions": [
          "FC Art. 26(2)",
          "NCC Art. 15",
          "PD 1083 Arts. 45–55"
        ],
        "cases": [
          "Republic v. Manalo (2018)",
          "Zamoranos v. People",
          "Anaban v. Anaban-Alfiler (2021)"
        ],
        "options": [
          {
            "label": "Foreign Divorce Decree (Judicial or Mutual Agreement / Admin Divorce abroad)",
            "tag": "FC 26(2)",
            "next": "s2_cit"
          },
          {
            "label": "Muslim Divorce before Shari'a Court (PD 1083)",
            "tag": "Muslim Code",
            "next": "s2_muslim"
          },
          {
            "label": "Indigenous / Customary Divorce (e.g., Ibaloi council)",
            "tag": "NCC 11–12",
            "next": "o_ethnic_void"
          }
        ]
      },
      "s2_cit": {
        "type": "question",
        "badge": "STEP 2 · CITIZENSHIP AT DIVORCE",
        "code": "Orbecido (2005) · Manalo (2018)",
        "title": "Was at least ONE spouse a FOREIGN CITIZEN at the TIME THE DIVORCE WAS OBTAINED?",
        "prompt": "Reckoning point is citizenship AT THE TIME OF DIVORCE (Orbecido)—and under Manalo (2018), it is IMMATERIAL whether the Filipino or the alien initiated it!",
        "provisions": [
          "FC Art. 26(2)",
          "NCC Art. 15"
        ],
        "cases": [
          "Tenchavez v. Escaño",
          "Republic v. Orbecido III (2005)",
          "Republic v. Manalo (2018 En Banc)",
          "Basa-Egami (2022)"
        ],
        "options": [
          {
            "label": "YES — Mixed marriage at celebration OR one spouse naturalized BEFORE divorce (even if Filipino filed or mutual consent!)",
            "tag": "Covered by FC 26(2)",
            "next": "s3_proof"
          },
          {
            "label": "NO — BOTH spouses were still Filipino citizens at the time of the foreign divorce",
            "tag": "Both Filipinos",
            "next": "o_both_fil"
          }
        ]
      },
      "o_both_fil": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID IN PH",
        "code": "NCC Arts. 15 & 17(3) · Tenchavez",
        "title": "Foreign Divorce NOT Recognized — Marriage Still Subsists in PH",
        "prompt": "Under NCC 15 & 17(3) (Tenchavez v. Escaño), absolute divorce between two Filipino citizens is contrary to Philippine public policy. Remarrying exposes them to bigamy and void 2nd marriage (FC 35(4)).",
        "provisions": [
          "NCC Arts. 15, 17(3)",
          "FC Art. 26(2)"
        ],
        "cases": [
          "Tenchavez v. Escaño",
          "Bayot v. CA (2008)"
        ],
        "trap": "Bayot Nuance: If the spouse had ALREADY become a foreign citizen BEFORE obtaining the divorce, the divorce is valid even if they were Filipino at the time of marriage (Orbecido; Bayot)!"
      },
      "s3_proof": {
        "type": "question",
        "badge": "STEP 3 · DUAL PROOF & RULE 108",
        "code": "Garcia v. Recio · Kikuchi · Anido (2024)",
        "title": "Were BOTH (1) the Foreign Divorce Decree AND (2) the Foreign National Law capacitating remarriage duly authenticated & proved in PH court?",
        "prompt": "Check Rule 132 authentication/apostille and OCA Circular 157-2022-A.",
        "provisions": [
          "FC Art. 26(2)",
          "ROC Rule 108",
          "ROC Rule 132 Secs. 24–25"
        ],
        "cases": [
          "Garcia v. Recio",
          "Republic v. Kikuchi (2022)",
          "Tsutsumi v. Republic (2023)",
          "Anido v. Republic (2024)"
        ],
        "options": [
          {
            "label": "YES — Both decree/certificate & foreign divorce law proved in adversarial Rule 108 / recognition petition",
            "tag": "Dual Proof Complete",
            "next": "o_div_grant"
          },
          {
            "label": "NO — Only decree presented (or unauthenticated foreign statute printout)",
            "tag": "Missing Foreign Law",
            "next": "o_div_remand"
          }
        ]
      },
      "o_div_grant": {
        "type": "outcome",
        "badge": "CONCLUSION · RECOGNIZED & ANNOTATED",
        "code": "FC 26(2) · Rule 108 · Ordaneza (2021)",
        "title": "Foreign Divorce Judicially Recognized — Filipino Capacitated to Remarry",
        "prompt": "Court recognizes the foreign divorce and directs LCR/PSA to annotate the marriage record via adversarial Rule 108 (Ordaneza; Johansen, 2021). Includes mutual/administrative divorces (e.g., Japan/Korea: Galapon; Basa-Egami, 2022; Kikuchi, 2022). Property in PH may now be liquidated/separated (Noveras; Van Dorn).",
        "provisions": [
          "FC Art. 26(2)",
          "ROC Rule 108",
          "OCA Cir. 157-2022-A"
        ],
        "cases": [
          "Republic v. Manalo (2018)",
          "Ordaneza v. Republic (2021)",
          "Basa-Egami v. Bersales (2022)",
          "Republic v. Kikuchi (2022)"
        ],
        "trap": "Corpuz v. Sto. Tomas Rule: An alien spouse cannot claim FC 26(2) directly, but MAY still file Rule 108 recognition to clear Philippine civil registry records!"
      },
      "o_div_remand": {
        "type": "outcome",
        "badge": "CONCLUSION · INSUFFICIENT PROOF",
        "code": "Garcia v. Recio · Anido (2024)",
        "title": "Cannot Grant Yet — Must Prove Foreign Law Under Rule 132",
        "prompt": "Philippine courts do NOT take judicial notice of foreign laws (Garcia v. Recio). While SC has occasionally remanded to allow proof of foreign law (Manalo; Kondo; Tsutsumi, 2023), Anido v. Republic (2024) strictly enforces Rule 132 proof that the foreign divorce validly dissolves the marriage and capacitates remarriage.",
        "provisions": [
          "ROC Rule 132 Secs. 24–25",
          "OCA Cir. 157-2022-A"
        ],
        "cases": [
          "Garcia v. Recio (2001)",
          "Kondo v. Civil Registrar (2020)",
          "Tsutsumi v. Republic (2023)",
          "Anido v. Republic (2024)"
        ],
        "trap": "Exam Trap: Even with OCA Circular 157-2022-A (SC compilation of foreign divorce laws), petitioner must still formally offer and prove the applicable foreign statute in force at the time of divorce!"
      },
      "s2_muslim": {
        "type": "question",
        "badge": "STEP 2 · MUSLIM CODE SCOPE",
        "code": "PD 1083 · Llave vs. Zamoranos",
        "title": "Was the marriage solemnized under the Muslim Code (both Muslims, or male Muslim + female)?",
        "prompt": "Check whether the prior marriage was a CIVIL marriage under NCC/FC or a Muslim marriage under PD 1083.",
        "provisions": [
          "PD 1083 Arts. 13, 45–55"
        ],
        "cases": [
          "Llave v. Republic (2011)",
          "Zamoranos v. People (2011)",
          "Pacasum v. Zamoranos (2017)"
        ],
        "options": [
          {
            "label": "YES — Governed by PD 1083 & dissolved by Shari'a Court",
            "tag": "PD 1083 Applies",
            "next": "o_muslim_valid"
          },
          {
            "label": "NO — Prior marriage was a CIVIL marriage under Civil Code/FC before conversion",
            "tag": "Civil Marriage First",
            "next": "o_muslim_void"
          }
        ]
      },
      "o_muslim_valid": {
        "type": "outcome",
        "badge": "CONCLUSION · VALID SHARI'A DIVORCE",
        "code": "PD 1083 · Zamoranos (2011)",
        "title": "Valid Dissolution Under PD 1083 — Bars Bigamy",
        "prompt": "Where both parties are Muslims (or marriage was solemnized under Muslim rites per Art. 13 PD 1083), a valid divorce decreed by a Shari'a Circuit Court dissolves the bond and precludes bigamy (Zamoranos v. People; Pacasum v. Zamoranos, 2017).",
        "provisions": [
          "PD 1083 Arts. 13, 45–55"
        ],
        "cases": [
          "Zamoranos v. People (2011)",
          "Pacasum v. Zamoranos (2017 En Banc)",
          "Sumagka v. Sumagka (2019)"
        ],
        "trap": "Remember: Shari'a courts lack jurisdiction if neither party is Muslim and marriage was purely civil (Villagracia v. Shari'a)."
      },
      "o_muslim_void": {
        "type": "outcome",
        "badge": "CONCLUSION · CIVIL LAW GOVERNS",
        "code": "Llave (2011) · Malaki (2021)",
        "title": "PD 1083 Cannot Dissolve a Prior Civil Marriage",
        "prompt": "A prior civil marriage between non-Muslims remains governed by the Family Code even if one spouse later converts to Islam. Obtaining a Shari'a divorce or contracting a second marriage does NOT shield against nullity or criminal bigamy (Llave v. Republic; Malaki v. People, 2021).",
        "provisions": [
          "FC Art. 35(4)",
          "PD 1083 Art. 13",
          "RPC Art. 349"
        ],
        "cases": [
          "Tamano v. Ortiz",
          "Llave v. Republic (2011)",
          "Malaki v. People (2021)"
        ],
        "trap": "Exam Favorite: Conversion to Islam is NEVER a shortcut out of a prior civil marriage!"
      },
      "o_ethnic_void": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID (ANABAN 2021)",
        "code": "NCC Art. 11 · Anaban (2021)",
        "title": "Customary / Indigenous Divorce Is NOT Recognized",
        "prompt": "In Anaban v. Anaban-Alfiler (2021), the SC ruled that while IPRA protects indigenous customs and FC 33 exempts ethnic marriages from a license, NO statute grants indigenous councils authority to dissolve marriages. Customs contrary to law are void (NCC 11).",
        "provisions": [
          "NCC Arts. 11–12",
          "FC Art. 33"
        ],
        "cases": [
          "Anaban v. Anaban-Alfiler (2021)"
        ],
        "trap": "Key Distinction: Customary MARRIAGES are recognized (FC 33), but customary DIVORCES are NOT (Anaban, 2021)!"
      }
    }
  },
  {
    "id": "W07",
    "pillar": "Pillar II: Marriage & Breakdown",
    "title": "W07 · Voidable Marriage (Annulment) & Art. 53 Recording Trap",
    "subtitle": "Verify FC 45–46 grounds, FC 47 standing/prescription/ratification, ACP/CPG liquidation & Art. 53",
    "linkedModules": [
      "M06",
      "M10",
      "M05"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · GROUND CHECK",
        "code": "FC Arts. 45 & 46",
        "title": "Does the defect fall squarely under one of the 6 exclusive grounds in FC 45 (existing AT celebration)?",
        "prompt": "Remember: Fraud under FC 46 is an EXCLUSIVE 4-item list; character, fortune, rank, or chastity misrepresentation is NOT fraud!",
        "provisions": [
          "FC Art. 45(1)–(6)",
          "FC Art. 46"
        ],
        "cases": [
          "Anaya v. Palaroan",
          "Buccat v. Buccat",
          "Aquino v. Delizo",
          "Almelor v. RTC",
          "Republic v. Villacorta (2021)"
        ],
        "options": [
          {
            "label": "Grounds (1)–(4): No parental consent (18–21), Insanity, FC 46 Fraud, or Force/Intimidation",
            "tag": "Ratifiable Grounds",
            "next": "s2_ratify"
          },
          {
            "label": "Grounds (5)–(6): Incurable Physical Impotence OR Serious & Incurable STD",
            "tag": "Non-Ratifiable Grounds",
            "next": "s2_impot"
          },
          {
            "label": "Not listed (e.g., lied about wealth/virginity, sterile but can copulate, 7-mo visible pregnancy)",
            "tag": "Outside FC 45–46",
            "next": "o_no_ground"
          }
        ]
      },
      "o_no_ground": {
        "type": "outcome",
        "badge": "CONCLUSION · ANNULMENT DENIED",
        "code": "FC Art. 46 (last par.) · Anaya · Buccat · Alcazar",
        "title": "No Statutory Ground for Annulment",
        "prompt": "Misrepresentation of wealth/chastity/pre-marital affair (Anaya), obvious 7-month pregnancy (Buccat), mere sterility/refusal to copulate (Alcazar), or undisclosed homosexuality without proof of concealment (Almelor) CANNOT support annulment. Marriage remains VALID (check Art. 36 or Legal Separation instead).",
        "provisions": [
          "FC Arts. 45, 46"
        ],
        "cases": [
          "Buccat v. Buccat",
          "Anaya v. Palaroan",
          "Almelor v. RTC (2008)",
          "Alcazar v. Alcazar (2009)"
        ],
        "trap": "STD Trap: Curable STD is NOT a ground under FC 45(6) (which requires serious & incurable)—HOWEVER, CONCEALMENT of ANY STD (even curable!) IS fraud under FC 46(3)!"
      },
      "s2_ratify": {
        "type": "question",
        "badge": "STEP 2 · STANDING, PRESCRIPTION & RATIFICATION",
        "code": "FC Art. 47(1)–(4)",
        "title": "Did the injured party file within 5 YEARS AND abstain from FREE COHABITATION after defect ceased/discovered?",
        "prompt": "Check FC 47 deadlines: 5 yrs after turning 21 (parental consent), discovery (fraud), cessation (force); anytime before death for insanity.",
        "provisions": [
          "FC Art. 47(1)–(4)",
          "AM 02-11-10-SC Sec. 3"
        ],
        "cases": [
          "Villanueva v. CA (2006)",
          "Katipunan v. Tenorio"
        ],
        "options": [
          {
            "label": "YES — Timely filed by proper party & NO free cohabitation",
            "tag": "Unratified & Timely",
            "next": "s3_art53"
          },
          {
            "label": "NO — Ratified by voluntary cohabitation OR 5-year prescriptive period lapsed",
            "tag": "Barred / Ratified",
            "next": "o_ratified"
          }
        ]
      },
      "s2_impot": {
        "type": "question",
        "badge": "STEP 2 · IMPOTENCE / STD CHECK",
        "code": "FC Art. 47(5) · Jimenez · Alcazar",
        "title": "Filed by injured party within 5 YEARS from marriage celebration with proof of INCURABILITY?",
        "prompt": "Note: Grounds (5) and (6) CANNOT be ratified by cohabitation—ONLY barred by 5-year prescription from marriage!",
        "provisions": [
          "FC Art. 45(5)–(6)",
          "FC Art. 47(5)"
        ],
        "cases": [
          "Jimenez v. Cañizares",
          "Sarao v. Guevara",
          "Alcazar v. Alcazar (2009)"
        ],
        "options": [
          {
            "label": "YES — Within 5 yrs from marriage + proved continuous & incurable at celebration",
            "tag": "Valid Ground",
            "next": "s3_art53"
          },
          {
            "label": "NO — Beyond 5 yrs from marriage OR only curable/sterility/refusal",
            "tag": "Prescribed / Unproved",
            "next": "o_ratified"
          }
        ]
      },
      "o_ratified": {
        "type": "outcome",
        "badge": "CONCLUSION · MARRIAGE VALIDATED",
        "code": "FC Art. 47",
        "title": "Action Barred by Prescription or Ratification — Marriage Remains Valid",
        "prompt": "Once ratified by free cohabitation (for grounds 1–4) or once the 5-year prescriptive period under FC 47 lapses, the voidable marriage becomes permanently unassailable.",
        "provisions": [
          "FC Art. 47"
        ],
        "cases": [
          "Villanueva v. CA (2006)"
        ],
        "trap": "Exam Trap: Even for Fraud/Force, voluntary cohabitation AFTER discovery/cessation instantly cures the defect even if within 5 years!"
      },
      "s3_art53": {
        "type": "question",
        "badge": "STEP 3 · POST-DECREE ART. 52–53 TRAP",
        "code": "FC Arts. 50–53, 35(6)",
        "title": "After Annulment Decree, were (1) Judgment, (2) ACP/CPG Partition, & (3) Delivery of Presumptive Legitimes RECORDED?",
        "prompt": "Remember: Annulment dissolves a REAL ACP/CPG (unlike Art. 36!), forfeits bad-faith share in net profits (FC 43(2)), and triggers FC 52–53!",
        "provisions": [
          "FC Arts. 50, 51, 52, 53",
          "FC Art. 35(6)",
          "FC Art. 43(2)"
        ],
        "cases": [
          "Valdes v. QC-RTC",
          "Chan-Tan v. Chan (2010)",
          "Remo v. DFA (2010)"
        ],
        "options": [
          {
            "label": "YES — Properly liquidated, presumptive legitimes delivered, and recorded in LCR & Registry of Property",
            "tag": "FC 52 Complied",
            "next": "o_annul_clean"
          },
          {
            "label": "NO — Remarried BEFORE recording judgment, partition & delivery of presumptive legitimes",
            "tag": "Art. 53 Trap!",
            "next": "o_art53_void"
          }
        ]
      },
      "o_annul_clean": {
        "type": "outcome",
        "badge": "CONCLUSION · CLEAN ANNULMENT",
        "code": "FC Arts. 50–54 · NCC 371",
        "title": "Annulled & Liquidated — Parties Free to Remarry",
        "prompt": "ACP/CPG liquidated under FC 102/129; bad-faith spouse forfeits share in net profits (FC 43(2)); children conceived/born before decree stay LEGITIMATE (FC 54); guilty wife SHALL resume maiden name, while innocent wife MAY resume maiden name or keep husband's UNLESS court orders otherwise or either remarries (NCC 371; Remo v. DFA). Subsequent marriage is VALID.",
        "provisions": [
          "FC Arts. 50–54, 43(2), 102, 129",
          "NCC Art. 371"
        ],
        "cases": [
          "Chan-Tan v. Chan (2010)",
          "Remo v. DFA (2010)"
        ],
        "trap": "Compare with Void Marriages: Annulment ALWAYS dissolves a real ACP/CPG (FC 50); Art. 36 nullity NEVER had an ACP/CPG (routes to FC 147 instead)!"
      },
      "o_art53_void": {
        "type": "outcome",
        "badge": "CONCLUSION · SUBSEQUENT MARRIAGE VOID!",
        "code": "FC Arts. 52, 53, 35(6), 54",
        "title": "ART. 53 TRAP TRIGGERED — Subsequent Marriage Is VOID AB INITIO (FC 35(6))!",
        "prompt": "Failure to record the annulment decree, property partition, and delivery of presumptive legitimes in the LCR and Registry of Property renders ANY subsequent marriage VOID AB INITIO under FC 53 & FC 35(6)! However, children of that void Art. 53 subsequent marriage are STILL LEGITIMATE under FC 54, and its property is governed by FC 147.",
        "provisions": [
          "FC Arts. 52, 53, 35(6), 54, 147"
        ],
        "cases": [
          "Valdes v. QC-RTC",
          "Diño v. Diño (2011)"
        ],
        "trap": "Bar Goldmine: (1) Art. 53 applies ONLY to prior marriages annulled under Art. 45 or declared void under Art. 40 (NOT Art. 36: Diño; Legarda Vol. 1 p. 112)! (2) Art. 53 void marriages are one of the ONLY TWO void marriages whose children remain LEGITIMATE under FC 54 (the other being Art. 36)!"
      }
    }
  },
  {
    "id": "W08",
    "pillar": "Pillar II: Marriage & Breakdown",
    "title": "W08 · Legal Separation, Defenses & Anti-VAWC Remedy Selector",
    "subtitle": "Evaluate FC 55 grounds, FC 56 defenses, 6-month cooling-off exception, property forfeiture & RA 9262",
    "linkedModules": [
      "M08",
      "M10",
      "M14"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · REMEDY & GROUND",
        "code": "FC Art. 55 · RA 9262",
        "title": "Does the marital wrong involve VAWC violence/abuse, or another FC 55 ground?",
        "prompt": "Check whether the conduct triggers RA 9262 (Anti-VAWC) in addition to or instead of Legal Separation (FC 55).",
        "provisions": [
          "FC Art. 55",
          "RA 9262 Secs. 5, 8, 19, 33"
        ],
        "cases": [
          "Sabado v. Sabado (2021)",
          "Garcia v. Drilon (2013)",
          "Knutson (2022)",
          "Agacid v. People (2024)"
        ],
        "options": [
          {
            "label": "Physical/Psychological/Economic Abuse vs. Woman/Child (or Lesbian partner: Agacid 2024)",
            "tag": "RA 9262 + FC 55(1)",
            "next": "s2_vawc"
          },
          {
            "label": "Other FC 55 ground (infidelity, >1 yr abandonment, >6 yr prison, drug addiction, etc.)",
            "tag": "FC 55(2)–(10)",
            "next": "s2_def"
          }
        ]
      },
      "s2_vawc": {
        "type": "question",
        "badge": "STEP 2 · VAWC + NO COOLING-OFF",
        "code": "RA 9262 Sec. 19 · FC 58",
        "title": "Does the aggrieved party seek criminal/protection relief (BPO/TPO/PPO) OR Legal Separation?",
        "prompt": "Crucial interaction: Under RA 9262 Sec. 19, when Legal Separation is grounded on violence under VAWC, the 6-month cooling-off period in FC 58 DOES NOT APPLY!",
        "provisions": [
          "RA 9262 Secs. 8, 19, 33",
          "FC Art. 58"
        ],
        "cases": [
          "Garcia v. Drilon (2013)",
          "Knutson v. Sarmiento-Flores (2022)",
          "Agacid v. People (2024)"
        ],
        "options": [
          {
            "label": "Seek immediate Protection Order (BPO/TPO/PPO) & Criminal VAWC prosecution",
            "tag": "RA 9262 Direct",
            "next": "o_vawc"
          },
          {
            "label": "File Legal Separation (proceeds IMMEDIATELY without 6-mo cooling-off!) — check defenses",
            "tag": "No Cooling-Off",
            "next": "s2_def"
          }
        ]
      },
      "o_vawc": {
        "type": "outcome",
        "badge": "CONCLUSION · RA 9262 RELIEF",
        "code": "RA 9262 · Knutson (2022) · Agacid (2024)",
        "title": "Immediate BPO/TPO/PPO, Support & Criminal Prosecution Under RA 9262",
        "prompt": "Victim (woman or child—including lesbian dating partner per Agacid v. People, 2024; or father filing on behalf of minor child against abusive mother per Knutson, 2022) may secure immediate Protection Orders, custody, and support, alongside criminal liability for physical, psychological, or economic abuse (e.g., willful deprivation of support: Araza; XXX v. People 2023).",
        "provisions": [
          "RA 9262 Secs. 5, 8, 14–16"
        ],
        "cases": [
          "Garcia v. Drilon (2013)",
          "Araza v. People (2020)",
          "Knutson v. Sarmiento-Flores (2022)",
          "Agacid v. People (2024)"
        ],
        "trap": "Bar Update: Agacid v. People (May 2024) confirmed RA 9262 covers lesbian dating relationships; Knutson (2022) confirmed a father can seek TPO for an abused child against the mother!"
      },
      "s2_def": {
        "type": "question",
        "badge": "STEP 2 · DEFENSES & ABATEMENT",
        "code": "FC Arts. 56–60 · Lapuz",
        "title": "Is there ANY bar under FC 56–57 (Condonation, Consent, Connivance, Recrimination, Collusion, >5 yrs) OR Death before decree?",
        "prompt": "Remember: Leaving home to escape abuse is NOT recrimination (Ong v. Ong, 2006). Death of either spouse abates the suit (Lapuz v. Eufemio).",
        "provisions": [
          "FC Arts. 56, 57, 58, 60"
        ],
        "cases": [
          "Ginez v. Bugayong",
          "Ong v. Ong (2006)",
          "Lapuz v. Eufemio"
        ],
        "options": [
          {
            "label": "NO bar — Innocent spouse filed within 5 years from occurrence & both alive",
            "tag": "Actionable",
            "next": "o_ls_grant"
          },
          {
            "label": "YES — Barred by FC 56 defense, >5 yrs prescription, OR spouse died during pendency",
            "tag": "Barred / Abated",
            "next": "o_ls_denied"
          }
        ]
      },
      "o_ls_grant": {
        "type": "outcome",
        "badge": "CONCLUSION · DECREE OF LEGAL SEPARATION",
        "code": "FC Arts. 63–67 · Quiao · Laperal",
        "title": "Legal Separation Granted — Bond Intact, ACP/CPG Dissolved + Net Profits Forfeited",
        "prompt": "EFFECTS (FC 63–64): (1) Live separately, CANNOT remarry; (2) ACP/CPG dissolved & liquidated—guilty spouse FORFEITS share in net profits (increase in market value from marriage to dissolution: Quiao v. Quiao, 2012) to common children → children of guilty spouse → innocent spouse; (3) Custody to innocent spouse (FC 213); (4) Guilty spouse disqualified from intestate succession; (5) Wife MUST KEEP husband's surname (NCC 372; Laperal v. Republic).",
        "provisions": [
          "FC Arts. 63, 64, 65–67",
          "NCC Art. 372"
        ],
        "cases": [
          "Quiao v. Quiao (2012)",
          "Laperal v. Republic",
          "Ocampo v. Ocampo (2015)",
          "Go v. Chan-Go (Nov. 18, 2025)"
        ],
        "trap": "Triple Trap: (1) Wife CANNOT revert to maiden name after Legal Separation (Laperal)! (2) Reconciliation sets aside decree, EXCEPT property separation stays unless revived (FC 66–67)! (3) Cooling-off period (6 mos) does NOT bar acting on support pendente lite & custody (Araneta v. Concepcion)!"
      },
      "o_ls_denied": {
        "type": "outcome",
        "badge": "CONCLUSION · DENIED / ABATED",
        "code": "FC Arts. 56–57 · Lapuz v. Eufemio",
        "title": "Petition Dismissed or Abated by Death",
        "prompt": "Any FC 56 defense (condonation like sleeping together after knowledge of infidelity in Ginez v. Bugayong, mutual guilt/recrimination in Brown v. Yambao, collusion, or 5-yr prescription) bars legal separation. If a spouse dies before final decree, the purely personal action is ABATED and property passes under ordinary succession (Lapuz v. Eufemio).",
        "provisions": [
          "FC Arts. 56, 57, 60"
        ],
        "cases": [
          "Ginez v. Bugayong",
          "Brown v. Yambao",
          "Lapuz v. Eufemio"
        ],
        "trap": "Contrast: Leaving the conjugal home to escape husband's physical abuse is justified self-preservation—NOT recrimination (Ong v. Ong, 2006)!"
      }
    }
  },
  {
    "id": "W09",
    "pillar": "Pillar III: Property Relations",
    "title": "W09 · Marital Property Regime & Spousal Disposition Audit",
    "subtitle": "Determine ACP vs. CPG vs. Separation, Family Benefit charges, Escalona (2022) Cutoff & FC 103/130",
    "linkedModules": [
      "M09",
      "M10",
      "M12"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · IDENTIFY REGIME",
        "code": "FC Arts. 74–75, 103, 105, 130",
        "title": "How was the spouses' property regime established?",
        "prompt": "First check: (1) Mandatory Separation Trap (FC 103/130)? (2) Valid written prenup? (3) Marriage date before or on/after Aug 3, 1988?",
        "provisions": [
          "FC Arts. 74, 75, 77, 103, 105, 130"
        ],
        "cases": [
          "Pana v. Heirs of Juanite Sr. (2012)",
          "Heirs of Go v. Servacio (2011)"
        ],
        "options": [
          {
            "label": "Remarried after prior spouse's death WITHOUT liquidating prior ACP/CPG within 1 yr",
            "tag": "FC 103/130 Trap!",
            "next": "o_mand_sep"
          },
          {
            "label": "Valid written Prenup before marriage (or Judicial Separation of Property)",
            "tag": "FC 75 / 134–136",
            "next": "s2_issue"
          },
          {
            "label": "No prenup — Marriage ON/AFTER Aug 3, 1988 (Default ACP)",
            "tag": "ACP (FC 88–104)",
            "next": "s2_issue"
          },
          {
            "label": "No prenup — Marriage BEFORE Aug 3, 1988 (Default CPG)",
            "tag": "CPG (FC 105–133)",
            "next": "s2_issue"
          }
        ]
      },
      "o_mand_sep": {
        "type": "outcome",
        "badge": "CONCLUSION · MANDATORY SEPARATION",
        "code": "FC Arts. 103 & 130 · Heirs of Go",
        "title": "Subsequent Marriage Is Mandatorily Governed by COMPLETE SEPARATION OF PROPERTY",
        "prompt": "Under FC 103/130, failing to liquidate prior ACP/CPG within 1 year of first spouse's death imposes mandatory Complete Separation on the subsequent marriage. Note: Any post-death sale of prior community/conjugal property by the surviving spouse without liquidation is valid ONLY as to their 1/2 ideal co-ownership share (Heirs of Go v. Servacio, 2011)—and check FC 159's 10-year Family Home lock!",
        "provisions": [
          "FC Arts. 103, 130, 143–146, 159"
        ],
        "cases": [
          "Heirs of Go v. Servacio (2011)",
          "Domingo v. Molina (2016)",
          "Uy v. Estate of Fernandez (2017)"
        ],
        "trap": "Exam Trap: Don't miss FC 92(3) too! Even if liquidated properly, if a spouse with legitimate descendants from a prior marriage remarries under ACP, pre-marital property & its fruits are EXCLUDED from the new ACP!"
      },
      "s2_issue": {
        "type": "question",
        "badge": "STEP 2 · PROPERTY DISPUTE TYPE",
        "code": "FC Arts. 91–98, 106–125",
        "title": "What specific property transaction or liability is in dispute?",
        "prompt": "Route to Ownership/Exclusions, Unilateral Sale/Encumbrance (Escalona Cutoff), Debts/Charges, or Inter-Spousal Donation.",
        "provisions": [
          "FC Arts. 91–98",
          "FC Arts. 106–125",
          "FC Art. 87"
        ],
        "cases": [
          "Alexander v. Escalona (2022 En Banc)",
          "Luzon Surety",
          "Buado v. CA",
          "Muller v. Muller"
        ],
        "options": [
          {
            "label": "Unilateral Sale / Mortgage of ACP or CPG Property WITHOUT other spouse's written consent",
            "tag": "FC 96/124 · Escalona",
            "next": "s3_sale"
          },
          {
            "label": "Creditor levying on ACP/CPG for Debt/Surety/Delict of ONE spouse",
            "tag": "FC 94/121–122 Charges",
            "next": "o_charges"
          },
          {
            "label": "Classification (Exclusive vs. ACP/CPG, Reverse Accession FC 120, or Alien Spouse Land)",
            "tag": "FC 92/109/120 · Muller",
            "next": "o_class"
          },
          {
            "label": "Donation or Sale BETWEEN Spouses during marriage (or common-law partners)",
            "tag": "FC 87 · NCC 1490",
            "next": "o_don_void"
          }
        ]
      },
      "s3_sale": {
        "type": "question",
        "badge": "STEP 3 · ESCALONA (2022) CUTOFF",
        "code": "Alexander v. Spouses Escalona (2022 En Banc)",
        "title": "WHEN was the unilateral disposition/encumbrance executed?",
        "prompt": "Alexander v. Spouses Escalona (July 19, 2022 En Banc) settled decades of conflicting rulings with a bright-line date test!",
        "provisions": [
          "FC Arts. 96, 124, 256",
          "NCC Arts. 166, 173"
        ],
        "cases": [
          "Alexander v. Spouses Escalona (2022 En Banc)",
          "Esteban v. Campano (2021)",
          "Tuazon v. Fuentes (2021)"
        ],
        "options": [
          {
            "label": "ON or AFTER August 3, 1988 (Effectivity of Family Code)",
            "tag": "FC 96 / 124 Governs",
            "next": "o_sale_void"
          },
          {
            "label": "BEFORE August 3, 1988 (Under the New Civil Code)",
            "tag": "NCC 166 / 173 Governs",
            "next": "o_sale_voidable"
          }
        ]
      },
      "o_sale_void": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID AB INITIO",
        "code": "FC Arts. 96 & 124 · Escalona (2022)",
        "title": "Disposition Is VOID AB INITIO (Continuing Offer Only)",
        "prompt": "Under FC 96 & 124 (confirmed in Escalona 2022 En Banc, Esteban 2021, Tuazon 2021), ANY disposition or encumbrance of ACP/CPG property executed on/after Aug 3, 1988 WITHOUT written consent of the other spouse or court authority is COMPLETELY VOID—even if the marriage was celebrated before 1988! It acts solely as a continuing offer until withdrawn or accepted. Action to declare nullity is imprescriptible.",
        "provisions": [
          "FC Arts. 96, 124, 256"
        ],
        "cases": [
          "Dar v. Legasto (2000)",
          "Esteban v. Campano (2021)",
          "Tuazon v. Fuentes (2021)",
          "Alexander v. Spouses Escalona (2022 En Banc)"
        ],
        "trap": "No Partial Validity! Unlike Heirs of Go (post-death co-ownership), during marriage a unilateral sale of ACP/CPG is VOID IN ITS ENTIRETY—not even valid as to the selling spouse's 1/2 share!"
      },
      "o_sale_voidable": {
        "type": "outcome",
        "badge": "CONCLUSION · VOIDABLE (10 YRS)",
        "code": "NCC Arts. 166 & 173 · Escalona (2022)",
        "title": "Disposition Is VOIDABLE Under NCC 173 (Wife Had 10 Years to Annul)",
        "prompt": "Under Alexander v. Spouses Escalona (2022 En Banc), a husband's unilateral alienation of CPG property executed BEFORE Aug 3, 1988 is governed by NCC 166 & 173—valid until annulled by the wife during marriage and within 10 years from the transaction. FC 124 cannot retroactively void it!",
        "provisions": [
          "NCC Arts. 166, 173",
          "FC Art. 256"
        ],
        "cases": [
          "Alexander v. Spouses Escalona (2022 En Banc)",
          "Spouses Cueno v. Spouses Bautista (2021)"
        ],
        "trap": "Bar Goldmine: Always check TWO dates—Date of Marriage (ACP vs CPG) AND Date of Sale (Escalona cutoff: Aug 3, 1988)!"
      },
      "o_charges": {
        "type": "outcome",
        "badge": "CONCLUSION · FAMILY BENEFIT TEST",
        "code": "FC Arts. 94, 121–122 · Luzon Surety · Buado",
        "title": "Binds ACP/CPG ONLY If Proved to Redound to Family Benefit",
        "prompt": "Obligations incurred by one spouse without the other's consent bind ACP/CPG ONLY to the extent they REDOUNDED TO THE BENEFIT OF THE FAMILY (FC 94(3)/121(3)). Accommodation suretyship for a 3rd party (Luzon Surety; Ayala Investment; Security Bank) does NOT automatically benefit the family. For criminal indemnities/fines: in ACP (FC 94(9)), advanced immediately if debtor has no exclusive property; in CPG (FC 122(3)), enforceable against CPG ONLY AFTER Art. 121 family obligations are covered & exclusive property is insufficient (Pana v. Heirs of Juanite, 2012 corrected Buado v. CA and reinforced People v. Lagrimas!).",
        "provisions": [
          "FC Arts. 94, 121, 122"
        ],
        "cases": [
          "Luzon Surety v. De Garcia",
          "Gelano v. CA",
          "G-Tractors v. CA",
          "Ayala Investment v. CA",
          "Buado v. CA (2009)",
          "Pana v. Heirs of Juanite (2012)"
        ],
        "trap": "Subsidiary Liability Nuance: Personal fines/indemnities (FC 94(9)/122(3)) are charged to EXCLUSIVE property first; ACP/CPG advances them ONLY if exclusive property is insufficient AND (in CPG) all Art. 121 family charges have been covered!"
      },
      "o_class": {
        "type": "outcome",
        "badge": "CONCLUSION · CLASSIFICATION RULES",
        "code": "FC 92, 109, 116, 120 · Muller · Beumer",
        "title": "Apply Statutory Exclusions, Presumption Proof & Alien Land Ban",
        "prompt": "(1) Presumption (FC 93/116): Party invoking it MUST first prove property was acquired DURING marriage (Tarrosa; Anastacio, 2020; Cordova, 2021). (2) CPG Reverse Accession (FC 120): Improvement > land value → whole property becomes conjugal (with reimbursement). (3) Alien Spouse (Muller; Beumer): Foreigner who funded PH land titled in Filipino spouse's name gets ZERO ownership and ZERO reimbursement!",
        "provisions": [
          "FC Arts. 91–93, 109, 116, 120",
          "Const. Art. XII Sec. 7"
        ],
        "cases": [
          "Muller v. Muller (2006)",
          "Beumer v. Amores (2012)",
          "Munoz Jr. v. Ramirez (2010)",
          "Anastacio v. Heirs (2020)",
          "Cordova v. Ty (2021)"
        ],
        "trap": "Jewelry Trap: Personal & exclusive-use items are excluded from ACP (FC 92(2))—EXCEPT JEWELRY, which forms part of ACP!"
      },
      "o_don_void": {
        "type": "outcome",
        "badge": "CONCLUSION · VOID DONATION/SALE",
        "code": "FC Art. 87 · NCC Art. 1490 · Matabuena",
        "title": "VOID Inter-Spousal Donation or Sale (Extends to Common-Law Unions!)",
        "prompt": "Direct/indirect donations between spouses during marriage are VOID (FC 87)—except moderate gifts on family rejoicing and mortis causa donations. Sales between spouses are VOID unless separation of property applies (NCC 1490). Extends equally to unmarried cohabiting partners (Matabuena; Arcaba; Ching v. Goyanko)!",
        "provisions": [
          "FC Art. 87",
          "NCC Art. 1490"
        ],
        "cases": [
          "Matabuena v. Cervantes",
          "Arcaba v. Batocael (2001)",
          "Ching v. Goyanko Jr. (2006)"
        ],
        "trap": "Who May Challenge: Heirs/creditors whose rights are prejudiced—NOT just the spouses—may assail a void FC 87 donation!"
      }
    }
  },
  {
    "id": "W10",
    "pillar": "Pillar III: Property Relations",
    "title": "W10 · Void Marriage → Property & Co-Ownership Router (147 vs 148 vs 50)",
    "subtitle": "Trace exactly how Void Marriages, Live-In Unions, and Mixed Marriages liquidate property",
    "linkedModules": [
      "M05",
      "M10",
      "M11"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · THRESHOLD CHECK",
        "code": "FC Arts. 50, 147, 148 · Valdes · Diño",
        "title": "WHY is the marriage void (or is it an unmarried cohabitation)?",
        "prompt": "NEVER assume ACP/CPG applies to a void marriage! Route first by the EXACT statutory ground of nullity.",
        "provisions": [
          "FC Art. 50",
          "FC Art. 147",
          "FC Art. 148"
        ],
        "cases": [
          "Valdes v. QC-RTC (1996)",
          "Diño v. Diño (2011)",
          "Paterno v. Paterno (2020)",
          "Chan Tee Ten v. Tee Ten (2025)"
        ],
        "options": [
          {
            "label": "Void under Art. 40 (remarried w/o prior nullity decree) OR terminated Art. 41/42 marriage (NOTE: Art. 44 dual bad faith → FC 148!)",
            "tag": "Art. 50 / 43(2) Path",
            "next": "o_art50"
          },
          {
            "label": "Capacitated man & woman: Live-in union OR Void under Art. 36, 35(2), 35(3), 35(5), or 35(6)/Art. 53",
            "tag": "No Legal Impediment",
            "next": "s2_147"
          },
          {
            "label": "Incapacitated to marry: Bigamous/Adulterous (35(4)), Minor (<18, 35(1)), Incest (37), Public Policy (38), Art. 44, or Same-Sex (Josef v. Ursua, 2025)",
            "tag": "Legal Impediment Exists",
            "next": "s2_148"
          }
        ]
      },
      "o_art50": {
        "type": "outcome",
        "badge": "CONCLUSION · FC 50 & 43(2) LIQUIDATION",
        "code": "FC Arts. 40, 50–53, 43(2) · Diño",
        "title": "Liquidate Under FC 50–52 & 43(2) (With Presumptive Legitimes & Recording)",
        "prompt": "Per Diño v. Diño (2011), Art. 50's mandatory liquidation, bad-faith forfeiture of net profits (FC 43(2)), delivery of presumptive legitimes (FC 51), and LCR/Registry recording (FC 52–53) apply ONLY to VOIDABLE marriages (FC 45) and Art. 40 void marriages (remarriage without prior nullity decree)—NOT Art. 36/35(3) marriages!",
        "provisions": [
          "FC Arts. 40, 43(2), 50, 51, 52, 53"
        ],
        "cases": [
          "Diño v. Diño (2011)",
          "Paterno v. Paterno (2020)"
        ],
        "trap": "Exam Favorite: Why did Diño distinguish Art. 40 from Art. 36? Because FC 50 expressly cites ONLY 'Article 40' and 'Article 45'!"
      },
      "s2_147": {
        "type": "question",
        "badge": "STEP 2 · FC 147 AUDIT",
        "code": "FC Art. 147 · Valdes · Chan Tee Ten (2025)",
        "title": "Is there an ALIEN partner claiming PH land, OR a BAD-FAITH spouse in a void marriage?",
        "prompt": "Check both the Constitutional Alien Land Ban and FC 147's Bad-Faith Forfeiture rule.",
        "provisions": [
          "FC Art. 147",
          "Const. Art. XII Sec. 7"
        ],
        "cases": [
          "Valdes v. QC-RTC",
          "Perez Jr. v. Perez-Senerpida (2021)",
          "Chan Tee Ten v. Tee Ten (2025)",
          "Fullido v. Grilli (2016)"
        ],
        "options": [
          {
            "label": "Both Filipinos (or personal property) — Both in good faith (or both in bad faith)",
            "tag": "Standard FC 147",
            "next": "o_147_equal"
          },
          {
            "label": "Void marriage where ONLY ONE party was in bad faith",
            "tag": "FC 147 Forfeiture",
            "next": "o_147_forfeit"
          },
          {
            "label": "Alien partner claiming ownership/reimbursement over PH land",
            "tag": "Alien Land Ban",
            "next": "o_alien_land"
          }
        ]
      },
      "o_147_equal": {
        "type": "outcome",
        "badge": "CONCLUSION · FC 147 (50/50 CO-OWNERSHIP)",
        "code": "FC Art. 147 · Valdes · Perez (2021) · Chan Tee Ten (2025)",
        "title": "Equal Co-Ownership (Domestic Care Counts as Equal Contribution!)",
        "prompt": "Under FC 147: (1) Wages/salaries owned in EQUAL shares; (2) Properties acquired during cohabitation through work/industry are PRESUMED acquired by joint efforts and owned EQUALLY (50/50)—homemaking & childcare count as equal contribution; (3) Fruits of separate/exclusive properties are EXCLUDED (Buenaventura v. CA); (4) Neither party may encumber/dispose inter vivos without consent during cohabitation (Perez Jr., 2021); (5) Applies to Art. 36 nullity without waiting for Art. 50–51 (Diño; Paterno; Chan Tee Ten, Aug 2025).",
        "provisions": [
          "FC Art. 147",
          "NCC Arts. 484–501"
        ],
        "cases": [
          "Valdes v. QC-RTC (1996)",
          "Diño v. Diño (2011)",
          "Paterno v. Paterno (2020)",
          "Perez Jr. v. Perez-Senerpida (2021)",
          "Chan Tee Ten v. Tee Ten (2025)"
        ],
        "trap": "Critical Contrast (FC 147 vs. FC 148): Under FC 147 par. 4, forfeiture triggers 'when only one of the parties to a void marriage is in good faith'; under FC 148 par. 3, forfeiture applies EVEN IF BOTH PARTIES ARE IN BAD FAITH (no in pari delicto defense: Legarda Vol. 2 p. 189)!"
      },
      "o_147_forfeit": {
        "type": "outcome",
        "badge": "CONCLUSION · FC 147 WITH FORFEITURE",
        "code": "FC Art. 147 (par. 5)",
        "title": "Bad-Faith Party's Share in Co-Ownership Is Forfeited!",
        "prompt": "When only ONE party to a void marriage is in good faith, the bad-faith party's share in the co-ownership is forfeited in favor of: (1) Common children; (2) In default/waiver, their respective descendants; (3) In absence of descendants, the INNOCENT PARTY. (Remember: Art. 36 psychological incapacity does NOT automatically equate to bad faith!)",
        "provisions": [
          "FC Art. 147"
        ],
        "cases": [
          "Valdes v. QC-RTC",
          "Chan Tee Ten v. Tee Ten (2025)"
        ],
        "trap": "Exam Trap: Under FC 147, forfeiture covers the bad-faith party's entire SHARE in the co-owned property (contrast with FC 43(2) which forfeits only NET PROFITS)!"
      },
      "s2_148": {
        "type": "question",
        "badge": "STEP 2 · FC 148 STRICT PROOF",
        "code": "FC Art. 148 · Agapay · Atienza · Benasa (2022)",
        "title": "Can the claimant prove ACTUAL JOINT CONTRIBUTION of money, property, or industry?",
        "prompt": "Under FC 148, there is NO presumption of co-ownership and household/domestic care DOES NOT COUNT!",
        "provisions": [
          "FC Art. 148"
        ],
        "cases": [
          "Agapay v. Agapay",
          "Atienza v. De Castro (2006)",
          "Go-Bangayan (2013)",
          "Tambuyat (2015)",
          "Benasa v. Mahor (2022)"
        ],
        "options": [
          {
            "label": "YES — Proven actual contribution of money/property/industry",
            "tag": "Proportional Share",
            "next": "o_148_prop"
          },
          {
            "label": "NO — Only cohabitation, homemaking, or bare name on title without proof of payment",
            "tag": "Zero Co-Ownership",
            "next": "o_148_zero"
          }
        ]
      },
      "o_148_prop": {
        "type": "outcome",
        "badge": "CONCLUSION · FC 148 PROPORTIONAL",
        "code": "FC Art. 148 · Cariño · Tambuyat",
        "title": "Co-Owned Strictly in Proportion to Proven Contributions (Married Party's Share → Valid Marriage!)",
        "prompt": "ONLY properties acquired through ACTUAL JOINT CONTRIBUTION are co-owned in proportion to proven contributions (equal only absent proof of exact ratio once joint contribution is established). Wages/salaries remain EXCLUSIVE. CRITICAL: If one partner is validly married to another, that partner's share ACCRUES TO THE ACP/CPG OF THEIR VALID MARRIAGE (FC 148(2); Cariño v. Cariño)!",
        "provisions": [
          "FC Art. 148"
        ],
        "cases": [
          "Cariño v. Cariño (2001)",
          "Lacbayan v. Samoy (2011)",
          "Tambuyat v. Tambuyat (2015)",
          "Benasa v. Mahor (2022)",
          "Josef v. Ursua (Feb. 5, 2025)"
        ],
        "trap": "Two Traps: (1) Bigamy share of married spouse accrues to FIRST valid marriage's ACP/CPG; if BOTH parties are in bad faith, forfeiture applies to BOTH (FC 148 par. 3)! (2) Same-sex cohabitation falls under FC 148, NOT FC 147 (Josef v. Ursua, Feb. 5, 2025)!"
      },
      "o_148_zero": {
        "type": "outcome",
        "badge": "CONCLUSION · NO CO-OWNERSHIP",
        "code": "FC Art. 148 · Agapay · Tumlos · Atienza",
        "title": "Claimant Gets ZERO Share Under FC 148",
        "prompt": "Absent actual proof of money, property, or industry contributed to the acquisition, no co-ownership arises under FC 148—even if the partner ran the household (Agapay; Tumlos) or was named as co-vendee/spouse on the TCT (Atienza v. De Castro; Go-Bangayan).",
        "provisions": [
          "FC Art. 148"
        ],
        "cases": [
          "Agapay v. Agapay (1997)",
          "Tumlos v. Fernandez (2000)",
          "Atienza v. De Castro (2006)",
          "Go-Bangayan v. Bangayan (2013)"
        ],
        "trap": "147 vs. 148 Quick Check: Care & maintenance of family = COUNTS in 147; DOES NOT COUNT in 148!"
      },
      "o_alien_land": {
        "type": "outcome",
        "badge": "CONCLUSION · CONSTITUTIONAL BAR",
        "code": "Const. Art. XII Sec. 7 · Muller · Beumer · Fullido",
        "title": "Alien Cannot Own PH Land or Claim Reimbursement (Unless Cured by Transfer to Filipino)",
        "prompt": "Even under ACP or FC 147/148, a foreign partner cannot acquire PH private land or recover funds via implied trust/reimbursement (Frenzel; Muller; Beumer), and a simulated 50-year lease/MOA is void (Fullido v. Grilli, 2016). Filipino spouse may sell/lease without alien's consent (Matthews v. Taylor). EXCEPTION: Subsequent transfer to a qualified Filipino buyer cures the constitutional defect (Borromeo v. Descallar).",
        "provisions": [
          "1987 Const. Art. XII Sec. 7"
        ],
        "cases": [
          "Frenzel v. Catito (2003)",
          "Muller v. Muller (2006)",
          "Borromeo v. Descallar (2009)",
          "Matthews v. Taylor (2009)",
          "Beumer v. Amores (2012)",
          "Fullido v. Grilli (2016)"
        ],
        "trap": "In Pari Delicto Exception (Fullido): While contracts circumventing the Constitution are void, the Filipino owner can still recover possession of the land to uphold the constitutional ban!"
      }
    }
  },
  {
    "id": "W11",
    "pillar": "Pillar IV: Filiation, Support, PA & Registry",
    "title": "W11 · Filiation, Impugning Legitimacy, Aquino (2021) & RA 11642 Adoption",
    "subtitle": "Audit child status, strict bar on impugning legitimacy (Ordoña), Iron Curtain abolition & Admin Adoption",
    "linkedModules": [
      "M13",
      "M15",
      "M16"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · FILIATION ISSUE",
        "code": "FC 163–182 · RA 11642",
        "title": "What filiation or status question is raised?",
        "prompt": "Choose between classifying/impugning legitimacy, proving illegitimate filiation & inheritance, or legitimation/adoption.",
        "provisions": [
          "FC Arts. 164–182",
          "RA 9858",
          "RA 11642"
        ],
        "cases": [
          "Concepcion v. CA",
          "Ordoña (2021)",
          "Aquino v. Aquino (2021 En Banc)",
          "Bagcat-Gullas (2023)"
        ],
        "options": [
          {
            "label": "Child conceived/born during marriage — someone tries to IMPUGN legitimacy",
            "tag": "FC 164, 166–171",
            "next": "s2_impugn"
          },
          {
            "label": "Non-marital (illegitimate) child — Proof of Filiation, Surname (RA 9255) & Succession",
            "tag": "FC 172–176 · Aquino",
            "next": "s2_illeg"
          },
          {
            "label": "Legitimation (FC 177 / RA 9858) OR Domestic Administrative Adoption (RA 11642)",
            "tag": "FC 177 · RA 11642",
            "next": "s2_adopt"
          }
        ]
      },
      "s2_impugn": {
        "type": "question",
        "badge": "STEP 2 · STANDING & NATURE OF ATTACK",
        "code": "FC Arts. 167, 170–171 · Ordoña (2021)",
        "title": "WHO is impugning legitimacy, and WAS the child actually born to the wife?",
        "prompt": "Apply the strict Concepcion / Ordoña (2021 En Banc) rule vs. the Benitez-Badua / Cua Ko (2023) simulation exception!",
        "provisions": [
          "FC Arts. 166, 167, 170, 171"
        ],
        "cases": [
          "Benitez-Badua v. CA",
          "Concepcion v. CA",
          "Ordoña v. LCR Pasig (2021 En Banc)",
          "Cua Ko v. Republic (2023)"
        ],
        "options": [
          {
            "label": "MOTHER, biological lover, or child tries to impugn via Rule 108 / collateral attack",
            "tag": "No Standing (Ordoña)",
            "next": "o_impugn_bar"
          },
          {
            "label": "Child was NOT actually born to the couple (SIMULATED BIRTH — Benitez-Badua / Cua Ko)",
            "tag": "Simulation Exception",
            "next": "o_sim_birth"
          },
          {
            "label": "HUSBAND (or FC 171 heirs) files DIRECT action within 1/2/3 yrs on FC 166 grounds",
            "tag": "Proper Direct Action",
            "next": "o_impugn_ok"
          }
        ]
      },
      "o_impugn_bar": {
        "type": "outcome",
        "badge": "CONCLUSION · BARRED (FC 167 & 170)",
        "code": "FC Arts. 167, 170 · Ordoña (2021 En Banc)",
        "title": "Legitimacy CANNOT Be Impugned by Mother, Lover, or Collateral Rule 108",
        "prompt": "Under FC 167 & Ordoña v. LCR Pasig (2021 En Banc), a child born during a valid marriage is presumed LEGITIMATE even if the mother declares otherwise or committed adultery (Concepcion v. CA). Only the HUSBAND (or heirs under FC 171) in a DIRECT action within 1/2/3 yrs may impugn. Mother CANNOT use Rule 108 to erase husband's name!",
        "provisions": [
          "FC Arts. 164, 167, 170, 171"
        ],
        "cases": [
          "Concepcion v. CA (2005)",
          "Liyao Jr. v. Tanhoti-Liyao (2002)",
          "Ordoña v. LCR Pasig (2021 En Banc)",
          "Yap v. Yap (2022)"
        ],
        "trap": "Exam Goldmine: Even DNA proof offered by the mother or biological father CANNOT strip a marital child's legitimacy unless the HUSBAND himself files a timely direct action!"
      },
      "o_sim_birth": {
        "type": "outcome",
        "badge": "CONCLUSION · PRESUMPTION DOES NOT APPLY",
        "code": "Benitez-Badua · Geronimo · Cua Ko (2023) · RA 11222",
        "title": "Simulated Birth Is Outside FC 164/170 — Anyone With Interest May Prove No Biological Link",
        "prompt": "The presumption of legitimacy under FC 164 applies ONLY to a child actually born to the wife. Where the child was NOT biologically born to the couple at all (simulation of birth), heirs or interested parties may prove the simulation even collaterally (Benitez-Badua; Geronimo v. Santos; Cua Ko v. Republic, 2023). Note RA 11222 (Simulated Birth Rectification Act) for administrative amnesty/adoption.",
        "provisions": [
          "FC Art. 164",
          "RA 11222"
        ],
        "cases": [
          "Benitez-Badua v. CA",
          "Geronimo v. Santos (2015)",
          "Cua Ko v. Republic (2023)"
        ],
        "trap": "Contrast: Concepcion/Ordoña (child WAS born to wife during marriage → strict FC 170 bar) vs. Benitez-Badua/Cua Ko (child NOT born to wife at all → no presumption)!"
      },
      "o_impugn_ok": {
        "type": "outcome",
        "badge": "CONCLUSION · DIRECT ACTION ALLOWED",
        "code": "FC Arts. 166, 170–171 · AM 06-11-5-SC",
        "title": "Husband May Impugn Within 1/2/3 Years on FC 166 Grounds (Incl. DNA)",
        "prompt": "Must file within 1 yr (same city/municipality), 2 yrs (elsewhere in PH), or 3 yrs (abroad) from knowledge/recording of birth (FC 170), proving: (1) Physical impossibility of access in first 120 of 300 days; (2) Biological/scientific impossibility (DNA Rule AM 06-11-5-SC, requiring prima facie basis per Lucas v. Lucas); or (3) Vitiated consent in artificial insemination.",
        "provisions": [
          "FC Arts. 166, 170, 171",
          "AM 06-11-5-SC"
        ],
        "cases": [
          "Agustin v. CA (2005)",
          "Herrera v. Alba (2005)",
          "Lucas v. Lucas (2011)"
        ],
        "trap": "Art. 168 Subsequent Marriage Rule (RA 10655): Child born <180 days after 2nd marriage (and within 300 days of 1st marriage's termination) → presumed of 1st marriage; ≥180 days after 2nd marriage → presumed of 2nd marriage."
      },
      "s2_illeg": {
        "type": "question",
        "badge": "STEP 2 · NON-MARITAL FILIATION & RIGHTS",
        "code": "FC Arts. 172, 175, 176 · Aquino (2021)",
        "title": "What evidence of filiation does the non-marital child have?",
        "prompt": "Check Primary Proof (FC 172(1)) vs. Secondary Proof (FC 172(2)) — critical prescription trap under FC 175!",
        "provisions": [
          "FC Arts. 172, 175, 176",
          "RA 9255",
          "NCC Art. 992"
        ],
        "cases": [
          "Grande v. Antonio (2014)",
          "Aguilar v. Siasat (2015)",
          "Aquino v. Aquino (2021 En Banc)"
        ],
        "options": [
          {
            "label": "PRIMARY Proof (Signed Birth Cert or Public/Private Handwritten Admission — FC 172(1))",
            "tag": "Child's Lifetime",
            "next": "o_illeg_prim"
          },
          {
            "label": "SECONDARY Proof Only (Open & Continuous Possession / DNA — FC 172(2))",
            "tag": "Putative Parent's Lifetime!",
            "next": "o_illeg_sec"
          }
        ]
      },
      "o_illeg_prim": {
        "type": "outcome",
        "badge": "CONCLUSION · LIFETIME ACTION + AQUINO (2021)",
        "code": "FC 172(1), 175, 176 · Aquino (2021 En Banc)",
        "title": "Action Survives Putative Parent's Death + May Inherit From Grandparents (Aquino!)",
        "prompt": "(1) Prescription: May file during the CHILD'S ENTIRE LIFETIME (FC 175). Note: SSS E-1 form signed by father is a valid public/private admission (Aguilar v. Siasat, 2015). (2) Surname (RA 9255): Child/mother has DISCRETION to use father's surname—father cannot compel it (Grande v. Antonio, 2014). (3) Succession (Aquino v. Aquino, 2021 En Banc): Iron Curtain Rule (NCC 992) ABANDONED for representation—non-marital child may inherit from grandparents by right of representation! (4) PA: Solely with mother (FC 176).",
        "provisions": [
          "FC Arts. 172(1), 175, 176",
          "RA 9255"
        ],
        "cases": [
          "Grande v. Antonio (2014)",
          "Aguilar v. Siasat (2015)",
          "Barcelote v. Republic (2017)",
          "Aquino v. Aquino (2021 En Banc)"
        ],
        "trap": "Aquino v. Aquino (Dec 7, 2021 En Banc): Landmark Bar doctrine! Non-marital children are NO LONGER barred by NCC 992 from representing their predeceased parent to inherit from grandparents!"
      },
      "o_illeg_sec": {
        "type": "outcome",
        "badge": "CONCLUSION · STRICT LIFETIME BAR",
        "code": "FC Arts. 172(2) & 175",
        "title": "MUST Be Filed During the LIFETIME of the Putative Parent!",
        "prompt": "Under FC 175(2), an illegitimate child relying solely on Secondary Proof (open & continuous possession of status, baptismal certificate, photographs, or DNA) MUST file the action DURING THE LIFETIME of the alleged parent—death of the putative father extinguishes the action (unless Bernabe v. Alejo NCC 285 vested right applies for pre-FC births!).",
        "provisions": [
          "FC Arts. 172(2), 175"
        ],
        "cases": [
          "Bernabe v. Alejo (2002)",
          "Heirs of Gabatan v. CA (2009)",
          "San Agustin v. Sales (2016)"
        ],
        "trap": "Exam Trap: Baptismal certificates are NOT primary proof of filiation—they only prove the sacrament of baptism, not paternity!"
      },
      "s2_adopt": {
        "type": "question",
        "badge": "STEP 2 · LEGITIMATION vs. RA 11642",
        "code": "FC 177 · RA 9858 · RA 11642",
        "title": "Is the child being LEGITIMATED by subsequent marriage OR ADOPTED under RA 11642?",
        "prompt": "Check statutory impediments (FC 177/RA 9858) vs. NACC administrative adoption rules (RA 11642).",
        "provisions": [
          "FC Arts. 177–182",
          "RA 9858",
          "RA 11642 Secs. 21–23, 41–43"
        ],
        "cases": [
          "Republic v. Boquiren (2023)",
          "In Re: Michelle Lim",
          "Bagcat-Gullas (2023)",
          "Lahom v. Sibulo"
        ],
        "options": [
          {
            "label": "Legitimation by Subsequent Marriage (check impediments at CONCEPTION)",
            "tag": "FC 177 · RA 9858",
            "next": "o_legit"
          },
          {
            "label": "Domestic Administrative Adoption (RA 11642 — NACC)",
            "tag": "RA 11642 (2022)",
            "next": "o_adopt"
          }
        ]
      },
      "o_legit": {
        "type": "outcome",
        "badge": "CONCLUSION · LEGITIMATION TEST",
        "code": "FC Arts. 177–182 · RA 9858 · Boquiren (2023)",
        "title": "Valid ONLY If Parents Had No Impediment (or ONLY Minority <18) at Conception",
        "prompt": "Under FC 177 as amended by RA 9858, legitimation takes place by subsequent valid marriage ONLY if parents had NO legal impediment at the time of conception—OR were disqualified ONLY because either/both were BELOW 18! If either parent was still married to someone else at conception, legitimation is IMPOSSIBLE (Abadilla v. Tabiliran; Republic v. Boquiren, 2023)—use RA 11642 adoption instead. Plus (Republic v. Tangarorang, Feb. 5, 2025): Once validly legitimated, the child RETAINS legitimate status even if the parents' subsequent marriage is later declared void under Art. 36!",
        "provisions": [
          "FC Arts. 177–182",
          "RA 9858"
        ],
        "cases": [
          "Abadilla v. Tabiliran",
          "Republic v. Boquiren (2023)",
          "Republic v. Tangarorang (Feb. 5, 2025)"
        ],
        "trap": "Exam Trap: Check impediment at the TIME OF CONCEPTION (not birth)! Subsequent annulment of an existing marriage before birth still does NOT allow legitimation."
      },
      "o_adopt": {
        "type": "outcome",
        "badge": "CONCLUSION · RA 11642 ADMIN ADOPTION",
        "code": "RA 11642 Secs. 21–23, 41–43 · Bagcat-Gullas (2023)",
        "title": "Administrative Process via NACC — Strict Joint Adoption, Written Consent & Adoptee-Only Rescission",
        "prompt": "RA 11642 (2022, repealing RA 8552) shifted domestic adoption from Family Courts to NACC (administrative). Key updates: (1) Filipino adopter ≥25 yrs & ≥16 yrs older (alien: ≥5 yrs habitual/permanent PH residence); (2) Spouses MUST adopt jointly (Sec. 21 exceptions; In Re Michelle Lim); (3) Written consent of bio parents & children ≥10 yrs is indispensable (Landingin; Bagcat-Gullas, 2023); (4) Sec. 41 extends legitimate filiation to adopter's parents, legitimate siblings & legitimate descendants; (5) ONLY ADOPTEE may rescind (Lahom v. Sibulo); upon adopter's death during minority, PA reverts to bio parent (Bartolome v. SSS).",
        "provisions": [
          "RA 11642 Secs. 21, 22, 23, 41, 42, 43"
        ],
        "cases": [
          "Lahom v. Sibulo (2003)",
          "Landingin v. Republic (2006)",
          "In Re: Michelle Lim (2009)",
          "Bartolome v. SSS (2014)",
          "Bagcat-Gullas v. Gullas (2023)"
        ],
        "trap": "Bar Update: Domestic adoption is NO LONGER filed in Family Courts—it is now an administrative Order of Adoption issued by the NACC under RA 11642!"
      }
    }
  },
  {
    "id": "W12",
    "pillar": "Pillar IV: Filiation, Support, PA & Registry",
    "title": "W12 · Support, Custody/PA & Civil Registry Correction Router",
    "subtitle": "Resolve Support priority, Tender-Age/Special PA disputes, Funerals & RA 9048 vs. Rule 103 vs. Rule 108",
    "linkedModules": [
      "M14",
      "M15",
      "M16"
    ],
    "start": "s1",
    "steps": {
      "s1": {
        "type": "question",
        "badge": "STEP 1 · DOMAIN SELECTOR",
        "code": "FC 194–236 · NCC 305–413 · RA 9048/10172",
        "title": "Which obligation or civil-record issue are you resolving?",
        "prompt": "Select Support, Parental Authority / Custody / School Tort, Funerals, or Civil Registry Correction.",
        "provisions": [
          "FC Arts. 194–236",
          "NCC Arts. 305–310, 364–413",
          "RA 9048/10172",
          "Rules 103 & 108"
        ],
        "cases": [
          "Mangonon v. CA",
          "Gualberto v. Gualberto",
          "Apolinario (2024)",
          "Silverio / Cagandahan / Olaybar"
        ],
        "options": [
          {
            "label": "Support Demand, Grandparents' Subsidiary Liability, or Adultery Defense",
            "tag": "FC 194–208",
            "next": "o_support"
          },
          {
            "label": "Custody (<7 Tender-Age, Illegitimate Child, Substitute/Special PA Tort)",
            "tag": "FC 176, 211–219",
            "next": "s2_pa"
          },
          {
            "label": "Funeral / Burial Rights Dispute (Legal Spouse vs. Live-In Partner)",
            "tag": "NCC 305–310 · Valino",
            "next": "o_funeral"
          },
          {
            "label": "Change of Name / Correction of Civil Registry Entry (Sex, Birthdate, Status)",
            "tag": "RA 9048 vs. R103 vs. R108",
            "next": "s2_reg"
          }
        ]
      },
      "o_support": {
        "type": "outcome",
        "badge": "CONCLUSION · SUPPORT RULES",
        "code": "FC Arts. 194–208 · AM 21-03-02-SC",
        "title": "Follow Strict FC 199 Order, Demandability (FC 203) & Non-Waivability",
        "prompt": "(1) Order of Givers (FC 199): Spouse → Descendants → Ascendants (grandparents strictly SUBSIDIARY upon proof parents cannot pay: Mangonon; Spouses Lim) → Siblings. Order of Recipients (FC 200): Child under PA is PREFERRED over spouse! In-laws are NOT obliged (Pelayo v. Lauron). (2) Source: ACP/CPG for spouses & common/legitimate children (FC 94(1)/121(1)); SEPARATE PROPERTY FIRST (FC 197) for illegitimate children, legitimate ascendants, grandchildren, & siblings! (3) Demandability (FC 203): Payable ONLY from judicial/extrajudicial demand. (4) Wife's proved adultery bars spousal support pendente lite (Lerma; Reyes v. Ines-Luciano)—NEVER bars children's support.",
        "provisions": [
          "FC Arts. 194–208",
          "NCC Art. 2035",
          "AM 21-03-02-SC"
        ],
        "cases": [
          "Pelayo v. Lauron",
          "Lerma v. CA",
          "De Asis v. CA (1999)",
          "Mangonon v. CA (2006)",
          "Spouses Lim v. Lim (2009)",
          "Otamias v. Republic (2016)"
        ],
        "trap": "Exam Trap: Support judgments NEVER become final/res judicata—amounts always adjust proportionally to giver's means and recipient's needs (FC 201–202)!"
      },
      "s2_pa": {
        "type": "question",
        "badge": "STEP 2 · PARENTAL AUTHORITY & CUSTODY",
        "code": "FC Arts. 176, 211–219",
        "title": "What is the exact custody or parental authority dispute?",
        "prompt": "Separate legitimate vs. illegitimate child custody, substitute PA, and Special PA school torts.",
        "provisions": [
          "FC Arts. 176, 211–219, 221"
        ],
        "cases": [
          "Gualberto (2005)",
          "Briones (2004)",
          "Gabun v. Stolk (2023)",
          "Apolinario (2024)"
        ],
        "options": [
          {
            "label": "Separated spouses fighting over child UNDER 7 (Tender-Age Rule)",
            "tag": "FC 213(2)",
            "next": "o_tender"
          },
          {
            "label": "Biological father claiming custody of ILLEGITIMATE child (or vs. maternal grandparents)",
            "tag": "FC 176 · Gabun (2023)",
            "next": "o_illeg_pa"
          },
          {
            "label": "Injury/Tort committed while minor is at SCHOOL / authorized activity",
            "tag": "FC 218–219 · Apolinario (2024)",
            "next": "o_special_pa"
          }
        ]
      },
      "o_tender": {
        "type": "outcome",
        "badge": "CONCLUSION · TENDER-AGE PRESUMPTION",
        "code": "FC Art. 213(2) · Gualberto (2005)",
        "title": "Mother Keeps Child Under 7 UNLESS Compelling Reasons Directly Harm Child",
        "prompt": "FC 213(2) mandates that NO child under 7 shall be separated from the mother unless the court finds COMPELLING REASONS (e.g., neglect, abuse, drug addiction, severe immorality directly exposing the child). A mother's lesbianism/sexual preference ALONE is NOT a compelling reason without proof of moral/physical harm (Gualberto v. Gualberto, 2005). If child is ≥7, child's choice is respected unless chosen parent is unfit.",
        "provisions": [
          "FC Art. 213",
          "AM 22-09-15-SC"
        ],
        "cases": [
          "Espiritu v. CA",
          "Gualberto v. Gualberto (2005)",
          "Tonog v. CA"
        ],
        "trap": "Two Traps: (1) Mother's lesbianism alone ≠ compelling reason (Gualberto)! (2) The over-7 child's choice rule (FC 213 par. 1) applies ONLY between MARRIED parents—NOT to illegitimate children (Masbate v. Relucio, 2018)!"
      },
      "o_illeg_pa": {
        "type": "outcome",
        "badge": "CONCLUSION · MOTHER'S SOLE PA",
        "code": "FC Art. 176 · Briones · Masbate · Gabun (2023)",
        "title": "Mother Holds SOLE PA Over Illegitimate Child — Best Interest Governs Substitute PA",
        "prompt": "Under FC 176, an illegitimate child is under the SOLE parental authority of the mother even if recognized by the father (Briones v. Miguel; Masbate v. Relucio)—father has visitation rights only. If mother dies/is absent, substitute PA follows FC 216 (grandparents/custodian) guided strictly by the BEST INTEREST OF THE CHILD (Reyes v. Elquiero, 2020; Gabun v. Stolk Sr., 2023).",
        "provisions": [
          "FC Arts. 176, 214, 216"
        ],
        "cases": [
          "Briones v. Miguel (2004)",
          "Masbate v. Relucio (2018)",
          "Reyes v. Elquiero (2020)",
          "Gabun v. Stolk Sr. (2023)"
        ],
        "trap": "Filial Privilege Trap (Lee v. CA, 2010): FC 215 (no descendant compelled to testify against parents/grandparents) applies strictly to biological/adoptive direct ascendants—NOT stepmothers!"
      },
      "o_special_pa": {
        "type": "outcome",
        "badge": "CONCLUSION · PRINCIPAL & SOLIDARY LIABILITY",
        "code": "FC Arts. 218–219 · Apolinario (2024)",
        "title": "School, Administrators & Teachers Are PRINCIPALLY & SOLIDARILY Liable (Parents Subsidiarily)",
        "prompt": "While a minor child is under the supervision, instruction, or custody of a school (including authorized off-campus activities), the school, administrators, and teachers exercise Special PA and bear PRINCIPAL & SOLIDARY civil liability for damages caused by the minor (defense: diligence of a good father of a family), while parents are SUBSIDIARILY liable (FC 218–219; Apolinario v. Heirs of Delos Santos, Nov 2024).",
        "provisions": [
          "FC Arts. 218, 219, 221, 233",
          "NCC Art. 2180"
        ],
        "cases": [
          "Apolinario v. Heirs of Delos Santos (2024)"
        ],
        "trap": "Corporal Punishment Distinction (FC 233 & RA 10165 Sec. 7): Prohibited for SPECIAL PA (schools/teachers/child-care entities) and FOSTER PARENTS—whereas SUBSTITUTE PA (grandparents/siblings/custodians) has the same authority over the child's person as parents (FC 233 par. 1)!"
      },
      "o_funeral": {
        "type": "outcome",
        "badge": "CONCLUSION · LEGAL SPOUSE PREVAILS",
        "code": "NCC Arts. 305–310 · FC 199 · Valino (2014)",
        "title": "Legal Spouse Has Superior Burial Right Over Common-Law Partner",
        "prompt": "The right and duty to make funeral arrangements follow the FC 199 order of support (SPOUSE first, even if separated in fact—unless legally separated and guilty!). A common-law partner has NO superior right over the legal wife (Valino v. Adriano, 2014; Eugenio v. Velez).",
        "provisions": [
          "NCC Arts. 305–310",
          "FC Art. 199"
        ],
        "cases": [
          "Eugenio v. Velez (1990)",
          "Valino v. Adriano (2014)"
        ],
        "trap": "Exam Favorite: Even if the deceased lived with a mistress for decades and expressed wishes to her, the LEGAL WIFE's statutory right under NCC 305 & FC 199 prevails (Valino v. Adriano)!"
      },
      "s2_reg": {
        "type": "question",
        "badge": "STEP 2 · CIVIL REGISTRY ROUTER",
        "code": "RA 9048/10172 · Rules 103 & 108",
        "title": "What EXACT entry in the Civil Register is sought to be changed/corrected?",
        "prompt": "Pick the exact remedy—using the wrong remedy (Administrative vs. Rule 103 vs. Rule 108) is a classic Bar trap!",
        "provisions": [
          "RA 9048",
          "RA 10172",
          "ROC Rule 103",
          "ROC Rule 108"
        ],
        "cases": [
          "Silverio (2007)",
          "Cagandahan (2008)",
          "Olaybar (2014)",
          "Alanis (2020)",
          "Ordaneza (2021)"
        ],
        "options": [
          {
            "label": "Clerical typo, FIRST NAME, day/month of birth (NOT year), or patently clerical SEX error",
            "tag": "RA 9048 / 10172",
            "next": "o_reg_admin"
          },
          {
            "label": "Change of SURNAME / Full Name (e.g., legitimate child choosing mother's surname: Alanis)",
            "tag": "Rule 103 (Judicial)",
            "next": "o_reg_103"
          },
          {
            "label": "Substantial correction: Year of birth, Citizenship, Intersex (CAH), Foreign Divorce, or Identity-Theft Marriage",
            "tag": "Rule 108 (Adversarial)",
            "next": "o_reg_108"
          },
          {
            "label": "Post-op Sex Reassignment Change OR Collateral Impugning of Legitimacy / Valid Marriage",
            "tag": "Barred (Silverio / Braza / Ordoña)",
            "next": "o_reg_bar"
          }
        ]
      },
      "o_reg_admin": {
        "type": "outcome",
        "badge": "CONCLUSION · ADMINISTRATIVE (LCR)",
        "code": "RA 9048 as amended by RA 10172",
        "title": "File Administrative Petition With Local Civil Registrar (NO Court Action Needed)",
        "prompt": "RA 9048/10172 vests primary administrative jurisdiction in the LCR/Consul for: (1) Clerical/typographical errors; (2) Change of first name/nickname; (3) Correction of DAY and/or MONTH of birth (never year!); (4) Correction of SEX ONLY if patently a clerical error backed by medical certification showing no sex change (Republic v. Gallo, 2018; Bartolome, 2019).",
        "provisions": [
          "RA 9048",
          "RA 10172"
        ],
        "cases": [
          "Republic v. Gallo (2018)",
          "Bartolome v. Republic (2019)",
          "Republic v. Felix (2020)"
        ],
        "trap": "Two Traps: (1) Changing YEAR of birth is NEVER administrative—always adversarial Rule 108! (2) Post-RA 10172 (Aug 15, 2012), patently clerical sex/day/month errors must exhaust LCR administrative remedy first (Republic v. Sali, 2017; Gallo only used Rule 108 because filed pre-RA 10172)!"
      },
      "o_reg_103": {
        "type": "outcome",
        "badge": "CONCLUSION · RULE 103 (JUDICIAL)",
        "code": "ROC Rule 103 · NCC 364 · Alanis (2020)",
        "title": "File Judicial Petition for Change of Name Under Rule 103",
        "prompt": "Substantial change of SURNAME requires a judicial Rule 103 petition showing proper and reasonable cause (e.g., to avoid confusion or allow a legitimate child to use their mother's surname under NCC 364's word 'principally': Alanis v. CA, 2020; Francis Luigi Santos v. Republic, 2021).",
        "provisions": [
          "ROC Rule 103",
          "NCC Art. 364"
        ],
        "cases": [
          "Alanis v. CA (2020)",
          "Francis Luigi Santos v. Republic (2021)"
        ],
        "trap": "Alanis Landmark (2020): 'Principally' in NCC 364 does NOT mean 'exclusively'—requiring legitimate children to take only the father's surname violates CEDAW & gender equality!"
      },
      "o_reg_108": {
        "type": "outcome",
        "badge": "CONCLUSION · RULE 108 (ADVERSARIAL)",
        "code": "ROC Rule 108 · Cagandahan · Olaybar · Ordaneza",
        "title": "File ADVERSARIAL Rule 108 Petition (Implead LCR + All Interested Parties + Publication)",
        "prompt": "Substantial corrections (year of birth, citizenship, intersex CAH sex/name change in Cagandahan, foreign divorce recognition & annotation in Ordaneza/Johansen 2021, or canceling a totally fictitious identity-theft marriage with no ceremony in Olaybar 2014) require an ADVERSARIAL Rule 108 proceeding impleading the LCR and ALL persons who have/claim an interest + publication + full notice (Republic v. Valencia).",
        "provisions": [
          "ROC Rule 108",
          "NCC Arts. 407–413"
        ],
        "cases": [
          "Republic v. Valencia",
          "Republic v. Cagandahan (2008)",
          "Republic v. Olaybar (2014)",
          "Ordaneza v. Republic (2021)",
          "Johansen v. OCRG (2021)"
        ],
        "trap": "Crucial Distinction: Olaybar allowed Rule 108 ONLY because no marriage ceremony ever occurred (identity theft)—NOT to declare an actual marriage void!"
      },
      "o_reg_bar": {
        "type": "outcome",
        "badge": "CONCLUSION · DENIED / IMPROPER REMEDY",
        "code": "Silverio (2007) · Braza (2009) · Ordoña (2021)",
        "title": "Cannot Be Granted via Rule 108 (Silverio / Braza / Ordoña Bars)",
        "prompt": "(1) Post-operative sex reassignment surgery cannot justify changing sex/first name absent enabling legislation (Silverio v. Republic, 2007—contrast with biological intersex CAH in Cagandahan, 2008). (2) Rule 108 CANNOT be used to collaterally nullify an actual marriage (Braza v. City Civil Registrar) or let a mother impugn her marital child's legitimacy (Ordoña v. LCR Pasig, 2021 En Banc).",
        "provisions": [
          "ROC Rule 108",
          "FC Arts. 167, 170",
          "AM 02-11-10-SC"
        ],
        "cases": [
          "Silverio v. Republic (2007)",
          "Braza v. City Civil Registrar (2009)",
          "Ordoña v. LCR Pasig (2021 En Banc)"
        ],
        "trap": "Compare Silverio vs. Cagandahan: Medical intervention (SRS) = DENIED (Silverio); natural biological intersex development (CAH) = GRANTED (Cagandahan)!"
      }
    }
  }
];
