// Persons and Family Relations (SY 2026-2027 · Dean Ma. Soledad Deriquito-Mawis)
// v3 Premise-Driven Question-Tree Architecture: Root Question -> Sub-Questions -> Terminal Answer Leaves
window.PFR_MODULES = [
  {
    "id": "M01",
    "pillar": "Pillar I: Preliminary Title & Persons",
    "shortTitle": "Effect & App. of Laws",
    "title": "M01 · Effect & Application of Laws",
    "premise": "Is the law, admin rule, waiver, or custom valid and binding?",
    "provisions": "NCC 1–12 · RAC 18–23, 31 · EO 200 · FC 254–256",
    "color": "#38bdf8",
    "nodes": [
      {
        "id": "M01_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "NCC 2 · EO 200 · RAC 18",
        "title": "Was the law or public-impact admin rule published in full?",
        "summary": "Laws take effect 15 days after complete publication in the Official Gazette or a newspaper of general circulation (unless another date is fixed). Publication itself is indispensable.",
        "exceptions": [
          "'Unless otherwise provided' modifies ONLY the 15-day period—Congress cannot dispense with publication (Tañada v. Tuvera).",
          "Websites (e.g., Senate website) are NOT valid substitutes (Garcillano v. House, 2008).",
          "Local ordinances require publication/posting under LGC (Mun. of Tupi v. Faustino, 2019)."
        ],
        "cases": [
          "Tañada v. Tuvera (1985/1986)",
          "Umali v. Estanislao",
          "Garcillano v. House (2008)",
          "Mun. of Tupi v. Faustino (2019)"
        ]
      },
      {
        "id": "M01_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "Tañada · DENR v. Abad (2021)",
        "title": "Is the unpublished issuance purely internal/interpretative (not diminishing public rights)?",
        "summary": "Letters of instruction and internal rules regulating only agency personnel need not be published—UNLESS they enforce a law, carry penalties, or diminish existing rights.",
        "exceptions": [
          "DBM Budget Circulars affecting employee benefits MUST be published before enforcement (DENR Employees Union v. Abad, 2021)."
        ],
        "cases": [
          "Tañada v. Tuvera",
          "DENR Employees Union v. Abad (2021)"
        ]
      },
      {
        "id": "M01_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "NCC 4 · FC 256 · NCC 6–12",
        "title": "Is the issue about Retroactivity (NCC 4 / FC 256) or Waiver, Custom & Repeal?",
        "summary": "Once published and effective, determine whether the dispute involves retroactive application, or waiver/custom/unconstitutional repeal.",
        "exceptions": [
          "Ignorance of published law excuses no one (NCC 3), EXCEPT mistake on a doubtful/difficult question of law may be basis of good faith (Kasilag v. Rodriguez).",
          "Legal periods: 1 year = 12 calendar months under RAC Sec. 31, NOT 365 days (CIR v. Primetown; Aichi Forging)."
        ],
        "cases": [
          "Kasilag v. Rodriguez",
          "CIR v. Primetown (2007)",
          "CIR v. Aichi Forging (2010)"
        ]
      },
      {
        "id": "M01_Q4",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "NCC 4 · FC 256 · Escalona (2022)",
        "title": "Does retroactive application impair a VESTED RIGHT (or ex post facto)?",
        "summary": "General rule: laws are prospective (NCC 4). Exceptions: express provision (FC 256), favorable penal law (RPC 22), curative/remedial statutes—none may impair vested rights.",
        "exceptions": [
          "SC interpretations (NCC 8) form part of the law from original enactment (Pesca v. Pesca, 2001); only SC sets binding stare decisis (Tala Realty; UCPB v. Uy, 2018; flexible per LRTA v. QC, 2019)."
        ],
        "cases": [
          "Bernabe v. Alejo (2002)",
          "Pesca v. Pesca (2001)",
          "Tala Realty (2016)",
          "UCPB v. Uy (2018)",
          "LRTA v. QC (2019)"
        ]
      },
      {
        "id": "M01_Q5",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "NCC 5–7, 11–12, 2035",
        "title": "Is the act/waiver/custom contrary to mandatory law, public policy, or NCC 2035?",
        "summary": "Mandatory/prohibitory violations are VOID (NCC 5). Waivers void if against law/public policy/3rd parties (NCC 6) or NCC 2035. Customs must be proved as fact and not contrary to law (NCC 11–12).",
        "exceptions": [
          "Unconstitutional law is void (NCC 7), EXCEPT Doctrine of Operative Fact preserves good-faith prior effects as equity (Araullo v. Aquino, 2015).",
          "Clear law must be applied (Barcellano; Ordoña, 2021); excessive penal sanction → apply + report to President under RPC 5 (Villanueva, 2024)."
        ],
        "cases": [
          "Otamias v. Republic (2016)",
          "Naldo Jr. (2024)",
          "Araullo v. Aquino (2015)",
          "Anaban (2021)",
          "Villanueva v. People (2024)"
        ]
      },
      {
        "id": "M01_A1",
        "type": "answer-yes",
        "badge": "✅ ANSWER: VALID",
        "code": "Tañada Exception",
        "title": "VALID Without Publication (Internal / Interpretative Only)",
        "summary": "Purely internal rules or interpretative memos regulating only agency personnel without affecting public rights take effect without publication.",
        "exceptions": [
          "If it actually limits statutory benefits or binds outsiders, DENR v. Abad (2021) requires full publication."
        ],
        "cases": [
          "Tañada v. Tuvera",
          "DENR Employees Union v. Abad (2021)"
        ]
      },
      {
        "id": "M01_A2",
        "type": "answer-no",
        "badge": "⛔ ANSWER: VOID / INEFFECTIVE",
        "code": "NCC Art. 2 · EO 200",
        "title": "INEFFECTIVE & UNENFORCEABLE (Lack of Complete Publication)",
        "summary": "Any statute, public-impact admin circular, or penal local ordinance lacking full publication in OG / newspaper of general circulation (or LGC posting) violates due process and has no binding force.",
        "exceptions": [
          "Website posting does not cure lack of publication (Garcillano v. House, 2008)."
        ],
        "cases": [
          "Tañada v. Tuvera",
          "Garcillano v. House (2008)",
          "Mun. of Tupi v. Faustino (2019)",
          "DENR Employees Union v. Abad (2021)"
        ]
      },
      {
        "id": "M01_A3",
        "type": "answer-no",
        "badge": "⛔ ANSWER: PROSPECTIVE ONLY",
        "code": "NCC 4 · FC 256 · Bernabe · Escalona",
        "title": "NO Retroactive Effect — Prior Law (NCC) Protects Vested Rights",
        "summary": "FC 256 cannot strip an illegitimate child's vested NCC 285 recognition right (Bernabe v. Alejo) or retroactively void a unilateral CPG sale executed BEFORE Aug 3, 1988 (remains voidable under NCC 166/173: Alexander v. Escalona, 2022 En Banc).",
        "exceptions": [
          "Check exact date of the act/sale, not just date of marriage (Francisco v. CA; Escalona)."
        ],
        "cases": [
          "Bernabe v. Alejo (2002)",
          "Francisco v. CA (1998)",
          "Alexander v. Spouses Escalona (2022 En Banc)"
        ]
      },
      {
        "id": "M01_A4",
        "type": "answer-yes",
        "badge": "✅ ANSWER: RETROACTIVE APPLIES",
        "code": "FC 256 · RPC 22 · Curative",
        "title": "YES — New Law / FC / Curative Statute Applies Retroactively",
        "summary": "Applies retroactively when expressly provided without impairing vested rights (e.g., FC 124 voids unilateral CPG sales executed ON/AFTER Aug 3, 1988 even for pre-FC marriages; curative land statutes; favorable penal laws for non-habitual criminals).",
        "exceptions": [
          "SC interpretations under NCC 8 attach from enactment (Pesca v. Pesca, 2001)."
        ],
        "cases": [
          "Alexander v. Spouses Escalona (2022 En Banc)",
          "Superiora Locale v. Republic (2022)",
          "Pesca v. Pesca (2001)"
        ]
      },
      {
        "id": "M01_A5",
        "type": "answer-no",
        "badge": "⛔ ANSWER: VOID (CHECK OPERATIVE FACT)",
        "code": "NCC 5–7, 11–12, 2035",
        "title": "VOID Act, Waiver, or Custom (Unless Operative Fact Equity Applies)",
        "summary": "Violations of mandatory laws (Far East Bank; Barcelote), quitclaims obtained by deceit (Naldo Jr., 2024), compromises on status/future support (NCC 2035), and customs contrary to law (Ibaloi divorce: Anaban, 2021; deceased partner name: Sycip) are VOID.",
        "exceptions": [
          "Operative Fact (Araullo v. Aquino, 2015): Good-faith effects prior to nullification of an unconstitutional law/EO may be recognized in equity.",
          "Implied repeals disfavored (Thornton v. Thornton)."
        ],
        "cases": [
          "Far East Bank v. Marquez",
          "In re: Barcelote (2017)",
          "Naldo Jr. (2024)",
          "Anaban (2021)",
          "Araullo v. Aquino (2015)"
        ]
      },
      {
        "id": "M01_A6",
        "type": "answer-yes",
        "badge": "✅ ANSWER: VALID WAIVER / CUSTOM",
        "code": "NCC 6, 11–12 · Otamias",
        "title": "VALID Waiver or Proven Custom",
        "summary": "Voluntary, intelligent waiver of a known statutory privilege (e.g., AFP pension exemption assigned for family support: Otamias v. Republic, 2016; senior officer quitclaim: Aujero) or a proven, lawful custom (Martinez v. Van Buskirk) is VALID.",
        "exceptions": [
          "Waiver requires Existence + Knowledge + Intent (DM Consunji v. CA, 2001)."
        ],
        "cases": [
          "DM Consunji v. CA (2001)",
          "Aujero v. PhilComSat (2012)",
          "Otamias v. Republic (2016)",
          "Martinez v. Van Buskirk"
        ]
      }
    ],
    "edges": [
      {
        "from": "M01_Q1",
        "to": "M01_Q2",
        "type": "exception",
        "label": "NO · Not Published"
      },
      {
        "from": "M01_Q1",
        "to": "M01_Q3",
        "type": "yes",
        "label": "YES · Published"
      },
      {
        "from": "M01_Q2",
        "to": "M01_A1",
        "type": "yes",
        "label": "YES · Internal Only"
      },
      {
        "from": "M01_Q2",
        "to": "M01_A2",
        "type": "exception",
        "label": "NO · Affects Public"
      },
      {
        "from": "M01_Q3",
        "to": "M01_Q4",
        "type": "rule",
        "label": "Retroactivity Issue"
      },
      {
        "from": "M01_Q3",
        "to": "M01_Q5",
        "type": "rule",
        "label": "Waiver / Custom / Repeal"
      },
      {
        "from": "M01_Q4",
        "to": "M01_A3",
        "type": "exception",
        "label": "YES · Impairs Vested Right"
      },
      {
        "from": "M01_Q4",
        "to": "M01_A4",
        "type": "yes",
        "label": "NO · No Vested Right Hurt"
      },
      {
        "from": "M01_Q5",
        "to": "M01_A5",
        "type": "exception",
        "label": "YES · Contrary to Law/Policy"
      },
      {
        "from": "M01_Q5",
        "to": "M01_A6",
        "type": "yes",
        "label": "NO · Voluntary & Lawful"
      }
    ],
    "timeline": [
      {
        "year": 1939,
        "case": "Kasilag v. Rodriguez",
        "node": "M01_Q3",
        "doctrine": "Mistake on a difficult question of law may constitute good faith under NCC 526."
      },
      {
        "year": 1986,
        "case": "Tañada v. Tuvera",
        "node": "M01_A2",
        "doctrine": "Complete publication in OG/newspaper of general circulation is indispensable for due process."
      },
      {
        "year": 2001,
        "case": "Pesca v. Pesca",
        "node": "M01_A4",
        "doctrine": "Legis interpretatio legis vim obtinet: SC interpretation in Santos/Molina forms part of FC 36 from enactment."
      },
      {
        "year": 2002,
        "case": "Bernabe v. Alejo",
        "node": "M01_A3",
        "doctrine": "FC 256 cannot retroactively strip an illegitimate child's vested right to file recognition under NCC 285."
      },
      {
        "year": 2007,
        "case": "CIR v. Primetown",
        "node": "M01_Q3",
        "doctrine": "RAC Sec. 31 impliedly repealed NCC Art. 13: a year is 12 calendar months, not 365 days."
      },
      {
        "year": 2015,
        "case": "Araullo v. Aquino (En Banc)",
        "node": "M01_A5",
        "doctrine": "Operative Fact Doctrine preserves good-faith effects of unconstitutional executive acts (DAP) prior to nullification."
      },
      {
        "year": 2018,
        "case": "UCPB v. Uy",
        "node": "M01_Q4",
        "doctrine": "Only Supreme Court decisions set binding stare decisis; CA rulings are merely persuasive."
      },
      {
        "year": 2021,
        "case": "DENR Employees Union v. Abad",
        "node": "M01_A2",
        "doctrine": "Administrative issuances enforcing laws and affecting public rights require full publication."
      },
      {
        "year": 2021,
        "case": "Anaban v. Anaban-Alfiler",
        "node": "M01_A5",
        "doctrine": "Ibaloi customary divorce is void; customs contrary to law cannot be countenanced under NCC 11."
      },
      {
        "year": 2022,
        "case": "Alexander v. Spouses Escalona",
        "node": "M01_A3",
        "doctrine": "En Banc: Unilateral CPG sale pre-Aug 3, 1988 = voidable (NCC); on/after Aug 3, 1988 = void (FC 124)."
      },
      {
        "year": 2024,
        "case": "Naldo Jr. v. Corporate Protection",
        "node": "M01_A5",
        "doctrine": "Quitclaims obtained through deceit/fraud are void for lack of voluntary, intelligent consent."
      }
    ]
  },
  {
    "id": "M02",
    "pillar": "Pillar I: Preliminary Title & Persons",
    "shortTitle": "Conflict & Human Relations",
    "title": "M02 · Conflict of Laws & Human Relations",
    "premise": "Which law governs this cross-border dispute, or is there Art. 19–21 / Prejudicial Question relief?",
    "provisions": "NCC 14–21, 36 · FC 26 · RPC Art. 2",
    "color": "#60a5fa",
    "nodes": [
      {
        "id": "M02_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "NCC Arts. 14–21, 36",
        "title": "Does the problem involve a Foreign Element (Conflict of Laws) or Human Relations / Prejudicial Question?",
        "summary": "Separate Choice-of-Law connecting factors (NCC 14–17) from Abuse of Rights / Breach of Promise to Marry (NCC 19–21) and Civil-Criminal Prejudicial Questions (NCC 36).",
        "exceptions": [
          "Unproved foreign law is presumed identical to Philippine law (Processual Presumption: Board of Commissioners v. De la Rosa; Del Socorro v. Van Wilsem)."
        ],
        "cases": [
          "Del Socorro v. Van Wilsem (2014)",
          "Wassmer v. Velez",
          "Pulido v. People (2021 En Banc)"
        ]
      },
      {
        "id": "M02_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "NCC Arts. 14–17",
        "title": "What is the connecting factor: Penal/Tort in PH, Personal Status/Succession, or Property/Form?",
        "summary": "Territoriality/Generality (NCC 14), Nationality (NCC 15 & 16(2)), Lex Rei Sitae (NCC 16(1)), and Lex Loci Celebrationis (NCC 17).",
        "exceptions": [
          "Foreign tort/airline crash indemnity is NOT succession—apply 'state with most significant relationship' (Vda. de Alcañeses v. Alcañeses, 2021)."
        ],
        "cases": [
          "Westfall v. Locsin (2024)",
          "Aznar v. Garcia",
          "Bellis v. Bellis",
          "Vda. de Alcañeses (2021)"
        ]
      },
      {
        "id": "M02_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "NCC Arts. 19–21, 36",
        "title": "Is this a Breach of Promise / Abuse of Rights claim, or a Prejudicial Question (e.g., Bigamy)?",
        "summary": "NCC 19–21 requires bad faith/contra bonus mores AND clean hands by claimant. NCC 36 suspends criminal trials ONLY when a civil issue is strictly determinative.",
        "exceptions": [
          "Art. 19 is a standard of conduct—must be coupled with Art. 20 (contrary to law) or Art. 21 (contra bonus mores) for damages."
        ],
        "cases": [
          "Metroheights (2018)",
          "Spouses Cabasal (2020)",
          "Banaria (2020)",
          "People v. Camenforte (2021)"
        ]
      },
      {
        "id": "M02_Q4",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "NCC Art. 21 · Clean Hands",
        "title": "Was the breach accompanied by Wassmer/Baksh misconduct AND did the claimant act in good faith?",
        "summary": "General rule: Mere breach of promise to marry is NOT actionable. Exceptions require full wedding walk-out (Wassmer) or fraudulent seduction (Baksh)—and clean hands (Guevarra v. Banach, 2021).",
        "exceptions": [
          "Consensual adult intimacy (Hermosisima; Tanjanco; Abanag) or bad faith by the claimant bars recovery."
        ],
        "cases": [
          "Wassmer v. Velez",
          "Baksh v. CA",
          "Tanjanco v. CA",
          "Guevarra v. Banach (2021)"
        ]
      },
      {
        "id": "M02_A1",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: TERRITORIALITY",
        "code": "NCC 14 · RPC 2 · Westfall (2024)",
        "title": "PH Penal/Safety Law Applies (Check Functional Immunity & Processual Presumption)",
        "summary": "Foreigners in PH are bound by PH penal laws (e.g., RA 9262 non-support: Del Socorro v. Van Wilsem). ADB officials enjoy ONLY functional immunity for official acts (Westfall v. Locsin, Apr. 2024 En Banc—complaint dismissed because screening panel's remarks were official).",
        "exceptions": [
          "If foreign law is unpleaded/unproved, Processual Presumption applies PH law."
        ],
        "cases": [
          "Del Socorro v. Van Wilsem (2014)",
          "Westfall v. Locsin (2024 En Banc)"
        ]
      },
      {
        "id": "M02_A2",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: NATIONALITY / RENVOI",
        "code": "NCC 15 & 16(2) · Aznar vs. Bellis",
        "title": "National Law Governs Status & Succession (Check Renvoi, FC 26(2) & Foreign Torts)",
        "summary": "Filipinos carry PH family/status law abroad (NCC 15; Tenchavez), EXCEPT FC 26(2) mixed-marriage divorce (Manalo). Succession follows decedent's national law (Bellis), UNLESS foreign domiciliary law refers back to PH (Renvoi: Aznar v. Garcia). Foreign crash indemnity follows tort situs/most significant relationship—NOT NCC 16(2) (Vda. de Alcañeses, 2021).",
        "exceptions": [
          "Prohibitive PH public policy laws override foreign acts (NCC 17(3))."
        ],
        "cases": [
          "Tenchavez v. Escaño",
          "Aznar v. Garcia",
          "Bellis v. Bellis",
          "Vda. de Alcañeses (2021)"
        ]
      },
      {
        "id": "M02_A3",
        "type": "answer-yes",
        "badge": "✅ ANSWER: SITUS & LEX LOCI",
        "code": "NCC 16(1) & 17(1)–(2)",
        "title": "Lex Rei Sitae (Property) & Lex Loci Celebrationis (Extrinsic Form)",
        "summary": "Real/personal property follows situs (shares of PH corp = PH situs: Tayag v. Benguet Consolidated). Forms/solemnities follow place of execution (alien's will executed in PH may be probated in PH: Gaspi v. Pacis-Trinidad, 2020; PH marriage validity governed by PH law: Ambrose v. Ambrose, 2021).",
        "exceptions": [
          "Acts before PH consuls abroad follow PH formalities (NCC 17(2)); prohibitive laws prevail (NCC 17(3))."
        ],
        "cases": [
          "Tayag v. Benguet Consolidated",
          "Gaspi v. Pacis-Trinidad (2020)",
          "Ambrose v. Ambrose (2021)"
        ]
      },
      {
        "id": "M02_A4",
        "type": "answer-yes",
        "badge": "✅ ANSWER: DAMAGES RECOVERABLE",
        "code": "NCC Arts. 19, 20, 21",
        "title": "YES — Liable for Actual, Moral & Exemplary Damages",
        "summary": "Actionable under Art. 21 where defendant walked out days before a fully arranged wedding (Wassmer), used fraudulent promise to induce sexual surrender (Baksh), abused a right in bad faith (Metroheights; Banaria), or publicly humiliated a minor (Spouses Dorao v. Spouses David, 2023).",
        "exceptions": [
          "No bad faith = no liability (Spouses Cabasal v. BPI, 2020)."
        ],
        "cases": [
          "Wassmer v. Velez",
          "Baksh v. CA",
          "Metroheights (2018)",
          "Banaria (2020)",
          "Spouses Dorao v. Spouses David (2023)"
        ]
      },
      {
        "id": "M02_A5",
        "type": "answer-no",
        "badge": "⛔ ANSWER: NO DAMAGES",
        "code": "Hermosisima · Tanjanco · Guevarra v. Banach",
        "title": "NO Action for Damages (Consensual / Bad-Faith Claimant Barred)",
        "summary": "Mere breach of promise or consensual adult sex (Hermosisima; Tanjanco; Abanag) is not actionable. Under Guevarra v. Banach (Nov. 24, 2021), a fiancé who lied about his existing marriage & identity CANNOT invoke NCC 19–22 or unjust enrichment to recover damages or a PHP 500k gift!",
        "exceptions": [
          "Oral agreement in consideration of marriage unenforceable under NCC 1403(2)(c) (Cabague v. Auxilio)."
        ],
        "cases": [
          "Hermosisima v. CA",
          "Tanjanco v. CA",
          "Abanag v. Mabute (2011)",
          "Guevarra v. Banach (2021)"
        ]
      },
      {
        "id": "M02_A6",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: PREJUDICIAL Q RULES",
        "code": "NCC 36 · Camenforte · Pulido (2021)",
        "title": "Civil Judgment Bars Criminal Case If Determinative — NO Prejudicial Q Needed in Bigamy!",
        "summary": "Final civil judgment declaring signatures genuine bars criminal falsification even if criminal case was filed first (People v. Camenforte, 2021). In CRIMINAL BIGAMY (Pulido v. People, 2021 En Banc), a void ab initio marriage may be raised DIRECTLY as a defense—no prior Art. 40 civil decree or prejudicial-question suspension required!",
        "exceptions": [
          "If 1st marriage is merely VOIDABLE, criminal bigamy still proceeds even after Pulido."
        ],
        "cases": [
          "People v. Camenforte (2021)",
          "Pulido v. People (2021 En Banc)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M02_Q1",
        "to": "M02_Q2",
        "type": "rule",
        "label": "Foreign Element"
      },
      {
        "from": "M02_Q1",
        "to": "M02_Q3",
        "type": "rule",
        "label": "Human Relations / NCC 36"
      },
      {
        "from": "M02_Q2",
        "to": "M02_A1",
        "type": "rule",
        "label": "Penal / Safety in PH"
      },
      {
        "from": "M02_Q2",
        "to": "M02_A2",
        "type": "rule",
        "label": "Status / Succession / Tort"
      },
      {
        "from": "M02_Q2",
        "to": "M02_A3",
        "type": "yes",
        "label": "Property Situs / Form"
      },
      {
        "from": "M02_Q3",
        "to": "M02_Q4",
        "type": "rule",
        "label": "NCC 19–21 Claim"
      },
      {
        "from": "M02_Q3",
        "to": "M02_A6",
        "type": "exception",
        "label": "Civil vs. Criminal (NCC 36)"
      },
      {
        "from": "M02_Q4",
        "to": "M02_A4",
        "type": "yes",
        "label": "YES · Bad Faith + Clean Hands"
      },
      {
        "from": "M02_Q4",
        "to": "M02_A5",
        "type": "exception",
        "label": "NO · Consensual / Claimant Bad Faith"
      }
    ],
    "timeline": [
      {
        "year": 1963,
        "case": "Aznar v. Garcia",
        "node": "M02_A2",
        "doctrine": "Applied Renvoi: California domiciliary rule referred back to PH internal law on legitimes."
      },
      {
        "year": 1964,
        "case": "Wassmer v. Velez",
        "node": "M02_A4",
        "doctrine": "Walking out 2 days before a fully prepared wedding is contra bonus mores under NCC 21."
      },
      {
        "year": 1993,
        "case": "Baksh v. CA",
        "node": "M02_A4",
        "doctrine": "Fraudulent marriage promise inducing sexual surrender creates Art. 21 liability."
      },
      {
        "year": 2014,
        "case": "Del Socorro v. Van Wilsem",
        "node": "M02_A1",
        "doctrine": "Foreign father in PH is criminally liable under RA 9262 for non-support; processual presumption applied."
      },
      {
        "year": 2021,
        "case": "Vda. de Alcañeses v. Alcañeses",
        "node": "M02_A2",
        "doctrine": "Foreign airline crash indemnity governed by Kenyan tort law (most significant relationship), NOT PH succession law."
      },
      {
        "year": 2021,
        "case": "Pulido v. People (En Banc)",
        "node": "M02_A6",
        "doctrine": "Void ab initio marriage is a direct defense in criminal bigamy without prior Art. 40 decree."
      },
      {
        "year": 2021,
        "case": "Guevarra v. Banach",
        "node": "M02_A5",
        "doctrine": "Clean-hands prerequisite: lying fiancé cannot invoke NCC 19–22 or unjust enrichment to recover gifts/damages."
      },
      {
        "year": 2024,
        "case": "Westfall v. Locsin (En Banc)",
        "node": "M02_A1",
        "doctrine": "ADB officers enjoy functional immunity limited to official acts; dismissal affirmed because panel's remarks were official."
      }
    ]
  },
  {
    "id": "M03",
    "pillar": "Pillar I: Preliminary Title & Persons",
    "shortTitle": "Persons & Restrictions",
    "title": "M03 · Persons, Personality, Capacity & Domicile",
    "premise": "Does the person have civil personality, full capacity to act, or required domicile/citizenship?",
    "provisions": "NCC 37–51 · RA 6809 · RA 11596 · RA 9344 · FC 68–69",
    "color": "#818cf8",
    "nodes": [
      {
        "id": "M03_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "NCC Arts. 37–51",
        "title": "Is the issue about Existence of Personality (Birth/Death), Restrictions on Capacity, or Domicile/Citizenship?",
        "summary": "Juridical capacity is inherent from birth until death (NCC 37, 42). Capacity to act is presumed (Catalan v. Basa) but may be restricted (NCC 38–39).",
        "exceptions": [
          "A deceased person loses juridical capacity and cannot be named incorporator or impleaded in a civil suit (Dumlao; Gaffney; SEC v. AZ 17/31 Realty, 2022), though the estate continues personality for settlement (Limjoco)."
        ],
        "cases": [
          "Catalan v. Basa (2007)",
          "SEC v. AZ 17/31 Realty (2022)",
          "Limjoco v. Intestate Estate of Fragante"
        ]
      },
      {
        "id": "M03_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "NCC Arts. 40–43 · ROC 131",
        "title": "Does the personality question involve an Unborn Fetus (NCC 40–41) or Simultaneous Death (NCC 43 vs. ROC 131)?",
        "summary": "Conceived child is provisionally born for FAVORABLE purposes if born alive under Art. 41 (<7 mos intrauterine life must survive 24 hrs). Simultaneous death splits between succession (NCC 43) and non-succession calamities (ROC 131).",
        "exceptions": [
          "Actual eyewitness proof of order of death overrides ALL survivorship presumptions (Joaquin v. Navarro)."
        ],
        "cases": [
          "Geluz v. CA",
          "Quimiging v. Icao",
          "Continental Steel (2009)",
          "Joaquin v. Navarro"
        ]
      },
      {
        "id": "M03_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "NCC 38–39 · RA 6809 · RA 11596",
        "title": "Which restriction on capacity to act is raised: Minority, Insanity/Guardianship, or Gender?",
        "summary": "Majority age is 18 (RA 6809). Child marriage (<18) is void & criminal (RA 11596). Insanity requires strict proof. Gender does not restrict capacity (RA 7192, RA 9710).",
        "exceptions": [
          "Criminal minority requires competent proof—unauthenticated birth cert is insufficient (Atup v. People, 2021)."
        ],
        "cases": [
          "Mercado v. Espiritu",
          "Braganza v. Villa-Abrille",
          "People v. Paña (2020)",
          "Atup v. People (2021)",
          "Santos v. Republic (2024)"
        ]
      },
      {
        "id": "M03_Q4",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "NCC 50–51 · Const. IV/XII · RA 9225",
        "title": "Was there actual removal + intent to abandon old domicile, OR is the candidate a dual citizen by birth?",
        "summary": "Domicile of origin is never lost without (1) actual removal, (2) bona fide intent to abandon, and (3) intent to remain in the new place (Romualdez-Marcos; Poe-Llamanzares).",
        "exceptions": [
          "Foundlings are presumed natural-born Filipino citizens (Poe-Llamanzares; RA 11767)."
        ],
        "cases": [
          "Romualdez-Marcos v. COMELEC",
          "Poe-Llamanzares (2016)",
          "Gana-Carait v. COMELEC (2022)"
        ]
      },
      {
        "id": "M03_A1",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: PROVISIONAL PERSONALITY",
        "code": "NCC Arts. 40–41",
        "title": "NO Wrongful Death Tort, YES to Support & CBA Benefits",
        "summary": "Aborted unborn fetus acquires no personality to transmit wrongful death damages (Geluz v. CA), EXCEPT conceived child enjoys favorable rights like support/donations (Quimiging) and stillborn fetus qualifies as dependent for CBA bereavement benefits (Continental Steel v. Montaño, 2009).",
        "exceptions": [
          "<7 mos fetus dying within 24 hrs of complete delivery is NOT deemed born (NCC 41)."
        ],
        "cases": [
          "Geluz v. CA",
          "Quimiging v. Icao",
          "Continental Steel v. Montaño (2009)"
        ]
      },
      {
        "id": "M03_A2",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: NCC 43 vs. ROC 131",
        "code": "NCC Art. 43 · ROC Rule 131(jj)",
        "title": "Succession → Simultaneous Death (NCC 43); Non-Succession Calamity → Age/Sex Rules (ROC 131)",
        "summary": "When two persons called to succeed each other die in doubt, NCC 43 presumes simultaneous death (no transmission of rights). ROC Rule 131 Sec. 3(jj) survivorship presumptions apply ONLY to non-succession calamities with zero proof of actual order (Joaquin v. Navarro).",
        "exceptions": [
          "Estate continues personality for settlement (Limjoco), but dead person cannot be impleaded directly (Berot; Gaffney)."
        ],
        "cases": [
          "Joaquin v. Navarro",
          "Limjoco v. Intestate Estate of Fragante",
          "Gaffney v. Butler (2017)"
        ]
      },
      {
        "id": "M03_A3",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: MINORITY RULES",
        "code": "NCC 1327, 1390 · RA 11596",
        "title": "Contract Voidable (Unless Active Misrepresentation); Child Marriage (<18) Void & Criminal",
        "summary": "Minor's contract is voidable (restitution only to extent benefited: NCC 1399), UNLESS minor actively misrepresented legal age in the deed (estoppel: Mercado v. Espiritu; Suan Chiao—NOT mere silence: Bambalan; Braganza). Marriage <18 is void & criminal (RA 11596). Criminal minority needs authenticated proof (Atup, 2021).",
        "exceptions": [
          "Contracts where BOTH parties are incapacitated are unenforceable (NCC 1403(3))."
        ],
        "cases": [
          "Mercado v. Espiritu",
          "Bambalan v. Maramba",
          "Braganza v. Villa-Abrille",
          "Atup v. People (2021)"
        ]
      },
      {
        "id": "M03_A4",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: INSANITY / GUARDIANSHIP / GENDER",
        "code": "Paña (2020) · Santos (2024) · Capin-Cadiz",
        "title": "Strict 3-Way Insanity Test; UK Aunt Guardianship Allowed; Pregnancy Dismissal Void",
        "summary": "Criminal insanity requires the 3-way test (present at offense, primary cause, complete inability to appreciate nature/wrongfulness: People v. Paña, 2020 En Banc); lucid-interval contracts are valid (NCC 1328; Dumaguin). In Santos v. Republic (G.R. No. 268643, June 2024), UK-based Filipino aunt was appointed minor's guardian (distinguishing Vancil). Firing an unwed pregnant employee violates Magna Carta of Women (Capin-Cadiz, 2016).",
        "exceptions": [
          "Advanced Parkinson's/hernia depriving mental faculties voids donation (Heirs of Favis, 2014)."
        ],
        "cases": [
          "People v. Paña (2020 En Banc)",
          "Santos v. Republic (2024)",
          "Capin-Cadiz v. Brent Hospital (2016)",
          "Heirs of Favis (2014)"
        ]
      },
      {
        "id": "M03_A5",
        "type": "answer-yes",
        "badge": "✅ ANSWER: DOMICILE & DUAL CITIZEN",
        "code": "NCC 50–51 · Gana-Carait (2022)",
        "title": "Domicile Retained Until 3-Part Change; Dual Citizens by Birth Exempt from RA 9225 Renunciation",
        "summary": "Marriage/temporary absence does not erase domicile of origin (Romualdez-Marcos); physical return + animus manendi re-establishes domicile (Poe-Llamanzares). Dual citizens BY BIRTH need NOT execute RA 9225 oath/renunciation to run for office (Gana-Carait v. COMELEC, 2022)—unlike naturalized/reacquired citizens or refugees seeking naturalization (Hussin, 2021).",
        "exceptions": [
          "In election law, 'residence' is synonymous with 'domicile'."
        ],
        "cases": [
          "Romualdez-Marcos v. COMELEC",
          "Poe-Llamanzares (2016)",
          "Hussin v. Republic (2021)",
          "Gana-Carait v. COMELEC (2022)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M03_Q1",
        "to": "M03_Q2",
        "type": "rule",
        "label": "Birth / Death"
      },
      {
        "from": "M03_Q1",
        "to": "M03_Q3",
        "type": "exception",
        "label": "Capacity Restrictions"
      },
      {
        "from": "M03_Q1",
        "to": "M03_Q4",
        "type": "rule",
        "label": "Domicile / Citizenship"
      },
      {
        "from": "M03_Q2",
        "to": "M03_A1",
        "type": "rule",
        "label": "Unborn Fetus"
      },
      {
        "from": "M03_Q2",
        "to": "M03_A2",
        "type": "rule",
        "label": "Simultaneous Death"
      },
      {
        "from": "M03_Q3",
        "to": "M03_A3",
        "type": "exception",
        "label": "Minority (<18)"
      },
      {
        "from": "M03_Q3",
        "to": "M03_A4",
        "type": "rule",
        "label": "Insanity / Guard / Gender"
      },
      {
        "from": "M03_Q4",
        "to": "M03_A5",
        "type": "yes",
        "label": "Apply Domicile / RA 9225"
      }
    ],
    "timeline": [
      {
        "year": 1961,
        "case": "Geluz v. CA",
        "node": "M03_A1",
        "doctrine": "Aborted unborn fetus never acquired civil personality under NCC 40–41."
      },
      {
        "year": 2009,
        "case": "Continental Steel v. Montaño",
        "node": "M03_A1",
        "doctrine": "Stillborn unborn child qualifies as 'dependent' for CBA bereavement benefits."
      },
      {
        "year": 2016,
        "case": "Capin-Cadiz v. Brent Hospital",
        "node": "M03_A4",
        "doctrine": "Suspending unwed pregnant employee until marriage violates Magna Carta of Women."
      },
      {
        "year": 2020,
        "case": "People v. Paña (En Banc)",
        "node": "M03_A4",
        "doctrine": "3-way insanity test: present at offense, primary cause, complete inability to appreciate wrongfulness."
      },
      {
        "year": 2022,
        "case": "Gana-Carait v. COMELEC",
        "node": "M03_A5",
        "doctrine": "Dual citizens by birth are NOT required to execute sworn renunciation under RA 9225."
      },
      {
        "year": 2024,
        "case": "Santos v. Republic",
        "node": "M03_A4",
        "doctrine": "Distinguished Vancil v. Belmes and granted minor's guardianship to UK-based Filipino aunt under A.M. 03-02-05-SC."
      }
    ]
  },
  {
    "id": "M04",
    "pillar": "Pillar II: Marriage & Breakdown",
    "shortTitle": "Marriage Requisites",
    "title": "M04 · Marriage Requisites & Solemnization",
    "premise": "Is the marriage valid under the essential and formal requisites of the Family Code?",
    "provisions": "FC 1–34 · RA 11596 · RA 11909",
    "color": "#34d399",
    "nodes": [
      {
        "id": "M04_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC Arts. 2, 4, 5, 26(1)",
        "title": "Is this marriage valid? First: Are BOTH Essential Requisites (Legal Capacity + Free Consent) present?",
        "summary": "Legal capacity = male & female (Silverio; Falcis), ≥18 yrs (RA 11596), no Art. 37/38/prior-marriage impediment. Consent = freely given before solemnizing officer.",
        "exceptions": [
          "Celebrated abroad? Lex loci celebrationis (FC 26(1)) validates it UNLESS it violates FC 35(1),(4),(5),(6), 36, 37, or 38 (prove foreign law: Yao Kee).",
          "Marriage in jest / for immigration where both knowingly consented before officer is VALID (Republic v. Albios, 2013)."
        ],
        "cases": [
          "Silverio v. Republic (2007)",
          "Republic v. Albios (2013)",
          "Falcis v. Civil Registrar (2019 En Banc)",
          "Yao Kee v. Sy-Gonzales"
        ]
      },
      {
        "id": "M04_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 3(1), 7, 35(2)",
        "title": "Did the Solemnizing Officer have legal authority (OR did ≥1 party believe in GOOD FAITH on a question of fact)?",
        "summary": "Authorized: incumbent judges (within jurisdiction), registered priests/ministers (≥1 party same sect), ship captains/airplane chiefs (articulo mortis), military commanders, consuls abroad, mayors (LGC 444).",
        "exceptions": [
          "Good Faith Exception (FC 35(2); Legarda Vol. 1 p. 48): Covers mistake of FACT only (expired license/retired judge), NOT ignorance of law (believing a Senator can solemnize).",
          "Judge outside territorial jurisdiction = irregularity only (Navarro v. Domagtoy; Beso v. Daguman; Aranes v. Occiano)."
        ],
        "cases": [
          "Navarro v. Domagtoy",
          "Beso v. Daguman",
          "Aranes v. Occiano",
          "Villar v. Paraiso"
        ]
      },
      {
        "id": "M04_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 3(2), 9–21, 27–34, 35(3)",
        "title": "Was there a VALID Marriage License (valid 120 days) OR a genuine FC 27–34 Exemption?",
        "summary": "Exemptions: Articulo mortis (27, 31, 32), remote residence (28), Muslims/ethnic communities (33), and 5-YEAR IMPEDIMENT-FREE COHABITATION (Art. 34).",
        "exceptions": [
          "Art. 34 Strict Rule: Must be 5 continuous years WITHOUT ANY legal impediment during the entire 5 years (Niñal v. Bayadog; Republic v. Dayot). Falsified affidavit = total absence of license!",
          "Wrong LCR / no counseling / no parental advice (21–25) = irregularity only (FC 4(3); Alcantara)."
        ],
        "cases": [
          "Niñal v. Bayadog (2000)",
          "Republic v. Dayot (2008)",
          "Alcantara v. Alcantara (2007)",
          "Abbas v. Abbas (2013)",
          "Cariaga v. Republic (2021)"
        ]
      },
      {
        "id": "M04_Q4",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 3(3), 6, 8, 22",
        "title": "Was an actual Marriage Ceremony performed before the officer & ≥2 witnesses of legal age?",
        "summary": "Personal appearance + personal declaration taking each other as husband & wife + ≥2 witnesses of legal age.",
        "exceptions": [
          "An authorized priest who conducts a 'blessing' ceremony knowing parties have NO license commits RPC Art. 352 even without a marriage certificate (Ronulo v. People, 2014)."
        ],
        "cases": [
          "Martinez v. Tan",
          "Morigo v. People (2004)",
          "Ronulo v. People (2014)",
          "Madridejo v. De Leon"
        ]
      },
      {
        "id": "M04_A1",
        "type": "answer-no",
        "badge": "⛔ ANSWER: VOID (ESSENTIAL)",
        "code": "FC Arts. 4(1), 35(1)/(4)/(5), 37, 38",
        "title": "NO — VOID AB INITIO (Absence of Essential Requisite)",
        "summary": "Below 18 (RA 11596), same-sex, bigamous, incestuous (FC 37), public policy (FC 38), or mistake of identity (FC 35(5)) renders the marriage void from the beginning.",
        "exceptions": [
          "Foreign marriage violating FC 35(1),(4),(5),(6), 36, 37, or 38 is STILL VOID in PH even if valid abroad (FC 26(1))."
        ],
        "cases": [
          "Silverio v. Republic",
          "Falcis v. Civil Registrar (2019)"
        ]
      },
      {
        "id": "M04_A2",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: VOIDABLE (DEFECT)",
        "code": "FC Arts. 4(2), 45–47",
        "title": "VALID UNTIL ANNULLED — Voidable Marriage (Defect in Essential Requisite)",
        "summary": "18–21 without parental consent, unsound mind, FC 46 fraud, force/intimidation/undue influence, incurable impotence, or serious & incurable STD makes the marriage VOIDABLE (see Module M06).",
        "exceptions": [
          "Contrast: 21–25 without parental advice (FC 15) is a mere formal irregularity—marriage is VALID!"
        ],
        "cases": [
          "Niñal v. Bayadog",
          "Anaya v. Palaroan"
        ]
      },
      {
        "id": "M04_A3",
        "type": "answer-no",
        "badge": "⛔ ANSWER: VOID (NO AUTHORITY)",
        "code": "FC Art. 35(2)",
        "title": "NO — VOID AB INITIO (Unauthorized Officer & No Good Faith)",
        "summary": "Marriage solemnized by an unauthorized person where NEITHER party believed in good faith (mistake of fact) that the officer had authority is void ab initio under FC 35(2).",
        "exceptions": [
          "If at least ONE party acted in good faith on a question of fact, marriage is VALID."
        ],
        "cases": [
          "Villar v. Paraiso",
          "Aranes v. Occiano"
        ]
      },
      {
        "id": "M04_A4",
        "type": "answer-no",
        "badge": "⛔ ANSWER: VOID (NO LICENSE)",
        "code": "FC Art. 35(3) · Dayot · Abbas · Ronulo",
        "title": "NO — VOID AB INITIO (No Valid License / Falsified Art. 34 Affidavit)",
        "summary": "Absence of a valid marriage license (or falsified Art. 34 affidavit) voids the marriage ab initio. LCR certification of 'no record despite diligent search' proves absence (Abbas; Kho; Cariaga, 2021). Authorized priest solemnizing without license violates RPC Art. 352 (Ronulo v. People, 2014).",
        "exceptions": [
          "Genuine FC 27–34 exemption or mere irregularity in obtaining a real license (Alcantara) keeps marriage valid."
        ],
        "cases": [
          "Niñal v. Bayadog (2000)",
          "Republic v. Dayot (2008)",
          "Abbas v. Abbas (2013)",
          "Ronulo v. People (2014)",
          "Cariaga v. Republic (2021)"
        ]
      },
      {
        "id": "M04_A5",
        "type": "answer-no",
        "badge": "⛔ ANSWER: VOID (NO CEREMONY)",
        "code": "FC Arts. 3(3), 4(1), 6 · Morigo",
        "title": "NO — VOID AB INITIO (Total Absence of Ceremony)",
        "summary": "Merely signing a marriage contract in private with no solemnizing officer and no ceremony is void ab initio (Morigo v. People, 2004).",
        "exceptions": [
          "Compare Martinez v. Tan: signing before Justice of the Peace acknowledging each other as H&W constituted a valid ceremony."
        ],
        "cases": [
          "Morigo v. People (2004)",
          "Martinez v. Tan"
        ]
      },
      {
        "id": "M04_A6",
        "type": "answer-yes",
        "badge": "✅ ANSWER: VALID MARRIAGE",
        "code": "FC Arts. 1–4(3), 8, 22",
        "title": "YES — VALID MARRIAGE (Formal Irregularities Do Not Invalidate)",
        "summary": "All essential and formal requisites are met. Wrong venue (FC 8), lack of parental advice (FC 15) or counseling (FC 16), or unrecorded marriage certificate (FC 22–23; Madridejo) are mere irregularities—marriage stays VALID (FC 4(3)).",
        "exceptions": [
          "Responsible parties/officers remain civilly, criminally, and administratively liable."
        ],
        "cases": [
          "Alcantara v. Alcantara (2007)",
          "Madridejo v. De Leon",
          "People v. Borromeo"
        ]
      }
    ],
    "edges": [
      {
        "from": "M04_Q1",
        "to": "M04_A1",
        "type": "exception",
        "label": "NO · Essential Absent"
      },
      {
        "from": "M04_Q1",
        "to": "M04_A2",
        "type": "rule",
        "label": "Defective Essential"
      },
      {
        "from": "M04_Q1",
        "to": "M04_Q2",
        "type": "yes",
        "label": "YES · Essential OK"
      },
      {
        "from": "M04_Q2",
        "to": "M04_A3",
        "type": "exception",
        "label": "NO · No Authority/GF"
      },
      {
        "from": "M04_Q2",
        "to": "M04_Q3",
        "type": "yes",
        "label": "YES · Authorized / GF"
      },
      {
        "from": "M04_Q3",
        "to": "M04_A4",
        "type": "exception",
        "label": "NO · No License / False Art. 34"
      },
      {
        "from": "M04_Q3",
        "to": "M04_Q4",
        "type": "yes",
        "label": "YES · Licensed / Exempt"
      },
      {
        "from": "M04_Q4",
        "to": "M04_A5",
        "type": "exception",
        "label": "NO · Signed Only (Morigo)"
      },
      {
        "from": "M04_Q4",
        "to": "M04_A6",
        "type": "yes",
        "label": "YES · Ceremony Held"
      }
    ],
    "timeline": [
      {
        "year": 1988,
        "case": "Yao Kee v. Sy-Gonzales",
        "node": "M04_Q1",
        "doctrine": "Foreign customary marriage must be proved with foreign law; else processual presumption applies."
      },
      {
        "year": 2000,
        "case": "Niñal v. Bayadog",
        "node": "M04_A4",
        "doctrine": "Art. 34 5-year cohabitation must be strictly impediment-free for the ENTIRE 5 years."
      },
      {
        "year": 2004,
        "case": "Morigo v. People",
        "node": "M04_A5",
        "doctrine": "Signing a marriage contract without a solemnizing officer and ceremony is void ab initio."
      },
      {
        "year": 2008,
        "case": "Republic v. Dayot",
        "node": "M04_A4",
        "doctrine": "Falsified Art. 34 affidavit is total absence of license, not mere irregularity."
      },
      {
        "year": 2013,
        "case": "Abbas v. Abbas",
        "node": "M04_A4",
        "doctrine": "LCR cert of 'no record despite diligent search' suffices to prove absence of license."
      },
      {
        "year": 2014,
        "case": "Ronulo v. People",
        "node": "M04_A4",
        "doctrine": "Authorized priest performing a 'blessing' knowing parties lack a license commits RPC Art. 352."
      },
      {
        "year": 2019,
        "case": "Falcis v. Civil Registrar (En Banc)",
        "node": "M04_A1",
        "doctrine": "Dismissed same-sex marriage petition on standing/hierarchy, leaving statutory reform to Congress."
      },
      {
        "year": 2021,
        "case": "Cariaga v. Republic",
        "node": "M04_A4",
        "doctrine": "Reiterated evidentiary weight of LCR non-existence certification under FC 35(3)."
      }
    ]
  },
  {
    "id": "M05",
    "pillar": "Pillar II: Marriage & Breakdown",
    "shortTitle": "Void Marriages",
    "title": "M05 · Void Ab Initio Marriages",
    "premise": "Is the marriage void ab initio, and what are its civil, criminal, and property effects?",
    "provisions": "FC 35–44, 48–54 · AM 02-11-10-SC",
    "color": "#f43f5e",
    "nodes": [
      {
        "id": "M05_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC Arts. 35–44, 48–54",
        "title": "On what ground is the marriage attacked as VOID AB INITIO?",
        "summary": "Action/defense for declaration of nullity is IMPRESCRIPTIBLE (FC 39). Under AM 02-11-10-SC Sec. 2, only a SPOUSE may file a direct petition (for FC marriages), though heirs may collaterally attack validity in estate settlement after death (Niñal; Ablaza; Figarido, 2024).",
        "exceptions": [
          "No collusion, no confession of judgment, prosecutor & OSG must participate, no Motion to Dismiss except lack of jurisdiction (FC 48; Aurelio).",
          "Res judicata bars a 2nd nullity suit on another existing ground (Mallion v. Alcantara)."
        ],
        "cases": [
          "Niñal v. Bayadog",
          "Ablaza v. Republic (2010)",
          "Mallion v. Alcantara (2006)",
          "Figarido v. Figarido (2024)"
        ]
      },
      {
        "id": "M05_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Art. 36 · Tan-Andal (2021)",
        "title": "For Art. 36: Is there clear & convincing proof of Gravity, Juridical Antecedence & Legal Incurability?",
        "summary": "Tan-Andal (2021 En Banc) overturned Molina: Art. 36 is a LEGAL concept (durable personality structure), NOT a medical illness. Lay or collateral-source testimony suffices; no personal psychiatric exam of respondent required (Cabutaje, Jan 2025; Green, Feb 2025; Chan Tee Ten, Aug 2025).",
        "exceptions": [
          "Mere refusal, neglect, or marital friction fails gravity (Dedicatoria; Clavecilla; Boado, 2024)."
        ],
        "cases": [
          "Tan-Andal v. Andal (2021 En Banc)",
          "Cabutaje v. Republic (2025)",
          "Green v. Green (2025)",
          "Chan Tee Ten (2025)"
        ]
      },
      {
        "id": "M05_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 40–44 · Pulido (2021)",
        "title": "For Prior Marriage: Are we deciding Criminal Bigamy (Pulido), Art. 41 Presumptive Death, or Art. 40 Civil Remarriage?",
        "summary": "Sharp split after Pulido v. People (2021 En Banc): Art. 40 prior judicial decree is required ONLY for civil remarriage—NOT as a prerequisite to defend against criminal bigamy!",
        "exceptions": [
          "Art. 41 requires 4 yrs (2 yrs danger) + diligent search ('well-founded belief': Nolasco; Quiñonez; Fenol) + summary decree BEFORE 2nd marriage (NOT for pension claims: Matias, 2018)."
        ],
        "cases": [
          "Pulido v. People (2021 En Banc)",
          "Santos v. Santos (2014)",
          "Matias v. Republic (2018)",
          "Macalinao (2024)"
        ]
      },
      {
        "id": "M05_Q4",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 35, 37, 38, 53",
        "title": "For FC 35 / 37 / 38 / 53: Were the parties legally CAPACITATED to marry each other (no impediment)?",
        "summary": "Separates non-impediment void marriages (FC 35(2),(3),(5),(6), Art. 53) from impediment void marriages (FC 35(1) <18, 35(4) bigamy, 37 incest, 38 public policy, 44 dual bad faith).",
        "exceptions": [
          "This exact distinction controls whether property goes to FC 147 (equal co-ownership) or FC 148 (strict proven contribution)!"
        ],
        "cases": [
          "Valdes v. QC-RTC (1996)",
          "Diño v. Diño (2011)",
          "Paterno v. Paterno (2020)"
        ]
      },
      {
        "id": "M05_A1",
        "type": "answer-yes",
        "badge": "✅ ANSWER: VOID (ART. 36) → FC 54 & 147",
        "code": "FC 36, 54, 147 · Tan-Andal · Chan Tee Ten",
        "title": "VOID AB INITIO (Art. 36) — Children Legitimate (FC 54) & Property Under FC 147!",
        "summary": "Decree issues immediately without awaiting Art. 50–51 liquidation (Diño v. Diño). Children conceived/born before final judgment remain LEGITIMATE (FC 54)—including LEGITIMATED children (Republic v. Tangarorang, Feb. 5, 2025)! Property governed by FC 147 co-ownership, NEVER ACP/CPG (Valdes; Chan Tee Ten, Aug 2025).",
        "exceptions": [
          "Do NOT apply Art. 51 presumptive legitimes or Art. 53 recording to Art. 36 decrees (Diño; Paterno)."
        ],
        "cases": [
          "Tan-Andal v. Andal (2021)",
          "Diño v. Diño (2011)",
          "Republic v. Tangarorang (2025)",
          "Chan Tee Ten v. Tee Ten (2025)"
        ]
      },
      {
        "id": "M05_A2",
        "type": "answer-no",
        "badge": "⛔ ANSWER: PETITION DENIED",
        "code": "FC Art. 36 · Clear & Convincing",
        "title": "MARRIAGE STANDS — Fails Tan-Andal Clear & Convincing Standard",
        "summary": "Where petitioner shows only difficulty, refusal, isolated infidelity, or post-marital conflict without durable antecedent personality structure, Art. 36 nullity is DENIED.",
        "exceptions": [
          "Res judicata bars refiling nullity on another ground later (Mallion v. Alcantara)."
        ],
        "cases": [
          "Tan-Andal v. Andal (2021)",
          "Boado v. Boado (2024)",
          "Clavecilla v. Clavecilla (2023)"
        ]
      },
      {
        "id": "M05_A3",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: ART. 40/41–44 & PULIDO",
        "code": "FC 40–44, 50 · Pulido (2021 En Banc)",
        "title": "Art. 40 Civilly Void (FC 50 Liq.); Art. 41 Valid Until Affidavit of Reappearance; Pulido Acquits Bigamy If 1st Void!",
        "summary": "(1) Art. 40 remarriage w/o decree = civilly VOID, children illegitimate, liquidated under FC 50 & 43(2) (Valdes/Diño), BUT in criminal bigamy a void ab initio 1st/2nd marriage is a COMPLETE DEFENSE even w/o prior decree (Pulido, 2021 En Banc)! (2) Art. 41 2nd marriage = valid until Affidavit of Reappearance recorded (unless PREVIOUS 1st marriage was nullified: FC 42); fraudulent decree → Rule 47 Annulment (Santos v. Santos, 2014). (3) Art. 44 (BOTH bad faith) = VOID AB INITIO → FC 148!",
        "exceptions": [
          "Art. 40 civil rule: Cariño applied FC 148 where death occurred without a nullity suit (Legarda Vol. 2 p. 176)."
        ],
        "cases": [
          "Pulido v. People (2021 En Banc)",
          "Santos v. Santos (2014)",
          "SSS v. Vda. de Bailon",
          "Macalinao (2024)"
        ]
      },
      {
        "id": "M05_A4",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: VOID → FC 147",
        "code": "FC 35(2),(3),(5),(6), 53, 54, 147",
        "title": "VOID AB INITIO (No Impediment) → Property Under FC 147 (Art. 53 Children = Legitimate)",
        "summary": "Marriages void for unauthorized officer (35(2)), no license (35(3)), mistake of identity (35(5)), or Art. 53 non-recording (35(6)) route to FC 147 equal co-ownership. Children are illegitimate EXCEPT Art. 53 children who remain LEGITIMATE under FC 54!",
        "exceptions": [
          "Art. 53 applies ONLY where prior marriage was annulled under Art. 45 or void under Art. 40 (Legarda Vol. 1 p. 112)."
        ],
        "cases": [
          "Valdes v. QC-RTC",
          "Diño v. Diño (2011)",
          "David v. Calilung (2021)"
        ]
      },
      {
        "id": "M05_A5",
        "type": "answer-no",
        "badge": "⛔ ANSWER: VOID → FC 148",
        "code": "FC 35(1),(4), 37, 38, 44, 148",
        "title": "VOID AB INITIO (Impediment) → Illegitimate Children & Property Under FC 148",
        "summary": "Child (<18), bigamous/polygamous (35(4)), incestuous (37), public policy (38), and dual bad-faith (44) marriages are void ab initio; children are illegitimate; property governed strictly by FC 148 (actual proven contribution only; both-bad-faith forfeiture applies).",
        "exceptions": [
          "If married to another, party's FC 148 share accrues to the valid marriage's ACP/CPG."
        ],
        "cases": [
          "Agapay v. Palang",
          "Cariño v. Cariño (2001)",
          "Malaki v. People (2021)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M05_Q1",
        "to": "M05_Q2",
        "type": "rule",
        "label": "Art. 36 Psych Incapacity"
      },
      {
        "from": "M05_Q1",
        "to": "M05_Q3",
        "type": "exception",
        "label": "Prior Marriage (40–44)"
      },
      {
        "from": "M05_Q1",
        "to": "M05_Q4",
        "type": "rule",
        "label": "FC 35 / 37 / 38 / 53"
      },
      {
        "from": "M05_Q2",
        "to": "M05_A1",
        "type": "yes",
        "label": "YES · Tan-Andal Met"
      },
      {
        "from": "M05_Q2",
        "to": "M05_A2",
        "type": "exception",
        "label": "NO · Insufficient Proof"
      },
      {
        "from": "M05_Q3",
        "to": "M05_A3",
        "type": "rule",
        "label": "Apply 40 / 41–44 / Pulido"
      },
      {
        "from": "M05_Q4",
        "to": "M05_A4",
        "type": "yes",
        "label": "YES · Capacitated (35(2),(3),(5),(6))"
      },
      {
        "from": "M05_Q4",
        "to": "M05_A5",
        "type": "exception",
        "label": "NO · Impediment (35(1),(4), 37, 38, 44)"
      }
    ],
    "timeline": [
      {
        "year": 1995,
        "case": "Santos v. CA",
        "node": "M05_Q2",
        "doctrine": "Defined 3 pillars of Art. 36: gravity, juridical antecedence, and incurability."
      },
      {
        "year": 1996,
        "case": "Valdes v. QC-RTC",
        "node": "M05_A1",
        "doctrine": "Void marriages (like Art. 36) are governed by FC 147/148, NEVER ACP/CPG."
      },
      {
        "year": 2011,
        "case": "Diño v. Diño",
        "node": "M05_A1",
        "doctrine": "Art. 36 decree issues without awaiting Art. 50–51 liquidation/presumptive legitimes (only Art. 40/45)."
      },
      {
        "year": 2014,
        "case": "Santos v. Santos",
        "node": "M05_A3",
        "doctrine": "Fraudulent Art. 41 decree is assailed via Rule 47 Annulment of Judgment, not Affidavit of Reappearance."
      },
      {
        "year": 2021,
        "case": "Tan-Andal v. Andal (En Banc)",
        "node": "M05_A1",
        "doctrine": "Overturned Molina: Art. 36 is a legal concept proved by clear & convincing lay/expert evidence."
      },
      {
        "year": 2021,
        "case": "Pulido v. People (En Banc)",
        "node": "M05_A3",
        "doctrine": "Void ab initio prior marriage is a complete defense in criminal bigamy even without prior Art. 40 decree."
      },
      {
        "year": 2025,
        "case": "Cabutaje / Green / Chan Tee Ten (2025)",
        "node": "M05_A1",
        "doctrine": "Applied Tan-Andal using collateral evidence without personal exam of respondent; liquidated under FC 147."
      }
    ]
  },
  {
    "id": "M06",
    "pillar": "Pillar II: Marriage & Breakdown",
    "shortTitle": "Voidable Marriages",
    "title": "M06 · Voidable Marriages (Annulment)",
    "premise": "Can this voidable marriage be annulled, and what happens to property & remarriage?",
    "provisions": "FC 4, 45–54 · NCC 371 · AM 02-11-10-SC",
    "color": "#fb923c",
    "nodes": [
      {
        "id": "M06_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC Arts. 4(2), 45, 46",
        "title": "Does one of the 6 EXCLUSIVE FC 45 grounds exist AT THE TIME OF MARRIAGE?",
        "summary": "(1) 18–21 no parental consent; (2) Unsound mind; (3) FC 46 Fraud (exclusive 4-item list); (4) Force/intimidation/undue influence; (5) Incurable physical impotence; (6) Serious & incurable STD.",
        "exceptions": [
          "FC 46 Fraud is EXCLUSIVE: conviction of crime w/ moral turpitude, concealed pregnancy by another (NOT obvious 7 mos: Buccat; YES 4 mos: Aquino v. Delizo), concealed STD (even curable!), or concealed drug addiction/alcoholism/homosexuality (Almelor).",
          "Non-disclosure of husband's pre-marital affair (Anaya v. Palaroan) or wealth/chastity is NOT fraud!"
        ],
        "cases": [
          "Anaya v. Palaroan",
          "Buccat v. Buccat",
          "Aquino v. Delizo",
          "Almelor v. RTC (2008)",
          "Republic v. Villacorta (2021)"
        ]
      },
      {
        "id": "M06_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Art. 47 · NCC 1149",
        "title": "Is the petition filed by the PROPER PARTY, WITHIN TIME, and NOT RATIFIED by free cohabitation?",
        "summary": "Grounds (1)–(4): 5 yrs (parent before 21; party w/in 5 yrs after 21; discovery of fraud; cessation of force; anytime before death for insanity—or 5 yrs under NCC 1149 for insane spouse regaining sanity), BARRED by free cohabitation. Grounds (5)–(6): 5 yrs from marriage, NOT ratifiable by cohabitation!",
        "exceptions": [
          "Impotence = incurable inability to copulate, NOT sterility or mere refusal (Sarao; Jimenez v. Cañizares; Alcazar, 2009)."
        ],
        "cases": [
          "Katipunan v. Tenorio",
          "Villanueva v. CA (2006)",
          "Jimenez v. Cañizares",
          "Alcazar v. Alcazar (2009)"
        ]
      },
      {
        "id": "M06_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 50–53, 35(6)",
        "title": "After Annulment Decree: Were Judgment, ACP/CPG Partition & Presumptive Legitimes RECORDED (FC 52)?",
        "summary": "Annulment dissolves a REAL ACP/CPG under FC 50/102/129 with bad-faith forfeiture of net profits (FC 43(2)), and mandates recording in LCR & Registry of Property before remarrying.",
        "exceptions": [
          "NCC 371 Surnames: Guilty wife SHALL resume maiden name; innocent wife MAY resume maiden name or keep husband's UNLESS court orders otherwise or either remarries (Remo v. DFA)."
        ],
        "cases": [
          "Valdes v. QC-RTC",
          "Chan-Tan v. Chan (2010)",
          "Remo v. DFA (2010)"
        ]
      },
      {
        "id": "M06_A1",
        "type": "answer-no",
        "badge": "⛔ ANSWER: NO GROUND",
        "code": "FC Art. 46 (last par.)",
        "title": "NO — Marriage Remains Valid (Outside Exclusive FC 45–46 List)",
        "summary": "Character/wealth/chastity lies (Anaya), visible 7-month pregnancy (Buccat), post-marital STD (Hernandez), or mere sterility (Alcazar) cannot annul a marriage.",
        "exceptions": [
          "Check if conduct instead satisfies Art. 36 (M05) or Legal Separation (M08)."
        ],
        "cases": [
          "Buccat v. Buccat",
          "Anaya v. Palaroan",
          "Alcazar v. Alcazar (2009)"
        ]
      },
      {
        "id": "M06_A2",
        "type": "answer-no",
        "badge": "⛔ ANSWER: BARRED / RATIFIED",
        "code": "FC Art. 47",
        "title": "NO — Action Prescribed or Marriage Convalidated by Free Cohabitation",
        "summary": "Once ratified by voluntary cohabitation (grounds 1–4) or once the FC 47 prescriptive period expires, the marriage is permanently validated. Cannot be collaterally attacked or filed after death.",
        "exceptions": [
          "Grounds (5) impotence and (6) incurable STD are barred ONLY by 5-yr prescription from marriage, never by cohabitation."
        ],
        "cases": [
          "Niñal v. Bayadog",
          "Villanueva v. CA (2006)"
        ]
      },
      {
        "id": "M06_A3",
        "type": "answer-yes",
        "badge": "✅ ANSWER: CLEAN ANNULMENT",
        "code": "FC Arts. 50–54 · 43(2) · NCC 371",
        "title": "YES — Annulled, Valid ACP/CPG Liquidated & Parties Free to Remarry",
        "summary": "ACP/CPG liquidated under FC 102/129; bad-faith spouse forfeits net profits (FC 43(2)); children conceived/born before decree stay LEGITIMATE (FC 54); FC 52 recording complied → subsequent marriage VALID.",
        "exceptions": [
          "Guilty wife must resume maiden name (NCC 371)."
        ],
        "cases": [
          "Chan-Tan v. Chan (2010)",
          "Remo v. DFA (2010)"
        ]
      },
      {
        "id": "M06_A4",
        "type": "answer-no",
        "badge": "⛔ ANSWER: ART. 53 TRAP!",
        "code": "FC Arts. 52, 53, 35(6), 54",
        "title": "SUBSEQUENT MARRIAGE VOID AB INITIO (FC 35(6)) — Failure to Record Under FC 52–53!",
        "summary": "Remarrying without recording the annulment decree, property partition, and delivery of presumptive legitimes voids the subsequent marriage under FC 35(6) & 53! Children of that void Art. 53 marriage remain LEGITIMATE (FC 54) and its property falls under FC 147.",
        "exceptions": [
          "Applies ONLY to prior marriages annulled under Art. 45 or void under Art. 40 (Legarda Vol. 1 p. 112)."
        ],
        "cases": [
          "Valdes v. QC-RTC",
          "Diño v. Diño (2011)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M06_Q1",
        "to": "M06_A1",
        "type": "exception",
        "label": "NO · Not Listed"
      },
      {
        "from": "M06_Q1",
        "to": "M06_Q2",
        "type": "yes",
        "label": "YES · Ground Exists"
      },
      {
        "from": "M06_Q2",
        "to": "M06_A2",
        "type": "exception",
        "label": "NO · Prescribed / Ratified"
      },
      {
        "from": "M06_Q2",
        "to": "M06_Q3",
        "type": "yes",
        "label": "YES · Annulment Granted"
      },
      {
        "from": "M06_Q3",
        "to": "M06_A3",
        "type": "yes",
        "label": "YES · FC 52 Recorded"
      },
      {
        "from": "M06_Q3",
        "to": "M06_A4",
        "type": "exception",
        "label": "NO · Remarried Unrecorded"
      }
    ],
    "timeline": [
      {
        "year": 1941,
        "case": "Buccat v. Buccat",
        "node": "M06_A1",
        "doctrine": "No fraud where wife was visibly 7 months pregnant at wedding."
      },
      {
        "year": 1960,
        "case": "Aquino v. Delizo",
        "node": "M06_Q1",
        "doctrine": "Concealment of 4-month pregnancy by another man is fraud under FC 46(2)."
      },
      {
        "year": 1970,
        "case": "Anaya v. Palaroan",
        "node": "M06_A1",
        "doctrine": "FC 46 fraud is exclusive; non-disclosure of pre-marital affair is NOT fraud."
      },
      {
        "year": 2008,
        "case": "Almelor v. RTC",
        "node": "M06_Q1",
        "doctrine": "Concealment of homosexuality (not homosexuality itself) vitiates consent."
      },
      {
        "year": 2009,
        "case": "Alcazar v. Alcazar",
        "node": "M06_A1",
        "doctrine": "Impotence (inability to copulate) is distinct from sterility or refusal."
      },
      {
        "year": 2010,
        "case": "Remo v. DFA",
        "node": "M06_A3",
        "doctrine": "Passport maiden-name reversion allowed only upon death, annulment, nullity, or recognized divorce."
      },
      {
        "year": 2021,
        "case": "Republic v. Villacorta",
        "node": "M06_Q1",
        "doctrine": "Strict proof required that concealed pregnancy by another existed at celebration."
      }
    ]
  },
  {
    "id": "M07",
    "pillar": "Pillar II: Marriage & Breakdown",
    "shortTitle": "Foreign & Muslim Divorce",
    "title": "M07 · Foreign, Muslim & Customary Divorce",
    "premise": "Is there absolute divorce in the Philippines?",
    "provisions": "FC 26(2) · NCC 15 · PD 1083 MC 45–55 · OCA Cir. 157-2022-A",
    "color": "#a78bfa",
    "nodes": [
      {
        "id": "M07_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "NCC Art. 15 · FC Art. 26(2) · PD 1083",
        "title": "Is there absolute divorce in the Philippines?",
        "summary": "General Rule: NO absolute divorce for civil marriages between two Filipinos (NCC 15; Tenchavez). Two statutory exceptions exist: (1) Mixed-marriage foreign divorce (FC 26(2)); and (2) Muslim Code divorce (PD 1083).",
        "exceptions": [
          "Reckoning point for citizenship is the TIME THE DIVORCE IS OBTAINED—not the wedding date (Republic v. Orbecido III, 2005)!"
        ],
        "cases": [
          "Tenchavez v. Escaño",
          "Republic v. Orbecido III (2005)",
          "Republic v. Manalo (2018 En Banc)",
          "Zamoranos v. People"
        ]
      },
      {
        "id": "M07_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Art. 26(2) · Orbecido · Manalo",
        "title": "Was at least ONE spouse a FOREIGN CITIZEN at the time the divorce was obtained?",
        "summary": "Applies to marriages originally between Filipino & alien OR originally between two Filipinos where one naturalized abroad BEFORE obtaining the divorce (Orbecido; Bayot).",
        "exceptions": [
          "Under Republic v. Manalo (2018 En Banc), it is IMMATERIAL whether the alien spouse, the Filipino spouse, or both by mutual agreement/admin divorce (Japan/Korea) obtained the divorce!"
        ],
        "cases": [
          "Republic v. Orbecido III (2005)",
          "Bayot v. CA (2008)",
          "Republic v. Manalo (2018 En Banc)",
          "Basa-Egami v. Bersales (2022)"
        ]
      },
      {
        "id": "M07_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "PD 1083 · MC 45–55 · NCC 11",
        "title": "Are BOTH spouses Muslims whose marriage is governed by PD 1083 (NOT a prior civil marriage or ethnic custom)?",
        "summary": "PD 1083 authorizes Shari'a divorce (talaq, khul', faskh, etc.) ONLY for marriages governed by the Muslim Code—NOT prior civil marriages (Llave; Malaki) and NOT indigenous/ethnic customs (Anaban, 2021).",
        "exceptions": [
          "Converting to Islam AFTER a prior civil marriage does NOT allow Shari'a divorce or polygamy (Llave v. Republic, 2011; Malaki v. People, 2021)."
        ],
        "cases": [
          "Llave v. Republic (2011)",
          "Zamoranos v. People (2011)",
          "Pacasum v. Zamoranos (2017)",
          "Anaban v. Anaban-Alfiler (2021)"
        ]
      },
      {
        "id": "M07_Q4",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "ROC Rule 132 · Rule 108 · OCA 157-2022-A",
        "title": "Were BOTH (1) the foreign divorce decree AND (2) the foreign law capacitating remarriage proved in PH court?",
        "summary": "Foreign divorce does NOT operate automatically in PH. Courts do not take judicial notice of foreign laws (Garcia v. Recio; Anido, 2024).",
        "exceptions": [
          "Even with OCA Circular 157-2022-A, petitioner must still formally authenticate & prove the foreign divorce decree/notification AND foreign law under Rule 132 (Kikuchi, 2022; Tsutsumi, 2023; Anido, 2024)."
        ],
        "cases": [
          "Garcia v. Recio (2001)",
          "Corpuz v. Sto. Tomas (2010)",
          "Republic v. Kikuchi (2022)",
          "Anido v. Republic (2024)"
        ]
      },
      {
        "id": "M07_A1",
        "type": "answer-yes",
        "badge": "✅ ANSWER: YES (FC 26(2))",
        "code": "FC 26(2) · Manalo · Ordaneza (2021)",
        "title": "YES (Exception: Foreign Divorce Recognized) — Filipino Capacitated to Remarry!",
        "summary": "Valid foreign divorce (judicial, mutual agreement, or administrative) in a mixed marriage—once BOTH decree & foreign law are proved in an adversarial Rule 108 / recognition proceeding—capacitates the Filipino spouse to remarry and authorizes LCR/PSA civil status annotation.",
        "exceptions": [
          "Alien spouse may also file Rule 108 recognition for housekeeping (Corpuz v. Sto. Tomas); estopped from conjugal claims (Van Dorn v. Romillo)."
        ],
        "cases": [
          "Republic v. Manalo (2018 En Banc)",
          "Ordaneza v. Republic (2021)",
          "Johansen v. OCRG (2021)",
          "Basa-Egami (2022)",
          "Kikuchi (2022)"
        ]
      },
      {
        "id": "M07_A2",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: NOT YET EFFECTIVE",
        "code": "Garcia v. Recio · Anido (2024) · Noveras",
        "title": "NOT YET RECOGNIZED — Must Prove Foreign Law & Decree Under Rule 132",
        "summary": "Without authenticated proof of BOTH the foreign divorce decree and the foreign national law capacitating remarriage, PH courts cannot recognize the divorce (Garcia v. Recio; Anido v. Republic, 2024). Spouses remain married in PH—though they may seek JSP under FC 135(6) for >1 yr de facto separation (Noveras v. Noveras, 2014).",
        "exceptions": [
          "SC has occasionally remanded for reception of foreign-law evidence (Manalo; Kondo; Tsutsumi, 2023)."
        ],
        "cases": [
          "Garcia v. Recio",
          "Noveras v. Noveras (2014)",
          "Tsutsumi v. Republic (2023)",
          "Anido v. Republic (2024)"
        ]
      },
      {
        "id": "M07_A3",
        "type": "answer-yes",
        "badge": "✅ ANSWER: YES (PD 1083)",
        "code": "PD 1083 Arts. 45–55 · Zamoranos",
        "title": "YES (Exception: Muslim Code) — Valid Shari'a Divorce Bars Bigamy",
        "summary": "Under PD 1083, Muslims whose marriage is governed by the Muslim Code may validly obtain absolute divorce (talaq, khul', faskh, etc.) before Shari'a Circuit Courts, severing the marital bond.",
        "exceptions": [
          "Shari'a courts have NO jurisdiction if a party is non-Muslim (Villagracia v. Shari'a) or if prior marriage was civil (Tamano; Llave)."
        ],
        "cases": [
          "Zamoranos v. People (2011)",
          "Pacasum v. Zamoranos (2017 En Banc)",
          "Sumagka v. Sumagka (2019)"
        ]
      },
      {
        "id": "M07_A4",
        "type": "answer-no",
        "badge": "⛔ ANSWER: NO DIVORCE",
        "code": "NCC 15, 17(3), 11 · Tenchavez · Anaban",
        "title": "NO — Absolute Divorce Is Prohibited (Both Filipinos / Civil Marriage / Ethnic Custom)",
        "summary": "Foreign divorce between two Filipinos is VOID (Tenchavez v. Escaño). Conversion to Islam does not dissolve a prior civil marriage (Llave; Malaki, 2021). Indigenous/ethnic customary divorce (Ibaloi) is VOID under NCC 11—IPRA & FC 33 do not authorize dissolving marriages (Anaban v. Anaban-Alfiler, 2021).",
        "exceptions": [
          "Remedy for two Filipinos: Declaration of Nullity (M05), Annulment (M06), or Legal Separation (M08)."
        ],
        "cases": [
          "Tenchavez v. Escaño",
          "Llave v. Republic (2011)",
          "Malaki v. People (2021)",
          "Anaban v. Anaban-Alfiler (2021)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M07_Q1",
        "to": "M07_Q2",
        "type": "rule",
        "label": "Check Citizenship & Foreign Divorce"
      },
      {
        "from": "M07_Q2",
        "to": "M07_Q4",
        "type": "yes",
        "label": "YES · Mixed Marriage (≥1 Alien)"
      },
      {
        "from": "M07_Q2",
        "to": "M07_Q3",
        "type": "exception",
        "label": "NO · Both Filipinos"
      },
      {
        "from": "M07_Q4",
        "to": "M07_A1",
        "type": "yes",
        "label": "YES · Dual Proof Met"
      },
      {
        "from": "M07_Q4",
        "to": "M07_A2",
        "type": "exception",
        "label": "NO · Unproved Foreign Law"
      },
      {
        "from": "M07_Q3",
        "to": "M07_A3",
        "type": "yes",
        "label": "YES · PD 1083 Muslim Marriage"
      },
      {
        "from": "M07_Q3",
        "to": "M07_A4",
        "type": "exception",
        "label": "NO · Civil / Ethnic Custom"
      }
    ],
    "timeline": [
      {
        "year": 1965,
        "case": "Tenchavez v. Escaño",
        "node": "M07_A4",
        "doctrine": "Foreign divorce between two Filipino citizens is void under NCC 15 & 17(3)."
      },
      {
        "year": 1985,
        "case": "Van Dorn v. Romillo",
        "node": "M07_A1",
        "doctrine": "Alien who divorced Filipino spouse abroad is estopped from claiming PH conjugal property."
      },
      {
        "year": 2001,
        "case": "Garcia v. Recio",
        "node": "M07_A2",
        "doctrine": "Both the foreign divorce decree AND foreign national law must be proved as facts."
      },
      {
        "year": 2005,
        "case": "Republic v. Orbecido III",
        "node": "M07_Q2",
        "doctrine": "FC 26(2) reckons citizenship at the TIME OF DIVORCE (covers post-marriage naturalization)."
      },
      {
        "year": 2011,
        "case": "Llave / Zamoranos",
        "node": "M07_A3",
        "doctrine": "Shari'a divorce dissolves PD 1083 Muslim marriages (Zamoranos), NOT prior civil marriages (Llave)."
      },
      {
        "year": 2018,
        "case": "Republic v. Manalo (En Banc)",
        "node": "M07_A1",
        "doctrine": "FC 26(2) applies EVEN IF the Filipino spouse initiated and obtained the foreign divorce."
      },
      {
        "year": 2021,
        "case": "Anaban v. Anaban-Alfiler",
        "node": "M07_A4",
        "doctrine": "Indigenous/ethnic customary divorce is NOT recognized to dissolve a marriage under PH law."
      },
      {
        "year": 2022,
        "case": "Basa-Egami / Kikuchi",
        "node": "M07_A1",
        "doctrine": "Mutual-agreement/administrative divorce (Japan) falls under FC 26(2) once Japanese law is proved."
      },
      {
        "year": 2024,
        "case": "Anido v. Republic",
        "node": "M07_A2",
        "doctrine": "Reiterated strict Rule 132 authentication & proof standards for foreign divorce statutes."
      }
    ]
  },
  {
    "id": "M08",
    "pillar": "Pillar II: Marriage & Breakdown",
    "shortTitle": "Legal Separation & VAWC",
    "title": "M08 · Legal Separation, Spousal Rights & VAWC",
    "premise": "Can the aggrieved spouse obtain Legal Separation or Anti-VAWC (RA 9262) relief?",
    "provisions": "FC 55–73 · RA 9262 · RA 10572",
    "color": "#f59e0b",
    "nodes": [
      {
        "id": "M08_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC Arts. 55, 68–73 · RA 9262",
        "title": "Does the marital breach involve VAWC violence/abuse (RA 9262), or one of the 10 exclusive FC 55 grounds?",
        "summary": "Private agreements to separate are VOID (NCC 221; Espinosa v. Omaña), and courts cannot compel cohabitation by habeas corpus (Ilusorio v. Bildner). Either spouse may exercise a profession without consent (FC 73, RA 10572).",
        "exceptions": [
          "Go v. Chan-Go (G.R. No. 243647, Nov. 18, 2025): 'Grossly abusive conduct' under FC 55(1) is an independent, alternative ground from repeated physical violence (ordinary marital friction does not suffice)."
        ],
        "cases": [
          "Espinosa v. Omaña (2011)",
          "Ilusorio v. Bildner (2000)",
          "Sabado v. Sabado (2021)",
          "Go v. Chan-Go (Nov. 18, 2025)"
        ]
      },
      {
        "id": "M08_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "RA 9262 Secs. 5, 8, 19 · Agacid (2024)",
        "title": "Is the aggrieved party seeking immediate Protection Orders/Criminal VAWC, or Legal Separation without the 6-month cooling-off?",
        "summary": "Under RA 9262 Sec. 19, Legal Separation grounded on VAWC violence proceeds IMMEDIATELY without the 6-month cooling-off period in FC 58!",
        "exceptions": [
          "During cooling-off in non-VAWC cases, court MAY still resolve support pendente lite & custody (Araneta v. Concepcion)."
        ],
        "cases": [
          "Araneta v. Concepcion",
          "Garcia v. Drilon (2013)",
          "Knutson (2022)",
          "Agacid v. People (2024)"
        ]
      },
      {
        "id": "M08_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 56–60 · Lapuz",
        "title": "Is Legal Separation barred by an FC 56 defense (condonation, consent, recrimination, collusion), >5 yrs prescription, or death before decree?",
        "summary": "Only the INNOCENT spouse may file within 5 years from occurrence (FC 57). Death of either spouse during pendency abates the purely personal action (Lapuz v. Eufemio).",
        "exceptions": [
          "Leaving the conjugal home to escape husband's physical abuse is NOT recrimination/mutual guilt (Ong v. Ong, 2006)."
        ],
        "cases": [
          "Ginez v. Bugayong",
          "Brown v. Yambao",
          "Ong v. Ong (2006)",
          "Lapuz v. Eufemio"
        ]
      },
      {
        "id": "M08_A1",
        "type": "answer-no",
        "badge": "⛔ ANSWER: NO LS / VAWC",
        "code": "FC Art. 55 · Ilusorio",
        "title": "NO — No Statutory Ground (Private Separation Agreement Void)",
        "summary": "Ordinary incompatibility or mere refusal to live together without an FC 55/RA 9262 ground cannot justify Legal Separation; courts cannot force cohabitation (Ilusorio). Private separation deeds are void (Espinosa v. Omaña).",
        "exceptions": [
          "Aggrieved spouse may still seek support/administration relief under FC 72, 100–101, 127–128."
        ],
        "cases": [
          "Ilusorio v. Bildner (2000)",
          "Espinosa v. Omaña (2011)",
          "Go v. Chan-Go (Nov. 18, 2025)"
        ]
      },
      {
        "id": "M08_A2",
        "type": "answer-yes",
        "badge": "✅ ANSWER: RA 9262 RELIEF",
        "code": "RA 9262 · Knutson · Agacid (2024)",
        "title": "YES — Immediate BPO/TPO/PPO, Support & Criminal VAWC Prosecution",
        "summary": "Covers physical, sexual, psychological & economic abuse (including willful support deprivation: Araza; XXX v. People, 2023). Applies to LESBIAN dating relationships (Agacid v. People, May 2024) and allows a father to seek TPO on behalf of an abused child against the mother (Knutson, 2022).",
        "exceptions": [
          "VAWC criminal liability cannot be compromised (RA 9262 Sec. 33)."
        ],
        "cases": [
          "Garcia v. Drilon (2013)",
          "Araza v. People (2020)",
          "Knutson v. Sarmiento-Flores (2022)",
          "Agacid v. People (2024)"
        ]
      },
      {
        "id": "M08_A3",
        "type": "answer-no",
        "badge": "⛔ ANSWER: BARRED / ABATED",
        "code": "FC Arts. 56–57 · Lapuz",
        "title": "NO — Legal Separation Dismissed (FC 56 Bar / >5 Yrs) or Abated by Death",
        "summary": "Condonation (Ginez v. Bugayong), consent, connivance, recrimination (Brown v. Yambao), collusion, or >5 yrs bars Legal Separation. Death before final decree terminates the action (Lapuz v. Eufemio).",
        "exceptions": [
          "Dismissal of LS does NOT bar a separate Judicial Separation of Property action (Legarda Vol. 2 p. 162)."
        ],
        "cases": [
          "Ginez v. Bugayong",
          "Brown v. Yambao",
          "Lapuz v. Eufemio"
        ]
      },
      {
        "id": "M08_A4",
        "type": "answer-yes",
        "badge": "✅ ANSWER: LEGAL SEPARATION GRANTED",
        "code": "FC Arts. 63–67 · Quiao · Laperal",
        "title": "YES — Bed & Board Separated (Bond Intact), ACP/CPG Dissolved + Net Profits Forfeited",
        "summary": "Effects (FC 63–64): (1) Live separately—NO remarriage; (2) ACP/CPG dissolved & guilty spouse forfeits net profits (Quiao v. Quiao, 2012); (3) Custody to innocent spouse (FC 213); (4) Guilty spouse disqualified from intestate succession; (5) Innocent spouse may revoke donations/insurance.",
        "exceptions": [
          "Surname Trap (NCC 372; Laperal): Wife MUST KEEP husband's surname since marriage subsists!",
          "Reconciliation (FC 65–67) sets aside decree, EXCEPT property separation persists unless revived."
        ],
        "cases": [
          "Quiao v. Quiao (2012)",
          "Laperal v. Republic",
          "Ocampo v. Ocampo (2015)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M08_Q1",
        "to": "M08_A1",
        "type": "exception",
        "label": "NO · Ordinary Friction"
      },
      {
        "from": "M08_Q1",
        "to": "M08_Q2",
        "type": "yes",
        "label": "YES · VAWC Violence"
      },
      {
        "from": "M08_Q1",
        "to": "M08_Q3",
        "type": "rule",
        "label": "Other FC 55 Grounds"
      },
      {
        "from": "M08_Q2",
        "to": "M08_A2",
        "type": "yes",
        "label": "Protection Order / Criminal"
      },
      {
        "from": "M08_Q2",
        "to": "M08_Q3",
        "type": "rule",
        "label": "LS (No 6-Mo Cooling-Off)"
      },
      {
        "from": "M08_Q3",
        "to": "M08_A3",
        "type": "exception",
        "label": "YES · Barred / Abated"
      },
      {
        "from": "M08_Q3",
        "to": "M08_A4",
        "type": "yes",
        "label": "NO · Innocent & Timely"
      }
    ],
    "timeline": [
      {
        "year": 1972,
        "case": "Lapuz v. Eufemio",
        "node": "M08_A3",
        "doctrine": "Legal separation is purely personal; death before final decree abates the action."
      },
      {
        "year": 2000,
        "case": "Ilusorio v. Bildner",
        "node": "M08_A1",
        "doctrine": "No court can force spouses to cohabit via habeas corpus."
      },
      {
        "year": 2006,
        "case": "Ong v. Ong",
        "node": "M08_Q3",
        "doctrine": "Leaving conjugal home to escape husband's physical abuse is NOT recrimination."
      },
      {
        "year": 2012,
        "case": "Quiao v. Quiao",
        "node": "M08_A4",
        "doctrine": "Forfeited 'net profits' = increase in market value from marriage celebration to dissolution."
      },
      {
        "year": 2022,
        "case": "Knutson v. Sarmiento-Flores",
        "node": "M08_A2",
        "doctrine": "Father may seek RA 9262 protection order for abused minor child against mother."
      },
      {
        "year": 2024,
        "case": "Agacid v. People",
        "node": "M08_A2",
        "doctrine": "Anti-VAWC Act (RA 9262) applies to lesbian dating/sexual relationships."
      },
      {
        "year": 2025,
        "case": "Go v. Chan-Go (Nov. 18, 2025)",
        "node": "M08_Q1",
        "doctrine": "Clarified 'grossly abusive conduct' under FC 55(1) as independent from repeated physical violence."
      }
    ]
  },
  {
    "id": "M09",
    "pillar": "Pillar III: Property Relations",
    "shortTitle": "Settlements & Donations",
    "title": "M09 · Marriage Settlements & Donations Propter Nuptias",
    "premise": "Is the marriage settlement or spousal donation valid and enforceable?",
    "provisions": "FC 74–87 · NCC 748–749, 1490",
    "color": "#2dd4bf",
    "nodes": [
      {
        "id": "M09_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC Arts. 74–87",
        "title": "Was the agreement or donation executed BEFORE marriage celebration, or DURING marriage/cohabitation?",
        "summary": "Marriage settlements & Donations Propter Nuptias (DPN) MUST be executed BEFORE marriage. Inter-spousal donations/sales DURING marriage (or common-law cohabitation) are generally VOID.",
        "exceptions": [
          "Post-marriage modification of property regime is VOID unless judicially approved (FC 76; Pana v. Heirs of Juanite Sr., 2012)."
        ],
        "cases": [
          "Pana v. Heirs of Juanite Sr. (2012)",
          "Matabuena v. Cervantes",
          "Plana v. Tan-Chua (2023)"
        ]
      },
      {
        "id": "M09_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 75–81",
        "title": "For a Prenup: Was it in writing, signed before marriage, AND did the marriage take place?",
        "summary": "Must be in writing, signed before celebration (FC 77), with court guardian if under civil interdiction/disability (FC 79; note Legarda Vol. 2 p. 12 opines FC 78 impliedly repealed by RA 6809). Must be registered in LCR & Property Registry to bind 3rd persons.",
        "exceptions": [
          "If marriage does NOT take place, prenup is VOID EXCEPT stipulations independent of marriage (e.g., child recognition, FC 81).",
          "Governing law (FC 80): PH law governs Filipino spouses unless contrary stipulation, both aliens, or foreign-property extrinsic validity."
        ],
        "cases": [
          "Pana v. Heirs of Juanite Sr. (2012)",
          "Delgado v. GQ Realty (2019)"
        ]
      },
      {
        "id": "M09_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 82–86 · NCC 748–749",
        "title": "For a Donation Propter Nuptias: Did it follow NCC 748–749 formalities, the 1/5 cap (if non-ACP), & avoid FC 86 revocation?",
        "summary": "Made BEFORE marriage, in consideration of marriage, in favor of ≥1 future spouse. Public instrument + express acceptance for immovables (Lorenzo v. Eustaquio, 2022). Non-ACP regime caps inter-spouse DPN at 1/5 of present property (FC 84); future property follows will formalities.",
        "exceptions": [
          "DPN may be reduced if inofficious (Mateo v. Lagua).",
          "Revocation by donor (FC 86) vs. by operation of law (FC 43(3), 44, 50, 81)."
        ],
        "cases": [
          "Solis v. Barroso",
          "Mateo v. Lagua",
          "Cano v. Cano (2017)",
          "Lorenzo v. Eustaquio (2022)",
          "Plana v. Tan-Chua (2023)"
        ]
      },
      {
        "id": "M09_Q4",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Art. 87 · NCC 1490",
        "title": "During Marriage / Cohabitation: Is it a moderate gift on family rejoicing, mortis causa donation, or sale under Separation of Property?",
        "summary": "FC 87 voids ALL direct/indirect gratuitous transfers between spouses AND between unmarried common-law partners (Matabuena; Arcaba; Ching v. Goyanko). NCC 1490 voids sales between spouses except under separation of property.",
        "exceptions": [
          "Applies even to common-law cohabitants where caregiver lived as partner without regular wages (Arcaba v. Vda. de Batocael, 2001)."
        ],
        "cases": [
          "Matabuena v. Cervantes",
          "Arcaba v. Vda. de Batocael (2001)",
          "Ching v. Goyanko Jr. (2006)"
        ]
      },
      {
        "id": "M09_A1",
        "type": "answer-yes",
        "badge": "✅ ANSWER: PRENUP VALID",
        "code": "FC Arts. 74–80",
        "title": "YES — Marriage Settlement Governs Property Regime (Register to Bind 3rd Parties)",
        "summary": "Validly establishes ACP, CPG, Complete Separation, or mixed regime. Unregistered prenup still binds spouses, but NOT 3rd persons (FC 77).",
        "exceptions": [
          "Cannot override mandatory Complete Separation under FC 103/130 (unliquidated prior deceased spouse's estate)."
        ],
        "cases": [
          "Pana v. Heirs of Juanite Sr. (2012)",
          "Delgado v. GQ Realty (2019)"
        ]
      },
      {
        "id": "M09_A2",
        "type": "answer-no",
        "badge": "⛔ ANSWER: PRENUP VOID → DEFAULT",
        "code": "FC Arts. 75, 81",
        "title": "NO — Prenup Void / Ineffective (Default ACP Applies If Married ≥ Aug 3, 1988)",
        "summary": "If prenup is void or unwritten/unsigned, default ACP governs (FC 75). If marriage never occurred, prenup & donations therein are automatically VOID (FC 81), EXCEPT non-marriage-dependent stipulations.",
        "exceptions": [
          "Recognition of illegitimate child in a void prenup remains valid (FC 81)."
        ],
        "cases": [
          "Pana v. Heirs of Juanite Sr. (2012)"
        ]
      },
      {
        "id": "M09_A3",
        "type": "answer-yes",
        "badge": "✅ ANSWER: DPN VALID / REVOCABLE CHECK",
        "code": "FC Arts. 82–86",
        "title": "VALID DPN (Subject to 1/5 Cap, Inofficious Reduction & FC 86 Revocation)",
        "summary": "Validly transfers title upon acceptance (Velasquez v. CA). Revocable by donor under FC 86 (marriage not celebrated/void, no parental consent, annulment w/ donee bad faith, LS guilty donee, resolutory condition, ingratitude) or revoked ipso jure under FC 43(3), 44, 50, 81.",
        "exceptions": [
          "DPN executed before Aug 3, 1988 follows Civil Code formalities (implied acceptance allowed: Valencia v. Loquiao; Cano v. Cano, 2017)."
        ],
        "cases": [
          "Heirs of Velasquez v. CA",
          "Mateo v. Lagua",
          "Cano v. Cano (2017)",
          "Lorenzo v. Eustaquio (2022)",
          "Plana v. Tan-Chua (2023)"
        ]
      },
      {
        "id": "M09_A4",
        "type": "answer-yes",
        "badge": "✅ ANSWER: ALLOWED EXCEPTION",
        "code": "FC Art. 87 · NCC 1490",
        "title": "VALID — Falls Within Statutory Exception to FC 87 / NCC 1490",
        "summary": "Moderate gifts on family rejoicing, donations mortis causa (wills), and sales between spouses governed by Complete Separation of Property (by prenup or JSP) are VALID.",
        "exceptions": [
          "Testamentary provisions between adulterous/concubinage partners remain void under NCC 739 & 1028 (De Jesus v. De Jesus)."
        ],
        "cases": [
          "De Jesus v. De Jesus (2006)"
        ]
      },
      {
        "id": "M09_A5",
        "type": "answer-no",
        "badge": "⛔ ANSWER: VOID (FC 87 / NCC 1490)",
        "code": "FC Art. 87 · NCC 1490 · Matabuena",
        "title": "NO — VOID Inter-Spousal or Common-Law Donation / Sale",
        "summary": "Direct or indirect donations during marriage or common-law cohabitation (Matabuena; Arcaba; Ching v. Goyanko) and sales between non-separated spouses (NCC 1490) are VOID AB INITIO.",
        "exceptions": [
          "Prejudiced heirs/creditors may assail the void donation."
        ],
        "cases": [
          "Matabuena v. Cervantes",
          "Arcaba v. Vda. de Batocael (2001)",
          "Ching v. Goyanko Jr. (2006)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M09_Q1",
        "to": "M09_Q2",
        "type": "yes",
        "label": "Before · Prenup"
      },
      {
        "from": "M09_Q1",
        "to": "M09_Q3",
        "type": "yes",
        "label": "Before · DPN"
      },
      {
        "from": "M09_Q1",
        "to": "M09_Q4",
        "type": "exception",
        "label": "During Marriage / Live-In"
      },
      {
        "from": "M09_Q2",
        "to": "M09_A1",
        "type": "yes",
        "label": "YES · Valid & Married"
      },
      {
        "from": "M09_Q2",
        "to": "M09_A2",
        "type": "exception",
        "label": "NO · Defective / No Wedding"
      },
      {
        "from": "M09_Q3",
        "to": "M09_A3",
        "type": "yes",
        "label": "Apply FC 82–86 Rules"
      },
      {
        "from": "M09_Q4",
        "to": "M09_A4",
        "type": "yes",
        "label": "YES · Exception Applies"
      },
      {
        "from": "M09_Q4",
        "to": "M09_A5",
        "type": "exception",
        "label": "NO · Prohibited"
      }
    ],
    "timeline": [
      {
        "year": 1971,
        "case": "Matabuena v. Cervantes",
        "node": "M09_A5",
        "doctrine": "Inter-spousal donation ban extends to common-law couples (codified into FC 87)."
      },
      {
        "year": 2001,
        "case": "Arcaba v. Vda. de Batocael",
        "node": "M09_A5",
        "doctrine": "Donation by patient to live-in caregiver is void under FC 87."
      },
      {
        "year": 2012,
        "case": "Pana v. Heirs of Juanite Sr.",
        "node": "M09_A1",
        "doctrine": "Pre-1988 CPG marriages cannot be automatically converted into ACP by FC 256."
      },
      {
        "year": 2022,
        "case": "Lorenzo v. Eustaquio",
        "node": "M09_A3",
        "doctrine": "Immovable DPN under FC must strictly comply with NCC 749 public instrument & acceptance."
      },
      {
        "year": 2023,
        "case": "Plana v. Tan-Chua",
        "node": "M09_A3",
        "doctrine": "Clarified scope and statutory revocation grounds of donations propter nuptias."
      }
    ]
  },
  {
    "id": "M10",
    "pillar": "Pillar III: Property Relations",
    "shortTitle": "ACP, CPG & Separation",
    "title": "M10 · ACP, CPG & Separation of Property",
    "premise": "Which property regime governs the spouses, and is a unilateral sale or debt binding?",
    "provisions": "FC 88–146 · FC 103/130 · FC 134–142",
    "color": "#0ea5e9",
    "nodes": [
      {
        "id": "M10_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC Arts. 75, 88, 103, 105, 130",
        "title": "Which property regime governs (ACP, CPG, or Separation), and what transaction is disputed?",
        "summary": "Check in order: (1) Mandatory Complete Separation (FC 103/130: remarried w/o liquidating deceased spouse's estate within 1 yr); (2) Valid Prenup / JSP; (3) Default ACP (≥Aug 3, 1988) vs. CPG (<Aug 3, 1988).",
        "exceptions": [
          "For marriages <Aug 3, 1988, CPG stays unless modified judicially (Pana v. Heirs of Juanite).",
          "No waiver of ACP/CPG rights during marriage except upon JSP (FC 89)."
        ],
        "cases": [
          "Pana v. Heirs of Juanite Sr. (2012)",
          "Heirs of Go v. Servacio (2011)",
          "Noveras v. Noveras (2014)"
        ]
      },
      {
        "id": "M10_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC 96, 124 · Escalona (2022)",
        "title": "For Unilateral Sale/Mortgage of ACP/CPG without Written Consent: Was it executed ON/AFTER Aug 3, 1988?",
        "summary": "Alexander v. Spouses Escalona (July 19, 2022 En Banc) settled decades of conflict: validity depends on DATE OF SALE/ALIENATION, not date of marriage!",
        "exceptions": [
          "Incapacitated/comatose spouse? FC 96(2)/124(2) summary proceedings do NOT apply—must use Rule 93 judicial guardianship (Uy v. CA, 2000)! Joint suit non-forum-shopping cert signed by one spouse = substantial compliance (Dar v. Alonzo-Legasto, 2000)."
        ],
        "cases": [
          "Alexander v. Spouses Escalona (2022 En Banc)",
          "Uy v. CA (2000)",
          "Dar v. Alonzo-Legasto (2000)",
          "Esteban v. Campano (2021)"
        ]
      },
      {
        "id": "M10_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC 94, 121–122 · Luzon Surety · Pana",
        "title": "For One-Spouse Debt/Surety/Crime: Did it redound to FAMILY BENEFIT, or is it an ACP 94(9) / CPG 122(3) advance?",
        "summary": "Contracted without other spouse's consent → binds ACP/CPG ONLY to the extent family actually benefited (NOT 3rd-party accommodation suretyship: Luzon Surety; Ayala; Security Bank; Ching).",
        "exceptions": [
          "ACP vs. CPG Criminal Indemnities (Legarda Vol. 2 pp. 40, 108–112): ACP (FC 94(9)) advances immediately if no exclusive property; CPG (FC 122(3)) advances ONLY AFTER Art. 121 obligations are covered (Pana v. Heirs of Juanite, 2012 corrected Buado v. CA and reinforced Lagrimas!)."
        ],
        "cases": [
          "Luzon Surety v. De Garcia",
          "Buado v. CA (2009)",
          "Pana v. Heirs of Juanite (2012)",
          "People v. Lagrimas"
        ]
      },
      {
        "id": "M10_Q4",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC 91–93, 109–120 · FC 103/130 · JSP",
        "title": "Is the issue Ownership/Exclusions (FC 92/109/120), Death Liquidation (FC 103/130), or JSP (FC 134–146)?",
        "summary": "Distinguish classification (ACP exclusions incl. jewelry = ACP, FC 92(3) prior legitimate descendants; CPG presumption requires proving acquisition DURING marriage: Tarrosa; Anastacio; Cordova; Reverse Accession FC 120) from Dissolution & JSP.",
        "exceptions": [
          "Alien spouse who funded PH land in Filipino spouse's name gets ZERO title & ZERO reimbursement (Muller; Beumer)."
        ],
        "cases": [
          "Muller v. Muller (2006)",
          "Beumer v. Amores (2012)",
          "Munoz Jr. v. Ramirez (2010)",
          "Heirs of Go v. Servacio (2011)"
        ]
      },
      {
        "id": "M10_A1",
        "type": "answer-no",
        "badge": "⛔ ANSWER: SALE VOID (FC 96/124)",
        "code": "FC 96, 124 · Escalona (2022 En Banc)",
        "title": "VOID AB INITIO (Continuing Offer Only) — Executed ON/AFTER Aug 3, 1988",
        "summary": "Unilateral alienation/encumbrance of ACP/CPG property on/after Aug 3, 1988 without written spousal consent or court order is COMPLETELY VOID (even if married pre-1988: Escalona 2022 En Banc; Esteban 2021; Tuazon 2021). Imprescriptible.",
        "exceptions": [
          "Acts only as continuing offer until accepted or withdrawn. Contrast: Post-death co-ownership sale affects selling spouse's 1/2 ideal share (Heirs of Go; Jimenez v. Dy)."
        ],
        "cases": [
          "Alexander v. Spouses Escalona (2022 En Banc)",
          "Esteban v. Campano (2021)",
          "Tuazon v. Fuentes (2021)"
        ]
      },
      {
        "id": "M10_A2",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: SALE VOIDABLE (NCC 173)",
        "code": "NCC 166, 173 · Escalona (2022 En Banc)",
        "title": "VOIDABLE Under NCC 173 (Wife Had 10 Yrs) — Executed BEFORE Aug 3, 1988",
        "summary": "Under Alexander v. Spouses Escalona (2022 En Banc), husband's unilateral sale of CPG property BEFORE Aug 3, 1988 is merely VOIDABLE; FC 124 cannot retroactively void it.",
        "exceptions": [
          "Must be annulled by wife during marriage & within 10 years from transaction."
        ],
        "cases": [
          "Alexander v. Spouses Escalona (2022 En Banc)",
          "Ko v. Aramburo (2017)",
          "Spouses Cueno v. Spouses Bautista (2021)"
        ]
      },
      {
        "id": "M10_A3",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: CHARGES & ADVANCES",
        "code": "FC 94, 121, 122(3) · Luzon · Pana",
        "title": "Family Benefit → Direct Charge; Personal Crime/Ante-Nuptial → Exclusive First (Subsidiary Advance)",
        "summary": "Family-benefit debts (G-Tractors; Gelano) bind ACP/CPG directly (spouses solidarily liable for unpaid balance). Accommodation suretyship (Luzon Surety) does NOT bind ACP/CPG. Criminal indemnities/ante-nuptial debts/illegitimate child support: exclusive property first; ACP advances if insufficient (FC 94(9)); CPG advances ONLY AFTER Art. 121 charges are covered (FC 122(3); Pana, 2012 correcting Buado).",
        "exceptions": [
          "Creditor bears burden to prove family benefit (Homeowners v. Dailo)."
        ],
        "cases": [
          "Luzon Surety",
          "G-Tractors",
          "Buado v. CA (2009)",
          "Pana v. Heirs of Juanite (2012)"
        ]
      },
      {
        "id": "M10_A4",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: CLASSIFICATION & 103/130",
        "code": "FC 92, 103, 116, 120, 130 · Muller",
        "title": "Apply Statutory Exclusions, CPG Reverse Accession (FC 120) & Death Liquidation Trap (103/130)",
        "summary": "(1) ACP excludes gratuitous property, personal items (EXCEPT jewelry!), & pre-marital property if spouse has legitimate descendants from prior marriage (FC 92(3); Abrenica). (2) CPG presumption requires proof of acquisition DURING marriage (Tarrosa; Anastacio; Cordova). (3) Remarrying w/o liquidating deceased spouse's estate w/in 1 yr → MANDATORY Complete Separation (FC 103/130; post-death sale valid only as to 1/2 ideal share: Heirs of Go).",
        "exceptions": [
          "Alien spouse land ban bars ownership & reimbursement (Muller; Beumer)."
        ],
        "cases": [
          "Abrenica (2012)",
          "Muller (2006)",
          "Beumer (2012)",
          "Heirs of Go v. Servacio (2011)",
          "Cordova v. Ty (2021)"
        ]
      },
      {
        "id": "M10_A5",
        "type": "answer-yes",
        "badge": "✅ ANSWER: SEPARATION / JSP",
        "code": "FC Arts. 134–146 · Noveras · Abid-Babano",
        "title": "Complete Separation Applies (By Prenup, FC 103/130, LS, or Court-Approved JSP)",
        "summary": "No JSP during marriage without court order (FC 134): Sufficient Cause (FC 135—incl. >1 yr de facto separation where foreign divorce unproved: Noveras, 2014) or Voluntary Joint Petition (FC 136; Maquilan). Each spouse owns/manages separately (even exempt from spouse's SALN: Abid-Babano, 2019); family expenses borne proportionately (FC 146).",
        "exceptions": [
          "Voluntary JSP can be revived ONCE upon reconciliation (FC 141(7))."
        ],
        "cases": [
          "Maquilan (2007)",
          "Ugalde v. Ysasi (2008)",
          "Noveras v. Noveras (2014)",
          "Abid-Babano (2019 En Banc)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M10_Q1",
        "to": "M10_Q2",
        "type": "exception",
        "label": "Unilateral Sale / Mortgage"
      },
      {
        "from": "M10_Q1",
        "to": "M10_Q3",
        "type": "rule",
        "label": "Debts / Surety / Crime"
      },
      {
        "from": "M10_Q1",
        "to": "M10_Q4",
        "type": "rule",
        "label": "Ownership / Death / JSP"
      },
      {
        "from": "M10_Q2",
        "to": "M10_A1",
        "type": "exception",
        "label": "YES · ≥ Aug 3, 1988"
      },
      {
        "from": "M10_Q2",
        "to": "M10_A2",
        "type": "yes",
        "label": "NO · < Aug 3, 1988"
      },
      {
        "from": "M10_Q3",
        "to": "M10_A3",
        "type": "rule",
        "label": "Apply FC 94 / 121–122"
      },
      {
        "from": "M10_Q4",
        "to": "M10_A4",
        "type": "rule",
        "label": "Classification / FC 103–130"
      },
      {
        "from": "M10_Q4",
        "to": "M10_A5",
        "type": "yes",
        "label": "Separation / JSP (134–146)"
      }
    ],
    "timeline": [
      {
        "year": 1969,
        "case": "Luzon Surety v. De Garcia",
        "node": "M10_A3",
        "doctrine": "Accommodation suretyship for a 3rd party does NOT bind CPG absent family benefit."
      },
      {
        "year": 2000,
        "case": "Dar v. Alonzo-Legasto / Uy v. CA",
        "node": "M10_Q2",
        "doctrine": "One spouse's non-forum-shopping signature suffices (Dar); incapacitated spouse requires Rule 93 guardianship (Uy)."
      },
      {
        "year": 2006,
        "case": "Muller v. Muller",
        "node": "M10_A4",
        "doctrine": "Alien husband funding PH land in Filipino wife's name gets zero title or reimbursement."
      },
      {
        "year": 2011,
        "case": "Heirs of Go v. Servacio",
        "node": "M10_A4",
        "doctrine": "Post-death sale without FC 130 liquidation is valid only as to selling spouse's 1/2 ideal share."
      },
      {
        "year": 2012,
        "case": "Pana v. Heirs of Juanite Sr.",
        "node": "M10_A3",
        "doctrine": "Corrected Buado: criminal indemnity enforceable against CPG after Art. 121 charges are covered (FC 122(3))."
      },
      {
        "year": 2014,
        "case": "Noveras v. Noveras",
        "node": "M10_A5",
        "doctrine": "Unrecognized California divorce left spouses married; SC granted JSP under FC 135(6) for >1 yr separation."
      },
      {
        "year": 2022,
        "case": "Alexander v. Spouses Escalona (En Banc)",
        "node": "M10_A1",
        "doctrine": "Bright-line cutoff: unilateral CPG sale pre-Aug 3, 1988 = voidable; on/after Aug 3, 1988 = VOID."
      }
    ]
  },
  {
    "id": "M11",
    "pillar": "Pillar III: Property Relations",
    "shortTitle": "Unions (FC 147 & 148)",
    "title": "M11 · Unions Without Marriage & Mixed Marriages",
    "premise": "How are properties divided in a union without a valid marriage (or involving an alien)?",
    "provisions": "FC 147–148 · Const. Art. XII Sec. 7",
    "color": "#ec4899",
    "nodes": [
      {
        "id": "M11_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC Arts. 147–148 · Const. XII §7",
        "title": "Does the property dispute involve an ALIEN claiming PH land, OR a cohabitation / void marriage?",
        "summary": "Always check the Constitutional Alien Land Ban first (overrides ACP, FC 147, and FC 148!), then test legal capacity to marry each other.",
        "exceptions": [
          "Void marriages under Art. 40 or Voidable marriages under Art. 45 do NOT enter M11—they liquidate under FC 50 & 43(2) in M10!"
        ],
        "cases": [
          "Valdes v. QC-RTC (1996)",
          "Muller v. Muller",
          "Fullido v. Grilli (2016)"
        ]
      },
      {
        "id": "M11_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Art. 147 vs. Art. 148",
        "title": "Were the man and woman LEGALLY CAPACITATED to marry each other AND living EXCLUSIVELY as H&W?",
        "summary": "Capacitated = male & female, ≥18, no impediment under FC 37/38/prior valid marriage (covers live-in unions + void marriages under FC 35(2),(3),(5),(6), Art. 36, Art. 53).",
        "exceptions": [
          "Same-sex partners are NOT capacitated under FC 2 → route to FC 148 (Josef v. Ursua, G.R. No. 267469, Feb. 5, 2025; Legarda Vol. 2 p. 189)!"
        ],
        "cases": [
          "Valdes v. QC-RTC",
          "Diño v. Diño",
          "Josef v. Ursua (Feb. 5, 2025)"
        ]
      },
      {
        "id": "M11_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Art. 148 · Agapay · Atienza",
        "title": "Under FC 148 (Impediment / Non-Exclusive / Same-Sex): Can claimant prove ACTUAL JOINT CONTRIBUTION of money, property, or industry?",
        "summary": "Under FC 148, there is NO presumption of co-ownership, wages stay exclusive, and household/domestic care DOES NOT COUNT!",
        "exceptions": [
          "FORFEITURE (FC 148 par. 3): Unlike in pari delicto, forfeiture applies EVEN IF BOTH PARTIES ARE IN BAD FAITH!"
        ],
        "cases": [
          "Agapay v. Palang",
          "Atienza v. De Castro (2006)",
          "Tambuyat (2015)",
          "Benasa v. Mahor (2022)"
        ]
      },
      {
        "id": "M11_A1",
        "type": "answer-no",
        "badge": "⛔ ANSWER: ALIEN LAND BAN",
        "code": "Const. Art. XII Sec. 7 · Fullido · Borromeo",
        "title": "NO Title or Reimbursement for Alien (Unless Cured by Transfer to Filipino)",
        "summary": "Aliens cannot own PH private land (except hereditary succession) or claim reimbursement/implied trust (Frenzel; Muller; Beumer). Simulated 50-yr lease/MOA is VOID (Fullido v. Grilli, 2016). Filipino owner may sell/lease alone (Matthews v. Taylor). EXCEPTION: Subsequent transfer to a qualified Filipino cures the defect (Borromeo v. Descallar).",
        "exceptions": [
          "Foreigner may still own condominium units (within 40% cap) or improvements on land (Legarda Vol. 2 p. 84)."
        ],
        "cases": [
          "Frenzel v. Catito",
          "Borromeo v. Descallar (2009)",
          "Matthews v. Taylor (2009)",
          "Fullido v. Grilli (2016)"
        ]
      },
      {
        "id": "M11_A2",
        "type": "answer-yes",
        "badge": "✅ ANSWER: FC 147 (50/50)",
        "code": "FC Art. 147 · Valdes · Chan Tee Ten (2025)",
        "title": "FC 147 EQUAL CO-OWNERSHIP — Domestic Care Counts as Equal Contribution!",
        "summary": "Wages/salaries owned equally; acquired properties presumed joint & owned 50/50 (homemaking & childcare count!). Fruits of SEPARATE property are EXCLUDED (Buenaventura v. CA). No unilateral disposition while cohabiting (Perez Jr., 2021). Bad-faith forfeiture triggers when ONLY ONE party to a void marriage is in good faith.",
        "exceptions": [
          "Applies to Art. 36 nullity without waiting for Art. 50–51 (Diño; Paterno; Chan Tee Ten, Aug 2025)."
        ],
        "cases": [
          "Valdes v. QC-RTC",
          "Buenaventura v. CA",
          "Perez Jr. v. Perez-Senerpida (2021)",
          "Chan Tee Ten (2025)"
        ]
      },
      {
        "id": "M11_A3",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: FC 148 PROPORTIONAL",
        "code": "FC Art. 148 · Cariño · Josef v. Ursua (2025)",
        "title": "FC 148 PROPORTIONAL CO-OWNERSHIP (Married Party's Share → Valid Marriage!)",
        "summary": "Co-owned strictly in proportion to PROVEN actual contributions (equal only absent proof of exact ratio once joint contribution is proved). Applies to bigamous/adulterous/incestuous/minor unions AND same-sex cohabitations (Josef v. Ursua, Feb. 5, 2025). Validly married party's share accrues to their valid marriage's ACP/CPG; if both bad faith, forfeiture applies to BOTH (FC 148 par. 3).",
        "exceptions": [
          "Wages/salaries remain exclusive to earner (or their valid marriage)."
        ],
        "cases": [
          "Cariño v. Cariño (2001)",
          "Lacbayan v. Samoy",
          "Benasa v. Mahor (2022)",
          "Josef v. Ursua (Feb. 5, 2025)"
        ]
      },
      {
        "id": "M11_A4",
        "type": "answer-no",
        "badge": "⛔ ANSWER: ZERO SHARE (FC 148)",
        "code": "FC Art. 148 · Agapay · Tumlos · Go-Bangayan",
        "title": "ZERO Co-Ownership Share Under FC 148 (No Actual Contribution Proved)",
        "summary": "Mere cohabitation, household management (Agapay; Tumlos), or appearing as 'married to' on the TCT (Atienza v. De Castro; Go-Bangayan) confers ZERO co-ownership share without proof of actual money/property/industry contributed.",
        "exceptions": [
          "Remember: Domestic care counts in FC 147, NEVER in FC 148!"
        ],
        "cases": [
          "Agapay v. Palang (1997)",
          "Tumlos v. Fernandez (2000)",
          "Atienza v. De Castro (2006)",
          "Go-Bangayan (2013)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M11_Q1",
        "to": "M11_A1",
        "type": "exception",
        "label": "Alien Claiming PH Land"
      },
      {
        "from": "M11_Q1",
        "to": "M11_Q2",
        "type": "rule",
        "label": "Union / Void Marriage Property"
      },
      {
        "from": "M11_Q2",
        "to": "M11_A2",
        "type": "yes",
        "label": "YES · Capacitated & Exclusive"
      },
      {
        "from": "M11_Q2",
        "to": "M11_Q3",
        "type": "exception",
        "label": "NO · Impediment / Same-Sex"
      },
      {
        "from": "M11_Q3",
        "to": "M11_A3",
        "type": "yes",
        "label": "YES · Contribution Proved"
      },
      {
        "from": "M11_Q3",
        "to": "M11_A4",
        "type": "exception",
        "label": "NO · Only Cohabitation / Care"
      }
    ],
    "timeline": [
      {
        "year": 1996,
        "case": "Valdes v. QC-RTC",
        "node": "M11_A2",
        "doctrine": "Art. 147 governs property liquidation of marriages declared void under Art. 36."
      },
      {
        "year": 1997,
        "case": "Agapay v. Palang",
        "node": "M11_A4",
        "doctrine": "Under FC 148, actual contribution must be proved; housework/cohabitation does not suffice."
      },
      {
        "year": 2009,
        "case": "Borromeo / Matthews",
        "node": "M11_A1",
        "doctrine": "Alien has no land title (Matthews), but subsequent transfer to Filipino cures defect (Borromeo)."
      },
      {
        "year": 2016,
        "case": "Fullido v. Grilli",
        "node": "M11_A1",
        "doctrine": "Simulated 50-year lease + MOA circumventing alien land ban is void."
      },
      {
        "year": 2021,
        "case": "Perez Jr. v. Perez-Senerpida",
        "node": "M11_A2",
        "doctrine": "Under FC 147, unilateral inter vivos alienation during cohabitation without consent is void."
      },
      {
        "year": 2025,
        "case": "Josef v. Ursua (Feb. 5, 2025)",
        "node": "M11_A3",
        "doctrine": "Same-sex cohabitants are not capacitated under FC 2, so FC 148 (actual contribution) governs."
      },
      {
        "year": 2025,
        "case": "Chan Tee Ten v. Tee Ten",
        "node": "M11_A2",
        "doctrine": "Confirmed FC 147 co-ownership liquidation upon Art. 36 nullity."
      }
    ]
  },
  {
    "id": "M12",
    "pillar": "Pillar III: Property Relations",
    "shortTitle": "Family Relations & Home",
    "title": "M12 · Family Relations & The Family Home",
    "premise": "Is the family suit barred by FC 151, or is the Family Home exempt from execution?",
    "provisions": "FC 149–162 · NCC 2035 · RPC 332",
    "color": "#14b8a6",
    "nodes": [
      {
        "id": "M12_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC Arts. 149–162",
        "title": "Are you testing the FC 151 Earnest-Efforts Bar to a family suit, OR Family Home Exemption / Partition?",
        "summary": "FC 151 requires verified allegation of failed earnest efforts toward compromise in suits exclusively among FC 150 family members. FC 152–162 shields the occupied Family Home from execution & immediate post-death partition.",
        "exceptions": [
          "Non-compliance with FC 151 is a waivable condition precedent, NOT a jurisdictional defect—courts CANNOT dismiss motu proprio before defendant raises it (Heirs of Favis; Moreno v. Kahn, 2018)!"
        ],
        "cases": [
          "Moreno v. Kahn (2018)",
          "Patricio v. Dario (2006)",
          "De Mesa v. Acero (2012)"
        ]
      },
      {
        "id": "M12_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 150–151 · NCC 2035",
        "title": "Is the suit EXCLUSIVELY between FC 150 family members AND on a compromisable subject (not NCC 2035 / habeas corpus)?",
        "summary": "FC 150 members: H&W, parents & children, ascendants & descendants, brothers & sisters. In-laws (sister/brother-in-law), corporations, and banks are STRANGERS!",
        "exceptions": [
          "Habeas corpus for custody of tender-age child is exempt from FC 151 (Tribiana v. Tribiana, 2004)."
        ],
        "cases": [
          "Gayon v. Gayon",
          "Hiyas Savings v. Acuña (2006)",
          "Tribiana v. Tribiana (2004)",
          "Gaw Chiu Ty (2021)"
        ]
      },
      {
        "id": "M12_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 152–157, 160–162",
        "title": "Is it actually occupied as a Family Home (owned by ACP/CPG/spouse/head, NOT co-owned w/ 3rd party), timely claimed, & outside FC 155/160 exceptions?",
        "summary": "Automatically constituted upon actual occupancy (FC 153); pre-1988 residences became family homes PROSPECTIVELY on Aug 3, 1988 (FC 162; Modequillo; De Mesa). Beneficiaries must satisfy 3 requisites: enumerated relative + actually living there + dependent for legal support (Patricio v. Dario).",
        "exceptions": [
          "4 FC 155 Exceptions: (1) Taxes (incl. income tax); (2) Debts PRIOR to constitution (incl. pre-Aug 3, 1988 debts!); (3) Mortgages before/after constitution (Vitug v. Abuda); (4) Laborers/builders/materialmen.",
          "FC 160 Excess Levy: Applies ONLY when value exceeds PHP 300k/200k cap due to subsequent VOLUNTARY improvements (Eulogio v. Bell, 2015)."
        ],
        "cases": [
          "Modequillo v. Breva",
          "Cabang v. Basay",
          "De Mesa v. Acero (2012)",
          "Eulogio v. Bell (2015)",
          "Vitug v. Abuda (2016)"
        ]
      },
      {
        "id": "M12_A1",
        "type": "answer-no",
        "badge": "⛔ ANSWER: DISMISSIBLE (IF TIMELY RAISED)",
        "code": "FC Art. 151 · Moreno v. Kahn (2018)",
        "title": "DISMISSIBLE for Lack of Condition Precedent (If Invoked in Motion to Dismiss / Answer)",
        "summary": "Verified allegation of earnest efforts toward compromise is mandatory in suits exclusively among FC 150 relatives on compromisable issues. Must be raised by defendant at earliest opportunity (no motu proprio dismissal: Moreno v. Kahn).",
        "exceptions": [
          "Waived if defendant fails to raise it timely."
        ],
        "cases": [
          "Heirs of Favis (2014)",
          "Moreno v. Kahn (2018)"
        ]
      },
      {
        "id": "M12_A2",
        "type": "answer-yes",
        "badge": "✅ ANSWER: SUIT PROSPERS (EXEMPT)",
        "code": "FC 151 · NCC 2035 · Gayon · Gaw Chiu Ty",
        "title": "NO Earnest Efforts Needed — Stranger Joined, NCC 2035 Issue, or Habeas Corpus",
        "summary": "Once ANY stranger (e.g., in-law, bank, corporation) is a party (Gayon; Hiyas Savings; Gaw Chiu Ty, 2021), OR the issue cannot be compromised under NCC 2035 (status, marriage validity, future support/legitime), OR it is child-custody habeas corpus (Tribiana), FC 151 does NOT apply!",
        "exceptions": [
          "Strict construction: expressio unius excludes collateral relatives beyond siblings (Moreno v. Kahn)."
        ],
        "cases": [
          "Gayon v. Gayon",
          "Tribiana (2004)",
          "Hiyas Savings (2006)",
          "Gaw Chiu Ty v. Gaw Chua (2021)"
        ]
      },
      {
        "id": "M12_A3",
        "type": "answer-yes",
        "badge": "✅ ANSWER: EXEMPT & PROTECTED",
        "code": "FC Arts. 153, 155, 158–159 · Arriola",
        "title": "YES — Family Home Is Exempt From Execution & Shielded From Partition (FC 159)",
        "summary": "Timely claimed & proved Family Home is exempt from execution up to FC 157 cap. Sale/encumbrance needs written consent of owner, constitutor, spouse, & majority of adult beneficiaries (FC 158). Continues for 10 years after death or while a minor beneficiary lives there—heirs CANNOT partition without compelling court reasons (FC 159; Arriola v. Arriola)!",
        "exceptions": [
          "Grandchild supported by own capable parents is NOT a beneficiary (Patricio v. Dario)."
        ],
        "cases": [
          "Patricio v. Dario (2006)",
          "Arriola v. Arriola (2008)",
          "Eulogio v. Bell (2015)"
        ]
      },
      {
        "id": "M12_A4",
        "type": "answer-no",
        "badge": "⛔ ANSWER: SUBJECT TO EXECUTION",
        "code": "FC 155, 160 · De Mesa · Vitug · Salazar",
        "title": "NOT Exempt — Falls Under FC 155/160 Exception, Co-Owned w/ Stranger, or Waived",
        "summary": "Subject to forced sale if: (1) taxes, prior debt (pre-constitution/pre-1988), mortgage (Vitug), or builder debt (FC 155); (2) voluntarily improved above PHP 300k/200k cap & bid exceeds cap (FC 160); (3) co-owned with 3rd party (Cabang); or (4) exemption not timely claimed & proved before auction sale (Versola; De Mesa; Salazar; Taruc, 2022)!",
        "exceptions": [
          "Mere allegation without proof of actual occupancy fails (Salazar v. Felias, 2018)."
        ],
        "cases": [
          "Cabang v. Basay (2009)",
          "De Mesa v. Acero (2012)",
          "Vitug v. Abuda (2016)",
          "Salazar v. Felias (2018)",
          "Taruc v. Maximo (2022)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M12_Q1",
        "to": "M12_Q2",
        "type": "rule",
        "label": "Family Suit (FC 151)"
      },
      {
        "from": "M12_Q1",
        "to": "M12_Q3",
        "type": "rule",
        "label": "Family Home (FC 152–162)"
      },
      {
        "from": "M12_Q2",
        "to": "M12_A1",
        "type": "exception",
        "label": "YES · Exclusively FC 150 & No Efforts"
      },
      {
        "from": "M12_Q2",
        "to": "M12_A2",
        "type": "yes",
        "label": "NO · Stranger / NCC 2035 / HC"
      },
      {
        "from": "M12_Q3",
        "to": "M12_A3",
        "type": "yes",
        "label": "YES · Qualified & No Exception"
      },
      {
        "from": "M12_Q3",
        "to": "M12_A4",
        "type": "exception",
        "label": "NO · FC 155/160 / Waived"
      }
    ],
    "timeline": [
      {
        "year": 1970,
        "case": "Gayon v. Gayon",
        "node": "M12_A2",
        "doctrine": "In-laws are NOT FC 150 family members; earnest efforts not required."
      },
      {
        "year": 1990,
        "case": "Modequillo v. Breva",
        "node": "M12_Q3",
        "doctrine": "FC 162 applies prospectively from Aug 3, 1988; earlier debts are prior debts under FC 155(2)."
      },
      {
        "year": 2006,
        "case": "Patricio v. Dario",
        "node": "M12_A3",
        "doctrine": "3 requisites for beneficiary: FC 154 relation + actual occupancy + legal dependency on head."
      },
      {
        "year": 2008,
        "case": "Arriola v. Arriola",
        "node": "M12_A3",
        "doctrine": "FC 159 bars immediate partition of Family Home for 10 years after death regardless of ownership."
      },
      {
        "year": 2012,
        "case": "De Mesa v. Acero",
        "node": "M12_A4",
        "doctrine": "Family home exemption must be timely claimed and proved before execution sale, else waived."
      },
      {
        "year": 2015,
        "case": "Eulogio v. Bell",
        "node": "M12_Q3",
        "doctrine": "FC 160 execution requires voluntary improvements pushing value above FC 157 ceiling."
      },
      {
        "year": 2018,
        "case": "Moreno v. Kahn",
        "node": "M12_A1",
        "doctrine": "FC 151 is a waivable condition precedent—courts cannot dismiss motu proprio."
      },
      {
        "year": 2022,
        "case": "Taruc v. Maximo",
        "node": "M12_A4",
        "doctrine": "Reiterated strict proof of actual occupancy and timing of debt for family home exemption."
      }
    ]
  },
  {
    "id": "M13",
    "pillar": "Pillar IV: Filiation, Support, PA & Registry",
    "shortTitle": "Filiation & Adoption",
    "title": "M13 · Paternity, Filiation, Legitimation & Adoption",
    "premise": "Is the child legitimate, can legitimacy be impugned, and how is filiation/adoption established?",
    "provisions": "FC 163–182 · RA 9858 · RA 11222 · RA 11642 · RA 11767",
    "color": "#a855f7",
    "nodes": [
      {
        "id": "M13_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC 163–182 · RA 11642",
        "title": "Was the child conceived OR born during a valid marriage (or FC 54 / FC 43(1) / Legitimated / Adopted)?",
        "summary": "Check the two terminals: conception OR birth inside a valid marriage (or AI w/ written consent, Art. 36/53 void marriage per FC 54, Art. 41/42 marriage per FC 43(1)). Foundlings = natural-born Filipinos (RA 11767).",
        "exceptions": [
          "Republic v. Tangarorang (G.R. No. 272006, Feb. 5, 2025): LEGITIMATED children RETAIN their legitimate status even if parents' subsequent marriage is later declared void under Art. 36!"
        ],
        "cases": [
          "Concepcion v. CA (2005)",
          "Aquino v. Aquino (2021 En Banc)",
          "Republic v. Tangarorang (Feb. 5, 2025)"
        ]
      },
      {
        "id": "M13_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC 166–171 · Ordoña (2021)",
        "title": "To Impugn Marital Legitimacy: Is it the HUSBAND (or FC 171 heirs) filing a DIRECT action w/in 1/2/3 yrs—OR was it a SIMULATED BIRTH?",
        "summary": "Strongest presumption in law: child born in wedlock is legitimate even if mother declares otherwise or committed adultery (FC 167; Concepcion; Ordoña, 2021 En Banc). Grounds (FC 166): physical impossibility (1st 120 of 300 days), biological/DNA (AM 06-11-5-SC; Lucas), vitiated AI consent.",
        "exceptions": [
          "Simulated Birth Exception (Benitez-Badua; Geronimo; Cua Ko, 2023): If child was NOT biologically born to the couple at all, FC 164/170 presumption does NOT apply!"
        ],
        "cases": [
          "Benitez-Badua v. CA",
          "Lucas v. Lucas (2011)",
          "Ordoña v. LCR Pasig (2021 En Banc)",
          "Cua Ko v. Republic (2023)"
        ]
      },
      {
        "id": "M13_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC 172–176 · RA 9255 · Aquino",
        "title": "For a Non-Marital Child: Is filiation proved by PRIMARY evidence (FC 172(1)) or SECONDARY evidence (FC 172(2))?",
        "summary": "Primary (FC 172(1)): Signed birth cert (mother's signature mandatory: Barcelote, 2017) or public/private handwritten admission (SSS E-1 form: Aguilar v. Siasat; corroborated unsigned autobiography: Dela Cruz v. Gracia). Secondary (FC 172(2)): Open & continuous possession / DNA.",
        "exceptions": [
          "Check if child can instead be LEGITIMATED (FC 177 / RA 9858) or ADOPTED (RA 11642)!"
        ],
        "cases": [
          "Dela Cruz v. Gracia (2009)",
          "Grande v. Antonio (2014)",
          "Aguilar v. Siasat (2015)",
          "Barcelote v. Republic (2017)"
        ]
      },
      {
        "id": "M13_Q4",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC 177 · RA 9858 · RA 11642",
        "title": "To Upgrade Status: Were parents free of impediment (or ONLY <18) at CONCEPTION, or are they using RA 11642 Admin Adoption?",
        "summary": "Legitimation (FC 177, RA 9858) checks impediment AT CONCEPTION (NOT birth!). Domestic adoption is now ADMINISTRATIVE via NACC under RA 11642 (repealing RA 8552 & RA 9523).",
        "exceptions": [
          "RA 11222 Simulated Birth Rectification amnesty remains open until March 29, 2029."
        ],
        "cases": [
          "Republic v. Boquiren (2023)",
          "In Re: Michelle Lim",
          "Bagcat-Gullas v. Gullas (2023)",
          "Lahom v. Sibulo"
        ]
      },
      {
        "id": "M13_A1",
        "type": "answer-no",
        "badge": "⛔ ANSWER: IMPUGNMENT BARRED",
        "code": "FC 167, 170 · Ordoña (2021 En Banc)",
        "title": "CHILD REMAINS LEGITIMATE — Mother / Lover / Collateral Rule 108 Has NO Standing",
        "summary": "Only the husband (or FC 171 heirs) in a timely direct action (1/2/3 yrs) may impugn. Mother cannot use Rule 108 to erase husband's name and declare child illegitimate (Ordoña v. LCR Pasig, 2021 En Banc; Yap v. Yap, 2022).",
        "exceptions": [
          "Art. 168 subsequent marriage within 300 days: <180 days → 1st marriage; ≥180 days → 2nd marriage."
        ],
        "cases": [
          "Concepcion v. CA (2005)",
          "Liyao Jr.",
          "Ordoña v. LCR Pasig (2021 En Banc)",
          "Yap v. Yap (2022)"
        ]
      },
      {
        "id": "M13_A2",
        "type": "answer-yes",
        "badge": "✅ ANSWER: IMPUGNMENT / SIMULATION ALLOWED",
        "code": "FC 166, 170 · Benitez-Badua · Cua Ko (2023)",
        "title": "ALLOWED — Husband's Direct FC 166 Action (1/2/3 Yrs) OR Collateral Proof of Simulated Birth",
        "summary": "Husband may impugn within 1 yr (same city/mun), 2 yrs (PH), or 3 yrs (abroad) on FC 166 grounds (DNA order requires prima facie basis: Lucas). If child was NOT born to wife at all (simulated birth), ANY interested party may prove non-filiation (Benitez-Badua; Geronimo; Cua Ko, 2023).",
        "exceptions": [
          "Use RA 11222 for administrative rectification of simulated births made in child's best interest."
        ],
        "cases": [
          "Benitez-Badua v. CA",
          "Lucas v. Lucas (2011)",
          "Geronimo v. Santos (2015)",
          "Cua Ko v. Republic (2023)"
        ]
      },
      {
        "id": "M13_A3",
        "type": "answer-yes",
        "badge": "✅ ANSWER: LIFETIME ACTION + AQUINO",
        "code": "FC 172(1), 175, 176 · Aquino (2021 En Banc)",
        "title": "PRIMARY PROOF: Child's Lifetime Action + RA 9255 Option + Grandparent Representation (Aquino!)",
        "summary": "(1) Survives putative parent's death (FC 175/173). (2) RA 9255: child/mother has DISCRETION to use father's surname—father cannot compel (Grande v. Antonio). (3) Aquino v. Aquino (2021 En Banc): Iron Curtain (NCC 992) ABOLISHED for representation—non-marital child may inherit from grandparents! (4) Sole PA with mother (FC 176).",
        "exceptions": [
          "Mother must sign illegitimate child's birth cert (Barcelote, 2017)."
        ],
        "cases": [
          "Grande v. Antonio (2014)",
          "Aguilar v. Siasat (2015)",
          "Barcelote (2017)",
          "Aquino v. Aquino (2021 En Banc)"
        ]
      },
      {
        "id": "M13_A4",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: PARENT'S LIFETIME BAR",
        "code": "FC Arts. 172(2), 175",
        "title": "SECONDARY PROOF ONLY: Must File During Putative Parent's LIFETIME!",
        "summary": "Actions based solely on open & continuous possession of status or DNA under FC 172(2) MUST be filed during the putative parent's lifetime (death extinguishes action—EXCEPT pre-FC minor's vested right under NCC 285: Bernabe v. Alejo).",
        "exceptions": [
          "Baptismal cert alone proves sacrament only, not paternity (Perla v. Baring)."
        ],
        "cases": [
          "Bernabe v. Alejo (2002)",
          "Heirs of Gabatan (2009)",
          "Perla v. Baring (2012)",
          "San Agustin v. Sales (2016)"
        ]
      },
      {
        "id": "M13_A5",
        "type": "answer-yes",
        "badge": "✅ ANSWER: LEGITIMATED / RA 11642 ADOPTED",
        "code": "FC 177–182 · RA 11642 · Tangarorang (2025)",
        "title": "LEGITIMATE STATUS CONFERRED (Retroacts to Birth / Administrative NACC Order)",
        "summary": "Legitimation (FC 177/RA 9858): valid only if no impediment (or ONLY <18) at CONCEPTION (Boquiren, 2023); survives subsequent Art. 36 nullity (Tangarorang, Feb. 5, 2025)! RA 11642 Admin Adoption (NACC): Filipino adopter ≥25 yrs & ≥16 yrs older (alien ≥5 yrs PH residence); joint spousal adoption (Michelle Lim); written consent of bio parents & children ≥10 yrs (Bagcat-Gullas, 2023); Sec. 41 extends filiation to adopter's parents/legitimate siblings/descendants; ONLY adoptee may rescind (Lahom); PA reverts to bio parent if adopter dies during minority (Bartolome).",
        "exceptions": [
          "Adult adoption allowed if treated as own child ≥3 yrs (RA 11642 Sec. 22(d))."
        ],
        "cases": [
          "Lahom v. Sibulo",
          "Bartolome v. SSS (2014)",
          "Republic v. Boquiren (2023)",
          "Bagcat-Gullas (2023)",
          "Republic v. Tangarorang (2025)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M13_Q1",
        "to": "M13_Q2",
        "type": "yes",
        "label": "YES · Marital / Presumed Legit"
      },
      {
        "from": "M13_Q1",
        "to": "M13_Q3",
        "type": "exception",
        "label": "NO · Non-Marital Child"
      },
      {
        "from": "M13_Q1",
        "to": "M13_Q4",
        "type": "rule",
        "label": "Legitimation / Adoption"
      },
      {
        "from": "M13_Q2",
        "to": "M13_A1",
        "type": "exception",
        "label": "NO · Mother / Lover / Late"
      },
      {
        "from": "M13_Q2",
        "to": "M13_A2",
        "type": "yes",
        "label": "YES · Husband Direct / Simulation"
      },
      {
        "from": "M13_Q3",
        "to": "M13_A3",
        "type": "yes",
        "label": "Primary Proof (FC 172(1))"
      },
      {
        "from": "M13_Q3",
        "to": "M13_A4",
        "type": "exception",
        "label": "Secondary Only (FC 172(2))"
      },
      {
        "from": "M13_Q4",
        "to": "M13_A5",
        "type": "yes",
        "label": "Apply FC 177 / RA 11642"
      }
    ],
    "timeline": [
      {
        "year": 2005,
        "case": "Concepcion v. CA",
        "node": "M13_A1",
        "doctrine": "Child born during valid 1st marriage is presumed legitimate of 1st husband."
      },
      {
        "year": 2011,
        "case": "Lucas v. Lucas",
        "node": "M13_A2",
        "doctrine": "DNA test order requires prima facie showing of reasonable possibility of paternity."
      },
      {
        "year": 2014,
        "case": "Grande v. Antonio",
        "node": "M13_A3",
        "doctrine": "RA 9255 father's surname is discretionary upon child/mother; father cannot compel it."
      },
      {
        "year": 2021,
        "case": "Ordoña v. LCR Pasig (En Banc)",
        "node": "M13_A1",
        "doctrine": "Mother has NO standing to impugn legitimacy via Rule 108."
      },
      {
        "year": 2021,
        "case": "Aquino v. Aquino (En Banc)",
        "node": "M13_A3",
        "doctrine": "Abolished Iron Curtain (NCC 992) so non-marital children inherit from grandparents by representation."
      },
      {
        "year": 2023,
        "case": "Boquiren / Bagcat-Gullas / Cua Ko",
        "node": "M13_A5",
        "doctrine": "Strict legitimation impediment rule (Boquiren), written adoption consents (Bagcat-Gullas), simulation outside FC 170 (Cua Ko)."
      },
      {
        "year": 2025,
        "case": "Republic v. Tangarorang (Feb. 5, 2025)",
        "node": "M13_A5",
        "doctrine": "Legitimated children retain legitimacy even if parents' subsequent marriage is void under Art. 36."
      }
    ]
  },
  {
    "id": "M14",
    "pillar": "Pillar IV: Filiation, Support, PA & Registry",
    "shortTitle": "Support",
    "title": "M14 · Support",
    "premise": "Who is obliged to give support, from what fund, and when is it demandable?",
    "provisions": "FC 194–208 · Rule 61 · AM 21-03-02-SC",
    "color": "#eab308",
    "nodes": [
      {
        "id": "M14_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC Arts. 194–196, 199",
        "title": "Is the claimant within FC 195–196 obliged relations (NOT in-laws) AND has filiation/relationship been established?",
        "summary": "Comprises sustenance, dwelling, clothing, medical attendance, education (even beyond majority!), & transportation (FC 194). Obliged (FC 195): spouses, legitimate ascendants/descendants, parents & legitimate/illegitimate children (and descendants), legitimate siblings (illegitimate siblings under FC 196 unless adult claimant at fault).",
        "exceptions": [
          "In-laws are NOT obliged (Pelayo v. Lauron). Unacknowledged illegitimate child must establish filiation first (Dolina v. Vallecera). Future support CANNOT be waived/compromised (NCC 2035; De Asis v. CA)."
        ],
        "cases": [
          "Pelayo v. Lauron",
          "De Asis v. CA (1999)",
          "Dolina v. Vallecera (2010)",
          "Gotardo v. Buling (2012)"
        ]
      },
      {
        "id": "M14_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 197–200",
        "title": "Are you determining the ORDER of Givers/Recipients (FC 199–200), OR the SOURCE Fund & Defenses (FC 197–198)?",
        "summary": "Givers (FC 199): (1) Spouse → (2) Descendants nearest degree → (3) Ascendants nearest degree → (4) Siblings. Recipients (FC 200): same order, EXCEPT a CHILD under PA is PREFERRED over the SPOUSE!",
        "exceptions": [
          "Grandparents' liability (both paternal & maternal) is strictly SUBSIDIARY upon proof parents cannot pay (Mangonon; Spouses Lim v. Lim)."
        ],
        "cases": [
          "Mangonon v. CA (2006)",
          "Spouses Lim v. Lim (2009)",
          "Lerma v. CA",
          "Reyes v. Ines-Luciano"
        ]
      },
      {
        "id": "M14_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 201–208 · AM 21-03-02-SC",
        "title": "Has JUDICIAL or EXTRAJUDICIAL DEMAND been made?",
        "summary": "Support is demandable when needed, but PAYABLE ONLY from the date of judicial or extrajudicial demand (FC 203). Amount is variable (proportional to giver's means & recipient's needs—never res judicata!).",
        "exceptions": [
          "Option of giver (FC 204): pay allowance OR maintain in family dwelling (unless moral/legal obstacle)."
        ],
        "cases": [
          "Lacson v. Lacson",
          "Lim-Lua v. Lua (2013)",
          "Otamias v. Republic (2016)"
        ]
      },
      {
        "id": "M14_A1",
        "type": "answer-no",
        "badge": "⛔ ANSWER: NO OBLIGATION YET",
        "code": "Pelayo · Dolina",
        "title": "NO — In-Laws Not Obliged / Must First Establish Filiation",
        "summary": "In-laws have no statutory duty to support (Pelayo). If putative father denies paternity, claimant must establish filiation in a compulsory recognition action (or integrated in support suit: Dolina v. Vallecera).",
        "exceptions": [
          "Stranger who furnishes urgent support upon unjust parental refusal has quasi-contract right of reimbursement (FC 206–207; Lacson v. Lacson)."
        ],
        "cases": [
          "Pelayo v. Lauron",
          "Dolina v. Vallecera (2010)",
          "Lacson v. Lacson"
        ]
      },
      {
        "id": "M14_A2",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: ORDER & FUND RULES",
        "code": "FC Arts. 197–200 · Lerma · Lim",
        "title": "Follow FC 199–200 Priority (Child > Spouse) & FC 197 Separate-Property Fund Rule",
        "summary": "(1) ACP/CPG pays directly for spouses & common/legitimate children (FC 94(1)/121(1)). (2) SEPARATE PROPERTY FIRST (FC 197) for illegitimate children, legitimate ascendants, grandchildren, & siblings (ACP/CPG advances only if no separate property, deducted at liquidation). (3) Wife's PROVED adultery bars spousal support pendente lite (Lerma; Reyes v. Ines-Luciano)—NEVER bars children's support!",
        "exceptions": [
          "Grandparents pay subsidiarily ONLY upon proof of parents' inability (Mangonon; Spouses Lim)."
        ],
        "cases": [
          "Lerma v. CA",
          "Reyes v. Ines-Luciano",
          "Mangonon v. CA (2006)",
          "Spouses Lim v. Lim (2009)"
        ]
      },
      {
        "id": "M14_A3",
        "type": "answer-yes",
        "badge": "✅ ANSWER: PAYABLE FROM DEMAND",
        "code": "FC Arts. 201–208 · AM 21-03-02-SC",
        "title": "YES — Enforceable From Date of Demand (Exempt From Execution, Variable)",
        "summary": "Payable within first 5 days of each month from date of demand (FC 203). Support cannot be attached/executed (FC 205), EXCEPT contractual support in excess of legal need (FC 208). Pensions may be garnished if voluntarily assigned for family support (Otamias, 2016). Foreign support judgments enforceable under AM 21-03-02-SC.",
        "exceptions": [
          "Support in arrears cannot be offset by luxury gifts/cars unrelated to basic needs (Lim-Lua v. Lua, 2013)."
        ],
        "cases": [
          "Lim-Lua v. Lua (2013)",
          "Otamias v. Republic (2016)",
          "Perla v. Baring (2012)"
        ]
      },
      {
        "id": "M14_A4",
        "type": "answer-no",
        "badge": "⛔ ANSWER: NO RETROACTIVE ARREARS",
        "code": "FC Art. 203",
        "title": "NO Arrears Prior to Demand — Make Formal Demand First!",
        "summary": "Under FC 203, while need creates the right, support is NOT payable for any period prior to judicial or extrajudicial demand.",
        "exceptions": [
          "Exception: 3rd party who advanced urgent support may seek reimbursement under FC 206–207 (Lacson)."
        ],
        "cases": [
          "Lacson v. Lacson"
        ]
      }
    ],
    "edges": [
      {
        "from": "M14_Q1",
        "to": "M14_A1",
        "type": "exception",
        "label": "NO · In-Law / Unproved"
      },
      {
        "from": "M14_Q1",
        "to": "M14_Q2",
        "type": "yes",
        "label": "YES · Obliged Relation"
      },
      {
        "from": "M14_Q2",
        "to": "M14_A2",
        "type": "rule",
        "label": "Order, Source & Defenses"
      },
      {
        "from": "M14_Q2",
        "to": "M14_Q3",
        "type": "yes",
        "label": "Check Demandability"
      },
      {
        "from": "M14_Q3",
        "to": "M14_A3",
        "type": "yes",
        "label": "YES · Demand Made"
      },
      {
        "from": "M14_Q3",
        "to": "M14_A4",
        "type": "exception",
        "label": "NO · Pre-Demand Period"
      }
    ],
    "timeline": [
      {
        "year": 1974,
        "case": "Lerma v. CA",
        "node": "M14_A2",
        "doctrine": "Proved adultery of wife bars her spousal support pendente lite, NOT children's support."
      },
      {
        "year": 1999,
        "case": "De Asis v. CA",
        "node": "M14_Q1",
        "doctrine": "Compromise or waiver of future support is void under NCC 2035; no res judicata."
      },
      {
        "year": 2006,
        "case": "Mangonon v. CA",
        "node": "M14_A2",
        "doctrine": "Grandfather ordered to give subsidiary support where parents lacked means."
      },
      {
        "year": 2009,
        "case": "Spouses Lim v. Lim",
        "node": "M14_A2",
        "doctrine": "Grandparents' liability under FC 199 is strictly subsidiary across both paternal & maternal lines."
      },
      {
        "year": 2016,
        "case": "Otamias v. Republic",
        "node": "M14_A3",
        "doctrine": "AFP pension may be garnished to enforce voluntary deed of assignment for family support."
      }
    ]
  },
  {
    "id": "M15",
    "pillar": "Pillar IV: Filiation, Support, PA & Registry",
    "shortTitle": "Parental Authority",
    "title": "M15 · Parental Authority, Custody & Emancipation",
    "premise": "Who holds parental authority, custody, and civil liability over the minor child?",
    "provisions": "FC 209–236 · RA 6809 · RA 11648 · AM 22-09-15-SC",
    "color": "#22c55e",
    "nodes": [
      {
        "id": "M15_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC Arts. 176, 209–236",
        "title": "Is the dispute about Custody (Legitimate vs. Illegitimate), Substitute/Special PA Tort, or Property & Termination?",
        "summary": "Parental authority cannot be renounced/transferred except as authorized by law (FC 210; Sagala-Eslao). Paramount consideration is ALWAYS the best interest of the child.",
        "exceptions": [
          "Custody judgments are NEVER final/res judicata—always modifiable when circumstances change (Beckett v. Sarmiento; Dacasin)."
        ],
        "cases": [
          "Briones v. Miguel (2004)",
          "Gualberto (2005)",
          "Masbate v. Relucio (2018)",
          "Apolinario (2024)"
        ]
      },
      {
        "id": "M15_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 176, 211, 213",
        "title": "Are the parents MARRIED (Legitimate Child) or UNMARRIED (Illegitimate Child)?",
        "summary": "Legitimate = JOINT PA (father's decision prevails in disagreement unless court orders otherwise: FC 211). Illegitimate = SOLE PA of MOTHER (FC 176).",
        "exceptions": [
          "Masbate v. Relucio (2018): The over-7 child's choice rule (FC 213 par. 1) applies ONLY between MARRIED parents—NOT to illegitimate children!"
        ],
        "cases": [
          "Briones v. Miguel (2004)",
          "Gualberto v. Gualberto (2005)",
          "Masbate v. Relucio (2018)"
        ]
      },
      {
        "id": "M15_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "FC Arts. 214–219, 233 · RA 10165",
        "title": "Are parents dead/absent/unfit (Substitute PA — FC 216), OR was the minor under SCHOOL supervision (Special PA — FC 218–219)?",
        "summary": "Substitute PA (FC 216): surviving grandparent → oldest sibling >21 → actual custodian >21 (guided by best interest: Reyes v. Elquiero; Gabun v. Stolk, 2023). Special PA (FC 218–219): schools, admins & teachers during authorized activities.",
        "exceptions": [
          "Corporal Punishment Distinction (FC 233 & RA 10165 §7): BANNED for SPECIAL PA (schools/teachers: Rosales v. People) and FOSTER PARENTS—whereas SUBSTITUTE PA has same authority over child's person as parents!",
          "Filial Privilege (FC 215): waivable privilege (Invencion), applies strictly to bio/adoptive ascendants—NOT stepmothers (Lee v. CA)."
        ],
        "cases": [
          "Lee v. CA (2010)",
          "Rosales v. People (2014)",
          "Gabun v. Stolk Sr. (2023)",
          "Apolinario (2024)"
        ]
      },
      {
        "id": "M15_A1",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: TENDER-AGE / >7 CHOICE",
        "code": "FC Art. 213 · Gualberto (2005)",
        "title": "Married Parents: Under 7 → Mother (Unless Compelling Reasons); Over 7 → Child's Choice",
        "summary": "FC 213(2) Tender-Age Rule: No child under 7 separated from mother unless COMPELLING REASONS directly harm child (mother's lesbianism alone ≠ compelling reason: Gualberto, 2005). If >7, child's choice respected unless chosen parent is unfit (Espiritu v. CA).",
        "exceptions": [
          "Writ of Amparo is improper for child custody disputes (Caram v. Segui, 2014)—use Habeas Corpus (Bagtas)."
        ],
        "cases": [
          "Espiritu v. CA",
          "Gualberto v. Gualberto (2005)",
          "Caram v. Segui (2014)"
        ]
      },
      {
        "id": "M15_A2",
        "type": "answer-yes",
        "badge": "✅ ANSWER: MOTHER'S SOLE PA",
        "code": "FC Art. 176 · Briones · Masbate",
        "title": "Unmarried Parents: MOTHER Holds SOLE Parental Authority (Father = Visitation Only)",
        "summary": "Mother has sole PA & custody of illegitimate child even if recognized by father (Briones; Grande; Masbate, 2018), unless mother is proved unfit. Over-7 choice rule does NOT apply!",
        "exceptions": [
          "If mother is dead/unfit, substitute PA under FC 216 (grandparents/actual custodian) is governed by best interest of child (Masbate; Gabun v. Stolk, 2023)."
        ],
        "cases": [
          "Briones v. Miguel (2004)",
          "Grande v. Antonio (2014)",
          "Masbate v. Relucio (2018)",
          "Gabun v. Stolk Sr. (2023)"
        ]
      },
      {
        "id": "M15_A3",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: SCHOOL SOLIDARY LIABILITY",
        "code": "FC 218–219 · Apolinario (2024)",
        "title": "Special PA: School/Admins/Teachers PRINCIPALLY & SOLIDARILY Liable (Parents Subsidiarily)",
        "summary": "For torts caused by MINOR students under school supervision/authorized off-campus activities, school, admins & teachers are principally & solidarily liable unless they prove diligence of a good father of a family; parents subsidiarily liable (FC 218–219; Apolinario v. Heirs of Delos Santos, Nov. 27, 2024). For students OF AGE, apply NCC 2180 or culpa contractual (Amadora; PSBA; Saludaga).",
        "exceptions": [
          "Substitute PA follows FC 216 best-interest order; UK-based Filipino aunt appointed guardian in Santos v. Republic (2024)."
        ],
        "cases": [
          "Amadora v. CA",
          "PSBA v. CA",
          "Saludaga v. FEU",
          "Apolinario v. Heirs of Delos Santos (2024)"
        ]
      },
      {
        "id": "M15_A4",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: PROPERTY & EMANCIPATION",
        "code": "FC 225–236 · RA 6809 · Hebron · RA 9231",
        "title": "Admin Only Over Child's Property (Sale Without Court Order Void); PA Ends at 18",
        "summary": "Parents are joint legal guardians of minor's property (bond if >PHP 50k: FC 225) for ADMINISTRATION ONLY—disposition without court permission is VOID (Hebron v. Loyola; Lindain). Working child (RA 9231 §§12-B/C): max 20% to family; ≥30% trust fund if income ≥PHP 200k. Permanent termination: death, emancipation at 18 (RA 6809), or sexual abuse (FC 232, RA 11648).",
        "exceptions": [
          "Emancipation Nuance (FC 236 par. 3): Textually retains NCC 2180 vicarious liability for ages 18–21, though Legarda/Mawis/Vargas (Vol. 2 p. 12; Vol. 3 p. 123) opine it was impliedly repealed by RA 6809 & FC 221; parental consent for marriage 18–21 still applies (FC 14)!"
        ],
        "cases": [
          "Hebron v. Loyola (2010)",
          "Lindain v. CA",
          "De Guzman v. Perez (2006)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M15_Q1",
        "to": "M15_Q2",
        "type": "rule",
        "label": "Custody Dispute"
      },
      {
        "from": "M15_Q1",
        "to": "M15_Q3",
        "type": "exception",
        "label": "Substitute / Special PA"
      },
      {
        "from": "M15_Q1",
        "to": "M15_A4",
        "type": "rule",
        "label": "Child Property / Termination"
      },
      {
        "from": "M15_Q2",
        "to": "M15_A1",
        "type": "yes",
        "label": "Married · Legitimate"
      },
      {
        "from": "M15_Q2",
        "to": "M15_A2",
        "type": "exception",
        "label": "Unmarried · Illegitimate"
      },
      {
        "from": "M15_Q3",
        "to": "M15_A3",
        "type": "rule",
        "label": "Apply FC 216 / 218–219"
      }
    ],
    "timeline": [
      {
        "year": 2004,
        "case": "Briones v. Miguel",
        "node": "M15_A2",
        "doctrine": "Mother has sole PA over illegitimate child under FC 176 even if recognized by father."
      },
      {
        "year": 2005,
        "case": "Gualberto v. Gualberto",
        "node": "M15_A1",
        "doctrine": "Mother's lesbianism alone is NOT a compelling reason to override tender-age custody rule."
      },
      {
        "year": 2010,
        "case": "Lee v. CA / Hebron v. Loyola",
        "node": "M15_A4",
        "doctrine": "Filial privilege excludes stepmothers (Lee); parental property power is admin only—sale w/o court order is void (Hebron)."
      },
      {
        "year": 2018,
        "case": "Masbate v. Relucio",
        "node": "M15_A2",
        "doctrine": "Over-7 child's choice (FC 213) applies ONLY to married parents, NOT illegitimate children."
      },
      {
        "year": 2023,
        "case": "Gabun v. Stolk Sr.",
        "node": "M15_A2",
        "doctrine": "Best interest of child controls substitute PA disputes under FC 216."
      },
      {
        "year": 2024,
        "case": "Apolinario v. Heirs of Delos Santos",
        "node": "M15_A3",
        "doctrine": "Clarified special PA and principal/solidary tort liability of schools & teachers under FC 218–219."
      }
    ]
  },
  {
    "id": "M16",
    "pillar": "Pillar IV: Filiation, Support, PA & Registry",
    "shortTitle": "Summary, Surnames & Registry",
    "title": "M16 · Summary Proceedings, Surnames, Absence, Funerals & Civil Register",
    "premise": "Which remedy governs absence, funerals, surnames, or civil registry corrections?",
    "provisions": "FC 238–253 · NCC 305–310, 364–413 · RA 9048/10172 · Rules 103 & 108",
    "color": "#f472b6",
    "nodes": [
      {
        "id": "M16_Q1",
        "type": "root-question",
        "badge": "❓ ROOT PREMISE",
        "code": "FC 238–253 · NCC 305–413",
        "title": "Is the issue about Absence/Summary Proceedings & Funerals, OR Surnames & Civil Registry Correction?",
        "summary": "Route between Summary Proceedings/Absence/Funerals (FC 238–253, NCC 305–310, 381–396) and Name/Civil Registry Remedies (NCC 364–380, RA 9048/10172, Rules 103 & 108).",
        "exceptions": [
          "Summary proceedings under FC 238–253 are IMMEDIATELY FINAL & EXECUTORY—remedy is Rule 65 Certiorari, NOT ordinary appeal (Republic v. Granada)!"
        ],
        "cases": [
          "Valino v. Adriano (2014)",
          "Alanis v. CA (2020)",
          "Silverio / Cagandahan",
          "Ordaneza (2021)"
        ]
      },
      {
        "id": "M16_Q2",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "NCC 305–310, 381–396 · FC 41",
        "title": "Is this an Absence/Presumptive Death question, OR a Funeral/Burial Dispute?",
        "summary": "Absence stages: Provisional (<2 yrs, NCC 381), Declared Absence (2 yrs / 5 yrs w/ admin, effective 6 mos after publication: NCC 384, 386), Presumed Death (7 yrs general / 10 yrs succession—OR 5 yrs if disappeared AFTER age 75—/ 4 yrs danger: NCC 390–391).",
        "exceptions": [
          "No independent court declaration of presumptive death is needed for succession/benefits (Reyes v. Alejandro; Matias, 2018)—ONLY FC 41 remarriage requires a court decree!"
        ],
        "cases": [
          "Reyes v. Alejandro",
          "Matias v. Republic (2018)",
          "Eugenio v. Velez",
          "Valino v. Adriano (2014)"
        ]
      },
      {
        "id": "M16_Q3",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "RA 9048/10172 · Rules 103 & 108",
        "title": "Is the civil registry entry clerical/first name/day-month/patently clerical sex, a SURNAME change, or a SUBSTANTIAL correction?",
        "summary": "Pick the exact forum—exhaustion of administrative remedies under RA 9048/10172 is mandatory for post-Aug 15, 2012 filings (Republic v. Sali, 2017).",
        "exceptions": [
          "Changing YEAR of birth is NEVER administrative—ALWAYS adversarial Rule 108!"
        ],
        "cases": [
          "Republic v. Sali (2017)",
          "Republic v. Gallo (2018)",
          "Alanis v. CA (2020)",
          "Republic v. Olaybar (2014)"
        ]
      },
      {
        "id": "M16_Q4",
        "type": "question",
        "badge": "❓ SUB-QUESTION",
        "code": "Rule 108 · Silverio vs. Cagandahan · Braza",
        "title": "For Substantial Rule 108 Correction: Is it barred (Post-op SRS, Collateral Nullity, or Mother Impugning Legitimacy)?",
        "summary": "Adversarial Rule 108 requires impleading LCR + ALL interested parties + 3-week publication (Republic v. Valencia).",
        "exceptions": [
          "Intersex (CAH) natural biological development = GRANTED (Cagandahan); post-op SRS = DENIED (Silverio). Identity-theft marriage with no ceremony = GRANTED (Olaybar); actual marriage/legitimacy = BARRED (Braza; Ordoña, 2021)."
        ],
        "cases": [
          "Silverio (2007)",
          "Cagandahan (2008)",
          "Braza (2009)",
          "Olaybar (2014)",
          "Ordoña (2021)"
        ]
      },
      {
        "id": "M16_A1",
        "type": "answer-cond",
        "badge": "⚡ ANSWER: ABSENCE & FUNERALS",
        "code": "NCC 305–310, 381–396 · Valino (2014)",
        "title": "Absence Follows NCC 381–396 (Only FC 41 Needs Decree); Legal Spouse Prevails Over Live-In for Funerals!",
        "summary": "(1) Presumptive death under NCC 390–391 arises by operation of law (7 yrs general / 10 yrs succession / 5 yrs if >75 yrs old / 4 yrs danger). (2) Funerals (NCC 305 & FC 199): Legal wife (even if separated in fact) has superior burial right over common-law partner (Valino v. Adriano, 2014; Eugenio v. Velez).",
        "exceptions": [
          "Decedent's wishes under NCC 307 must be express/testamentary and cannot override NCC 305."
        ],
        "cases": [
          "Reyes v. Alejandro",
          "Eugenio v. Velez",
          "Valino v. Adriano (2014)"
        ]
      },
      {
        "id": "M16_A2",
        "type": "answer-yes",
        "badge": "✅ ANSWER: ADMIN (RA 9048/10172)",
        "code": "RA 9048 · RA 10172 · Sali · Gallo",
        "title": "File ADMINISTRATIVELY With Local Civil Registrar (No Court Action)",
        "summary": "Covers: (1) Clerical/typographical typos; (2) Change of FIRST NAME/nickname; (3) Day & month of birth (NOT year!); (4) Patently clerical SEX error backed by accredited gov't physician cert of no sex change. Mandatory primary jurisdiction post-Aug 15, 2012 (Republic v. Sali, 2017).",
        "exceptions": [
          "Republic v. Gallo (2018) allowed Rule 108 for sex only because petition was filed BEFORE RA 10172 took effect."
        ],
        "cases": [
          "Republic v. Sali (2017)",
          "Republic v. Gallo (2018)",
          "Bartolome v. Republic (2019)"
        ]
      },
      {
        "id": "M16_A3",
        "type": "answer-yes",
        "badge": "✅ ANSWER: JUDICIAL RULE 103",
        "code": "Rule 103 · NCC 364 · Alanis (2020)",
        "title": "File Judicial Rule 103 Petition (Change of Surname / Full Name)",
        "summary": "Requires proper & reasonable cause + 3-week publication listing ALL names/aliases (Republic v. Marcos). Legitimate child may choose MOTHER'S surname—'principally' in NCC 364 does NOT mean 'exclusively' (Alanis v. CA, 2020; Francis Luigi Santos v. Republic, 2021).",
        "exceptions": [
          "Married woman's use of husband's surname is optional (NCC 370; Yasin; Remo v. DFA)."
        ],
        "cases": [
          "Republic v. Marcos",
          "Alanis v. CA (2020)",
          "Francis Luigi Santos v. Republic (2021)"
        ]
      },
      {
        "id": "M16_A4",
        "type": "answer-yes",
        "badge": "✅ ANSWER: ADVERSARIAL RULE 108",
        "code": "Rule 108 · Valencia · Cagandahan · Ordaneza",
        "title": "GRANTED via ADVERSARIAL Rule 108 (Implead LCR + All Interested Parties + Publication)",
        "summary": "Proper for year of birth, citizenship, intersex CAH sex/name (Cagandahan), foreign divorce recognition & civil status annotation (Ordaneza; Johansen, 2021), and canceling a totally fictitious identity-theft marriage where no ceremony occurred (Olaybar, 2014).",
        "exceptions": [
          "Failure to implead indispensable parties is fatal unless cured by publication + actual notice/participation (Almojuela)."
        ],
        "cases": [
          "Republic v. Valencia",
          "Cagandahan (2008)",
          "Olaybar (2014)",
          "Ordaneza (2021)",
          "Johansen (2021)"
        ]
      },
      {
        "id": "M16_A5",
        "type": "answer-no",
        "badge": "⛔ ANSWER: BARRED UNDER RULE 108",
        "code": "Silverio · Braza · Ordoña (2021)",
        "title": "DENIED — Cannot Use Rule 108 for Post-Op Sex Change or Collateral Status Attack",
        "summary": "(1) Post-op sex reassignment surgery cannot change sex/first name absent enabling law (Silverio v. Republic, 2007). (2) Rule 108 CANNOT collaterally nullify an actual marriage (Braza) or allow a mother to impugn her marital child's legitimacy (Ordoña v. LCR Pasig, 2021 En Banc).",
        "exceptions": [
          "Use direct nullity action (AM 02-11-10-SC) or husband's direct FC 170 impugnment instead."
        ],
        "cases": [
          "Silverio v. Republic (2007)",
          "Braza v. City Civil Registrar (2009)",
          "Ordoña v. LCR Pasig (2021 En Banc)"
        ]
      }
    ],
    "edges": [
      {
        "from": "M16_Q1",
        "to": "M16_Q2",
        "type": "rule",
        "label": "Absence / Summary / Funerals"
      },
      {
        "from": "M16_Q1",
        "to": "M16_Q3",
        "type": "rule",
        "label": "Surnames / Civil Register"
      },
      {
        "from": "M16_Q2",
        "to": "M16_A1",
        "type": "rule",
        "label": "Apply NCC 305 / 381–396"
      },
      {
        "from": "M16_Q3",
        "to": "M16_A2",
        "type": "yes",
        "label": "Clerical / 1st Name / Day-Mo / Clerical Sex"
      },
      {
        "from": "M16_Q3",
        "to": "M16_A3",
        "type": "rule",
        "label": "Surname Change (Rule 103)"
      },
      {
        "from": "M16_Q3",
        "to": "M16_Q4",
        "type": "exception",
        "label": "Substantial Entry (Rule 108)"
      },
      {
        "from": "M16_Q4",
        "to": "M16_A4",
        "type": "yes",
        "label": "NO · Proper Substantial Correction"
      },
      {
        "from": "M16_Q4",
        "to": "M16_A5",
        "type": "exception",
        "label": "YES · Silverio / Braza / Ordoña Bar"
      }
    ],
    "timeline": [
      {
        "year": 2007,
        "case": "Silverio v. Republic",
        "node": "M16_A5",
        "doctrine": "No law allows changing sex/first name in birth certificate due to sex reassignment surgery."
      },
      {
        "year": 2008,
        "case": "Republic v. Cagandahan",
        "node": "M16_A4",
        "doctrine": "Intersex (CAH) person allowed to change sex & name to match natural biological choice."
      },
      {
        "year": 2009,
        "case": "Braza v. City Civil Registrar",
        "node": "M16_A5",
        "doctrine": "Rule 108 cannot collaterally nullify an actual marriage or adjudicate legitimacy."
      },
      {
        "year": 2014,
        "case": "Valino v. Adriano",
        "node": "M16_A1",
        "doctrine": "Legal wife has superior right over live-in partner to decide funeral/burial under NCC 305 & FC 199."
      },
      {
        "year": 2014,
        "case": "Republic v. Olaybar",
        "node": "M16_A4",
        "doctrine": "Rule 108 may cancel a fictitious identity-theft marriage entry where no ceremony ever occurred."
      },
      {
        "year": 2020,
        "case": "Alanis v. CA",
        "node": "M16_A3",
        "doctrine": "NCC 364 'principally' does NOT restrict legitimate children exclusively to father's surname."
      },
      {
        "year": 2021,
        "case": "Ordaneza / Johansen",
        "node": "M16_A4",
        "doctrine": "Foreign divorce recognition and civil status annotation may proceed via adversarial Rule 108."
      }
    ]
  }
];
