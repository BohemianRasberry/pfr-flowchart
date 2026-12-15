// Persons and Family Relations (SY 2026-2027 · Dean Ma. Soledad Deriquito-Mawis)
// Complete 16-Module Provision & Jurisprudence Dataset
window.PFR_MODULES = [
  {
    "id": "M01",
    "pillar": "Pillar I: Preliminary Title & Persons",
    "shortTitle": "Effect & App. of Laws",
    "title": "M01 · Effect & Application of Laws",
    "provisions": "NCC 1–12 · RAC 18–23, 31 · EO 200 · FC 254–256",
    "color": "#38bdf8",
    "nodes": [
      {
        "id": "M01_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "NCC Art. 2 · EO 200",
        "title": "Publication & Effectivity",
        "summary": "Laws take effect 15 days after COMPLETE publication in the Official Gazette or a newspaper of general circulation, unless otherwise provided.",
        "exceptions": [
          "'Unless otherwise provided' refers ONLY to the 15-day period—publication itself is INDISPENSABLE (Tañada v. Tuvera).",
          "Internal regulations/interpretative rules need not be published, EXCEPT if they enforce/implement a law and affect the public (DENR Employees Union v. Abad, 2021).",
          "Local ordinances require publication/posting under LGC (Mun. of Tupi v. Faustino, 2019)."
        ],
        "cases": [
          "Tañada v. Tuvera (1985/1986)",
          "Garcillano v. House (2008)",
          "Mun. of Tupi v. Faustino (2019)",
          "DENR Employees Union v. Abad (2021)"
        ]
      },
      {
        "id": "M01_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "RULE",
        "code": "NCC Arts. 3–4 · FC 256",
        "title": "Ignorance & Retroactivity",
        "summary": "Ignorance of the law excuses no one (Art. 3). Laws have NO retroactive effect unless the contrary is provided (Art. 4).",
        "exceptions": [
          "Mistake on a doubtful/difficult question of law may be basis of good faith (Kasilag v. Rodriguez; NCC 526).",
          "Retroactive exceptions: (1) Express provision; (2) Penal laws favorable to non-habitual criminal (RPC 22); (3) Curative/remedial statutes; (4) FC 256 applies retroactively UNLESS it prejudices vested rights (Bernabe; Alexander v. Escalona, 2022)."
        ],
        "cases": [
          "Kasilag v. Rodriguez",
          "Bernabe v. Alejo (2002)",
          "Francisco v. CA (1998)",
          "Alexander v. Spouses Escalona (2022 En Banc)"
        ]
      },
      {
        "id": "M01_N3",
        "col": 2,
        "row": 0,
        "type": "rule",
        "badge": "RULE",
        "code": "NCC Arts. 5–6 · 2035",
        "title": "Mandatory Laws & Waivers",
        "summary": "Acts executed against mandatory/prohibitory laws are VOID (Art. 5). Rights may be waived (Art. 6).",
        "exceptions": [
          "Art. 5 Exception: Unless the law itself authorizes their validity.",
          "Art. 6 Waiver Exceptions: VOID if contrary to law, public order, public policy, morals, good customs, or prejudicial to a 3rd person with a right recognized by law (Otamias; Naldo Jr. 2024).",
          "NCC 2035: No compromise on civil status, validity of marriage/legal separation, future support, or future legitime."
        ],
        "cases": [
          "In re: Barcelote Tinitigan (2017)",
          "DM Consunji v. CA (2001)",
          "Otamias v. Republic (2016)",
          "Naldo Jr. v. Corporate Protection Services (2024)"
        ]
      },
      {
        "id": "M01_N4",
        "col": 0,
        "row": 1,
        "type": "exception",
        "badge": "DOCTRINE",
        "code": "NCC Art. 7 · FC 254",
        "title": "Repeal & Operative Fact",
        "summary": "Laws are repealed only by subsequent ones. Unconstitutional laws confer no rights and impose no duties.",
        "exceptions": [
          "Implied repeals are disfavored unless irreconcilably repugnant (Thornton v. Thornton).",
          "Doctrine of Operative Fact: Exception as a matter of equity/fair play—actual effects of an unconstitutional law/executive act prior to nullification may be recognized (Araullo v. Aquino, 2015)."
        ],
        "cases": [
          "Thornton v. Thornton (2004)",
          "Araullo v. Aquino (2015 En Banc)"
        ]
      },
      {
        "id": "M01_N5",
        "col": 1,
        "row": 1,
        "type": "rule",
        "badge": "JUDICIAL",
        "code": "NCC Arts. 8–10 · RPC 5",
        "title": "Stare Decisis & Judicial Duty",
        "summary": "SC decisions form part of the legal system (Art. 8). No judge may decline to render judgment due to silence/obscurity of law (Art. 9); presumed legislature intended right & justice (Art. 10).",
        "exceptions": [
          "Prospective Application: Abandonment of an old SC doctrine applies prospectively so as not to impair vested rights (Pesca v. Pesca; Tala Realty).",
          "Dura lex sed lex: When law is clear, courts apply it, not legislate (Barcellano; Ordoña v. LCR Pasig, 2021)."
        ],
        "cases": [
          "Pesca v. Pesca (2001)",
          "Tala Realty v. Banco Filipino (2016)",
          "Alonzo v. Padua",
          "Ordoña v. LCR Pasig (2021)",
          "Villanueva v. People (2024)"
        ]
      },
      {
        "id": "M01_N6",
        "col": 2,
        "row": 1,
        "type": "rule",
        "badge": "CUSTOM/TIME",
        "code": "NCC 11–12 · RAC Sec. 31",
        "title": "Customs & Legal Periods",
        "summary": "Custom must be proved as a fact (Art. 12) and not contrary to law (Art. 11). RAC Sec. 31 supersedes NCC Art. 13 on legal periods.",
        "exceptions": [
          "RAC Sec. 31: 1 year = 12 calendar months (NOT 365 days; CIR v. Primetown; Aichi Forging).",
          "Customary divorce in indigenous/ethnic communities is NOT recognized unless expressly allowed by statute—unlike PD 1083 for Muslims (Anaban v. Anaban-Alfiler, 2021)."
        ],
        "cases": [
          "In Re: Sycip (1979)",
          "Anaban v. Anaban-Alfiler (2021)",
          "CIR v. Primetown (2007)",
          "CIR v. Aichi Forging (2010)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M01_N1",
        "to": "M01_N2",
        "type": "rule",
        "label": "Once Published"
      },
      {
        "from": "M01_N2",
        "to": "M01_N3",
        "type": "rule",
        "label": "Governs Acts"
      },
      {
        "from": "M01_N1",
        "to": "M01_N4",
        "type": "exception",
        "label": "Invalid / Repealed"
      },
      {
        "from": "M01_N2",
        "to": "M01_N5",
        "type": "rule",
        "label": "Applied by Courts"
      },
      {
        "from": "M01_N5",
        "to": "M01_N6",
        "type": "yes",
        "label": "Gaps / Periods"
      }
    ],
    "timeline": [
      {
        "year": 1939,
        "case": "Kasilag v. Rodriguez",
        "node": "M01_N2",
        "doctrine": "Mistake on a difficult question of law may constitute good faith under NCC 526."
      },
      {
        "year": 1986,
        "case": "Tañada v. Tuvera",
        "node": "M01_N1",
        "doctrine": "Complete publication in the OG/newspaper of general circulation is indispensable for due process."
      },
      {
        "year": 2002,
        "case": "Bernabe v. Alejo",
        "node": "M01_N2",
        "doctrine": "FC 256 cannot retroactively strip an illegitimate child's vested right to file recognition under NCC 285."
      },
      {
        "year": 2007,
        "case": "CIR v. Primetown",
        "node": "M01_N6",
        "doctrine": "RAC Sec. 31 impliedly repealed NCC Art. 13: a year is 12 calendar months, not 365 days."
      },
      {
        "year": 2015,
        "case": "Araullo v. Aquino (En Banc)",
        "node": "M01_N4",
        "doctrine": "Operative Fact Doctrine applies to executive acts/programs (DAP) implemented in good faith before invalidation."
      },
      {
        "year": 2021,
        "case": "DENR Employees Union v. Abad",
        "node": "M01_N1",
        "doctrine": "Administrative issuances that enforce laws and affect public rights require publication to be valid."
      },
      {
        "year": 2021,
        "case": "Anaban v. Anaban-Alfiler",
        "node": "M01_N6",
        "doctrine": "Ibaloi customary divorce is void; customs contrary to law cannot be countenanced under NCC 11."
      },
      {
        "year": 2022,
        "case": "Alexander v. Spouses Escalona",
        "node": "M01_N2",
        "doctrine": "En Banc: FC 124 (voiding unilateral CPG alienation) applies retroactively only to sales executed ON/AFTER Aug. 3, 1988; earlier sales remain voidable under NCC."
      },
      {
        "year": 2024,
        "case": "Naldo Jr. v. Corporate Protection",
        "node": "M01_N3",
        "doctrine": "Reiterated strict scrutiny of quitclaims/waivers under NCC 6: must be voluntary, reasonable, and not contrary to law/public policy."
      }
    ]
  },
  {
    "id": "M02",
    "pillar": "Pillar I: Preliminary Title & Persons",
    "shortTitle": "Conflict & Human Relations",
    "title": "M02 · Conflict of Laws & Human Relations",
    "provisions": "NCC 14–21, 36 · FC 26 · RPC Art. 2",
    "color": "#60a5fa",
    "nodes": [
      {
        "id": "M02_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "NCC Art. 14 · RPC Art. 2",
        "title": "Territoriality Principle",
        "summary": "Penal laws and laws of public security/safety obligate ALL who live or sojourn in Philippine territory.",
        "exceptions": [
          "Subject to principles of public international law & treaty stipulations (diplomatic immunity).",
          "Functional Immunity Limit: ADB officials' immunity covers ONLY official acts—NOT defamatory/personal torts (Westfall v. Locsin, 2024).",
          "Processual Presumption: Unproved foreign law is presumed identical to Philippine law (Del Socorro v. Van Wilsem, 2014)."
        ],
        "cases": [
          "Del Socorro v. Van Wilsem (2014)",
          "Westfall v. Locsin (2024)"
        ]
      },
      {
        "id": "M02_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "NATIONALITY",
        "code": "NCC Art. 15 · Art. 16(2)",
        "title": "Nationality Principle",
        "summary": "Laws relating to family rights/duties, status, condition, and legal capacity bind Filipino citizens EVEN IF living abroad. Intestate/testamentary succession governed by national law of decedent.",
        "exceptions": [
          "FC Art. 26(2): Foreign divorce validly obtained by alien (or Filipino per Manalo) in a mixed marriage capacitates the Filipino spouse to remarry.",
          "Renvoi Doctrine: If foreign domiciliary law refers back to Philippine law, PH courts accept the renvoi (Aznar v. Garcia) vs. no renvoi if foreign law has no conflict rule referring back (Bellis)."
        ],
        "cases": [
          "Tenchavez v. Escaño",
          "Aznar v. Garcia (1963)",
          "Bellis v. Bellis (1967)",
          "Republic v. Manalo (2018)"
        ]
      },
      {
        "id": "M02_N3",
        "col": 2,
        "row": 0,
        "type": "rule",
        "badge": "SITUS & FORM",
        "code": "NCC Art. 16(1) · Art. 17",
        "title": "Lex Rei Sitae & Lex Loci",
        "summary": "Real and personal property governed by law of situs (Art. 16(1)). Forms and solemnities of contracts/wills governed by law of country where executed (Art. 17(1)).",
        "exceptions": [
          "Art. 16(2) Succession Exception: Order, amount, intrinsic validity of testamentary provisions follow decedent's national law regardless of situs (Vda. de Alcañeses, 2021).",
          "Art. 17(3) Public Policy Exception: Prohibitive Philippine laws on persons/acts/property are NOT rendered ineffective by foreign laws/judgments."
        ],
        "cases": [
          "Tayag v. Benguet Consolidated",
          "Vda. de Alcañeses v. Alcañeses (2021)",
          "Gaspi v. Pacis-Trinidad (2020)"
        ]
      },
      {
        "id": "M02_N4",
        "col": 0,
        "row": 1,
        "type": "rule",
        "badge": "TORT / ABUSE",
        "code": "NCC Arts. 19, 20, 21",
        "title": "Human Relations & Breach of Promise",
        "summary": "Act with justice, give everyone his due, observe honesty and good faith (Art. 19). Willful/negligent act contrary to law (Art. 20) or contra bonus mores (Art. 21) yields damages.",
        "exceptions": [
          "General Rule: Breach of promise to marry is NOT actionable per se.",
          "Exceptions (Art. 21): Actionable when accompanied by (1) Formal/expensive wedding preparations walked out on (Wassmer v. Velez); (2) Fraudulent seduction/deceit (Baksh v. CA)—NOT mere mutual carnal knowledge (Tanjanco); (3) Reckless abandonment/humiliation (Guevarra v. Banch, 2021)."
        ],
        "cases": [
          "Wassmer v. Velez",
          "Tanjanco v. CA",
          "Baksh v. CA",
          "Guevarra v. Banch (2021)",
          "Spouses Dorao v. Spouses David (2023)"
        ]
      },
      {
        "id": "M02_N5",
        "col": 1,
        "row": 1,
        "type": "exception",
        "badge": "PREJUDICIAL Q",
        "code": "NCC Art. 36 · ROC Rule 111",
        "title": "Prejudicial Questions",
        "summary": "Civil action previously instituted raises an issue intimately related to a criminal action whose resolution determines whether the criminal action may proceed.",
        "exceptions": [
          "MAJOR REVERSAL (Pulido v. People, 2021 En Banc): In criminal BIGAMY, a judicial declaration of nullity of the first (or second) void ab initio marriage is NO LONGER required as a prejudicial question—accused may raise nullity directly as a defense in the bigamy trial!"
        ],
        "cases": [
          "People v. Camenforte (2021)",
          "Pulido v. People (2021 En Banc)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M02_N1",
        "to": "M02_N2",
        "type": "rule",
        "label": "Status / Foreign Element"
      },
      {
        "from": "M02_N2",
        "to": "M02_N3",
        "type": "rule",
        "label": "Property / Form"
      },
      {
        "from": "M02_N1",
        "to": "M02_N4",
        "type": "yes",
        "label": "Civil Liability / Tort"
      },
      {
        "from": "M02_N4",
        "to": "M02_N5",
        "type": "exception",
        "label": "Civil vs. Criminal"
      }
    ],
    "timeline": [
      {
        "year": 1963,
        "case": "Aznar v. Garcia",
        "node": "M02_N2",
        "doctrine": "Applied the Doctrine of Renvoi: California domiciliary law referred back to PH internal law on legitimes."
      },
      {
        "year": 1964,
        "case": "Wassmer v. Velez",
        "node": "M02_N4",
        "doctrine": "Walking out 2 days before a fully prepared wedding is palpably contrary to good customs under NCC 21."
      },
      {
        "year": 1993,
        "case": "Baksh v. CA",
        "node": "M02_N4",
        "doctrine": "Fraudulent promise of marriage used to induce carnal knowledge creates Art. 21 liability."
      },
      {
        "year": 2014,
        "case": "Del Socorro v. Van Wilsem",
        "node": "M02_N1",
        "doctrine": "Foreign father in PH is criminally liable under VAWC for denying support; unproved Dutch law presumed same as PH law."
      },
      {
        "year": 2021,
        "case": "Pulido v. People (En Banc)",
        "node": "M02_N5",
        "doctrine": "Abandoned Mercado/Teves: void ab initio first marriage is a valid defense in bigamy even without prior judicial decree."
      },
      {
        "year": 2021,
        "case": "Guevarra v. Banch",
        "node": "M02_N4",
        "doctrine": "Clarified Art. 21 damages for breach of promise to marry when accompanied by fraud, deceit, or moral injury."
      },
      {
        "year": 2024,
        "case": "Westfall v. Locsin",
        "node": "M02_N1",
        "doctrine": "ADB officers enjoy only functional immunity for official acts; courts must inquire if acts were ultra vires/personal."
      }
    ]
  },
  {
    "id": "M03",
    "pillar": "Pillar I: Preliminary Title & Persons",
    "shortTitle": "Persons & Restrictions",
    "title": "M03 · Persons, Personality, Capacity & Domicile",
    "provisions": "NCC 37–51 · RA 6809 · RA 11596 · RA 9344 · FC 68–69",
    "color": "#818cf8",
    "nodes": [
      {
        "id": "M03_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "NCC Arts. 37–39",
        "title": "Juridical Capacity vs. Capacity to Act",
        "summary": "Juridical capacity = fitness to be subject of legal relations (inherent at birth, lost only by death). Capacity to act = power to do acts with legal effect (acquired, may be restricted).",
        "exceptions": [
          "Presumption of Capacity: Every person is presumed sane and capacitated; burden lies on party alleging incapacity (Catalan v. Basa).",
          "Restrictions (NCC 38–39): Minority, insanity, deaf-mutism, prodigality, civil interdiction, family relations, alienage, absence, insolvency, physical incapacity."
        ],
        "cases": [
          "Catalan v. Basa (2007)",
          "SEC v. AZ 17/31 Realty (2022)"
        ]
      },
      {
        "id": "M03_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "NATURAL",
        "code": "NCC Arts. 40–41 · PD 603",
        "title": "Birth & Conceived Child",
        "summary": "Birth determines personality; conceived child is considered born for ALL purposes FAVORABLE to it, provided it is born alive under Art. 41.",
        "exceptions": [
          "Art. 41 Fetus Rule: If intrauterine life < 7 months, must survive at least 24 hours after complete delivery from maternal womb.",
          "Unborn fetus lacks personality to sue for wrongful death (Geluz v. CA), EXCEPT for favorable rights like support (Quimiging) and CBA death benefits (Continental Steel v. Montaño)."
        ],
        "cases": [
          "Geluz v. CA",
          "Quimiging v. Icao",
          "Continental Steel v. Montaño (2009)"
        ]
      },
      {
        "id": "M03_N3",
        "col": 2,
        "row": 0,
        "type": "rule",
        "badge": "TERMINATION",
        "code": "NCC Arts. 42–43 · ROC 131",
        "title": "Death & Survivorship",
        "summary": "Civil personality is extinguished by death (Art. 42). Estate continues personality for settling debts/rights (Limjoco).",
        "exceptions": [
          "NCC Art. 43 (Succession): If two persons called to succeed each other die in doubt, presumed simultaneous death (no transmission of rights).",
          "ROC Rule 131 Sec. 3(jj) (Non-succession calamities): Age/sex survivorship presumptions apply ONLY when succession is NOT the issue and NO proof of actual order exists (Joaquin v. Navarro)."
        ],
        "cases": [
          "Limjoco v. Intestate Estate of Fragante",
          "Joaquin v. Navarro",
          "Valino v. Adriano (2014)",
          "Gaffney v. Butler (2017)"
        ]
      },
      {
        "id": "M03_N4",
        "col": 0,
        "row": 1,
        "type": "exception",
        "badge": "RESTRICTION",
        "code": "RA 6809 · RA 11596 · NCC 1327",
        "title": "Minority & Insanity",
        "summary": "Age of majority is 18 (RA 6809). Child marriage (<18) is VOID & criminalized under RA 11596. Contracts by minors/insane are voidable (or unenforceable if both incapacitated).",
        "exceptions": [
          "Active Misrepresentation of Age: Estoppel applies ONLY if minor actively misrepresented age via deed/conduct (Mercado v. Espiritu), NOT mere silence (Braganza v. Villa-Abrille).",
          "Insanity in Criminal Law (People v. Paña, 2020 En Banc): Strict 3-way test (medical + cognitive/volitional + time of commission)."
        ],
        "cases": [
          "Mercado v. Espiritu",
          "Braganza v. Villa-Abrille",
          "People v. Paña (2020 En Banc)",
          "Atup v. People (2021)",
          "Santos v. Republic (2024)"
        ]
      },
      {
        "id": "M03_N5",
        "col": 1,
        "row": 1,
        "type": "rule",
        "badge": "DOMICILE",
        "code": "NCC 50–51 · FC 69 · Const. XII",
        "title": "Domicile, Residence & Alienage",
        "summary": "Domicile of natural persons = place of habitual residence (animus manendi). Spouses jointly fix family domicile (FC 69).",
        "exceptions": [
          "Domicile of origin is never lost until (1) actual removal, (2) bona fide intent to abandon, and (3) intent to remain in new place (Romualdez-Marcos; Llamanzares).",
          "Dual Citizens by Birth need NOT take oath of allegiance/renounce under RA 9225 to run for office (Gana-Carait v. COMELEC, 2022)."
        ],
        "cases": [
          "Romualdez-Marcos v. COMELEC",
          "Llamanzares v. COMELEC (2016)",
          "Gana-Carait v. COMELEC (2022)"
        ]
      },
      {
        "id": "M03_N6",
        "col": 2,
        "row": 1,
        "type": "rule",
        "badge": "JURIDICAL",
        "code": "NCC 44–47 · RA 11232",
        "title": "Juridical Persons & Gender",
        "summary": "State, LGUs, corporations, and partnerships have separate juridical personality. Gender is NOT a restriction on capacity (RA 7192, RA 9710, RA 11313).",
        "exceptions": [
          "Dismissal of unwed pregnant female employee violates Magna Carta of Women & public policy (Capin-Cadiz v. Brent Hospital, 2016)."
        ],
        "cases": [
          "Capin-Cadiz v. Brent Hospital (2016)",
          "Sister Pilar Versoza v. People (2019 En Banc)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M03_N1",
        "to": "M03_N2",
        "type": "yes",
        "label": "Commencement"
      },
      {
        "from": "M03_N2",
        "to": "M03_N3",
        "type": "rule",
        "label": "Extinguishment"
      },
      {
        "from": "M03_N1",
        "to": "M03_N4",
        "type": "exception",
        "label": "Limitations"
      },
      {
        "from": "M03_N4",
        "to": "M03_N5",
        "type": "rule",
        "label": "Situs / Status"
      },
      {
        "from": "M03_N1",
        "to": "M03_N6",
        "type": "rule",
        "label": "Artificial / Equality"
      }
    ],
    "timeline": [
      {
        "year": 1961,
        "case": "Geluz v. CA",
        "node": "M03_N2",
        "doctrine": "Aborted unborn fetus never acquired civil personality under NCC 40–41; father cannot recover moral damages on its behalf."
      },
      {
        "year": 2009,
        "case": "Continental Steel v. Montaño",
        "node": "M03_N2",
        "doctrine": "Life is not synonymous with civil personality; stillborn unborn child qualifies as 'dependent' for CBA bereavement benefits."
      },
      {
        "year": 2016,
        "case": "Capin-Cadiz v. Brent Hospital",
        "node": "M03_N6",
        "doctrine": "Suspending an unwed pregnant employee until marriage is discriminatory and void under Magna Carta of Women."
      },
      {
        "year": 2020,
        "case": "People v. Paña (En Banc)",
        "node": "M03_N4",
        "doctrine": "Refined insanity defense test: clear & convincing proof of complete deprivation of intelligence/discernment at the exact time of act."
      },
      {
        "year": 2022,
        "case": "Gana-Carait v. COMELEC",
        "node": "M03_N5",
        "doctrine": "Dual citizens by birth are NOT required to execute sworn renunciation under RA 9225 (which applies only to naturalized/reacquired citizens)."
      },
      {
        "year": 2024,
        "case": "Santos v. Republic",
        "node": "M03_N4",
        "doctrine": "Clarified guardianship standards and due process protections for alleged incompetent/insane wards under Rule 101."
      }
    ]
  },
  {
    "id": "M04",
    "pillar": "Pillar II: Marriage & Breakdown",
    "shortTitle": "Marriage Requisites",
    "title": "M04 · Marriage Requisites & Solemnization",
    "provisions": "FC 1–34 · RA 11596 · RA 11909",
    "color": "#34d399",
    "nodes": [
      {
        "id": "M04_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Art. 1–2 · Art. 5",
        "title": "Essential Requisites (FC 2)",
        "summary": "1) Legal capacity of contracting parties who must be MALE and FEMALE, at least 18 yrs old, no legal impediment; 2) Consent freely given in presence of solemnizing officer.",
        "exceptions": [
          "Absence of ANY essential requisite = VOID AB INITIO (FC 4(1)).",
          "Defect in essential requisite (e.g., lack of parental consent 18–21, fraud, force, insanity, impotence, STD) = VOIDABLE (FC 4(2), FC 45).",
          "Same-sex marriage & post-op sex reassignment not yet allowed under FC 1–2 (Silverio; Falcis, 2019)."
        ],
        "cases": [
          "Silverio v. Republic (2007)",
          "Falcis v. Civil Registrar (2019 En Banc)",
          "Thomas v. Trono (2021)",
          "Atty. Rojas v. Quiambao (2024)"
        ]
      },
      {
        "id": "M04_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "FORMAL 1",
        "code": "FC Arts. 3(1), 7, 10, 31–32",
        "title": "Authority of Solemnizing Officer",
        "summary": "Judges (within jurisdiction), priests/ministers (with written authority registered with CRG), ship captains/airplane chiefs (articulo mortis), military commanders, consuls abroad, mayors (LGC 444).",
        "exceptions": [
          "Absence = VOID (FC 35(2)), EXCEPT if either or both parties believed in GOOD FAITH that the officer had legal authority (FC 35(2) Good Faith Exception).",
          "Judge solemnizing outside territorial jurisdiction: irregularity only (administrative liability: Navarro v. Domagtoy; Beso v. Daguman), UNLESS total lack of authority."
        ],
        "cases": [
          "Navarro v. Domagtoy (1996)",
          "Beso v. Daguman (2000)",
          "Aranes v. Occiano (2002)",
          "Ronulo v. People (2014)"
        ]
      },
      {
        "id": "M04_N3",
        "col": 2,
        "row": 0,
        "type": "rule",
        "badge": "FORMAL 2",
        "code": "FC Arts. 3(2), 9–21, 27–34",
        "title": "Valid Marriage License",
        "summary": "Issued by LCR of either party's residence; valid anywhere in PH for 120 days (FC 20). Absence = VOID (FC 35(3)).",
        "exceptions": [
          "EXEMPTIONS (FC 27–34): Articulo mortis (27, 31, 32), remote residence (28), Muslims/ethnic cultural communities (33), and 5-YEAR COHABITATION (Art. 34).",
          "Art. 34 Strict Rule: 5 years must be continuous, exclusive, and WITHOUT ANY legal impediment during the ENTIRE 5 years (Niñal v. Bayadog; Republic v. Dayot). Falsified affidavit = VOID!",
          "Irregularity in issuance (e.g., wrong LCR, no counseling, no parental advice 21–25) does NOT invalidate marriage (FC 4(3); Alcantara)."
        ],
        "cases": [
          "Niñal v. Bayadog (2000)",
          "Republic v. Dayot (2008)",
          "Abbas v. Abbas (2013)",
          "Kho v. Republic (2016)",
          "Cariaga v. Republic (2021)"
        ]
      },
      {
        "id": "M04_N4",
        "col": 1,
        "row": 1,
        "type": "rule",
        "badge": "FORMAL 3",
        "code": "FC Arts. 3(3), 6, 8, 22",
        "title": "Marriage Ceremony",
        "summary": "Personal appearance before solemnizing officer + personal declaration taking each other as husband & wife + at least 2 witnesses of legal age.",
        "exceptions": [
          "Signing a marriage contract without a solemnizing officer and actual ceremony = VOID for total absence of ceremony (Morigo v. People, 2004).",
          "Wrong venue (FC 8) or missing marriage certificate (FC 22) is merely an irregularity; marriage stays valid."
        ],
        "cases": [
          "Martinez v. Tan",
          "Morigo v. People (2004)",
          "Madridejo v. De Leon"
        ]
      },
      {
        "id": "M04_N5",
        "col": 2,
        "row": 1,
        "type": "exception",
        "badge": "ABROAD",
        "code": "FC Art. 26(1) · Art. 21",
        "title": "Marriages Abroad (Lex Loci)",
        "summary": "All marriages solemnized outside PH in accordance with laws in force in the country where solemnized, and valid there, are VALID in PH.",
        "exceptions": [
          "STATUTORY EXCEPTIONS (VOID in PH even if valid abroad): FC 35(1) below 18, 35(4) bigamous/polygamous, 35(5) mistake of identity, 35(6) non-compliance with Art. 53, Art. 36 psych incapacity, Art. 37 incestuous, Art. 38 public policy.",
          "NOTE: Absence of license (35(3)) and lack of officer authority (35(2)) are NOT exceptions—if valid abroad without them (e.g. common-law), prove foreign law (Yao Kee)."
        ],
        "cases": [
          "Yao Kee v. Sy-Gonzales (1988)",
          "Ambrose v. Ambrose (2021)",
          "Abel v. Rule (2021)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M04_N1",
        "to": "M04_N2",
        "type": "yes",
        "label": "Check Formalities"
      },
      {
        "from": "M04_N2",
        "to": "M04_N3",
        "type": "yes",
        "label": "Authorized"
      },
      {
        "from": "M04_N3",
        "to": "M04_N4",
        "type": "yes",
        "label": "Licensed / Exempt"
      },
      {
        "from": "M04_N1",
        "to": "M04_N5",
        "type": "rule",
        "label": "Celebrated Abroad"
      }
    ],
    "timeline": [
      {
        "year": 1988,
        "case": "Yao Kee v. Sy-Gonzales",
        "node": "M04_N5",
        "doctrine": "Customary marriage abroad must be proved as a fact together with the foreign law validating it; else processual presumption applies."
      },
      {
        "year": 2000,
        "case": "Niñal v. Bayadog",
        "node": "M04_N3",
        "doctrine": "Art. 34 5-year cohabitation must be strictly free from any legal impediment for the ENTIRE 5-year period before marriage."
      },
      {
        "year": 2004,
        "case": "Morigo v. People",
        "node": "M04_N4",
        "doctrine": "Mere signing of a marriage contract without a solemnizing officer and ceremony is void ab initio."
      },
      {
        "year": 2008,
        "case": "Republic v. Dayot",
        "node": "M04_N3",
        "doctrine": "Falsified Art. 34 affidavit of 5-year cohabitation is NOT a mere irregularity—it is total absence of license rendering marriage void."
      },
      {
        "year": 2013,
        "case": "Abbas v. Abbas",
        "node": "M04_N3",
        "doctrine": "LCR certification of 'no record despite diligent search' suffices to prove absence of marriage license."
      },
      {
        "year": 2019,
        "case": "Falcis v. Civil Registrar (En Banc)",
        "node": "M04_N1",
        "doctrine": "Dismissed same-sex marriage petition on standing/hierarchy, noting Constitution does not strictly define marriage sex, leaving reform to Congress."
      },
      {
        "year": 2021,
        "case": "Cariaga v. Republic",
        "node": "M04_N3",
        "doctrine": "Reiterated evidentiary weight of LCR certification of non-existence of marriage license under FC 35(3)."
      },
      {
        "year": 2024,
        "case": "Atty. Rojas v. Quiambao",
        "node": "M04_N1",
        "doctrine": "Reaffirmed sanctity of marriage as an inviolable social institution in administrative discipline."
      }
    ]
  },
  {
    "id": "M05",
    "pillar": "Pillar II: Marriage & Breakdown",
    "shortTitle": "Void Marriages",
    "title": "M05 · Void Ab Initio Marriages",
    "provisions": "FC 35–44, 48–54 · AM 02-11-10-SC",
    "color": "#f43f5e",
    "nodes": [
      {
        "id": "M05_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Arts. 35, 37, 38",
        "title": "Void by Absence / Policy",
        "summary": "Art. 35: <18 yrs (RA 11596), unauthorized officer (no GF), no license (non-exempt), bigamous/polygamous, mistake of identity, non-compliance w/ Art. 53. Art. 37: Incestuous. Art. 38: Public policy (collateral 4th deg, step-parent/child, in-laws, adoption, killing spouse).",
        "exceptions": [
          "Action for declaration of nullity is IMPRESCRIPTIBLE (FC 39).",
          "AM 02-11-10-SC Sec. 2: Only a SPOUSE may file direct petition for nullity of marriages under FC—EXCEPT heirs may collaterally attack validity in estate settlement after death (Niñal; Ablaza; Figarido, 2024)."
        ],
        "cases": [
          "Niñal v. Bayadog",
          "Ablaza v. Republic (2010)",
          "Republic v. Albios (2013)",
          "David v. Calilung (2021)",
          "Figarido v. Figarido (2024)"
        ]
      },
      {
        "id": "M05_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "PSYCH INCAP",
        "code": "FC Art. 36",
        "title": "Psychological Incapacity",
        "summary": "LEGAL (not medical) concept: durable personality structure existing at celebration (juridical antecedence) causing grave and relatively incurable inability to perform essential marital obligations (FC 68–71).",
        "exceptions": [
          "Tan-Andal v. Andal (2021 En Banc) OVERHAUL: (1) Clear & convincing evidence; (2) NO clinical/psychiatric diagnosis or personal examination required; (3) Ordinary lay testimony suffices; (4) Incurability is LEGAL/RELATIVE to the specific spouse, not medical.",
          "2025 Reinforcements: Non-examination of respondent does not invalidate expert/collateral reports (Cabutaje, Jan 2025; Chan Tee Ten, Aug 2025); pathological deceit/gambling/irresponsibility satisfies Art. 36 (Green v. Green, Feb 2025)."
        ],
        "cases": [
          "Santos v. CA (1995)",
          "Republic v. Molina (1997)",
          "Tan-Andal v. Andal (2021 En Banc)",
          "Cabutaje v. Republic (2025)",
          "Green v. Green (2025)",
          "Chan Tee Ten v. Tee Ten (2025)"
        ]
      },
      {
        "id": "M05_N3",
        "col": 2,
        "row": 0,
        "type": "exception",
        "badge": "PRIOR MARRIAGE",
        "code": "FC Arts. 40–44 · RPC 349",
        "title": "Remarriage, Art. 41 & Bigamy",
        "summary": "Art. 40: Final judgment declaring prior marriage void is required ONLY for purposes of remarriage. Art. 41: Subsequent marriage valid if spouse absent 4 yrs (2 yrs danger of death) + well-founded belief + summary judicial declaration of presumptive death.",
        "exceptions": [
          "Pulido v. People (2021 En Banc): Art. 40 applies ONLY to civil remarriage—in CRIMINAL BIGAMY, a void ab initio first (or second) marriage is a COMPLETE DEFENSE even without prior judicial decree!",
          "Reappearance (FC 42): Terminates 2nd marriage automatically upon recording Affidavit of Reappearance, UNLESS judgment of nullity/annulment already rendered.",
          "Erroneously Declared Dead Spouse Remedy: Rule 47 Annulment of Judgment for extrinsic fraud (Santos v. Santos, 2014)."
        ],
        "cases": [
          "Republic v. Nolasco",
          "Santos v. Santos (2014)",
          "Matias v. Republic (2018)",
          "Pulido v. People (2021 En Banc)",
          "Macalinao v. Macalinao (2024)"
        ]
      },
      {
        "id": "M05_N4",
        "col": 0,
        "row": 1,
        "type": "rule",
        "badge": "PROCEDURE",
        "code": "FC Art. 48 · AM 02-11-10-SC",
        "title": "Safeguards & No Collusion",
        "summary": "Prosecutor must investigate collusion; OSG participates; NO judgment on pleadings, summary judgment, or confession of judgment; NO Motion to Dismiss (except lack of jurisdiction).",
        "exceptions": [
          "Res Judicata applies to nullity petitions: cannot file second nullity petition on a different ground (e.g., lack of license after losing Art. 36) (Mallion v. Alcantara)."
        ],
        "cases": [
          "Sin v. Sin",
          "Aurelio v. Aurelio (2011)",
          "Mallion v. Alcantara (2006)",
          "Tortal v. Taniguchi (2018)"
        ]
      },
      {
        "id": "M05_N5",
        "col": 1,
        "row": 1,
        "type": "outcome",
        "badge": "EFFECTS",
        "code": "FC Arts. 50–54 · 147 · 148",
        "title": "Effects: Status, Legitimes & Property",
        "summary": "General Rule: Children of void marriages are ILLEGITIMATE. Property governed by FC 147 or FC 148 co-ownership—NOT ACP/CPG (Valdes; Diño).",
        "exceptions": [
          "LEGITIMATE CHILDREN EXCEPTIONS (FC 54): Children conceived/born BEFORE final judgment in Art. 36 (psych incapacity) and Art. 53 (non-recording) void marriages remain LEGITIMATE!",
          "Art. 50–52 Liquidation & Presumptive Legitime apply ONLY to Art. 40 void marriages (and voidable marriages)—NOT to Art. 36/35(3) marriages (Diño v. Diño, 2011; Paterno, 2020; Chan Tee Ten, 2025)."
        ],
        "cases": [
          "Valdes v. QC-RTC (1996)",
          "Diño v. Diño (2011)",
          "Paterno v. Paterno (2020)",
          "Tanyag v. Tanyag (2021)",
          "Chan Tee Ten v. Tee Ten (2025)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M05_N1",
        "to": "M05_N4",
        "type": "rule",
        "label": "File Nullity"
      },
      {
        "from": "M05_N2",
        "to": "M05_N4",
        "type": "rule",
        "label": "Art. 36 Petition"
      },
      {
        "from": "M05_N3",
        "to": "M05_N5",
        "type": "exception",
        "label": "Art. 40/43(2) Liquidation"
      },
      {
        "from": "M05_N4",
        "to": "M05_N5",
        "type": "yes",
        "label": "Final Decree"
      }
    ],
    "timeline": [
      {
        "year": 1995,
        "case": "Santos v. CA",
        "node": "M05_N2",
        "doctrine": "Defined 3 pillars of Art. 36: gravity, juridical antecedence, and incurability."
      },
      {
        "year": 1996,
        "case": "Valdes v. QC-RTC",
        "node": "M05_N5",
        "doctrine": "In void marriages (like Art. 36), property relations are governed by FC 147 (or 148), NEVER ACP/CPG."
      },
      {
        "year": 1997,
        "case": "Republic v. Molina",
        "node": "M05_N2",
        "doctrine": "Imposed strict clinical/medical root-cause guidelines that made Art. 36 nearly impossible to prove for 24 years."
      },
      {
        "year": 2011,
        "case": "Diño v. Diño",
        "node": "M05_N5",
        "doctrine": "Decree of nullity under Art. 36 need NOT await Art. 50–51 liquidation/delivery of presumptive legitimes (applies only to Art. 40/45)."
      },
      {
        "year": 2014,
        "case": "Santos v. Santos",
        "node": "M05_N3",
        "doctrine": "Spouse fraudulently declared presumptively dead under Art. 41 may file Rule 47 Annulment of Judgment (not mere Affidavit of Reappearance)."
      },
      {
        "year": 2021,
        "case": "Tan-Andal v. Andal (En Banc)",
        "node": "M05_N2",
        "doctrine": "Landmark reversal of Molina: Art. 36 is a legal concept proved by clear & convincing lay/expert evidence; incurability is legal & relative."
      },
      {
        "year": 2021,
        "case": "Pulido v. People (En Banc)",
        "node": "M05_N3",
        "doctrine": "Judicial declaration under Art. 40 is NOT required to mount a defense of void ab initio marriage in criminal bigamy."
      },
      {
        "year": 2024,
        "case": "Figarido v. Figarido",
        "node": "M05_N1",
        "doctrine": "Clarified standing under AM 02-11-10-SC and effect of bad faith/unclean hands in nullity petitions."
      },
      {
        "year": 2025,
        "case": "Cabutaje v. Republic (Jan 2025)",
        "node": "M05_N2",
        "doctrine": "Reaffirmed Tan-Andal: lack of personal exam of respondent does not invalidate psychological report; marriage itself is the litmus test."
      },
      {
        "year": 2025,
        "case": "Green v. Green (Feb 2025)",
        "node": "M05_N2",
        "doctrine": "Borderline/antisocial traits (pathological lying, gambling, paternity deceit, refusal to cohabit) established grave, incurable Art. 36 incapacity."
      },
      {
        "year": 2025,
        "case": "Chan Tee Ten v. Tee Ten (Aug 2025)",
        "node": "M05_N5",
        "doctrine": "Upheld Art. 36 nullity based on collateral psychiatric evidence and applied FC 147 co-ownership rules to common property."
      }
    ]
  },
  {
    "id": "M06",
    "pillar": "Pillar II: Marriage & Breakdown",
    "shortTitle": "Voidable Marriages",
    "title": "M06 · Voidable Marriages (Annulment)",
    "provisions": "FC 4, 45–54 · NCC 371 · AM 02-11-10-SC",
    "color": "#fb923c",
    "nodes": [
      {
        "id": "M06_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Art. 45 · Art. 4(2)",
        "title": "Valid Until Annulled",
        "summary": "A voidable marriage is VALID and produces all civil effects (valid ACP/CPG, legitimate children) until annulled by final judgment. Can be RATIFIED by free cohabitation and PRESCRIBES.",
        "exceptions": [
          "Strict Distinction vs. Void: Only the INJURED party/parent (FC 47) may file; CANNOT be collaterally attacked; must exist AT THE TIME of marriage celebration."
        ],
        "cases": [
          "Niñal v. Bayadog (2000)",
          "Barcelona v. CA (2003)"
        ]
      },
      {
        "id": "M06_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "6 GROUNDS",
        "code": "FC Arts. 45(1)–(6) & 46",
        "title": "Exclusive Grounds for Annulment",
        "summary": "(1) No parental consent (18–21); (2) Unsound mind; (3) Fraud (EXCLUSIVE list in FC 46); (4) Force, intimidation, undue influence; (5) Incurable physical impotence; (6) Serious & incurable STD.",
        "exceptions": [
          "FC 46 FRAUD IS EXCLUSIVE: (a) Non-disclosure of conviction of crime involving moral turpitude; (b) Concealment by wife of pregnancy by another man (NOT if visibly 7 mos pregnant: Buccat v. Buccat; YES if 4 mos & not obvious: Aquino v. Delizo); (c) Concealment of STD (even if curable!); (d) Concealment of drug addiction, habitual alcoholism, homosexuality/lesbianism.",
          "Non-fraud (Art. 46 last par.): Misrepresentation as to character, health, rank, fortune, or chastity is NOT fraud (Anaya v. Palaroan; Almelor v. RTC)."
        ],
        "cases": [
          "Anaya v. Palaroan",
          "Buccat v. Buccat",
          "Aquino v. Delizo",
          "Almelor v. RTC (2008)",
          "Republic v. Villacorta (2021)",
          "Alcazar v. Alcazar (2009)"
        ]
      },
      {
        "id": "M06_N3",
        "col": 2,
        "row": 0,
        "type": "rule",
        "badge": "STANDING & TIME",
        "code": "FC Art. 47 · AM 02-11-10-SC",
        "title": "Who & When to File / Ratification",
        "summary": "(1) No parental consent: parent before 21; party w/in 5 yrs after turning 21. (2) Insanity: sane spouse/relative/insane spouse in lucid interval before death. (3) Fraud: 5 yrs from discovery. (4) Force: 5 yrs from cessation. (5) Impotence & (6) STD: 5 yrs from marriage.",
        "exceptions": [
          "Ratification by Free Cohabitation bars annulment for grounds (1)–(4), NOT for grounds (5) impotence or (6) incurable STD!",
          "Impotence requires proof of INCURABILITY and incapacity to copulate (NOT sterility/infertility; Alcazar; Jimenez v. Cañizares)."
        ],
        "cases": [
          "Villanueva v. CA (2006)",
          "Jimenez v. Cañizares",
          "Alcazar v. Alcazar (2009)"
        ]
      },
      {
        "id": "M06_N4",
        "col": 1,
        "row": 1,
        "type": "outcome",
        "badge": "EFFECTS & TRAP",
        "code": "FC Arts. 50–54 · 43(2)–(5)",
        "title": "ACP/CPG Liquidation & Art. 53 Trap",
        "summary": "Dissolves valid ACP/CPG; bad-faith spouse FORFEITS share in net profits (FC 43(2)); revokes donations propter nuptias & insurance/succession rights; children conceived/born before decree are LEGITIMATE (FC 54).",
        "exceptions": [
          "MANDATORY RECORDING TRAP (FC 52–53): Decree of annulment, partition/distribution of properties, AND delivery of children's presumptive legitimes MUST be recorded in LCR & Registry of Property—otherwise any SUBSEQUENT MARRIAGE is VOID AB INITIO under FC 35(6)!",
          "Surnames (NCC 371): Innocent wife may resume maiden name (or keep husband's unless court orders otherwise; Remo v. DFA)."
        ],
        "cases": [
          "Valdes v. QC-RTC",
          "Chan-Tan v. Chan (2010)",
          "Remo v. DFA (2010)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M06_N1",
        "to": "M06_N2",
        "type": "rule",
        "label": "Verify Ground"
      },
      {
        "from": "M06_N2",
        "to": "M06_N3",
        "type": "yes",
        "label": "Within FC 45–46"
      },
      {
        "from": "M06_N3",
        "to": "M06_N4",
        "type": "yes",
        "label": "Timely & Unratified"
      }
    ],
    "timeline": [
      {
        "year": 1941,
        "case": "Buccat v. Buccat",
        "node": "M06_N2",
        "doctrine": "No fraud where wife was already 7 months pregnant at wedding—condition was obvious, not concealed."
      },
      {
        "year": 1960,
        "case": "Aquino v. Delizo",
        "node": "M06_N2",
        "doctrine": "Concealment of 4-month pregnancy by another man constitutes fraud under FC 46(2) if not physically apparent."
      },
      {
        "year": 1970,
        "case": "Anaya v. Palaroan",
        "node": "M06_N2",
        "doctrine": "Non-disclosure of pre-marital relationship with a close relative is NOT fraud under exclusive list of Art. 46."
      },
      {
        "year": 2008,
        "case": "Almelor v. RTC",
        "node": "M06_N2",
        "doctrine": "Concealment of homosexuality (not homosexuality itself) is the ground for fraud; must be clearly proved as concealed."
      },
      {
        "year": 2009,
        "case": "Alcazar v. Alcazar",
        "node": "M06_N3",
        "doctrine": "Impotence (inability to copulate) is distinct from sterility; refusal to have sex is not physical impotence."
      },
      {
        "year": 2010,
        "case": "Remo v. DFA",
        "node": "M06_N4",
        "doctrine": "Once married woman opts to use husband's surname in passport, she may revert to maiden name only upon death, annulment, nullity, or recognized divorce."
      },
      {
        "year": 2021,
        "case": "Republic v. Villacorta",
        "node": "M06_N2",
        "doctrine": "Strict proof required for fraud under FC 46(2): clear evidence that concealment of pregnancy by another existed at celebration."
      }
    ]
  },
  {
    "id": "M07",
    "pillar": "Pillar II: Marriage & Breakdown",
    "shortTitle": "Foreign & Muslim Divorce",
    "title": "M07 · Foreign, Muslim & Customary Divorce",
    "provisions": "FC 26(2) · NCC 15 · PD 1083 MC 45–55 · OCA Cir. 157-2022-A",
    "color": "#a78bfa",
    "nodes": [
      {
        "id": "M07_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "NCC Art. 15 · FC Art. 26(2)",
        "title": "General Prohibition vs. FC 26(2)",
        "summary": "Absolute divorce between two Filipinos is NOT recognized (Tenchavez v. Escaño). EXCEPTION (FC 26(2)): In a mixed marriage, a valid foreign divorce capacitating the alien spouse to remarry ALSO capacitates the Filipino spouse.",
        "exceptions": [
          "Reckoning Point of Citizenship (Republic v. Orbecido III, 2005): Citizenship at the TIME THE DIVORCE IS OBTAINED—even if both were Filipinos at marriage, if one naturalized as an alien before divorcing, FC 26(2) applies!",
          "Who Initiated (Republic v. Manalo, 2018 En Banc): IMMATERIAL whether the alien OR the Filipino spouse filed the foreign divorce! Even divorce by mutual agreement / administrative divorce (Japan/Korea) is recognized (Galapon; Kikuchi; Basa-Egami, 2022)."
        ],
        "cases": [
          "Tenchavez v. Escaño",
          "Van Dorn v. Romillo",
          "Republic v. Orbecido III (2005)",
          "Republic v. Manalo (2018 En Banc)",
          "Basa-Egami v. Bersales (2022)"
        ]
      },
      {
        "id": "M07_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "PROOF",
        "code": "ROC Rule 132 · OCA 157-2022-A",
        "title": "Judicial Recognition & Dual Proof",
        "summary": "Foreign divorce does NOT operate automatically in PH. Must file Petition for Judicial Recognition of Foreign Judgment (Rule 108 / special proceeding) and prove TWO FACTS: (1) Fact of Divorce Decree, and (2) Foreign Divorce Law.",
        "exceptions": [
          "Corpus v. Sto. Tomas (2010): Alien spouse cannot invoke FC 26(2) directly, but MAY file Rule 108 recognition to clear civil status.",
          "Proof of Foreign Law (Republic v. Kikuchi, 2022; Tsutsumi, 2023; Anido, 2024): Must authenticate official publication/apostille/certificate—OCA Circular 157-2022-A compiles foreign divorce laws, but courts still require proof that the specific foreign divorce validly capacitates remarriage under the alien's national law (Anido v. Republic, 2024)."
        ],
        "cases": [
          "Garcia v. Recio (2001)",
          "Corpuz v. Sto. Tomas (2010)",
          "Republic v. Kikuchi (2022)",
          "Tsutsumi v. Republic (2023)",
          "Anido v. Republic (2024)"
        ]
      },
      {
        "id": "M07_N3",
        "col": 2,
        "row": 0,
        "type": "exception",
        "badge": "MUSLIM & ETHNIC",
        "code": "PD 1083 (MC 45–55) · NCC 11",
        "title": "Muslim Code & Customary Divorce",
        "summary": "PD 1083 expressly allows Muslim divorce (talaq, ila, zihar, li'an, khul', tafwid, faskh) before Shari'a Circuit Courts.",
        "exceptions": [
          "Civil Marriage First Trap (Llave v. Republic, 2011; Malaki v. People, 2021): Conversion to Islam does NOT authorize bigamy or Muslim divorce of a prior CIVIL marriage governed by the Civil Code/FC!",
          "Muslim Both Parties (Zamoranos v. People, 2011; Pacasum, 2017): Valid Shari'a divorce bars bigamy.",
          "Ethnic/Indigenous Customary Divorce (Anaban v. Anaban-Alfiler, 2021): VOID—IPRA does not grant power to dissolve valid civil marriages."
        ],
        "cases": [
          "Llave v. Republic (2011)",
          "Zamoranos v. People (2011)",
          "Pacasum v. Zamoranos (2017)",
          "Anaban v. Anaban-Alfiler (2021)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M07_N1",
        "to": "M07_N2",
        "type": "yes",
        "label": "Mixed Marriage Divorce"
      },
      {
        "from": "M07_N1",
        "to": "M07_N3",
        "type": "exception",
        "label": "Muslim / Customary"
      }
    ],
    "timeline": [
      {
        "year": 1965,
        "case": "Tenchavez v. Escaño",
        "node": "M07_N1",
        "doctrine": "Foreign divorce between two Filipino citizens is void and contrary to PH public policy (NCC 15, 17(3))."
      },
      {
        "year": 1985,
        "case": "Van Dorn v. Romillo",
        "node": "M07_N1",
        "doctrine": "Alien who divorced Filipino spouse abroad is estopped from claiming conjugal property rights in PH."
      },
      {
        "year": 2001,
        "case": "Garcia v. Recio",
        "node": "M07_N2",
        "doctrine": "Both the foreign divorce decree AND the foreign national law capacitating remarriage must be proved as facts."
      },
      {
        "year": 2005,
        "case": "Republic v. Orbecido III",
        "node": "M07_N1",
        "doctrine": "FC 26(2) applies when a Filipino naturalizes abroad AFTER marriage and then obtains a valid foreign divorce."
      },
      {
        "year": 2018,
        "case": "Republic v. Manalo (En Banc)",
        "node": "M07_N1",
        "doctrine": "FC 26(2) applies EVEN IF the Filipino spouse was the one who initiated and obtained the foreign divorce."
      },
      {
        "year": 2021,
        "case": "Anaban v. Anaban-Alfiler",
        "node": "M07_N3",
        "doctrine": "Customary divorce among indigenous peoples is NOT recognized to dissolve a marriage under PH law."
      },
      {
        "year": 2022,
        "case": "Basa-Egami v. Bersales / Kikuchi",
        "node": "M07_N2",
        "doctrine": "Divorce by mutual agreement (Japan) falls within FC 26(2) once Japanese law and divorce notification are duly proved."
      },
      {
        "year": 2024,
        "case": "Anido v. Republic",
        "node": "M07_N2",
        "doctrine": "Clarified strict authentication and proof standards for foreign divorce decrees and foreign statutes under Rule 132."
      }
    ]
  },
  {
    "id": "M08",
    "pillar": "Pillar II: Marriage & Breakdown",
    "shortTitle": "Legal Separation & VAWC",
    "title": "M08 · Legal Separation, Spousal Rights & VAWC",
    "provisions": "FC 55–73 · RA 9262 · RA 10572",
    "color": "#f59e0b",
    "nodes": [
      {
        "id": "M08_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Art. 55",
        "title": "10 Exclusive Grounds (A Mensa et Thoro)",
        "summary": "Separates bed & board ONLY—marriage bond REMAINS intact (no remarriage!). Grounds: (1) Repeated physical violence/abusive conduct; (2) Moral pressure to change religion/politics; (3) Corrupt/induce prostitution; (4) Imprisonment >6 yrs; (5) Drug addiction/alcoholism; (6) Lesbianism/homosexuality; (7) Subsequent bigamous marriage; (8) Sexual infidelity/perversion; (9) Attempt on life; (10) Unjustified abandonment >1 yr.",
        "exceptions": [
          "Private agreements to separate are VOID (NCC 221; Espinosa v. Atty. Omaña).",
          "Only the INNOCENT spouse may file within 5 YEARS from occurrence of cause (FC 57)."
        ],
        "cases": [
          "Espinosa v. Atty. Omaña (2011)",
          "Sabado v. Sabado (2021)",
          "Go v. Go (2026)"
        ]
      },
      {
        "id": "M08_N2",
        "col": 1,
        "row": 0,
        "type": "exception",
        "badge": "DEFENSES",
        "code": "FC Arts. 56–60 · 65–67",
        "title": "Defenses, Cooling-Off & Death",
        "summary": "Bars under FC 56: (1) Condonation; (2) Consent; (3) Connivance; (4) Recrimination/Mutual guilt (Ong v. Ong); (5) Collusion; (6) Prescription (5 yrs). Plus: Death of either spouse during pendency abates action (Lapuz v. Eufemio).",
        "exceptions": [
          "6-Month Cooling-Off Period (FC 58): No trial within 6 mos of filing, EXCEPT if ground involves violence under RA 9262 Sec. 19 (NO cooling-off period!).",
          "During cooling-off, court MAY still act on support pendente lite & custody (Araneta v. Concepcion)."
        ],
        "cases": [
          "Araneta v. Concepcion",
          "Lapuz v. Eufemio",
          "Ong v. Ong (2006)",
          "Ocampo v. Florenciano"
        ]
      },
      {
        "id": "M08_N3",
        "col": 2,
        "row": 0,
        "type": "outcome",
        "badge": "EFFECTS",
        "code": "FC Arts. 63–64 · NCC 372",
        "title": "Effects of Decree",
        "summary": "(1) Live separately (bond intact); (2) ACP/CPG dissolved & liquidated—guilty spouse FORFEITS share in net profits (Quiao v. Quiao); (3) Custody to innocent spouse (FC 213); (4) Guilty spouse disqualified from intestate succession; (5) Innocent spouse MAY revoke donations & insurance.",
        "exceptions": [
          "Surname Trap (NCC 372; Laperal v. Republic): Legally separated wife MUST continue using husband's surname since marriage still subsists!",
          "Reconciliation (FC 65–67): Joint manifestation terminates proceedings or sets aside decree, EXCEPT property separation persists unless spouses agree to revive it."
        ],
        "cases": [
          "Quiao v. Quiao (2012)",
          "Laperal v. Republic",
          "Ocampo v. Ocampo (2015)"
        ]
      },
      {
        "id": "M08_N4",
        "col": 0,
        "row": 1,
        "type": "rule",
        "badge": "OBLIGATIONS",
        "code": "FC Arts. 68–73 · RA 10572",
        "title": "Marital Rights & RA 9262 (VAWC)",
        "summary": "Mutual obligation to live together, observe love/respect/fidelity, render help/support (FC 68). Jointly fix domicile (69), support (70), manage household (71). Either spouse may exercise profession without consent (FC 73, RA 10572).",
        "exceptions": [
          "Ilusorio v. Bildner: Courts CANNOT compel a spouse by habeas corpus to cohabit—remedy is loss of support or legal separation.",
          "RA 9262 VAWC: Covers physical, sexual, psychological & economic abuse against women/children—applies to LESBIAN dating relationships (Agacid v. People, 2024) and allows a father to seek TPO on behalf of abused child even against mother (Knutson v. Sarmiento-Flores, 2022)."
        ],
        "cases": [
          "Ilusorio v. Bildner (2000)",
          "Garcia v. Drilon (2013)",
          "Knutson v. Sarmiento-Flores (2022)",
          "Agacid v. People (2024)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M08_N1",
        "to": "M08_N2",
        "type": "rule",
        "label": "Check Defenses / 6-Mo Rule"
      },
      {
        "from": "M08_N2",
        "to": "M08_N3",
        "type": "yes",
        "label": "No Bar / Granted"
      },
      {
        "from": "M08_N4",
        "to": "M08_N1",
        "type": "exception",
        "label": "Breach / Abuse → LS or VAWC"
      }
    ],
    "timeline": [
      {
        "year": 1972,
        "case": "Lapuz v. Eufemio",
        "node": "M08_N2",
        "doctrine": "Legal separation is purely personal; death of either spouse before final decree terminates the action."
      },
      {
        "year": 2000,
        "case": "Ilusorio v. Bildner",
        "node": "M08_N4",
        "doctrine": "No court can force spouses to live together; marital consortium is beyond judicial compulsion."
      },
      {
        "year": 2006,
        "case": "Ong v. Ong",
        "node": "M08_N2",
        "doctrine": "Abandonment by wife to escape husband's physical violence is NOT recrimination/mutual guilt."
      },
      {
        "year": 2012,
        "case": "Quiao v. Quiao",
        "node": "M08_N3",
        "doctrine": "Clarified 'net profits' forfeited by guilty spouse = increase in market value of property from marriage to dissolution."
      },
      {
        "year": 2021,
        "case": "Sabado v. Sabado",
        "node": "M08_N1",
        "doctrine": "Distinguished legal separation (FC 55) and remedies for abandonment/support refusal."
      },
      {
        "year": 2022,
        "case": "Knutson v. Sarmiento-Flores",
        "node": "M08_N4",
        "doctrine": "Father may file RA 9262 protection order on behalf of minor child against an abusive mother."
      },
      {
        "year": 2024,
        "case": "Agacid v. People",
        "node": "M08_N4",
        "doctrine": "SC reiterated RA 9262 (Anti-VAWC Act) covers abuse committed in lesbian dating/sexual relationships."
      }
    ]
  },
  {
    "id": "M09",
    "pillar": "Pillar III: Property Relations",
    "shortTitle": "Settlements & Donations",
    "title": "M09 · Marriage Settlements & Donations Propter Nuptias",
    "provisions": "FC 74–87 · NCC 748–749, 1490",
    "color": "#2dd4bf",
    "nodes": [
      {
        "id": "M09_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Arts. 74–81",
        "title": "Marriage Settlements (Prenup)",
        "summary": "Future spouses may agree upon ACP, CPG, Complete Separation, or any other regime BEFORE marriage. Must be in WRITING, signed by parties, executed BEFORE celebration (FC 77).",
        "exceptions": [
          "To bind 3rd persons: MUST be registered in LCR & Registries of Property (FC 77).",
          "No modification AFTER marriage EXCEPT via judicial approval (FC 66, 67, 128, 135, 136).",
          "If marriage does NOT take place: everything stipulated is VOID, EXCEPT stipulations NOT dependent on marriage (e.g., recognition of illegitimate child, FC 81).",
          "Governing Law (FC 80): Philippine law governs Filipino spouses' property regardless of location, EXCEPT (1) contrary stipulation, (2) both aliens, (3) extrinsic validity of contracts over foreign property."
        ],
        "cases": [
          "Pana v. Heirs of Juanite Sr. (2012)",
          "Delgado v. GQ Realty (2019)"
        ]
      },
      {
        "id": "M09_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "DPN",
        "code": "FC Arts. 82–86 · NCC 748–749",
        "title": "Donations Propter Nuptias",
        "summary": "Made (1) BEFORE marriage, (2) in CONSIDERATION of marriage, and (3) in FAVOR of one or both future spouses. Follows ordinary donation formalities (NCC 748–749).",
        "exceptions": [
          "1/5 Cap (FC 84): If future spouses adopt a regime OTHER than ACP, they cannot donate to each other >1/5 of present property (excess is void). Future property donations follow testamentary formalities!",
          "Revocation (FC 86): Marriage not celebrated / judicially declared void ab initio; without parental consent; annulled & donee in bad faith; legal separation & donee guilty; resolutory condition; ingratitude.",
          "Plana v. Tan-Chua (2023): Clarified scope of donation propter nuptias & revocation rules."
        ],
        "cases": [
          "Solis v. Solis",
          "Mateo v. Lagua",
          "Cano v. Cano (2017)",
          "Lorenzo v. Eustaquio (2022)",
          "Plana v. Tan-Chua (2023)"
        ]
      },
      {
        "id": "M09_N3",
        "col": 2,
        "row": 0,
        "type": "exception",
        "badge": "PROHIBITION",
        "code": "FC Art. 87 · NCC 1490",
        "title": "Void Inter-Spousal Donations & Sales",
        "summary": "Every donation or grant of gratuitous advantage (direct or indirect) between spouses DURING marriage is VOID (FC 87). Sales between spouses are VOID unless separation of property applies (NCC 1490).",
        "exceptions": [
          "Exceptions to FC 87: (1) Moderate gifts on family rejoicing; (2) Donations mortis causa.",
          "COMMON-LAW EXTENSION: FC 87 expressly extends the prohibition to persons living together as husband & wife WITHOUT valid marriage (Matabuena v. Cervantes; Arcaba v. Batocael; Ching v. Goyanko)!"
        ],
        "cases": [
          "Matabuena v. Cervantes (1971)",
          "Arcaba v. Batocael (2001)",
          "Ching v. Goyanko Jr. (2006)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M09_N1",
        "to": "M09_N2",
        "type": "yes",
        "label": "Before Celebration"
      },
      {
        "from": "M09_N1",
        "to": "M09_N3",
        "type": "exception",
        "label": "During Marriage / Cohabitation"
      }
    ],
    "timeline": [
      {
        "year": 1971,
        "case": "Matabuena v. Cervantes",
        "node": "M09_N3",
        "doctrine": "Prohibition against donations between spouses extends to common-law couples—codified into FC Art. 87."
      },
      {
        "year": 2001,
        "case": "Arcaba v. Batocael",
        "node": "M09_N3",
        "doctrine": "Cohabitation without marriage triggers FC 87; deed of donation to common-law partner is void."
      },
      {
        "year": 2012,
        "case": "Pana v. Heirs of Juanite Sr.",
        "node": "M09_N1",
        "doctrine": "Marriages before Aug. 3, 1988 stay under CPG (FC 105); CPG cannot automatically be converted to ACP."
      },
      {
        "year": 2022,
        "case": "Lorenzo v. Eustaquio",
        "node": "M09_N2",
        "doctrine": "Donation propter nuptias must strictly comply with formal requisites of NCC 748–749 (public instrument for immovables)."
      },
      {
        "year": 2023,
        "case": "Plana v. Tan-Chua",
        "node": "M09_N2",
        "doctrine": "Examined nature of donations propter nuptias vs. ordinary donations and statutory revocation grounds."
      }
    ]
  },
  {
    "id": "M10",
    "pillar": "Pillar III: Property Relations",
    "shortTitle": "ACP, CPG & Separation",
    "title": "M10 · ACP, CPG & Separation of Property",
    "provisions": "FC 88–146 · FC 103/130 · FC 134–142",
    "color": "#0ea5e9",
    "nodes": [
      {
        "id": "M10_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Arts. 75, 88, 91–93",
        "title": "ACP (Default ≥ Aug 3, 1988)",
        "summary": "Default regime for marriages on/after Aug 3, 1988 without prenup. Includes ALL property owned BEFORE and acquired DURING marriage (Art. 91). Commences at precise moment of celebration (Art. 88). No waiver during marriage (Art. 89).",
        "exceptions": [
          "EXCLUSIONS (FC 92): (1) Gratuitous title acquired during marriage + fruits (unless donor specifies ACP); (2) Personal & exclusive use (EXCEPT jewelry = ACP); (3) Property acquired BEFORE marriage by spouse with LEGITIMATE DESCENDANTS from prior marriage + fruits!",
          "Gambling (FC 95): Losses borne by loser; WINNINGS accrue to ACP.",
          "Alien Spouse Land Ban (Muller; Beumer): Foreigner cannot claim reimbursement/ownership of PH land titled in Filipino spouse's name."
        ],
        "cases": [
          "Muller v. Muller (2006)",
          "Beumer v. Amores (2012)",
          "Abrenica v. Abrenica (2012)",
          "Santos v. Santos (2021)"
        ]
      },
      {
        "id": "M10_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "PRE-FC / PRENUP",
        "code": "FC Arts. 105–120 · 116",
        "title": "CPG (Marriages < Aug 3, 1988)",
        "summary": "Default for pre-FC marriages (FC 105) or by prenup. Spouses retain exclusive ownership of pre-marital & gratuitous property (Art. 109), placing in common fund only proceeds, products, fruits & income (Art. 106).",
        "exceptions": [
          "Presumption (FC 116): Property acquired during marriage presumed conjugal—MUST first prove acquisition occurred DURING marriage (Tarrosa; Anastacio, 2020; Cordova, 2021).",
          "Reverse Accession (FC 120): Improvement on exclusive land using conjugal funds—if cost + resulting increase in value > value of land at time of improvement, ENTIRE property becomes conjugal (subject to reimbursement); else stays exclusive."
        ],
        "cases": [
          "Francisco v. CA (1998)",
          "Tarrosa v. De Leon (2009)",
          "Munoz Jr. v. Ramirez (2010)",
          "Anastacio v. Heirs (2020)",
          "Cordova v. Ty (2021)"
        ]
      },
      {
        "id": "M10_N3",
        "col": 2,
        "row": 0,
        "type": "exception",
        "badge": "ADMIN & SALE",
        "code": "FC Arts. 96–98 · 124–125",
        "title": "Joint Admin, Charges & Disposition",
        "summary": "Joint administration; in disagreement, husband's decision prevails (wife may sue w/in 5 yrs). Disposition/encumbrance WITHOUT other spouse's written consent or court authority is VOID (continuing offer only).",
        "exceptions": [
          "CRITICAL CUTOFF (Alexander v. Spouses Escalona, 2022 En Banc): Unilateral sale of CPG property executed BEFORE Aug 3, 1988 = VOIDABLE (NCC 166/173, 10 yrs); executed ON/AFTER Aug 3, 1988 = VOID AB INITIO (FC 124)!",
          "Charges (FC 94/121): Debts contracted by one spouse bind ACP/CPG ONLY if proved to have REDOUNDED TO FAMILY BENEFIT (Luzon Surety; Ayala Investment; Security Bank; Buado). Fine/civil liability from crime = separate first, subsidiarity to ACP/CPG only if no exclusive property & family obligations covered (FC 94(9)/122(3)).",
          "Sole Admin Exceptions: Incapacity (no court order: FC 96(2)/124(2)); Separation in fact (FC 100/127), Abandonment (FC 101/128), LS pendency (FC 61) — WITH court order."
        ],
        "cases": [
          "Luzon Surety v. De Garcia",
          "Dar v. Legasto (2000)",
          "Buado v. CA (2009)",
          "Esteban v. Campano (2021)",
          "Tuazon v. Fuentes (2021)",
          "Alexander v. Spouses Escalona (2022 En Banc)"
        ]
      },
      {
        "id": "M10_N4",
        "col": 0,
        "row": 1,
        "type": "outcome",
        "badge": "DISSOLUTION",
        "code": "FC Arts. 99, 102–103 · 126, 129–130",
        "title": "Liquidation & Death Trap (103/130)",
        "summary": "Dissolved by: (1) Death; (2) Legal separation; (3) Annulment/nullity (Art. 40); (4) Judicial Separation of Property.",
        "exceptions": [
          "MANDATORY SEPARATION TRAP (FC 103 & 130): Upon death of a spouse, surviving spouse must liquidate ACP/CPG within 1 year; if they remarry WITHOUT liquidation, ANY disposition of prior property is VOID and the subsequent marriage is MANDATORILY governed by COMPLETE SEPARATION OF PROPERTY!",
          "Heirs of Go v. Servacio (2011): Sale by surviving spouse without liquidation is valid ONLY as to their 1/2 undivided share in co-ownership—NOT totally void."
        ],
        "cases": [
          "Heirs of Go v. Servacio (2011)",
          "Domingo v. Molina (2016)",
          "Uy v. Estate of Fernandez (2017)",
          "Heirs of Caburnay (2020)"
        ]
      },
      {
        "id": "M10_N5",
        "col": 1,
        "row": 1,
        "type": "rule",
        "badge": "SEPARATION",
        "code": "FC Arts. 134–146",
        "title": "Complete & Judicial Separation (JSP)",
        "summary": "Complete Separation applies by prenup (FC 143), mandatory FC 103/130, legal separation (FC 66), or Judicial Separation of Property (FC 134–136).",
        "exceptions": [
          "No JSP during marriage EXCEPT by judicial order (FC 134)—either for Sufficient Cause (FC 135: civil interdiction, absence, loss of PA, abandonment, abuse of admin, 1-yr de facto separation) or Voluntary Joint Petition (FC 136).",
          "Family expenses borne proportionately to income (FC 146). Revival allowed ONCE upon reconciliation (FC 141)."
        ],
        "cases": [
          "Maquilan v. Maquilan (2007)",
          "Ugalde v. Ysasi (2008)",
          "Noveras v. Noveras (2014)",
          "Estrella Abid-Babano (2019 En Banc)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M10_N1",
        "to": "M10_N3",
        "type": "rule",
        "label": "Admin / Debts / Sale"
      },
      {
        "from": "M10_N2",
        "to": "M10_N3",
        "type": "rule",
        "label": "Admin / Debts / Sale"
      },
      {
        "from": "M10_N3",
        "to": "M10_N4",
        "type": "rule",
        "label": "Dissolution Triggers"
      },
      {
        "from": "M10_N4",
        "to": "M10_N5",
        "type": "exception",
        "label": "No Liquidation (103/130) / JSP"
      }
    ],
    "timeline": [
      {
        "year": 1969,
        "case": "Luzon Surety v. De Garcia",
        "node": "M10_N3",
        "doctrine": "Indemnity agreement signed by husband as accommodation surety for a third party does NOT bind CPG absent proof of family benefit."
      },
      {
        "year": 2000,
        "case": "Dar v. Legasto",
        "node": "M10_N3",
        "doctrine": "Joint administration requires mutual consent; unilateral alienation without written consent or court authorization is void."
      },
      {
        "year": 2006,
        "case": "Muller v. Muller",
        "node": "M10_N1",
        "doctrine": "Alien husband who funded land titled in Filipino wife's name cannot claim reimbursement—violates Constitutional land ban."
      },
      {
        "year": 2009,
        "case": "Buado v. CA",
        "node": "M10_N3",
        "doctrine": "Civil liability of wife for slander is a personal obligation that cannot be levied on conjugal property without proving family benefit."
      },
      {
        "year": 2011,
        "case": "Heirs of Go v. Servacio",
        "node": "M10_N4",
        "doctrine": "Post-death sale without FC 130 liquidation creates co-ownership; sale affects only the selling spouse's undivided ideal share."
      },
      {
        "year": 2021,
        "case": "Esteban v. Campano / Tuazon v. Fuentes",
        "node": "M10_N3",
        "doctrine": "Strictly voided unilateral sales of conjugal/community land lacking spouse's written consent under FC 96/124."
      },
      {
        "year": 2022,
        "case": "Alexander v. Spouses Escalona (En Banc)",
        "node": "M10_N3",
        "doctrine": "Settled conflicting cases: unilateral CPG sale before Aug 3, 1988 is VOIDABLE (NCC); on/after Aug 3, 1988 is VOID (FC 124)."
      }
    ]
  },
  {
    "id": "M11",
    "pillar": "Pillar III: Property Relations",
    "shortTitle": "Unions (FC 147 & 148)",
    "title": "M11 · Unions Without Marriage & Mixed Marriages",
    "provisions": "FC 147–148 · Const. Art. XII Sec. 7",
    "color": "#ec4899",
    "nodes": [
      {
        "id": "M11_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Art. 147",
        "title": "Capacitated Unions & Non-Impediment Void Marriages",
        "summary": "Applies when man & woman are CAPACITATED to marry each other (no legal impediment) and live exclusively as H&W without marriage OR under a VOID marriage (FC 35(2),(3),(5),(6), Art. 36, Art. 53).",
        "exceptions": [
          "Wages/salaries: OWNED IN EQUAL SHARES.",
          "Property acquired through work/industry: Governed by CO-OWNERSHIP; presumed acquired through joint efforts & owned EQUALLY (50/50).",
          "DOMESTIC CARE COUNTS: Efforts in care & maintenance of family and household count as equal contribution!",
          "Bad Faith Forfeiture: If void marriage & only one party in good faith, bad-faith party's share is forfeited to common children → descendants → innocent party.",
          "No unilateral disposition while cohabiting (Perez Jr. v. Perez-Senerpida, 2021)."
        ],
        "cases": [
          "Valdes v. QC-RTC (1996)",
          "Diño v. Diño (2011)",
          "Paterno v. Paterno (2020)",
          "Perez Jr. v. Perez-Senerpida (2021)",
          "Chan Tee Ten v. Tee Ten (2025)"
        ]
      },
      {
        "id": "M11_N2",
        "col": 1,
        "row": 0,
        "type": "exception",
        "badge": "IMPEDIMENT",
        "code": "FC Art. 148",
        "title": "Adulterous / Bigamous / Incestuous Unions",
        "summary": "Applies when parties are NOT capacitated to marry (FC 35(1) minor, 35(4) bigamous/adulterous, FC 37 incestuous, FC 38 public policy, FC 44 both bad faith).",
        "exceptions": [
          "NO PRESUMPTION of equal sharing! Only properties acquired through ACTUAL JOINT CONTRIBUTION of money, property, or industry are co-owned in PROPORTION to proven contributions.",
          "Household care DOES NOT COUNT under Art. 148 (Agapay; Tumlos; Atienza v. De Castro).",
          "Wages/salaries remain EXCLUSIVE to earner (or accrue to their valid existing marriage's ACP/CPG!).",
          "If one party is validly married to another, their share accrues to the ACP/CPG of the VALID marriage (FC 148(2))."
        ],
        "cases": [
          "Agapay v. Agapay (1997)",
          "Cariño v. Cariño (2001)",
          "Atienza v. De Castro (2006)",
          "Go-Bangayan v. Bangayan (2013)",
          "Tambuyat v. Tambuyat (2015)",
          "Benasa v. Mahor (2022)"
        ]
      },
      {
        "id": "M11_N3",
        "col": 2,
        "row": 0,
        "type": "rule",
        "badge": "MIXED / ALIEN",
        "code": "Const. Art. XII Sec. 7",
        "title": "Property of Mixed Marriages",
        "summary": "Aliens are constitutionally disqualified from acquiring private lands in PH (except hereditary succession). Applies even in ACP or FC 147/148.",
        "exceptions": [
          "Alien cannot invoke implied trust or claim reimbursement for land placed in Filipino partner's name (Frenzel; Muller; Beumer).",
          "Long-term lease with hidden transfer to circumvent Constitutional land ban is VOID (Fullido v. Grilli, 2016).",
          "Alien husband's consent NOT required when Filipino wife leases/sells land owned by her (Matthews v. Taylor, 2009); BUT if land was later transferred to a Filipino buyer, constitutional defect is cured (Borromeo v. Descallar, 2009)."
        ],
        "cases": [
          "Cheesman v. IAC",
          "Frenzel v. Catito (2003)",
          "Borromeo v. Descallar (2009)",
          "Matthews v. Taylor (2009)",
          "Fullido v. Grilli (2016)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M11_N1",
        "to": "M11_N2",
        "type": "exception",
        "label": "Legal Impediment Exists"
      },
      {
        "from": "M11_N1",
        "to": "M11_N3",
        "type": "rule",
        "label": "Alien Partner Involved"
      }
    ],
    "timeline": [
      {
        "year": 1996,
        "case": "Valdes v. QC-RTC",
        "node": "M11_N1",
        "doctrine": "Article 147 governs property liquidation of marriages declared void under Art. 36."
      },
      {
        "year": 1997,
        "case": "Agapay v. Agapay",
        "node": "M11_N2",
        "doctrine": "Under FC 148 (bigamous union), actual contribution of money/property/industry must be proved; mere cohabitation/housework does not suffice."
      },
      {
        "year": 2009,
        "case": "Matthews v. Taylor / Borromeo",
        "node": "M11_N3",
        "doctrine": "Alien spouse has no title over PH land (Matthews); however, subsequent transfer to a qualified Filipino cures the constitutional defect (Borromeo)."
      },
      {
        "year": 2016,
        "case": "Fullido v. Grilli",
        "node": "M11_N3",
        "doctrine": "Simulated 50-year lease + MOA giving Italian partner full ownership rights is void for circumventing the alien land ban."
      },
      {
        "year": 2021,
        "case": "Perez Jr. v. Perez-Senerpida",
        "node": "M11_N1",
        "doctrine": "Under FC 147, neither party may encumber or dispose of co-owned property inter vivos without the other's consent until termination."
      },
      {
        "year": 2022,
        "case": "Benasa v. Mahor",
        "node": "M11_N2",
        "doctrine": "Reiterated strict requirement of actual proven contribution for co-ownership under FC 148."
      },
      {
        "year": 2025,
        "case": "Chan Tee Ten v. Tee Ten",
        "node": "M11_N1",
        "doctrine": "Confirmed FC 147 co-ownership liquidation upon Art. 36 declaration of nullity."
      }
    ]
  },
  {
    "id": "M12",
    "pillar": "Pillar III: Property Relations",
    "shortTitle": "Family Relations & Home",
    "title": "M12 · Family Relations & The Family Home",
    "provisions": "FC 149–162 · NCC 2035 · RPC 332",
    "color": "#14b8a6",
    "nodes": [
      {
        "id": "M12_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Arts. 149–151 · NCC 2035",
        "title": "Earnest Efforts Toward Compromise",
        "summary": "Suit between members of the SAME FAMILY (FC 150: H&W, parents & children, ascendants & descendants, brothers & sisters) requires verified allegation that earnest efforts toward compromise were made and failed (FC 151).",
        "exceptions": [
          "DOES NOT APPLY IF: (1) A STRANGER (e.g., sister-in-law, brother-in-law, corporation, third-party bank) is joined as a party (Gayon v. Gayon; Hiyas Savings v. Acuña; Gaw Chiu Ty, 2021); (2) Subject matter CANNOT be compromised under NCC 2035 (civil status, marriage validity, future support, future legitime); (3) Special proceedings / habeas corpus (Tribiana v. Tribiana).",
          "Failure to allege is a ground for dismissal (condition precedent)—waivable if not timely raised (Moreno v. Kahn, 2018)."
        ],
        "cases": [
          "Gayon v. Gayon",
          "Tribiana v. Tribiana (2004)",
          "Hiyas Savings v. Acuña (2006)",
          "Moreno v. Kahn (2018)",
          "Gaw Chiu Ty v. Gaw Chua (2021)"
        ]
      },
      {
        "id": "M12_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "CONSTITUTION",
        "code": "FC Arts. 152–154, 156, 161–162",
        "title": "Family Home: Automatic Constitution & Beneficiaries",
        "summary": "Dwelling house where spouses/unmarried head of family & family reside + land on which situated. Deemed constituted by OPERATION OF LAW from actual occupancy as family residence (FC 153; retroactive to existing homes on Aug 3, 1988 under FC 162).",
        "exceptions": [
          "Only ONE family home per person/spouses (FC 161). Must be owned by ACP/CPG or exclusive property of spouse/unmarried head (NOT leased/squatted).",
          "Beneficiaries (FC 154) MUST MEET 3 REQUISITES (Patricio v. Dario, 2006): (1) Enumerated relative; (2) ACTUALLY LIVING in family home; (3) DEPENDENT upon head of family for legal support!"
        ],
        "cases": [
          "Patricio v. Dario (2006)",
          "Arriola v. Arriola (2008)",
          "Cabreza v. Cabreza (2009)"
        ]
      },
      {
        "id": "M12_N3",
        "col": 2,
        "row": 0,
        "type": "exception",
        "badge": "EXEMPTION",
        "code": "FC Arts. 155, 157–160",
        "title": "Exemption from Execution & Exceptions",
        "summary": "Exempt from execution, forced sale, or attachment (FC 155) up to PHP 300k urban / PHP 200k rural (FC 157). Continues for 10 years after death or while minor beneficiary lives there (FC 159).",
        "exceptions": [
          "4 STATUTORY EXCEPTIONS (FC 155): (1) Nonpayment of taxes; (2) Debts incurred PRIOR to constitution; (3) Debts secured by mortgages on premises before/after constitution; (4) Debts due to laborers/mechanics/architects/builders/materialmen.",
          "Must be TIMELY CLAIMED AND PROVED before execution sale—not automatic defense after waiver/estoppel (De Mesa v. Acero, 2012; Salazar v. Felias, 2018; Taruc v. Maximo, 2022)!",
          "Sale/Encumbrance (FC 158): Requires written consent of owner, spouse, AND majority of beneficiaries of legal age. Creditor levy above FC 157 ceiling requires court order & bid > threshold (FC 160; Eulogio v. Bell, 2015)."
        ],
        "cases": [
          "De Mesa v. Acero (2012)",
          "Eulogio v. Bell (2015)",
          "Vitug v. Abuda (2016)",
          "Salazar v. Felias (2018)",
          "Taruc v. Maximo (2022)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M12_N1",
        "to": "M12_N2",
        "type": "rule",
        "label": "Family Unit"
      },
      {
        "from": "M12_N2",
        "to": "M12_N3",
        "type": "yes",
        "label": "Actually Occupied"
      }
    ],
    "timeline": [
      {
        "year": 1970,
        "case": "Gayon v. Gayon",
        "node": "M12_N1",
        "doctrine": "Sisters-in-law / brothers-in-law are NOT members of the same family under FC 150; earnest efforts not required."
      },
      {
        "year": 2006,
        "case": "Patricio v. Dario",
        "node": "M12_N2",
        "doctrine": "Grandson was NOT a family home beneficiary because he was supported by his own father, not the head of the family."
      },
      {
        "year": 2012,
        "case": "De Mesa v. Acero",
        "node": "M12_N3",
        "doctrine": "Family home exemption is a personal right that must be claimed and proved before execution sale, else waived."
      },
      {
        "year": 2015,
        "case": "Eulogio v. Bell",
        "node": "M12_N3",
        "doctrine": "Under FC 160, creditor cannot execute on family home unless market value exceeds FC 157 cap and minimum bid exceeds cap."
      },
      {
        "year": 2021,
        "case": "Gaw Chiu Ty v. Gaw Chua",
        "node": "M12_N1",
        "doctrine": "Presence of a non-family stranger in the complaint removes the case from FC 151 earnest-efforts bar."
      },
      {
        "year": 2022,
        "case": "Taruc v. Maximo",
        "node": "M12_N3",
        "doctrine": "Reiterated that family home exemption must be strictly established with proof of actual occupancy and prior/subsequent debt timing."
      }
    ]
  },
  {
    "id": "M13",
    "pillar": "Pillar IV: Filiation, Support, PA & Registry",
    "shortTitle": "Filiation & Adoption",
    "title": "M13 · Paternity, Filiation, Legitimation & Adoption",
    "provisions": "FC 163–182 · RA 9858 · RA 11222 · RA 11642 · RA 11767",
    "color": "#a855f7",
    "nodes": [
      {
        "id": "M13_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Arts. 163–165, 168–169",
        "title": "Legitimate vs. Non-Marital Children",
        "summary": "LEGITIMATE (FC 164): Conceived OR born during a valid marriage (plus artificial insemination w/ written consent, FC 54 Art. 36/53 void marriages, FC 43(1) presumptive death, legitimated, adopted). NON-MARITAL (FC 165): Conceived & born outside valid marriage.",
        "exceptions": [
          "Strongest Presumption in Law: Child born in wedlock is presumed legitimate EVEN IF mother declares against legitimacy or was convicted of adultery (FC 167; Concepcion v. CA; Ordoña, 2021)!",
          "Foundlings: Presumed natural-born Filipino citizens (RA 11767).",
          "IRON CURTAIN ABOLISHED (Aquino v. Aquino, 2021 En Banc): Non-marital children may now inherit by RIGHT OF REPRESENTATION from their grandparents (abandoning NCC 992 barrier for non-marital descendants)!"
        ],
        "cases": [
          "Concepcion v. CA (2005)",
          "Aquino v. Aquino (2021 En Banc)",
          "Salvador v. Salvador (2024)",
          "Republic v. Tangarorang (2025)"
        ]
      },
      {
        "id": "M13_N2",
        "col": 1,
        "row": 0,
        "type": "exception",
        "badge": "IMPUGNING",
        "code": "FC Arts. 166, 170–171",
        "title": "Impugning Legitimacy (Strict Bar)",
        "summary": "ONLY the HUSBAND (or heirs in limited FC 171 cases) may impugn legitimacy in a DIRECT action within 1 yr (same city/mun), 2 yrs (elsewhere in PH), or 3 yrs (abroad) from knowledge/recording of birth.",
        "exceptions": [
          "3 Exclusive Grounds (FC 166): (1) Physical impossibility of access in first 120 of 300 days; (2) Biological/scientific grounds (DNA Rule AM 06-11-5-SC); (3) Vitiated consent in artificial insemination.",
          "MOTHER CANNOT IMPUGN (Ordoña v. LCR Pasig, 2021 En Banc): Wife cannot use Rule 108 to erase husband's name and declare child illegitimate—violates FC 167 & 170! EXCEPT if child was NOT born to the couple at all (simulation of birth—Benitez-Badua; Geronimo v. Santos; Cua Ko, 2023)."
        ],
        "cases": [
          "Benitez-Badua v. CA",
          "Lucas v. Lucas (2011)",
          "Ordoña v. LCR Pasig (2021 En Banc)",
          "Yap v. Yap (2022)",
          "Cua Ko v. Republic (2023)"
        ]
      },
      {
        "id": "M13_N3",
        "col": 2,
        "row": 0,
        "type": "rule",
        "badge": "PROOF",
        "code": "FC Arts. 172–176 · RA 9255",
        "title": "Proof of Filiation & RA 9255 Surnames",
        "summary": "Primary Proof (FC 172(1)): Record of birth signed by parent OR admission in public/private handwritten instrument. Secondary Proof (FC 172(2)): Open & continuous possession of status OR any other means allowed by ROC/special laws (DNA).",
        "exceptions": [
          "PRESCRIPTION TRAP (FC 175): Illegitimate child using PRIMARY proof (172(1)) may claim filiation during their ENTIRE lifetime; using SECONDARY proof (172(2)) ONLY during the LIFETIME OF THE PUTATIVE PARENT!",
          "RA 9255 (FC 176): Illegitimate child uses mother's surname; MAY use father's surname if expressly recognized—choice belongs to the CHILD/mother, NOT compulsory upon father's demand (Grande v. Antonio, 2014; Barcelote, 2017; Alanis, 2020)."
        ],
        "cases": [
          "Grande v. Antonio (2014)",
          "Aguilar v. Siasat (2015)",
          "Barcelote v. Republic (2017)",
          "Gocolay v. Gocolay (2021)"
        ]
      },
      {
        "id": "M13_N4",
        "col": 1,
        "row": 1,
        "type": "rule",
        "badge": "LEGITIMATION & ADOPTION",
        "code": "FC 177–182 · RA 9858 · RA 11642",
        "title": "Legitimation & RA 11642 Admin Adoption",
        "summary": "Legitimation (FC 177, RA 9858): Parents had NO impediment to marry at conception—OR only impediment was BELOW 18 YRS OLD—and subsequently enter a valid marriage. Adoption (RA 11642, 2022): Now ADMINISTRATIVE via NACC (no longer judicial!).",
        "exceptions": [
          "RA 11642 Sec. 21: Adopter ≥25 yrs, ≥16 yrs older than adoptee (waived if biological parent or spouse of adoptee's parent); spouses MUST adopt jointly (with statutory exceptions: In Re Michelle Lim).",
          "Written consent required (Sec. 23): Adoptee ≥10 yrs, biological parents, legitimate/adopted/illegitimate children ≥10 yrs (Landingin; Bagcat-Gullas, 2023).",
          "Rescission (RA 11642): ONLY ADOPTEE (or NACC/guardian) may rescind—NEVER the adopters (Lahom v. Sibulo)!"
        ],
        "cases": [
          "Lahom v. Sibulo (2003)",
          "Landingin v. Republic (2006)",
          "In Re: Michelle Lim (2009)",
          "Bartolome v. SSS (2014)",
          "Republic v. Boquiren (2023)",
          "Bagcat-Gullas v. Gullas (2023)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M13_N1",
        "to": "M13_N2",
        "type": "exception",
        "label": "Challenge Legitimacy"
      },
      {
        "from": "M13_N1",
        "to": "M13_N3",
        "type": "rule",
        "label": "Establish Filiation"
      },
      {
        "from": "M13_N3",
        "to": "M13_N4",
        "type": "yes",
        "label": "Legitimate / Adopt"
      }
    ],
    "timeline": [
      {
        "year": 2005,
        "case": "Concepcion v. CA",
        "node": "M13_N1",
        "doctrine": "Child born during a valid prior marriage is presumed legitimate of the 1st husband—even if conceived during a bigamous 2nd union."
      },
      {
        "year": 2011,
        "case": "Lucas v. Lucas",
        "node": "M13_N2",
        "doctrine": "DNA testing order requires a prima facie showing of reasonable possibility of paternity (not automatic upon bare allegation)."
      },
      {
        "year": 2014,
        "case": "Grande v. Antonio",
        "node": "M13_N3",
        "doctrine": "Use of father's surname under RA 9255 is discretionary upon the child/mother; father cannot compel it."
      },
      {
        "year": 2021,
        "case": "Ordoña v. LCR Pasig (En Banc)",
        "node": "M13_N2",
        "doctrine": "Mother has NO standing to impugn her child's legitimacy via Rule 108; only husband/heirs under FC 170–171 may do so."
      },
      {
        "year": 2021,
        "case": "Aquino v. Aquino (En Banc)",
        "node": "M13_N1",
        "doctrine": "Landmark: Abandoned iron curtain (NCC 992) so non-marital children may inherit from grandparents by right of representation."
      },
      {
        "year": 2023,
        "case": "Republic v. Boquiren",
        "node": "M13_N4",
        "doctrine": "Clarified strict statutory limits of legitimation under FC 177 and RA 9858 (only minority impediment excused)."
      },
      {
        "year": 2023,
        "case": "Bagcat-Gullas v. Gullas",
        "node": "M13_N4",
        "doctrine": "Strict compliance with statutory written consent of biological/legitimate children in adoption proceedings."
      },
      {
        "year": 2025,
        "case": "Republic v. Tangarorang",
        "node": "M13_N1",
        "doctrine": "Applied statutory presumptions of legitimacy and filiation proof rules in civil status petitions."
      }
    ]
  },
  {
    "id": "M14",
    "pillar": "Pillar IV: Filiation, Support, PA & Registry",
    "shortTitle": "Support",
    "title": "M14 · Support",
    "provisions": "FC 194–208 · Rule 61 · AM 21-03-02-SC",
    "color": "#eab308",
    "nodes": [
      {
        "id": "M14_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Arts. 194–196",
        "title": "Scope & Obliged Persons",
        "summary": "Comprises everything indispensable for sustenance, dwelling, clothing, medical attendance, education (even beyond majority!), and transportation, in keeping with financial capacity of family (FC 194).",
        "exceptions": [
          "Obliged (FC 195): Spouses; legitimate ascendants/descendants; parents & legitimate/illegitimate children (and descendants); legitimate brothers/sisters (full or half). Illegitimate siblings (FC 196) ONLY if need is NOT due to recipient's fault if of age.",
          "In-laws are NOT obliged to give support (Pelayo v. Lauron). Future support CANNOT be compromised or waived (NCC 2035; De Asis v. CA)."
        ],
        "cases": [
          "Pelayo v. Lauron",
          "De Asis v. CA (1999)",
          "Gotardo v. Buling (2012)"
        ]
      },
      {
        "id": "M14_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "ORDER & SOURCE",
        "code": "FC Arts. 197–200",
        "title": "Order of Liability & Source",
        "summary": "Strict order (FC 199): (1) Spouse; (2) Descendants nearest degree; (3) Ascendants nearest degree; (4) Brothers & sisters. Primary source for spouses & legitimate children = ACP/CPG; for illegitimate children = separate property of parent (FC 197).",
        "exceptions": [
          "Grandparents' Subsidiary Liability (Mangonon v. CA; Spouses Lim v. Lim): Grandparents are obliged ONLY upon proof that parents are INCAPABLE/UNABLE to provide support!",
          "Adultery is a valid defense against spousal support pendente lite (Lerma v. CA; Reyes v. Ines-Luciano)."
        ],
        "cases": [
          "Lerma v. CA",
          "Mangonon v. CA (2006)",
          "Spouses Lim v. Lim (2009)",
          "Otamias v. Republic (2016)"
        ]
      },
      {
        "id": "M14_N3",
        "col": 2,
        "row": 0,
        "type": "outcome",
        "badge": "PAYMENT",
        "code": "FC Arts. 201–208 · AM 21-03-02-SC",
        "title": "Amount, Demandability & Foreign Support",
        "summary": "Proportional to giver's means & recipient's needs (variable, never final/res judicata!). Payable ONLY from date of JUDICIAL OR EXTRAJUDICIAL DEMAND (FC 203). Option of giver: pay allowance OR maintain in family dwelling (unless moral/legal obstacle, FC 204).",
        "exceptions": [
          "AM 21-03-02-SC: Streamlined rules for Support Actions & Recognition/Enforcement of Foreign Support Judgments.",
          "Right to support is NOT subject to attachment/execution (FC 205), EXCEPT contractual support in excess of need (FC 208)."
        ],
        "cases": [
          "Perla v. Baring (2012)",
          "Rondina v. People (2012)",
          "Otamias v. Republic (2016)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M14_N1",
        "to": "M14_N2",
        "type": "rule",
        "label": "Determine Order & Fund"
      },
      {
        "from": "M14_N2",
        "to": "M14_N3",
        "type": "yes",
        "label": "Demand & Enforcement"
      }
    ],
    "timeline": [
      {
        "year": 1974,
        "case": "Lerma v. CA",
        "node": "M14_N2",
        "doctrine": "Adultery of wife is a valid defense to deny her support pendente lite, though NOT against children's support."
      },
      {
        "year": 1999,
        "case": "De Asis v. CA",
        "node": "M14_N1",
        "doctrine": "Any agreement waiving or renouncing future support is void under NCC 2035."
      },
      {
        "year": 2006,
        "case": "Mangonon v. CA",
        "node": "M14_N2",
        "doctrine": "Grandfather ordered to give support pendente lite for college tuition where parents lacked financial means."
      },
      {
        "year": 2009,
        "case": "Spouses Lim v. Lim",
        "node": "M14_N2",
        "doctrine": "Grandparents' liability under FC 199 is strictly subsidiary—requires proof of parents' inability to support."
      },
      {
        "year": 2016,
        "case": "Otamias v. Republic",
        "node": "M14_N3",
        "doctrine": "AFP retirement benefits may be garnished to enforce a husband's voluntary deed of assignment for family support."
      }
    ]
  },
  {
    "id": "M15",
    "pillar": "Pillar IV: Filiation, Support, PA & Registry",
    "shortTitle": "Parental Authority",
    "title": "M15 · Parental Authority, Custody & Emancipation",
    "provisions": "FC 209–236 · RA 6809 · RA 11648 · AM 22-09-15-SC",
    "color": "#22c55e",
    "nodes": [
      {
        "id": "M15_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC Arts. 209–213 · 176",
        "title": "Joint PA & Tender-Age Presumption",
        "summary": "Legitimate child: JOINT parental authority of father & mother (father's decision prevails in disagreement unless court orders otherwise, FC 211). Illegitimate child: SOLE parental authority of MOTHER (FC 176; Briones v. Miguel; Masbate v. Relucio).",
        "exceptions": [
          "TENDER-AGE RULE (FC 213(2)): No child UNDER 7 YEARS OLD shall be separated from the mother UNLESS court finds COMPELLING REASONS to order otherwise!",
          "Compelling Reasons (Gualberto v. Gualberto, 2005): Sexual preference (lesbianism) ALONE is NOT a compelling reason unless proved to cause actual moral/physical harm to the child! Neglect, abuse, drug addiction, or immorality directly exposing child qualify.",
          "Non-transferable (FC 210): Parental authority cannot be renounced/transferred except in adoption/guardianship/foster care."
        ],
        "cases": [
          "Briones v. Miguel (2004)",
          "Gualberto v. Gualberto (2005)",
          "Grande v. Antonio (2014)",
          "Masbate v. Relucio (2018)"
        ]
      },
      {
        "id": "M15_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "SUBSTITUTE / SPECIAL",
        "code": "FC Arts. 214–219, 221, 233",
        "title": "Substitute/Special PA & Filial Privilege",
        "summary": "Substitute PA (FC 214/216): Surviving grandparent → oldest sibling >21 → actual custodian >21 (in default of parents). Special PA (FC 218–219): Schools, administrators & teachers while child is under supervision/authorized activities (PRINCIPAL & SOLIDARY tort liability; parents subsidiarily liable).",
        "exceptions": [
          "Order of Substitute PA is NOT absolute if child's best interest dictates otherwise (Reyes v. Elquiero, 2020; Gabun v. Stolk, 2023).",
          "Special PA Tort Scope (Apolinario v. Heirs of Delos Santos, 2024): Clarified liability of school/teachers vs. parents under FC 218–219 & NCC 2180.",
          "Filial Privilege (FC 215; ROC 130 Sec. 25): No descendant compelled to testify against parents/grandparents—EXCEPT when indispensable in crime against descendant or by one parent against the other (Lee v. CA: does NOT cover stepmothers!)."
        ],
        "cases": [
          "Lee v. CA (2010)",
          "Reyes v. Elquiero (2020)",
          "Gabun v. Stolk Sr. (2023)",
          "Apolinario v. Heirs of Delos Santos (2024)"
        ]
      },
      {
        "id": "M15_N3",
        "col": 2,
        "row": 0,
        "type": "exception",
        "badge": "END / EMANCIPATION",
        "code": "FC Arts. 225–236 · RA 6809",
        "title": "Property, Termination & Emancipation",
        "summary": "Parents are joint legal guardians of minor child's property (bond required if >PHP 50k, FC 225). Permanent termination (FC 228/232): Death, emancipation (18 yrs under RA 6809), or judicial decree for sexual abuse (FC 232, RA 11648).",
        "exceptions": [
          "Non-permanent termination (FC 229): Adoption, guardianship, abandonment, final judgment divesting PA, absence/incapacity.",
          "Suspension (FC 230–231): Civil interdiction, excessive harshness, corrupting orders, begging, culpable negligence.",
          "Emancipation at 18 (FC 234/236): Terminates PA, EXCEPT parents remain subsidiarily liable for torts of unemancipated/minor? No—NCC 2180 liability for 18–21 children was deleted by RA 6809 EXCEPT parental consent still required for marriage 18–21 (FC 14)!"
        ],
        "cases": [
          "Hebron v. Loyola (2010)",
          "De Guzman v. Perez (2006)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M15_N1",
        "to": "M15_N2",
        "type": "exception",
        "label": "Default / School Supervision"
      },
      {
        "from": "M15_N1",
        "to": "M15_N3",
        "type": "rule",
        "label": "Age 18 / Abuse / Property"
      }
    ],
    "timeline": [
      {
        "year": 2004,
        "case": "Briones v. Miguel",
        "node": "M15_N1",
        "doctrine": "Mother has sole parental authority over an illegitimate child under FC 176, even if father recognizes the child."
      },
      {
        "year": 2005,
        "case": "Gualberto v. Gualberto",
        "node": "M15_N1",
        "doctrine": "Mother's lesbianism alone is NOT a 'compelling reason' to override the FC 213 tender-age custody rule."
      },
      {
        "year": 2010,
        "case": "Lee v. CA",
        "node": "M15_N2",
        "doctrine": "Filial privilege (FC 215) applies strictly to biological/adoptive direct ascendants—NOT stepmothers."
      },
      {
        "year": 2018,
        "case": "Masbate v. Relucio",
        "node": "M15_N1",
        "doctrine": "Reiterated mother's sole PA over illegitimate child + father's right of visitation."
      },
      {
        "year": 2023,
        "case": "Gabun v. Stolk Sr.",
        "node": "M15_N2",
        "doctrine": "In custody disputes involving substitute PA (FC 216), the best interest of the child controls over biological father of illegitimate child who never had PA."
      },
      {
        "year": 2024,
        "case": "Apolinario v. Heirs of Delos Santos",
        "node": "M15_N2",
        "doctrine": "Clarified special parental authority and solidary civil liability of schools/teachers under FC 218–219."
      }
    ]
  },
  {
    "id": "M16",
    "pillar": "Pillar IV: Filiation, Support, PA & Registry",
    "shortTitle": "Summary, Surnames & Registry",
    "title": "M16 · Summary Proceedings, Surnames, Absence, Funerals & Civil Register",
    "provisions": "FC 238–253 · NCC 305–310, 364–413 · RA 9048/10172 · Rules 103 & 108",
    "color": "#f472b6",
    "nodes": [
      {
        "id": "M16_N1",
        "col": 0,
        "row": 0,
        "type": "start",
        "badge": "★ START",
        "code": "FC 238–253 · NCC 381–396",
        "title": "Summary Proceedings, Absence & Funerals",
        "summary": "Summary Proceedings (FC 238–253): Immediately final & executory (remedy is Rule 65 certiorari, NOT appeal! Covers Art. 41 presumptive death, FC 69/73/96/124/100/127 disputes). Absence: Provisional (NCC 381), Declaration (2 yrs / 5 yrs w/ admin, NCC 384), Presumed Death (7 yrs general / 10 yrs succession / 4 yrs danger, NCC 390–391).",
        "exceptions": [
          "Funerals (NCC 305–310): Duty & right to make funeral arrangements follows FC 199 support order (SPOUSE first, NOT live-in partner! Valino v. Adriano, 2014; Eugenio v. Velez).",
          "NCC 390–391 vs. FC 41: For succession/insurance, NO independent judicial declaration of presumptive death is needed (Reyes v. Alejandro; Tadeo-Matias)—ONLY FC 41 remarriage requires a court decree!"
        ],
        "cases": [
          "Reyes v. Alejandro",
          "Eugenio v. Velez",
          "Valino v. Adriano (2014)",
          "Republic v. Granada (2012)"
        ]
      },
      {
        "id": "M16_N2",
        "col": 1,
        "row": 0,
        "type": "rule",
        "badge": "SURNAMES",
        "code": "NCC Arts. 364–380 · RA 9255",
        "title": "Use of Surnames",
        "summary": "Legitimate children: 'Principally' use father's surname (NCC 364)—MAY choose mother's surname (Alanis v. CA, 2020)! Married woman (NCC 370): Optional—may retain maiden name or use husband's surname.",
        "exceptions": [
          "Alanis v. CA (2020): 'Principally' in NCC 364 does NOT mean 'exclusively'; legitimate child may use mother's surname to avoid confusion & uphold gender equality.",
          "Identity of Names (NCC 374–375): Younger person adds middle/additional name; usurpation yields injunction/damages (NCC 377)."
        ],
        "cases": [
          "Yasin v. Shari'a",
          "Remo v. DFA (2010)",
          "Alanis v. CA (2020)",
          "Francis Luigi Santos v. Republic (2021)"
        ]
      },
      {
        "id": "M16_N3",
        "col": 2,
        "row": 0,
        "type": "exception",
        "badge": "CIVIL REGISTER",
        "code": "RA 9048 · RA 10172 · Rules 103 & 108",
        "title": "Correction of Civil Registry Entries",
        "summary": "ADMINISTRATIVE (LCR — RA 9048/10172): Clerical/typographical errors, change of FIRST NAME/nickname, day/month of birth (NOT year!), and sex (ONLY if patently clerical, NOT sex-change).",
        "exceptions": [
          "JUDICIAL — Rule 103: Substantial change of SURNAME/full name (proper & reasonable cause; Alanis; Santos v. Republic, 2021).",
          "JUDICIAL — Rule 108 (ADVERSARIAL): Substantial corrections (citizenship, legitimacy, year of birth, marriage cancellation, foreign divorce annotation) REQUIRE impleading LCR & ALL interested parties + publication (Republic v. Valencia; Republic v. Olaybar, 2014; Ordaneza, 2021; Johansen, 2021)!",
          "Sex Entry Distinction: Post-op transsexual = DENIED (Silverio v. Republic, 2007); Intersex (CAH) natural biological development = GRANTED (Republic v. Cagandahan, 2008)!",
          "Rule 108 LIMIT: Cannot be used to collaterally declare a valid/subsisting marriage void or impugn legitimacy (Braza; Ordoña, 2021)—EXCEPT totally simulated/fictitious identity theft marriage with no ceremony (Olaybar, 2014)."
        ],
        "cases": [
          "Silverio v. Republic (2007)",
          "Republic v. Cagandahan (2008)",
          "Braza v. City Civil Registrar (2009)",
          "Republic v. Olaybar (2014)",
          "Republic v. Gallo (2018)",
          "Ordaneza v. Republic (2021)",
          "Johansen v. OCRG (2021)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M16_N1",
        "to": "M16_N2",
        "type": "rule",
        "label": "Status Effects"
      },
      {
        "from": "M16_N2",
        "to": "M16_N3",
        "type": "yes",
        "label": "Correct / Annotate Record"
      }
    ],
    "timeline": [
      {
        "year": 2007,
        "case": "Silverio v. Republic",
        "node": "M16_N3",
        "doctrine": "No law allows change of first name and sex in birth certificate due to sex reassignment surgery."
      },
      {
        "year": 2008,
        "case": "Republic v. Cagandahan",
        "node": "M16_N3",
        "doctrine": "Intersex person with Congenital Adrenal Hyperplasia (CAH) allowed to change sex & name to match natural biological choice."
      },
      {
        "year": 2009,
        "case": "Braza v. City Civil Registrar",
        "node": "M16_N3",
        "doctrine": "Rule 108 cannot be used to declare a marriage void or determine legitimacy/filiation without proper direct action."
      },
      {
        "year": 2014,
        "case": "Valino v. Adriano",
        "node": "M16_N1",
        "doctrine": "Legal wife (even if separated in fact) has superior right over common-law partner to decide burial/funeral under NCC 305 & FC 199."
      },
      {
        "year": 2014,
        "case": "Republic v. Olaybar",
        "node": "M16_N3",
        "doctrine": "Rule 108 MAY cancel a marriage entry where petitioner's identity was stolen and no ceremony ever occurred."
      },
      {
        "year": 2020,
        "case": "Alanis v. CA",
        "node": "M16_N2",
        "doctrine": "Legitimate children are NOT restricted to father's surname; NCC 364 'principally' permits using mother's surname."
      },
      {
        "year": 2021,
        "case": "Ordaneza / Johansen",
        "node": "M16_N3",
        "doctrine": "Foreign divorce recognition and civil status annotation may be pursued together in an adversarial Rule 108 proceeding."
      }
    ]
  }
];
