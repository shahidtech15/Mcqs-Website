/**
 * Official AD FIA (BS-17) & Inspector FIA (BS-16) 84-Topic Master Syllabus Dataset
 * Covers all 6 Major Sections and 84 Sub-Topics with Important Information, Key Exam Facts,
 * and 336 Topic-Wise Solved MCQs.
 */
(function (global) {
  'use strict';

  const FIA_SYLLABUS_SECTIONS = [
  {
    "id": "english",
    "num": "I",
    "title": "ENGLISH",
    "icon": "fa-spell-check",
    "color": "#2563eb",
    "description": "Official 10 English sub-topics for FIA Assistant Director (BS-17) & Inspector (BS-16): Sentence Completion, Vocabulary, Antonyms, Synonyms, Comprehension, Sentence Correction, Précis Writing, Report Writing, Idioms, and Pair of Words.",
    "topics": [
      {
        "id": "eng_1",
        "no": 1,
        "title": "Completion of Sentence",
        "summary": "Tests contextual grammar, fixed prepositions, conjunctions, conditionals, and logical coherence in official sentences.",
        "facts": [
          "Type-3 Conditional: 'If + Past Perfect (had + V3)' pairs with 'would have + V3'.",
          "Correlative conjunctions: 'No sooner... than', 'Hardly/Scarcely... when', 'Neither... nor', 'Not only... but also'.",
          "Fixed prepositions: acquitted of, comply with, abide by, conducive to, impervious to, commensurate with, inveigh against.",
          "Subjunctive mood after 'as if / as though / wish': use 'were' for all persons (e.g., 'He acts as if he were the director')."
        ],
        "mcqs": [
          {
            "q": "He was acquitted _____ all charges of corruption by the special court.",
            "a": "from",
            "b": "of",
            "c": "by",
            "d": "with",
            "ans": "B",
            "exp": "'Acquitted' always takes the fixed preposition 'of'.",
            "_id": "fia84_eng_1_q1"
          },
          {
            "q": "No sooner had the FIA team reached the premises _____ the suspects attempted to flee.",
            "a": "when",
            "b": "then",
            "c": "than",
            "d": "before",
            "ans": "C",
            "exp": "'No sooner' is always followed by the conjunction 'than'.",
            "_id": "fia84_eng_1_q2"
          },
          {
            "q": "If the witness _____ earlier, the investigation would have concluded on time.",
            "a": "testified",
            "b": "had testified",
            "c": "has testified",
            "d": "would testify",
            "ans": "B",
            "exp": "Third conditional requires 'If + had + past participle' in the if-clause.",
            "_id": "fia84_eng_1_q3"
          },
          {
            "q": "His extravagant lifestyle is hardly commensurate _____ his declared monthly salary.",
            "a": "to",
            "b": "with",
            "c": "for",
            "d": "upon",
            "ans": "B",
            "exp": "'Commensurate' takes the fixed preposition 'with'.",
            "_id": "fia84_eng_1_q4"
          }
        ]
      },
      {
        "id": "eng_2",
        "no": 2,
        "title": "Vocabulary",
        "summary": "Covers high-frequency academic, legal, investigative, and Latin/Greek root vocabulary tested in FPSC one-paper exams.",
        "facts": [
          "Legal/FIA terms: Subpoena (writ commanding appearance), Embezzlement (misappropriation of entrusted funds), Extradition (surrender of fugitive), Perjury (lying under oath).",
          "One-word roots: 'Mal-' (bad: malfeasance), 'Bene-' (good: benevolent), 'Ver-' (truth: veracity), 'Loqu-' (speak: loquacious).",
          "Philistine: hostile/indifferent to arts; Mountebank: swindler/charlatan; Panegyric: formal public praise.",
          "Abstemious: moderate in eating/drinking; Fastidious: meticulous about details; Garrulous: excessively talkative."
        ],
        "mcqs": [
          {
            "q": "A formal writ ordering a person to attend a court or investigation inquiry is called:",
            "a": "Affidavit",
            "b": "Subpoena",
            "c": "Caveat",
            "d": "Indictment",
            "ans": "B",
            "exp": "A subpoena commands a witness to appear or produce evidence before an authority.",
            "_id": "fia84_eng_2_q1"
          },
          {
            "q": "A person who is indifferent or hostile to culture and the arts is known as a:",
            "a": "Connoisseur",
            "b": "Philistine",
            "c": "Dilettante",
            "d": "Aesthete",
            "ans": "B",
            "exp": "'Philistine' denotes a person indifferent or hostile to artistic and cultural values.",
            "_id": "fia84_eng_2_q2"
          },
          {
            "q": "Misconduct or wrongdoing committed especially by a public official is termed:",
            "a": "Benevolence",
            "b": "Malfeasance",
            "c": "Jurisprudence",
            "d": "Probity",
            "ans": "B",
            "exp": "'Malfeasance' is unlawful or dishonest conduct by a public officeholder.",
            "_id": "fia84_eng_2_q3"
          },
          {
            "q": "A formal public speech or written tribute delivered in high praise of a person is a:",
            "a": "Polemic",
            "b": "Panegyric",
            "c": "Parody",
            "d": "Diatribe",
            "ans": "B",
            "exp": "'Panegyric' means a formal eulogy or public tribute of high praise.",
            "_id": "fia84_eng_2_q4"
          }
        ]
      },
      {
        "id": "eng_3",
        "no": 3,
        "title": "Antonyms",
        "summary": "Tests words of opposite meaning using tone-polarity, prefixes, and contextual contrast.",
        "facts": [
          "Capricious (fickle) ↔ Steadfast; Alacrity (eager readiness) ↔ Apathy (indifference).",
          "Mitigate (lessen severity) ↔ Exacerbate / Aggravate (worsen).",
          "Parsimonious / Penurious (stingy) ↔ Extravagant / Munificent (generous).",
          "Audacious (bold) ↔ Timid / Diffident; Laconic (brief) ↔ Verbose / Loquacious; Frugal ↔ Prodigal."
        ],
        "mcqs": [
          {
            "q": "Choose the word most nearly OPPOSITE in meaning to 'MITIGATE':",
            "a": "Alleviate",
            "b": "Assuage",
            "c": "Exacerbate",
            "d": "Mollify",
            "ans": "C",
            "exp": "'Mitigate' means to make less severe; 'exacerbate' means to make worse.",
            "_id": "fia84_eng_3_q1"
          },
          {
            "q": "What is the antonym of 'ALACRITY'?",
            "a": "Eagerness",
            "b": "Briskness",
            "c": "Apathy",
            "d": "Zeal",
            "ans": "C",
            "exp": "'Alacrity' is cheerful readiness; 'apathy' is lack of interest or concern.",
            "_id": "fia84_eng_3_q2"
          },
          {
            "q": "What is the antonym of 'PARSIMONIOUS'?",
            "a": "Frugal",
            "b": "Stingy",
            "c": "Extravagant",
            "d": "Penurious",
            "ans": "C",
            "exp": "'Parsimonious' means extremely frugal/stingy; 'extravagant' is its antonym.",
            "_id": "fia84_eng_3_q3"
          },
          {
            "q": "Choose the antonym of 'CAPRICIOUS':",
            "a": "Whimsical",
            "b": "Fickle",
            "c": "Steadfast",
            "d": "Volatile",
            "ans": "C",
            "exp": "'Capricious' means unpredictable; 'steadfast' means resolute and unwavering.",
            "_id": "fia84_eng_3_q4"
          }
        ]
      },
      {
        "id": "eng_4",
        "no": 4,
        "title": "Synonyms",
        "summary": "Tests words of closest similarity in meaning across FPSC CSS MPT, FIA AD, and Inspector past papers.",
        "facts": [
          "Loquacious = Garrulous (talkative); Recalcitrant = Defiant / Obstinate (uncooperative).",
          "Arcane = Esoteric / Obscure (known by few); Succinct = Concise / Terse / Laconic (brief and clear).",
          "Lucid = Limpid / Pellucid / Clear; Pugnacious = Belligerent / Truculent (eager to fight).",
          "Ephemeral = Transient / Fleeting (short-lived); Ubiquitous = Omnipresent; Pragmatic = Practical."
        ],
        "mcqs": [
          {
            "q": "Which of the following is most nearly synonymous with 'RECALCITRANT'?",
            "a": "Defiant",
            "b": "Compliant",
            "c": "Ephemeral",
            "d": "Docile",
            "ans": "A",
            "exp": "'Recalcitrant' means obstinately defiant of authority or restraint.",
            "_id": "fia84_eng_4_q1"
          },
          {
            "q": "Which word is closest in meaning to 'ARCANE'?",
            "a": "Genuine",
            "b": "Obscure",
            "c": "Permanent",
            "d": "Public",
            "ans": "B",
            "exp": "'Arcane' means mysterious, esoteric, or obscure.",
            "_id": "fia84_eng_4_q2"
          },
          {
            "q": "Select the synonym of 'SUCCINCT':",
            "a": "Verbose",
            "b": "Concise",
            "c": "Ambiguous",
            "d": "Circuitous",
            "ans": "B",
            "exp": "'Succinct' means expressed briefly and clearly (concise).",
            "_id": "fia84_eng_4_q3"
          },
          {
            "q": "Select the synonym of 'PUGNACIOUS':",
            "a": "Placid",
            "b": "Docile",
            "c": "Belligerent",
            "d": "Diffident",
            "ans": "C",
            "exp": "'Pugnacious' means quick to argue or fight (belligerent).",
            "_id": "fia84_eng_4_q4"
          }
        ]
      },
      {
        "id": "eng_5",
        "no": 5,
        "title": "Comprehension on the Base of Given Para",
        "summary": "Evaluates reading accuracy, central thesis identification, inference, author's tone, and vocabulary-in-context.",
        "facts": [
          "Central Idea / Title: Always reflects the overarching thesis of the whole passage, never a minor single-sentence detail.",
          "Inference Rule: Must be logically deducible from stated premises without importing outside assumptions.",
          "Tone markers: Objective/Analytical (neutral facts), Didactic (instructional), Satirical/Ironical (mocking), Laudatory (praising).",
          "Transition cues: 'However/Nevertheless' signals contrast; 'Consequently/Thus' signals cause-and-effect conclusion."
        ],
        "mcqs": [
          {
            "q": "In reading comprehension, a valid 'inference' from a passage is a statement that:",
            "a": "Repeats the first sentence word-for-word",
            "b": "Is logically implied by the facts stated in the passage",
            "c": "Contradicts the author's main thesis",
            "d": "Introduces external opinions unrelated to the text",
            "ans": "B",
            "exp": "An inference is an unstated conclusion that follows logically from evidence in the text.",
            "_id": "fia84_eng_5_q1"
          },
          {
            "q": "If an author presents both merits and demerits of a policy using verifiable data without emotional bias, the tone of the passage is:",
            "a": "Sarcastic",
            "b": "Objective and Analytical",
            "c": "Dogmatic",
            "d": "Belligerent",
            "ans": "B",
            "exp": "Presenting balanced facts without prejudice indicates an objective, analytical tone.",
            "_id": "fia84_eng_5_q2"
          },
          {
            "q": "Which transition word in a paragraph signals a contrast or counter-argument to the preceding point?",
            "a": "Furthermore",
            "b": "Consequently",
            "c": "Nevertheless",
            "d": "Similarly",
            "ans": "C",
            "exp": "'Nevertheless' (like 'however' and 'nonetheless') introduces a contrasting point.",
            "_id": "fia84_eng_5_q3"
          },
          {
            "q": "The best title for a comprehension passage is one that:",
            "a": "Is the longest sentence in the paragraph",
            "b": "Captures the central theme without being too broad or too narrow",
            "c": "Focuses only on an example in the last line",
            "d": "Uses figurative slang",
            "ans": "B",
            "exp": "A good title encapsulates the scope and thesis of the entire passage.",
            "_id": "fia84_eng_5_q4"
          }
        ]
      },
      {
        "id": "eng_6",
        "no": 6,
        "title": "Sentence Correction",
        "summary": "Identifies grammatical errors in subject-verb agreement, dangling modifiers, parallelism, pronouns, and tense sequence.",
        "facts": [
          "Proximity Rule ('Neither... nor' / 'Either... or'): Verb agrees with the closer subject.",
          "Additive phrases ('along with', 'as well as', 'together with', 'accompanied by'): Verb agrees with the first (main) subject.",
          "'One of the + Plural Noun + who/that': takes a plural verb, unless preceded by 'the only one of'.",
          "Verbs of perception/thinking (know, believe, resemble, own, understand) do not normally take continuous (-ing) form."
        ],
        "mcqs": [
          {
            "q": "Choose the grammatically correct sentence:",
            "a": "Neither the Director nor his assistants was present at the briefing.",
            "b": "Neither the Director nor his assistants were present at the briefing.",
            "c": "Neither the Director or his assistants were present at the briefing.",
            "d": "Neither the Director nor his assistants is present at the briefing.",
            "ans": "B",
            "exp": "With 'neither... nor', the verb agrees with the nearer subject ('assistants' = plural -> 'were').",
            "_id": "fia84_eng_6_q1"
          },
          {
            "q": "Identify the correct sentence:",
            "a": "The Inspector, along with two constables, have arrested the culprit.",
            "b": "The Inspector, along with two constables, has arrested the culprit.",
            "c": "The Inspector, along with two constables, were arresting the culprit.",
            "d": "The Inspector, along with two constables, are arresting the culprit.",
            "ans": "B",
            "exp": "Parenthetical phrases like 'along with' do not alter the singular subject 'The Inspector' ('has').",
            "_id": "fia84_eng_6_q2"
          },
          {
            "q": "Choose the correct sentence:",
            "a": "Each of the shortlisted candidates have submitted their original certificates.",
            "b": "Each of the shortlisted candidates has submitted his or her original certificates.",
            "c": "Each of the shortlisted candidate has submitted original certificates.",
            "d": "Each shortlisted candidates have submitted certificates.",
            "ans": "B",
            "exp": "'Each of + plural noun' is grammatically singular and requires singular verb 'has'.",
            "_id": "fia84_eng_6_q3"
          },
          {
            "q": "Choose the correct sentence:",
            "a": "Walking down the corridor, the confidential file was found on the floor.",
            "b": "While I was walking down the corridor, I found the confidential file on the floor.",
            "c": "Walking down the corridor, the floor had the confidential file.",
            "d": "Having walked down the corridor, the file was found.",
            "ans": "B",
            "exp": "Option A has a dangling participle ('file' wasn't walking); Option B supplies the true subject 'I'.",
            "_id": "fia84_eng_6_q4"
          }
        ]
      },
      {
        "id": "eng_7",
        "no": 7,
        "title": "Précis Writing (Precise Writing)",
        "summary": "Condenses a passage into exactly one-third (1/3) of its original length in indirect speech, third person, and own words.",
        "facts": [
          "Length Rule: Exactly 1/3 of the original word count (±5 words), written as a single continuous paragraph.",
          "Voice & Person: Always written in Third Person ('he/she/they/the author') and Indirect (Reported) Speech.",
          "Exclusions: Omit quotations, examples, proverbs, rhetorical questions, repetitions, and personal opinions.",
          "Title Requirement: Every précis must carry a short, apt title (4–7 words) reflecting the core thesis."
        ],
        "mcqs": [
          {
            "q": "What is the standard target length of an official précis in competitive examinations?",
            "a": "One-half (1/2) of the original passage",
            "b": "One-third (1/3) of the original passage",
            "c": "Two-thirds (2/3) of the original passage",
            "d": "One-fifth (1/5) of the original passage",
            "ans": "B",
            "exp": "A standard précis compresses a passage to approximately one-third (1/3) of its original word count.",
            "_id": "fia84_eng_7_q1"
          },
          {
            "q": "In which grammatical person and speech should a standard précis be written?",
            "a": "First person and direct speech",
            "b": "Second person and active imperative",
            "c": "Third person and indirect (reported) speech",
            "d": "First person plural with direct quotations",
            "ans": "C",
            "exp": "A précis is always written in the third person and indirect speech using the candidate's own words.",
            "_id": "fia84_eng_7_q2"
          },
          {
            "q": "Which of the following must be EXCLUDED when writing a précis?",
            "a": "The central argument of the passage",
            "b": "Ornamental examples, proverbs, direct quotes, and personal commentary",
            "c": "A suitable title",
            "d": "Logical connection between main ideas",
            "ans": "B",
            "exp": "Illustrations, anecdotes, direct quotations, and personal opinions are excluded from a précis.",
            "_id": "fia84_eng_7_q3"
          },
          {
            "q": "How many paragraphs should a standard examination précis contain?",
            "a": "As many paragraphs as the original passage",
            "b": "A single, well-knit continuous paragraph",
            "c": "At least three paragraphs with bullet points",
            "d": "A numbered list of sentences",
            "ans": "B",
            "exp": "A standard précis is written as a single continuous paragraph.",
            "_id": "fia84_eng_7_q4"
          }
        ]
      },
      {
        "id": "eng_8",
        "no": 8,
        "title": "Report Writing",
        "summary": "Covers formal investigative reports, FIR/inquiry formats, official memoranda, and police/agency situation reports.",
        "facts": [
          "Core Structure of an Official FIA/Inquiry Report: Title/Heading -> Terms of Reference (Background) -> Methodology/Inquiry Findings -> Conclusions -> Actionable Recommendations -> Signature & Date.",
          "Tone & Style: Impersonal, factual, chronological, unambiguous, and supported by documentary/forensic evidence.",
          "5Ws & 1H of Investigative Reporting: Who, What, When, Where, Why, and How.",
          "Types of Reports: First Information / Preliminary Inquiry Report, Progress/Interim Report, Final Investigation Report (Challan/Closure)."
        ],
        "mcqs": [
          {
            "q": "Which section of an official investigation report outlines the mandate, scope, and authority under which the inquiry was initiated?",
            "a": "Executive Recommendations",
            "b": "Terms of Reference (ToR)",
            "c": "Appendices and Annexures",
            "d": "Bibliography",
            "ans": "B",
            "exp": "The Terms of Reference (ToR) define the authority, scope, and objectives of an official inquiry report.",
            "_id": "fia84_eng_8_q1"
          },
          {
            "q": "What is the appropriate tone and style of an official FIA inquiry report?",
            "a": "Emotional, persuasive, and colloquial",
            "b": "Objective, factual, concise, and evidence-based",
            "c": "Poetic and figurative",
            "d": "Speculative and anonymous",
            "ans": "B",
            "exp": "Official investigative reports must be impartial, factual, clear, and supported by evidence.",
            "_id": "fia84_eng_8_q2"
          },
          {
            "q": "In investigative report writing, the 'Findings' section should present:",
            "a": "Unverified rumors",
            "b": "Facts and evidence established during the inquiry in logical/chronological order",
            "c": "Only the personal biography of the investigator",
            "d": "Blanket policy wishes without evidence",
            "ans": "B",
            "exp": "Findings strictly record verified facts and evidence uncovered during the investigation.",
            "_id": "fia84_eng_8_q3"
          },
          {
            "q": "Which section immediately follows the 'Conclusions' in an actionable administrative or inquiry report?",
            "a": "Table of Contents",
            "b": "Recommendations / Proposed Action",
            "c": "Title Page",
            "d": "Glossary",
            "ans": "B",
            "exp": "Actionable recommendations follow logically from the conclusions of the inquiry.",
            "_id": "fia84_eng_8_q4"
          }
        ]
      },
      {
        "id": "eng_9",
        "no": 9,
        "title": "Idioms",
        "summary": "High-yield English idioms and phrasal expressions frequently tested in FPSC AD FIA and Inspector papers.",
        "facts": [
          "To wash dirty linen in public: discuss private/embarrassing matters openly.",
          "To cross the Rubicon: make an irrevocable decision; A Hobson's choice: take-it-or-leave-it (no real alternative).",
          "By the skin of one's teeth: narrowly escape disaster; A fly in the ointment: minor flaw spoiling a good thing.",
          "To gild the lily: unnecessarily ornament something already complete; To smell a rat: suspect trickery or deception."
        ],
        "mcqs": [
          {
            "q": "What does the idiom 'To cross the Rubicon' mean?",
            "a": "To embark on a sea voyage",
            "b": "To make an irrevocable decision committing one to a course of action",
            "c": "To betray a colleague",
            "d": "To postpone an investigation",
            "ans": "B",
            "exp": "'To cross the Rubicon' means to pass a point of no return.",
            "_id": "fia84_eng_9_q1"
          },
          {
            "q": "What does 'A Hobson's choice' signify?",
            "a": "A choice between two equally lucrative offers",
            "b": "An apparent free choice where only one option is actually offered (take it or leave it)",
            "c": "A hasty decision",
            "d": "A unanimous vote",
            "ans": "B",
            "exp": "A Hobson's choice offers no real alternative—one must accept what is offered or nothing.",
            "_id": "fia84_eng_9_q2"
          },
          {
            "q": "The idiom 'By the skin of one's teeth' means:",
            "a": "With great physical strength",
            "b": "Narrowly or barely escaping a failure or disaster",
            "c": "With thorough preparation",
            "d": "At great financial cost",
            "ans": "B",
            "exp": "'By the skin of one's teeth' means by an extremely narrow margin.",
            "_id": "fia84_eng_9_q3"
          },
          {
            "q": "What does 'To wash dirty linen in public' mean?",
            "a": "To expose municipal corruption",
            "b": "To discuss private or embarrassing personal matters in front of strangers",
            "c": "To launder illicit money",
            "d": "To apologize publicly",
            "ans": "B",
            "exp": "It means airing private quarrels or embarrassing domestic matters in public.",
            "_id": "fia84_eng_9_q4"
          }
        ]
      },
      {
        "id": "eng_10",
        "no": 10,
        "title": "Pair of Words (Pire of Words)",
        "summary": "Distinguishes homophones and paronyms (confusable word pairs) tested in FPSC/CSS composition and one-paper MCQs.",
        "facts": [
          "Affect (verb: influence) vs. Effect (noun: result; verb: bring about, e.g., 'effect a change').",
          "Illicit (unlawful) vs. Elicit (draw out information/response during interrogation).",
          "Statute (written law passed by legislature) vs. Statue (sculpted figure); Stationary (not moving) vs. Stationery (writing materials).",
          "Principal (head/chief; main sum of money) vs. Principle (fundamental rule/doctrine); Persecute (oppress) vs. Prosecute (institute legal proceedings)."
        ],
        "mcqs": [
          {
            "q": "Choose the correct pair to fill in the blanks: 'The investigator managed to _____ a confession regarding the _____ trade.'",
            "a": "illicit, elicit",
            "b": "elicit, illicit",
            "c": "elicit, elisit",
            "d": "illicit, illisit",
            "ans": "B",
            "exp": "'Elicit' (verb) means to draw out a response; 'illicit' (adjective) means unlawful.",
            "_id": "fia84_eng_10_q1"
          },
          {
            "q": "Under Section 3 of the _____, the agency is empowered to _____ offenders in a court of law.",
            "a": "Statue, persecute",
            "b": "Statute, prosecute",
            "c": "Statute, persecute",
            "d": "Statue, prosecute",
            "ans": "B",
            "exp": "A 'statute' is an Act of Parliament; to 'prosecute' is to bring legal proceedings against an offender.",
            "_id": "fia84_eng_10_q2"
          },
          {
            "q": "The police van remained _____ outside the _____ shop.",
            "a": "stationery, stationary",
            "b": "stationary, stationery",
            "c": "stationary, stationary",
            "d": "stationery, stationery",
            "ans": "B",
            "exp": "'Stationary' (with 'a') means standing still; 'stationery' (with 'e') means writing materials/paper.",
            "_id": "fia84_eng_10_q3"
          },
          {
            "q": "The _____ of the college is a man of strict moral _____.",
            "a": "Principle, principal",
            "b": "Principal, principles",
            "c": "Principals, principle",
            "d": "Principle, principles",
            "ans": "B",
            "exp": "'Principal' means head of an institution; 'principles' are moral rules or truths.",
            "_id": "fia84_eng_10_q4"
          }
        ]
      }
    ]
  },
  {
    "id": "pak_studies",
    "num": "II",
    "title": "PAKISTAN STUDIES",
    "icon": "fa-flag",
    "color": "#047857",
    "description": "Complete 23 Pakistan Studies sub-topics from the official FIA AD & Inspector syllabus: Geography, Dams, Deserts, Mountains, Ports, Forests, Wars, Leaders, Heads of Institutions, Constitutional Amendments, Islamic Provisions, Economy/CPEC, Quaid-e-Azam, Allama Iqbal, Treaties, Pakistan Movement, Elections, Sports, National Symbols, Kashmir, Agriculture, Scientists, and Books.",
    "topics": [
      {
        "id": "pak_1",
        "no": 1,
        "title": "Geography of Pakistan",
        "summary": "Covers Pakistan's coordinates, total area, international borders, coastline, and physical divisions.",
        "facts": [
          "Location: 23°35' to 37°05' North Latitude and 60°50' to 77°50' East Longitude; Total Area: 796,096 sq. km (881,913 sq. km with AJK & GB).",
          "Borders: Afghanistan (Durand Line, 1893 — 2,611 km / 2,670 km), India (Radcliffe Line, 1947 — ~2,100 km + LoC/Working Boundary = ~3,190 km), Iran (Goldsmid Line — 909 km), China (599 km, Sino-Pak Agreement March 2, 1963).",
          "Coastline: ~1,046 km along the Arabian Sea (Makran Coast in Balochistan ~770 km + Sindh Coast ~276 km).",
          "Wakhan Corridor: Narrow 16–64 km strip of Afghanistan separating Pakistan (Chitral/GB) from Tajikistan (crossed via Broghil/Dorah Pass)."
        ],
        "mcqs": [
          {
            "q": "What is the approximate total length of Pakistan's coastline along the Arabian Sea?",
            "a": "750 km",
            "b": "1,046 km",
            "c": "1,450 km",
            "d": "620 km",
            "ans": "B",
            "exp": "Pakistan's coastline along the Arabian Sea is approximately 1,046 km (~770 km in Balochistan and ~276 km in Sindh).",
            "_id": "fia84_pak_1_q1"
          },
          {
            "q": "Which narrow strip of Afghan territory separates Pakistan from Tajikistan?",
            "a": "Khyber Corridor",
            "b": "Wakhan Corridor",
            "c": "Bolan Corridor",
            "d": "Chaman Strip",
            "ans": "B",
            "exp": "The Wakhan Corridor of Afghanistan separates northern Pakistan from Tajikistan.",
            "_id": "fia84_pak_1_q2"
          },
          {
            "q": "The Sino-Pakistan Frontier Agreement demarcating the Pakistan-China border was signed on:",
            "a": "March 2, 1963",
            "b": "September 19, 1960",
            "c": "January 10, 1966",
            "d": "July 2, 1972",
            "ans": "A",
            "exp": "Pakistan and China signed their boundary agreement on March 2, 1963.",
            "_id": "fia84_pak_1_q3"
          },
          {
            "q": "Which pass connects Upper Chitral in Pakistan with the Wakhan Corridor of Afghanistan?",
            "a": "Babusar Pass",
            "b": "Broghil Pass",
            "c": "Khojak Pass",
            "d": "Bolan Pass",
            "ans": "B",
            "exp": "Broghil Pass (~3,798 m) connects Chitral directly with the Wakhan Corridor.",
            "_id": "fia84_pak_1_q4"
          }
        ]
      },
      {
        "id": "pak_2",
        "no": 2,
        "title": "Dams in Pakistan",
        "summary": "Major reservoirs, hydroelectric capacities, rivers, and under-construction megaprojects across Pakistan.",
        "facts": [
          "Tarbela Dam: On Indus River (Haripur/Swabi, KPK), completed 1976; world's largest earth-filled dam by structural volume; installed capacity ~4,888 MW (expanding to ~6,298 MW with T5).",
          "Mangla Dam: On Jhelum River (Mirpur, AJK), completed 1967 under Indus Basin Project; capacity ~1,150 MW (raised 30 ft in 2009).",
          "Warsak Dam: On Kabul River near Peshawar (completed 1960 with Canadian aid, 243 MW); Mirani Dam: On Dasht River (Kech, Balochistan).",
          "Diamer-Bhasha Dam (under construction on Indus River, 4,500 MW, 272 m high RCC dam, 6.4 MAF live storage) & Mohmand Dam (on Swat River, 800 MW)."
        ],
        "mcqs": [
          {
            "q": "Tarbela Dam, the largest earth-filled dam in Pakistan, is constructed on which river?",
            "a": "Jhelum River",
            "b": "Chenab River",
            "c": "Indus River",
            "d": "Kabul River",
            "ans": "C",
            "exp": "Tarbela Dam is built on the Indus River in Haripur/Swabi, Khyber Pakhtunkhwa.",
            "_id": "fia84_pak_2_q1"
          },
          {
            "q": "Warsak Dam is located on which river near the Peshawar Valley?",
            "a": "Swat River",
            "b": "Kabul River",
            "c": "Kurram River",
            "d": "Gomal River",
            "ans": "B",
            "exp": "Warsak Dam (completed in 1960) is built on the Kabul River.",
            "_id": "fia84_pak_2_q2"
          },
          {
            "q": "Mirani Dam in Kech District, Balochistan is built across which river?",
            "a": "Hub River",
            "b": "Dasht River",
            "c": "Hingol River",
            "d": "Zhob River",
            "ans": "B",
            "exp": "Mirani Dam impounds the Dasht River (at the confluence of Kech and Nihing rivers) in Balochistan.",
            "_id": "fia84_pak_2_q3"
          },
          {
            "q": "What is the planned power generation capacity of the under-construction Diamer-Bhasha Dam on the Indus River?",
            "a": "2,400 MW",
            "b": "3,200 MW",
            "c": "4,500 MW",
            "d": "6,000 MW",
            "ans": "C",
            "exp": "Diamer-Bhasha Dam is a 272-meter RCC dam with a designed power generation capacity of 4,500 MW.",
            "_id": "fia84_pak_2_q4"
          }
        ]
      },
      {
        "id": "pak_3",
        "no": 3,
        "title": "Deserts in Pakistan",
        "summary": "Location, provinces, and characteristics of Pakistan's five major desert regions.",
        "facts": [
          "Thar Desert (Sindh): Largest desert in Pakistan (Tharparkar, Umerkot, Sanghar, Khairpur/Nara); only fertile subtropical desert in the world.",
          "Cholistan Desert (Rohi): Located in southern Punjab (Bahawalpur, Bahawalnagar, Rahim Yar Khan); famous for Derawar Fort.",
          "Thal Desert: Situated in Punjab inside the Sindh Sagar Doab (between the Indus and Jhelum/Chenab rivers: Bhakkar, Layyah, Khushab, Mianwali, Muzaffargarh).",
          "Kharan Desert: Sandy/hamada desert in western Balochistan (Chagai/Kharan — site of May 30, 1998 underground nuclear test); Katpana & Sarfaranga (Skardu, GB): Coldest high-altitude alpine deserts."
        ],
        "mcqs": [
          {
            "q": "Which desert of Pakistan lies in the Sindh Sagar Doab between the Indus and Jhelum rivers?",
            "a": "Cholistan Desert",
            "b": "Thal Desert",
            "c": "Thar Desert",
            "d": "Kharan Desert",
            "ans": "B",
            "exp": "The Thal Desert in Punjab is located between the Indus and Jhelum rivers (Sindh Sagar Doab).",
            "_id": "fia84_pak_3_q1"
          },
          {
            "q": "The Cholistan Desert in southern Punjab is locally known as:",
            "a": "Nara",
            "b": "Rohi",
            "c": "Registan",
            "d": "Katpana",
            "ans": "B",
            "exp": "Cholistan (spanning Bahawalpur, Bahawalnagar, and Rahim Yar Khan) is locally called 'Rohi'.",
            "_id": "fia84_pak_3_q2"
          },
          {
            "q": "Where is the Katpana Cold Desert (one of the world's highest cold deserts) located?",
            "a": "Chitral",
            "b": "Skardu (Gilgit-Baltistan)",
            "c": "Ziarat",
            "d": "Quetta",
            "ans": "B",
            "exp": "Katpana Cold Desert is situated near Skardu in Gilgit-Baltistan at an elevation of ~2,226 meters.",
            "_id": "fia84_pak_3_q3"
          },
          {
            "q": "In which desert did Pakistan conduct its sixth nuclear test on May 30, 1998?",
            "a": "Thal Desert",
            "b": "Cholistan Desert",
            "c": "Kharan Desert",
            "d": "Nara Desert",
            "ans": "C",
            "exp": "After five tests at Ras Koh (Chagai) on May 28, 1998, Pakistan conducted its sixth test in the Kharan Desert on May 30, 1998.",
            "_id": "fia84_pak_3_q4"
          }
        ]
      },
      {
        "id": "pak_4",
        "no": 4,
        "title": "Mountains in Pakistan",
        "summary": "Karakoram, Himalayas, Hindu Kush, Sulaiman, Kirthar, and Salt Range peaks and passes.",
        "facts": [
          "K2 (Godwin-Austen / Chhogori): 8,611 m — Highest peak in Pakistan & 2nd highest in the world, located in the Karakoram Range.",
          "Nanga Parbat ('Killer Mountain'): 8,126 m — Highest peak of the Western Himalayas in Pakistan (Diamer, GB); 9th highest globally.",
          "Tirich Mir: 7,708 m — Highest peak of the Hindu Kush Range (Chitral, KPK).",
          "Takht-e-Sulaiman (3,487 m, highest peak of Sulaiman Range); Sakesar (1,522 m, highest peak of Salt Range); Gorakh Hill (1,734 m, Kirthar Range, Dadu, Sindh); Zarghoon Ghar (3,578 m, highest near Quetta)."
        ],
        "mcqs": [
          {
            "q": "Tirich Mir (7,708 m), located in Chitral, is the highest peak of which mountain range?",
            "a": "Karakoram Range",
            "b": "Himalayan Range",
            "c": "Hindu Kush Range",
            "d": "Sulaiman Range",
            "ans": "C",
            "exp": "Tirich Mir (7,708 meters) is the highest peak of the Hindu Kush mountain range.",
            "_id": "fia84_pak_4_q1"
          },
          {
            "q": "What is the official height of K2 (Godwin-Austen), the highest peak in Pakistan?",
            "a": "8,126 meters",
            "b": "8,611 meters",
            "c": "8,848 meters",
            "d": "7,788 meters",
            "ans": "B",
            "exp": "K2 in the Karakoram Range stands at 8,611 meters (28,251 feet), second only to Mount Everest.",
            "_id": "fia84_pak_4_q2"
          },
          {
            "q": "Sakesar (1,522 m) is the highest peak of which mountain range in Punjab?",
            "a": "Kirthar Range",
            "b": "Salt Range",
            "c": "Margalla Hills",
            "d": "Pab Range",
            "ans": "B",
            "exp": "Sakesar is the highest peak of the Salt Range in Punjab.",
            "_id": "fia84_pak_4_q3"
          },
          {
            "q": "Nanga Parbat (8,126 m), the ninth-highest mountain in the world, belongs to which mountain system?",
            "a": "Hindu Kush",
            "b": "Western Himalayas",
            "c": "Karakoram",
            "d": "Pamir Knot",
            "ans": "B",
            "exp": "Nanga Parbat forms the western anchor of the Himalayan mountain range in Diamer, Gilgit-Baltistan.",
            "_id": "fia84_pak_4_q4"
          }
        ]
      },
      {
        "id": "pak_5",
        "no": 5,
        "title": "Ports in Pakistan",
        "summary": "Strategic maritime ports, dry ports, and naval bases of Pakistan along the Arabian Sea.",
        "facts": [
          "Karachi Port (KPT, established 1887): Pakistan's largest and busiest deep-water seaport, handling ~60% of national maritime cargo (East & West Wharves).",
          "Port Muhammad Bin Qasim (Port Qasim, established 1980 along Phitti Creek, Karachi): 2nd busiest port (~35% cargo), industrial & LNG hub.",
          "Gwadar Port (Balochistan): Warm-water deep-sea port at the mouth of the Persian Gulf/Strait of Hormuz; purchased from Oman on Sept 8, 1958 for $3M; centerpiece of CPEC.",
          "Smaller coastal ports/harbors: Ormara (Jinnah Naval Base), Pasni, Jiwani (Balochistan), and Keti Bandar (Sindh). First Dry Port: Lahore Dry Port (Moghalpura, 1973)."
        ],
        "mcqs": [
          {
            "q": "From which country did Pakistan purchase Gwadar enclave on September 8, 1958?",
            "a": "Iran",
            "b": "Oman (Sultanate of Muscat and Oman)",
            "c": "United Arab Emirates",
            "d": "United Kingdom",
            "ans": "B",
            "exp": "Under PM Feroz Khan Noon, Pakistan purchased Gwadar from the Sultanate of Muscat and Oman in September 1958.",
            "_id": "fia84_pak_5_q1"
          },
          {
            "q": "Port Muhammad Bin Qasim (Port Qasim) is situated along which natural creek near Karachi?",
            "a": "Korangi Creek",
            "b": "Phitti Creek (Indus Delta)",
            "c": "Gizri Creek",
            "d": "Sonmiani Bay",
            "ans": "B",
            "exp": "Port Qasim was developed in the 1970s–1980s along Phitti Creek on the northwestern edge of the Indus Delta.",
            "_id": "fia84_pak_5_q2"
          },
          {
            "q": "Jinnah Naval Base, a major strategic facility of the Pakistan Navy, is located at which coastal town?",
            "a": "Pasni",
            "b": "Ormara",
            "c": "Jiwani",
            "d": "Gadani",
            "ans": "B",
            "exp": "Jinnah Naval Base is located at Ormara on the Makran coast of Balochistan.",
            "_id": "fia84_pak_5_q3"
          },
          {
            "q": "Where and when was Pakistan's first Dry Port established?",
            "a": "Sialkot (1985)",
            "b": "Lahore (Moghalpura, 1973)",
            "c": "Faisalabad (1990)",
            "d": "Rawalpindi (1978)",
            "ans": "B",
            "exp": "Pakistan Railways established the country's first dry port at Moghalpura, Lahore in 1973.",
            "_id": "fia84_pak_5_q4"
          }
        ]
      },
      {
        "id": "pak_6",
        "no": 6,
        "title": "Forests in Pakistan",
        "summary": "Forest area statistics (Economic Survey 2025–26) and major forest ecosystems of Pakistan.",
        "facts": [
          "Total Forest Area (Economic Survey 2025–26): ~4.11 million hectares (~4.7% of total land area); KPK has the highest provincial share of forest cover.",
          "Changa Manga (Kasur, Punjab — planted 1866): One of the oldest and largest man-made irrigated plantation forests in the world (~12,510 acres).",
          "Ziarat Juniper Forest (Balochistan): World's 2nd largest ancient juniper forest (trees 2,500–5,000 years old; UNESCO Biosphere Reserve).",
          "Indus Delta Mangroves (Sindh — Thatta/Sujawal/Korangi): Arid-climate mangrove ecosystem; Chilghoza Pine Forest: Sulaiman Range (Sherani/Zhob, Balochistan)."
        ],
        "mcqs": [
          {
            "q": "As per the Pakistan Economic Survey 2025–26, Pakistan's total forest area is approximately:",
            "a": "5.23 million hectares",
            "b": "4.11 million hectares",
            "c": "3.22 million hectares",
            "d": "6.50 million hectares",
            "ans": "B",
            "exp": "Pakistan's total forest area stands at approximately 4.11 million hectares (~4.7% of total land area).",
            "_id": "fia84_pak_6_q1"
          },
          {
            "q": "Which town in Balochistan is famous for housing one of the world's oldest and largest ancient Juniper forests?",
            "a": "Chaman",
            "b": "Ziarat",
            "c": "Turbat",
            "d": "Lasbela",
            "ans": "B",
            "exp": "The Ziarat Juniper Forest in Balochistan is the second-largest juniper forest in the world.",
            "_id": "fia84_pak_6_q2"
          },
          {
            "q": "Changa Manga, a historic man-made irrigated forest planted in 1866, is located in which district of Punjab?",
            "a": "Chakwal",
            "b": "Kasur",
            "c": "Jhelum",
            "d": "Bahawalpur",
            "ans": "B",
            "exp": "Changa Manga forest lies primarily in Kasur District (near Chunian), Punjab.",
            "_id": "fia84_pak_6_q3"
          },
          {
            "q": "Which province of Pakistan has the highest percentage of its land area under forest cover?",
            "a": "Punjab",
            "b": "Khyber Pakhtunkhwa",
            "c": "Sindh",
            "d": "Balochistan",
            "ans": "B",
            "exp": "Khyber Pakhtunkhwa accounts for the largest share of natural coniferous and alpine forest cover in Pakistan.",
            "_id": "fia84_pak_6_q4"
          }
        ]
      },
      {
        "id": "pak_7",
        "no": 7,
        "title": "Wars Fought by Pakistan",
        "summary": "Key dates, military operations, ceasefires, and post-war accords of 1947–48, 1965, 1971, 1999 Kargil, and War on Terror.",
        "facts": [
          "1947–48 First Kashmir War: Ended with UN-brokered ceasefire effective January 1, 1949 (Karachi Agreement July 1949 established the Ceasefire Line).",
          "1965 Indo-Pak War (17 days, Sept 6–23, 1965): Preceded by Rann of Kutch clash (April 1965) & Op Gibraltar; major tank battle at Chawinda (Sialkot); ended via Tashkent Declaration (Jan 10, 1966, Ayub Khan & Lal Bahadur Shastri, brokered by USSR PM Alexei Kosygin).",
          "1971 War (Dec 3–16, 1971): Followed by Simla Agreement (July 2, 1972, Zulfikar Ali Bhutto & Indira Gandhi), which converted the 1949 Ceasefire Line into the Line of Control (LoC).",
          "1999 Kargil Conflict (May–July 1999); Counter-Terrorism Operations: Rah-e-Rast (Swat 2009), Rah-e-Nijat (2009), Zarb-e-Azb (June 15, 2014), Radd-ul-Fasaad (Feb 22, 2017), Azm-e-Istehkam (June 2024)."
        ],
        "mcqs": [
          {
            "q": "Which agreement signed on January 10, 1966 formally ended the 1965 Indo-Pak War?",
            "a": "Simla Agreement",
            "b": "Tashkent Declaration",
            "c": "Karachi Agreement",
            "d": "Lahore Declaration",
            "ans": "B",
            "exp": "The Tashkent Declaration was signed on January 10, 1966 by President Ayub Khan and Indian PM Lal Bahadur Shastri.",
            "_id": "fia84_pak_7_q1"
          },
          {
            "q": "Which 1972 accord renamed the 1949 Kashmir Ceasefire Line as the 'Line of Control' (LoC)?",
            "a": "Tashkent Declaration",
            "b": "Simla Agreement",
            "c": "Delhi Pact",
            "d": "Indus Pact",
            "ans": "B",
            "exp": "The Simla Agreement (July 2, 1972) converted the Ceasefire Line into the Line of Control (LoC).",
            "_id": "fia84_pak_7_q2"
          },
          {
            "q": "Where was one of the largest tank battles since World War II fought during the September 1965 War?",
            "a": "Wagah Sector",
            "b": "Chawinda (Sialkot Sector)",
            "c": "Sulemanki Sector",
            "d": "Hussainiwala",
            "ans": "B",
            "exp": "The Battle of Chawinda in the Sialkot sector (September 1965) saw one of the largest armored engagements since WWII.",
            "_id": "fia84_pak_7_q3"
          },
          {
            "q": "On what date did the Pakistan Armed Forces launch Operation Zarb-e-Azb in North Waziristan?",
            "a": "June 15, 2014",
            "b": "February 22, 2017",
            "c": "December 16, 2014",
            "d": "May 10, 2009",
            "ans": "A",
            "exp": "Operation Zarb-e-Azb was launched on June 15, 2014.",
            "_id": "fia84_pak_7_q4"
          }
        ]
      },
      {
        "id": "pak_8",
        "no": 8,
        "title": "Presidents, Prime Ministers, Chief Ministers & Governors in Pakistan",
        "summary": "Historical firsts and current (2026) constitutional officeholders at the federal and provincial levels.",
        "facts": [
          "Firsts: 1st Governor-General: Quaid-e-Azam (1947–48); 1st President: Iskander Mirza (March 23, 1956); 1st PM: Liaquat Ali Khan (1947–51); 1st Female PM of Muslim World: Benazir Bhutto (Dec 2, 1988); Longest-serving President: Ayub Khan; Shortest-serving Elected PM: Nurul Amin (13 days, Dec 1971).",
          "Current Federal Leadership (2026): President: Asif Ali Zardari (14th President); Prime Minister: Mian Muhammad Shehbaz Sharif (24th PM); Deputy PM & Foreign Minister: Senator Ishaq Dar.",
          "Current Chief Ministers (2026): Punjab: Maryam Nawaz Sharif (Pakistan's 1st female CM); Sindh: Syed Murad Ali Shah; Khyber Pakhtunkhwa: Ali Amin Gandapur; Balochistan: Mir Sarfraz Bugti.",
          "Current Provincial Governors (2026): Punjab: Sardar Saleem Haider Khan; Sindh: Kamran Khan Tessori; KPK: Faisal Karim Kundi; Balochistan: Jaffar Khan Mandokhail; Gilgit-Baltistan: Syed Mehdi Shah."
        ],
        "mcqs": [
          {
            "q": "Who became the first President of the Islamic Republic of Pakistan on March 23, 1956?",
            "a": "Khawaja Nazimuddin",
            "b": "Ghulam Muhammad",
            "c": "Major General Iskander Mirza",
            "d": "Field Marshal Ayub Khan",
            "ans": "C",
            "exp": "Under the 1956 Constitution, last Governor-General Iskander Mirza became the first President of Pakistan on March 23, 1956.",
            "_id": "fia84_pak_8_q1"
          },
          {
            "q": "Who is the first woman in Pakistan's history to serve as Chief Minister of a province?",
            "a": "Benazir Bhutto",
            "b": "Fehmida Mirza",
            "c": "Maryam Nawaz Sharif",
            "d": "Hina Rabbani Khar",
            "ans": "C",
            "exp": "Maryam Nawaz Sharif took oath in February 2024 as Chief Minister of Punjab, becoming Pakistan's first female Chief Minister.",
            "_id": "fia84_pak_8_q2"
          },
          {
            "q": "Who had the shortest tenure as Prime Minister of Pakistan (only 13 days in December 1971)?",
            "a": "I.I. Chundrigar",
            "b": "Nurul Amin",
            "c": "Malik Feroz Khan Noon",
            "d": "Chaudhry Muhammad Ali",
            "ans": "B",
            "exp": "Nurul Amin served as Prime Minister for 13 days (Dec 7–20, 1971); I.I. Chundrigar served ~59 days in 1957.",
            "_id": "fia84_pak_8_q3"
          },
          {
            "q": "Who is the current (14th) President of the Islamic Republic of Pakistan?",
            "a": "Dr. Arif Alvi",
            "b": "Mamnoon Hussain",
            "c": "Asif Ali Zardari",
            "d": "Raza Rabbani",
            "ans": "C",
            "exp": "Asif Ali Zardari was elected the 14th President of Pakistan in March 2024.",
            "_id": "fia84_pak_8_q4"
          }
        ]
      },
      {
        "id": "pak_9",
        "no": 9,
        "title": "Heads of Institutions (SCP, Senate, NA, State Bank, Army, Air Force, Navy, FIA)",
        "summary": "Historical firsts and current (2026) heads of Pakistan's supreme judicial, parliamentary, financial, defense, and law-enforcement bodies.",
        "facts": [
          "Judiciary: 1st Chief Justice: Justice Sir Mian Abdur Rashid; Current (30th) Chief Justice of Pakistan (SCP): Justice Yahya Afridi (sworn in Oct 26, 2024 under 26th Amendment).",
          "Parliament: Chairman Senate: Syed Yousaf Raza Gilani (1st Chairman Senate: Habibullah Khan, 1973); Speaker National Assembly: Sardar Ayaz Sadiq (1st Speaker: Quaid-e-Azam / Tamizuddin Khan; 1st Female Speaker: Dr. Fehmida Mirza).",
          "State Bank & Regulators: Governor State Bank of Pakistan (SBP): Jameel Ahmad (1st SBP Governor: Zahid Husain, July 1, 1948); Chairman FPSC: Lt. Gen. (R) Akhtar Nawaz Satti; Chief Election Commissioner: Sikandar Sultan Raja.",
          "Armed Forces & FIA: Chairman JCSC: Gen. Sahir Shamshad Mirza; Chief of Army Staff (COAS): Gen. Syed Asim Munir; Chief of Air Staff (CAS): Air Chief Marshal Zaheer Ahmad Babar Sidhu; Chief of Naval Staff (CNS): Admiral Naveed Ashraf; FIA established under FIA Act 1974 (enacted Jan 13, 1975) headed by Director-General FIA."
        ],
        "mcqs": [
          {
            "q": "Who was appointed the 30th Chief Justice of Pakistan in October 2024 following the 26th Constitutional Amendment?",
            "a": "Justice Qazi Faez Isa",
            "b": "Justice Mansoor Ali Shah",
            "c": "Justice Yahya Afridi",
            "d": "Justice Munib Akhtar",
            "ans": "C",
            "exp": "Justice Yahya Afridi took oath as the 30th Chief Justice of Pakistan on October 26, 2024.",
            "_id": "fia84_pak_9_q1"
          },
          {
            "q": "Who was the first Governor of the State Bank of Pakistan when it was inaugurated by Quaid-e-Azam on July 1, 1948?",
            "a": "Abdul Qadir",
            "b": "Zahid Husain",
            "c": "Ghulam Ishaq Khan",
            "d": "Mahbub ul Haq",
            "ans": "B",
            "exp": "Zahid Husain served as the first Governor of the State Bank of Pakistan (1948–1953).",
            "_id": "fia84_pak_9_q2"
          },
          {
            "q": "Who was the first Chairman of the Senate of Pakistan in 1973?",
            "a": "Ghulam Ishaq Khan",
            "b": "Habibullah Khan",
            "c": "Wasim Sajjad",
            "d": "Farooq Naek",
            "ans": "B",
            "exp": "Justice (R) Habibullah Khan served as the first Chairman of the Senate of Pakistan from 1973 to 1977.",
            "_id": "fia84_pak_9_q3"
          },
          {
            "q": "Under Section 3(2) of the Federal Investigation Agency (FIA) Act, 1974, who is the executive head of the FIA?",
            "a": "Inspector General of Police",
            "b": "Director-General appointed by the Federal Government",
            "c": "Attorney General for Pakistan",
            "d": "Secretary Interior",
            "ans": "B",
            "exp": "Section 3(2) of the FIA Act 1974 provides that the Agency is headed by a Director-General appointed by the Federal Government.",
            "_id": "fia84_pak_9_q4"
          }
        ]
      },
      {
        "id": "pak_10",
        "no": 10,
        "title": "Constitutional Amendments (Basics) and History",
        "summary": "From the Objectives Resolution (1949) and 1956/1962/1973 Constitutions to the 1st through 26th Amendments.",
        "facts": [
          "Constitutional Milestones: Objectives Resolution (March 12, 1949); 1st Constitution (March 23, 1956 — Parliamentary, unicameral, 234 Articles); 2nd Constitution (June 8, 1962 — Presidential, unicameral, 250 Articles); 3rd Constitution (passed April 10, 1973, enforced Aug 14, 1973 — Parliamentary, bicameral, 280 Articles, 12 Parts, 5 Schedules).",
          "1st Amendment (1974): Redefined Pakistan's boundaries after recognition of Bangladesh; 2nd Amendment (Sept 7, 1974): Declared Ahmadis/Qadianis non-Muslims; 7th Amendment (1977): PM Referendum.",
          "8th Amendment (1985): Added Art. 58(2)(b) presidential dissolution power; 13th Amendment (1997): Repealed 58(2)(b); 17th Amendment (2003): Restored 58(2)(b) with SC reference.",
          "18th Amendment (April 2010): Abolished 58(2)(b), abolished Concurrent List, renamed NWFP to Khyber Pakhtunkhwa, added Art. 10A (Fair Trial), 19A (Right to Information), 25A (Free Education 5–16 yrs); 25th Amendment (2018): Merged FATA into KPK; 26th Amendment (Oct 2024): Created Constitutional Benches, fixed CJP tenure at 3 years (capped at age 65), and targeted elimination of Riba by Jan 1, 2028."
        ],
        "mcqs": [
          {
            "q": "Which Constitutional Amendment abolished the Concurrent Legislative List, merged NWFP's new name as Khyber Pakhtunkhwa, and inserted Article 25A (Right to Education)?",
            "a": "17th Amendment",
            "b": "18th Amendment (2010)",
            "c": "21st Amendment",
            "d": "25th Amendment",
            "ans": "B",
            "exp": "The landmark 18th Constitutional Amendment (2010) devolved ministries by abolishing the Concurrent List, renamed KPK, and added Articles 10A, 19A, and 25A.",
            "_id": "fia84_pak_10_q1"
          },
          {
            "q": "Which Constitutional Amendment merged the Federally Administered Tribal Areas (FATA) with Khyber Pakhtunkhwa in May 2018?",
            "a": "22nd Amendment",
            "b": "24th Amendment",
            "c": "25th Amendment",
            "d": "26th Amendment",
            "ans": "C",
            "exp": "The 25th Constitutional Amendment (May 2018) integrated FATA into Khyber Pakhtunkhwa.",
            "_id": "fia84_pak_10_q2"
          },
          {
            "q": "Under the 26th Constitutional Amendment (October 2024), the tenure of the Chief Justice of Pakistan was fixed at:",
            "a": "5 years",
            "b": "3 years (or until age 65, whichever is earlier)",
            "c": "Until age 68 regardless of years",
            "d": "2 years",
            "ans": "B",
            "exp": "The 26th Amendment fixed the CJP's term at a maximum of 3 years (retiring at age 65).",
            "_id": "fia84_pak_10_q3"
          },
          {
            "q": "When was the Objectives Resolution passed by the First Constituent Assembly of Pakistan?",
            "a": "August 14, 1947",
            "b": "March 12, 1949",
            "c": "March 23, 1956",
            "d": "October 27, 1958",
            "ans": "B",
            "exp": "Moved by PM Liaquat Ali Khan, the Objectives Resolution was adopted on March 12, 1949 (now substantive Article 2A of the Constitution).",
            "_id": "fia84_pak_10_q4"
          }
        ]
      },
      {
        "id": "pak_11",
        "no": 11,
        "title": "Islamic Provisions in Pakistan's Constitution and Laws (Zakat Ordinance)",
        "summary": "Covers Articles 1, 2, 2A, 31, 41, 203A–203J (Federal Shariat Court), 227–231 (Council of Islamic Ideology), and Zakat & Ushr Ordinance 1980.",
        "facts": [
          "Article 1: Named 'Islamic Republic of Pakistan'; Article 2: Islam shall be the State religion of Pakistan; Article 2A: Objectives Resolution (Sovereignty belongs to Allah Almighty alone).",
          "Article 31: Islamic way of life; Article 38(f) (amended by 26th Amendment): Complete elimination of Riba as early as possible, and not later than January 1, 2028; Article 41(2): President must be a Muslim of not less than 45 years of age (and Article 91(3) requires the Prime Minister to be a Muslim).",
          "Council of Islamic Ideology (CII — Articles 228–230): Constitutional advisory body of 8 to 20 members (including at least one woman) appointed by the President; Federal Shariat Court (FSC — Article 203C, established 1980): 8 Muslim judges including Chief Justice (max 3 Ulema judges).",
          "Zakat and Ushr Ordinance, 1980: Promulgated on June 20, 1980 (1st Ramadan 1400 AH); compulsory 2.5% Zakat deduction at source on 11 specified assets (First Schedule) on 1st Ramadan; Ushr levied at 5% on artificially irrigated land and 10% on rain-fed (Barani) agricultural produce."
        ],
        "mcqs": [
          {
            "q": "On what date was the Zakat and Ushr Ordinance promulgated in Pakistan?",
            "a": "August 14, 1979",
            "b": "June 20, 1980",
            "c": "March 23, 1981",
            "d": "July 1, 1982",
            "ans": "B",
            "exp": "The Zakat and Ushr Ordinance (XVIII of 1980) was promulgated on June 20, 1980.",
            "_id": "fia84_pak_11_q1"
          },
          {
            "q": "Under the Zakat and Ushr Ordinance 1980, what is the rate of Ushr on agricultural land irrigated by natural rain (Barani) versus artificial/canal irrigation?",
            "a": "5% rain-fed, 10% canal-irrigated",
            "b": "10% rain-fed (Barani), 5% artificially irrigated",
            "c": "2.5% on both",
            "d": "20% on both",
            "ans": "B",
            "exp": "Following Islamic jurisprudence, Ushr is 10% (one-tenth) on rain-fed land and 5% (one-twentieth, Nisf-Ushr) on artificially irrigated land.",
            "_id": "fia84_pak_11_q2"
          },
          {
            "q": "Under Article 228 of the 1973 Constitution, the Council of Islamic Ideology (CII) consists of how many members?",
            "a": "5 to 10 members",
            "b": "8 to 20 members",
            "c": "12 to 25 members",
            "d": "Exactly 15 members",
            "ans": "B",
            "exp": "Article 228(2) stipulates that the Council of Islamic Ideology shall consist of not less than 8 and not more than 20 members.",
            "_id": "fia84_pak_11_q3"
          },
          {
            "q": "Which Article of the 1973 Constitution declares that 'Islam shall be the State religion of Pakistan'?",
            "a": "Article 1",
            "b": "Article 2",
            "c": "Article 25",
            "d": "Article 227",
            "ans": "B",
            "exp": "Article 2 of the 1973 Constitution declares Islam to be the State religion of Pakistan.",
            "_id": "fia84_pak_11_q4"
          }
        ]
      },
      {
        "id": "pak_12",
        "no": 12,
        "title": "Economy of Pakistan (CPEC, Motorways, Highways, Energy, Water, Circular Debt, GDP)",
        "summary": "Key macroeconomic figures (Economic Survey 2025–26), CPEC corridors, Motorways, Highways, and energy infrastructure.",
        "facts": [
          "Economic Survey 2025–26 Key Indicators: FY26 Budget Outlay: Rs 17.573 trillion; Real GDP Growth Target: 4.2%; Per Capita Income: US$ 1,901; Remittances (July–April FY26): US$ 33.9B; Liquid FX Reserves (May 15, 2026): US$ 22.6B; 5G Spectrum Auction (March 2026): US$ 509.6M; 7th NFC Award Provincial Share: 57.5%.",
          "CPEC (China-Pakistan Economic Corridor): Launched April 2015 ($62B+ investment under BRI) linking Kashgar (Xinjiang) to Gwadar Port; Phase-II focuses on SEZs (Rashakai, Dhabeji, Allama Iqbal Faisalabad, Bostan), ML-1 railway upgrade, and agriculture.",
          "Motorways & Highways: N-5 (Karachi–Torkham, longest national highway: 1,819 km); N-35 Karakoram Highway (KKH — Hasan Abdal to Khunjerab Pass 4,693 m: 1,300 km in Pakistan/China, 806 km in Pakistan); M-1 (Peshawar–Islamabad, 155 km); M-2 (Islamabad–Lahore, 375 km, 1st motorway 1997); M-5 (Multan–Sukkur, 392 km, longest operational motorway); M-8 (Ratodero–Gwadar, 892 km designed).",
          "Energy & Circular Debt: Total Installed Generation Capacity (March 2026): 49,651 MW; Power & Gas Circular Debt exceeds Rs 5.0–5.7 trillion (driven by T&D losses ~17%, capacity payments to IPPs, and unrecovered bills)."
        ],
        "mcqs": [
          {
            "q": "Which is the longest National Highway in Pakistan, stretching 1,819 km from Karachi to Torkham?",
            "a": "N-55 (Indus Highway)",
            "b": "N-5 (Grand Trunk / National Highway)",
            "c": "N-35 (Karakoram Highway)",
            "d": "N-10 (Makran Coastal Highway)",
            "ans": "B",
            "exp": "National Highway N-5 is Pakistan's longest highway (1,819 km), connecting Karachi to Torkham via Lahore, Rawalpindi, and Peshawar.",
            "_id": "fia84_pak_12_q1"
          },
          {
            "q": "As per the Pakistan Economic Survey 2025–26, what was Pakistan's per capita income in FY 2025–26 and total installed electricity generation capacity (March 2026)?",
            "a": "US$ 1,751 and 44,398 MW",
            "b": "US$ 1,901 and 49,651 MW",
            "c": "US$ 1,823 and 55,462 MW",
            "d": "US$ 2,100 and 57,785 MW",
            "ans": "B",
            "exp": "Per the Economic Survey 2025–26, per capita income rose to US$ 1,901 and installed power capacity stood at 49,651 MW as of March 2026.",
            "_id": "fia84_pak_12_q2"
          },
          {
            "q": "The China-Pakistan Economic Corridor (CPEC) connects Gwadar Port in Balochistan with which city in China's Xinjiang region?",
            "a": "Urumqi",
            "b": "Kashgar",
            "c": "Shenzhen",
            "d": "Chengdu",
            "ans": "B",
            "exp": "CPEC runs from Gwadar Port on the Arabian Sea to Kashgar in China's Xinjiang Uygur Autonomous Region.",
            "_id": "fia84_pak_12_q3"
          },
          {
            "q": "Which motorway was the first motorway constructed in South Asia, inaugurated in November 1997?",
            "a": "M-1 (Peshawar–Islamabad)",
            "b": "M-2 (Lahore–Islamabad)",
            "c": "M-3 (Lahore–Abdul Hakeem)",
            "d": "M-9 (Karachi–Hyderabad)",
            "ans": "B",
            "exp": "The 375-km M-2 Motorway between Lahore and Islamabad (inaugurated in 1997) was South Asia's first motorway.",
            "_id": "fia84_pak_12_q4"
          }
        ]
      },
      {
        "id": "pak_13",
        "no": 13,
        "title": "Life of Quaid-e-Azam Muhammad Ali Jinnah",
        "summary": "Chronological biography of the Founder of Pakistan (1876–1948) and his constitutional milestones.",
        "facts": [
          "Birth & Education: Born December 25, 1876 at Wazir Mansion, Karachi; attended Sindh Madressatul Islam & Christian Missionary Society High School; called to the Bar at Lincoln's Inn, London (1895–96, youngest Indian barrister).",
          "Political Rise: Joined Indian National Congress (1906); elected to Imperial Legislative Council (1909/1910); joined All-India Muslim League (October 10, 1913); architect of the Lucknow Pact (Dec 1916), earning Sarojini Naidu's title 'Ambassador of Hindu-Muslim Unity'.",
          "Turning Points: Resigned from Imperial Legislative Council in protest against the Rowlatt Act (1919); left Congress after the Nagpur Session (Dec 1920); presented Famous Fourteen Points (March 28, 1929) in reply to the Nehru Report (1928); presided over historic Lahore Session (March 22–24, 1940).",
          "Governor-General: Sworn in as 1st Governor-General of Pakistan on August 15, 1947; inaugurated State Bank of Pakistan on July 1, 1948 (last public appearance); passed away on September 11, 1948 in Karachi."
        ],
        "mcqs": [
          {
            "q": "In which year did Quaid-e-Azam Muhammad Ali Jinnah formally join the All-India Muslim League?",
            "a": "1906",
            "b": "1909",
            "c": "1913",
            "d": "1916",
            "ans": "C",
            "exp": "Quaid-e-Azam joined the All-India Muslim League in October 1913 while retaining Congress membership until 1920.",
            "_id": "fia84_pak_13_q1"
          },
          {
            "q": "Who conferred the title 'Ambassador of Hindu-Muslim Unity' upon Quaid-e-Azam after the 1916 Lucknow Pact?",
            "a": "Mahatma Gandhi",
            "b": "Sarojini Naidu",
            "c": "Motilal Nehru",
            "d": "Gopal Krishna Gokhale",
            "ans": "B",
            "exp": "Sarojini Naidu (and Gokhale) hailed Jinnah as the 'Ambassador of Hindu-Muslim Unity'.",
            "_id": "fia84_pak_13_q2"
          },
          {
            "q": "Why did Quaid-e-Azam resign from the Imperial Legislative Council in 1919?",
            "a": "In protest against the Partition of Bengal",
            "b": "In protest against the draconian Rowlatt Act (Black Act)",
            "c": "Due to the Simon Commission",
            "d": "Over the Cripps Proposals",
            "ans": "B",
            "exp": "Jinnah resigned from the Imperial Legislative Council in March 1919 in protest against the Rowlatt Act.",
            "_id": "fia84_pak_13_q3"
          },
          {
            "q": "When did Quaid-e-Azam present his famous Fourteen Points in Delhi?",
            "a": "August 1928",
            "b": "March 28, 1929",
            "c": "March 23, 1940",
            "d": "December 1930",
            "ans": "B",
            "exp": "Quaid-e-Azam presented his Fourteen Points on March 28, 1929 in response to the Nehru Report.",
            "_id": "fia84_pak_13_q4"
          }
        ]
      },
      {
        "id": "pak_14",
        "no": 14,
        "title": "Life of Allama Muhammad Iqbal",
        "summary": "Biography, philosophy, European education, political career, and Urdu/Persian works of Hakeem-ul-Ummat Allama Iqbal.",
        "facts": [
          "Birth & Education: Born November 9, 1877 in Sialkot; studied under Mir Hassan & Sir Thomas Arnold (Government College Lahore); BA/LLB from Trinity College, Cambridge (Lincoln's Inn barrister) & PhD from Ludwig Maximilian University of Munich (1907, thesis: 'The Development of Metaphysics in Persia').",
          "Political Milestones: Knighted by King George V in January 1923; elected to Punjab Legislative Council (1926); delivered historic Allahabad Presidential Address (December 29, 1930) proposing a consolidated North-Western Muslim State; attended 2nd (1931) & 3rd (1932) Round Table Conferences in London.",
          "Persian Works: Asrar-e-Khudi (1915, first philosophical poetry book), Rumuz-e-Bekhudi (1918), Payam-e-Mashriq (1923, reply to Goethe's West-Eastern Divan), Zabur-e-Ajam (1927), Javid Nama (1932), Pas Cheh Bayad Kard (1936).",
          "Urdu & English Works: Bang-e-Dra (1924, first Urdu collection), Bal-e-Jibril (1935), Zarb-e-Kalim (1936), Armaghan-e-Hijaz (1938, posthumous — both Urdu & Persian); English prose: 'The Reconstruction of Religious Thought in Islam' (1930/1934). Passed away April 21, 1938 in Lahore."
        ],
        "mcqs": [
          {
            "q": "From which German university did Allama Muhammad Iqbal earn his PhD in 1907 for his thesis 'The Development of Metaphysics in Persia'?",
            "a": "Heidelberg University",
            "b": "Munich University (LMU Munich)",
            "c": "Berlin University",
            "d": "Bonn University",
            "ans": "B",
            "exp": "Allama Iqbal received his doctorate from Ludwig Maximilian University of Munich in 1907 (having studied at Heidelberg and Cambridge).",
            "_id": "fia84_pak_14_q1"
          },
          {
            "q": "Which was Allama Iqbal's first published collection of Urdu poetry (1924), and which was his posthumous collection containing both Urdu and Persian verses (1938)?",
            "a": "Bal-e-Jibril and Zarb-e-Kalim",
            "b": "Bang-e-Dra (1924) and Armaghan-e-Hijaz (1938)",
            "c": "Asrar-e-Khudi and Javid Nama",
            "d": "Payam-e-Mashriq and Bang-e-Dra",
            "ans": "B",
            "exp": "'Bang-e-Dra' (1924) was his first Urdu collection, while 'Armaghan-e-Hijaz' (1938) was published posthumously in both Urdu and Persian.",
            "_id": "fia84_pak_14_q2"
          },
          {
            "q": "On what date did Allama Iqbal deliver his landmark Allahabad Presidential Address proposing a consolidated Muslim state in North-West India?",
            "a": "March 23, 1940",
            "b": "December 29, 1930",
            "c": "November 9, 1927",
            "d": "April 21, 1938",
            "ans": "B",
            "exp": "Allama Iqbal delivered the 21st Annual Session presidential address of the AIML at Allahabad on December 29, 1930.",
            "_id": "fia84_pak_14_q3"
          },
          {
            "q": "Which Round Table Conferences in London were attended by Allama Muhammad Iqbal?",
            "a": "First and Second only",
            "b": "Second (1931) and Third (1932) Round Table Conferences",
            "c": "First (1930) only",
            "d": "All three Round Table Conferences",
            "ans": "B",
            "exp": "Allama Iqbal attended the Second (1931) and Third (1932) Round Table Conferences in London.",
            "_id": "fia84_pak_14_q4"
          }
        ]
      },
      {
        "id": "pak_15",
        "no": 15,
        "title": "Pakistan's International Treaties & Blocs (CENTO, SCO, SAARC, ECO, SEATO, OIC)",
        "summary": "Pakistan's membership in defense pacts and regional organizations from 1947 to 2026.",
        "facts": [
          "SEATO (Southeast Asia Treaty Organization / Manila Pact): Signed Sept 8, 1954; Pakistan withdrew in Nov 1972 (effective 1973).",
          "CENTO (Baghdad Pact, Feb 1955; joined by Pakistan Sept 23, 1955 alongside Turkey, Iraq, Iran, UK; renamed CENTO in 1959 after Iraq left): Pakistan withdrew in March 1979 (dissolved 1979).",
          "RCD -> ECO: Regional Cooperation for Development (RCD) founded July 21, 1964 in Istanbul by Pakistan, Iran, and Turkey; revived as Economic Cooperation Organization (ECO) in 1985 (expanded to 10 members in 1992; HQ: Tehran).",
          "SAARC (founded Dec 8, 1985 in Dhaka; HQ: Kathmandu; 8 members including Afghanistan 2007); SCO (Shanghai Cooperation Organisation, founded June 15, 2001; HQ: Beijing; Pakistan & India admitted as full members on June 9, 2017 at Astana Summit; 10 full members including Iran 2023 & Belarus 2024)."
        ],
        "mcqs": [
          {
            "q": "At which summit and on what date did Pakistan become a full member of the Shanghai Cooperation Organisation (SCO)?",
            "a": "Tashkent Summit, June 2016",
            "b": "Astana Summit, June 9, 2017",
            "c": "Qingdao Summit, June 2018",
            "d": "Samarkand Summit, September 2022",
            "ans": "B",
            "exp": "Pakistan and India were admitted as full members of the SCO at the Astana Summit in Kazakhstan on June 9, 2017.",
            "_id": "fia84_pak_15_q1"
          },
          {
            "q": "Regional Cooperation for Development (RCD) was established in July 1964 by Pakistan, Iran, and Turkey and was renamed in 1985 as:",
            "a": "CENTO",
            "b": "Economic Cooperation Organization (ECO)",
            "c": "D-8 Organization",
            "d": "SAARC",
            "ans": "B",
            "exp": "RCD (1964) was restructured and renamed the Economic Cooperation Organization (ECO) in 1985, with headquarters in Tehran.",
            "_id": "fia84_pak_15_q2"
          },
          {
            "q": "In which year did Pakistan withdraw from the Baghdad Pact / CENTO?",
            "a": "1971",
            "b": "1973",
            "c": "1979",
            "d": "1985",
            "ans": "C",
            "exp": "Pakistan withdrew from SEATO in 1972/73 and from CENTO in March 1979 following the Iranian Revolution.",
            "_id": "fia84_pak_15_q3"
          },
          {
            "q": "Where was SAARC founded on December 8, 1985, and where is its permanent Secretariat located?",
            "a": "Founded in Kathmandu; Secretariat in Dhaka",
            "b": "Founded in Dhaka; Secretariat in Kathmandu",
            "c": "Founded in Islamabad; Secretariat in Colombo",
            "d": "Founded in New Delhi; Secretariat in Kathmandu",
            "ans": "B",
            "exp": "The SAARC Charter was signed in Dhaka on December 8, 1985, and the SAARC Secretariat was established in Kathmandu, Nepal in 1987.",
            "_id": "fia84_pak_15_q4"
          }
        ]
      },
      {
        "id": "pak_16",
        "no": 16,
        "title": "Main Events of Pakistan Movement (1905–1932)",
        "summary": "Partition of Bengal, Simla Deputation, Creation of AIML, Lucknow Pact, Khilafat Movement, Nehru Report, 14 Points, and Round Table Conferences.",
        "facts": [
          "Partition of Bengal (Oct 16, 1905 by Lord Curzon; annulled Dec 12, 1911 by King George V at Delhi Durbar under Lord Hardinge).",
          "Simla Deputation (Oct 1, 1906, 35 leaders led by Sir Aga Khan III met Viceroy Lord Minto -> secured separate electorates in Minto-Morley Reforms 1909).",
          "Creation of All-India Muslim League (Dec 30, 1906 at Dhaka inside Ahsan Manzil during All-India Muhammadan Educational Conference; hosted by Nawab Salimullah Khan; resolution moved by Nawab Salimullah, seconded by Hakim Ajmal Khan; 1st Session President: Nawab Viqar-ul-Mulk; 1st Permanent President: Sir Aga Khan III).",
          "Lucknow Pact (Dec 1916 — Congress accepted separate electorates & 1/3 Muslim representation in Central Legislature); Khilafat Movement (1919–1924, Ali Brothers: Maulana Muhammad Ali & Shaukat Ali); Simon Commission (appointed Nov 1927, arrived Feb 1928, 7 all-British members); Nehru Report (Aug 1928, Motilal Nehru — rejected separate electorates); Jinnah's 14 Points (March 28, 1929); Three Round Table Conferences in London (1st: Nov 1930–Jan 1931; 2nd: Sept–Dec 1931; 3rd: Nov–Dec 1932) -> Communal Award (Aug 16, 1932 by PM Ramsay MacDonald)."
        ],
        "mcqs": [
          {
            "q": "Who hosted the historic December 30, 1906 Dhaka session and moved the resolution for the founding of the All-India Muslim League?",
            "a": "Sir Syed Ahmad Khan",
            "b": "Nawab Salimullah Khan of Dhaka",
            "c": "Nawab Mohsin-ul-Mulk",
            "d": "Maulana Zafar Ali Khan",
            "ans": "B",
            "exp": "Nawab Salimullah Khan of Dhaka hosted the conference at Shahbagh/Ahsan Manzil and moved the resolution founding the AIML on December 30, 1906.",
            "_id": "fia84_pak_16_q1"
          },
          {
            "q": "The Partition of Bengal was enforced on October 16, 1905 by which Viceroy, and annulled on December 12, 1911 during the tenure of which Viceroy?",
            "a": "Lord Minto and Lord Chelmsford",
            "b": "Lord Curzon (1905) and Lord Hardinge (1911)",
            "c": "Lord Ripon and Lord Curzon",
            "d": "Lord Wavell and Lord Mountbatten",
            "ans": "B",
            "exp": "Lord Curzon partitioned Bengal in 1905, and King George V announced its annulment at the 1911 Delhi Durbar during Lord Hardinge's viceroyalty.",
            "_id": "fia84_pak_16_q2"
          },
          {
            "q": "In which historic agreement of December 1916 did the Indian National Congress officially accept the Muslim demand for separate electorates?",
            "a": "Delhi Proposals",
            "b": "Lucknow Pact",
            "c": "Gandhi-Irwin Pact",
            "d": "Poona Pact",
            "ans": "B",
            "exp": "In the December 1916 Lucknow Pact, Congress and the Muslim League agreed on separate electorates and constitutional weightage.",
            "_id": "fia84_pak_16_q3"
          },
          {
            "q": "Why did both the Indian National Congress and the Jinnah faction of the Muslim League boycott the Simon Commission (1927–1928)?",
            "a": "Because it proposed immediate partition",
            "b": "Because all seven of its members were British parliamentarians with zero Indian representation",
            "c": "Because it abolished provincial assemblies",
            "d": "Because it was led by Lord Mountbatten",
            "ans": "B",
            "exp": "Chaired by Sir John Simon, the seven-member statutory commission included no Indian member, prompting a nationwide boycott.",
            "_id": "fia84_pak_16_q4"
          }
        ]
      },
      {
        "id": "pak_17",
        "no": 17,
        "title": "1937 Elections, Lahore Resolution, 1945–46 Elections & Partition Plan (3rd June 1947)",
        "summary": "Covers the 1937 provincial elections (also 1970/1973 context), Lahore Resolution (1940), 1945–46 elections, and the 3rd June 1947 Plan.",
        "facts": [
          "1937 Provincial Elections (held under Govt of India Act 1935 across 11 provinces): Congress formed ministries in 7 (later 8) provinces; Congress rule (1937–1939) alienated Muslims (Wardha Scheme, Bande Mataram, Pirpur Report 1938); when Congress ministries resigned on Oct 22, 1939, Quaid-e-Azam observed 'Day of Deliverance' on December 22, 1939.",
          "Lahore Resolution (Pakistan Resolution — March 23, 1940 at Minto Park, Lahore, 27th Annual AIML Session): Moved by A.K. Fazlul Huq (Sher-e-Bangla, PM of Bengal), seconded by Chaudhry Khaliquzzaman, Maulana Zafar Ali Khan, Sardar Aurangzeb Khan, Sir Abdullah Haroon, Qazi Muhammad Isa, and Begum Muhammad Ali Johar; officially amended to state 'one independent state' at the Delhi Legislators' Convention in April 1946.",
          "1945–46 General Elections: AIML won 100% (30 out of 30) Muslim seats in the Central Legislative Assembly and ~428 out of 492 (~87%) Muslim seats in the Provincial Assemblies, proving AIML as the sole representative of Indian Muslims.",
          "Cabinet Mission Plan (May 1946: Pethick-Lawrence, Stafford Cripps, A.V. Alexander); 3rd June 1947 Partition Plan (Mountbatten Plan) -> Indian Independence Act passed by British Parliament on July 18, 1947 -> Radcliffe Award announced Aug 17, 1947. (Note: In post-1971 Pakistan, the 1970 general elections led to the 1973 Constitution and indirect Senate/Presidential elections of 1973)."
        ],
        "mcqs": [
          {
            "q": "Who moved the historic Lahore Resolution on March 23, 1940 at Minto Park, Lahore?",
            "a": "Quaid-e-Azam Muhammad Ali Jinnah",
            "b": "A.K. Fazlul Huq (Sher-e-Bangla)",
            "c": "Liaquat Ali Khan",
            "d": "Chaudhry Khaliquzzaman",
            "ans": "B",
            "exp": "Bengal Premier A.K. Fazlul Huq moved the Lahore Resolution on March 23, 1940.",
            "_id": "fia84_pak_17_q1"
          },
          {
            "q": "When did the All-India Muslim League observe the 'Day of Deliverance' (Youm-e-Nijat) following the resignation of Congress provincial ministries?",
            "a": "October 22, 1939",
            "b": "December 22, 1939",
            "c": "March 23, 1940",
            "d": "August 16, 1946",
            "ans": "B",
            "exp": "On Quaid-e-Azam's call, Muslims observed the Day of Deliverance on December 22, 1939.",
            "_id": "fia84_pak_17_q2"
          },
          {
            "q": "In the December 1945 Central Legislative Assembly elections, how many reserved Muslim seats did the All-India Muslim League win?",
            "a": "25 out of 30",
            "b": "28 out of 30",
            "c": "30 out of 30",
            "d": "29 out of 30",
            "ans": "C",
            "exp": "The All-India Muslim League swept all 30 out of 30 reserved Muslim seats in the Central Legislative Assembly.",
            "_id": "fia84_pak_17_q3"
          },
          {
            "q": "Who were the three British Cabinet Ministers comprising the 1946 Cabinet Mission to India?",
            "a": "Lord Wavell, Lord Mountbatten, and Clement Attlee",
            "b": "Lord Pethick-Lawrence, Sir Stafford Cripps, and A.V. Alexander",
            "c": "Sir John Simon, Ramsay MacDonald, and Lord Irwin",
            "d": "Sir Cyril Radcliffe, Stafford Cripps, and Lord Ismay",
            "ans": "B",
            "exp": "The 1946 Cabinet Mission consisted of Secretary of State Lord Pethick-Lawrence, Sir Stafford Cripps, and First Lord of the Admiralty A.V. Alexander.",
            "_id": "fia84_pak_17_q4"
          }
        ]
      },
      {
        "id": "pak_18",
        "no": 18,
        "title": "Sports in Pakistan",
        "summary": "Pakistan's Olympic gold medals, World Cups in hockey/cricket/squash/snooker, and recent 2024–2026 sports milestones.",
        "facts": [
          "Olympic Games: Pakistan has won 11 Olympic medals (4 Gold, 3 Silver, 4 Bronze): Men's Field Hockey won 3 Olympic Golds (1960 Rome — 1st ever Olympic gold, 1968 Mexico City, 1984 Los Angeles); Arshad Nadeem won Pakistan's 1st individual Olympic Gold in Men's Javelin Throw at Paris 2024 with an Olympic Record throw of 92.97 meters!",
          "Hockey World Cup (record 4 titles): 1971 (Barcelona — inaugural), 1978 (Buenos Aires), 1982 (Mumbai), 1994 (Sydney). Hockey World Cup trophy was designed/presented by Pakistan (Bashir Moojid, 1971).",
          "Cricket World Titles: 1992 ODI World Cup (Melbourne, Capt. Imran Khan); 2009 ICC T20 World Cup (Lord's, Capt. Younis Khan); 2017 ICC Champions Trophy (The Oval, Capt. Sarfaraz Ahmed).",
          "Squash & Snooker: Jahangir Khan (won British Open 10 consecutive times 1982–91, World Open 6 times, 555-match unbeaten streak) & Jansher Khan (won World Open a record 8 times, British Open 6 times); Muhammad Yousaf (1994 IBSF World Snooker Champion) & Muhammad Asif (3-time IBSF World Snooker Champion: 2012, 2019, 2024). In Nov 2026, Federal Govt approved the Rs. 1 billion Pakistan Sports Endowment Fund."
        ],
        "mcqs": [
          {
            "q": "At the 2024 Paris Olympics, Arshad Nadeem won Pakistan's first-ever individual Olympic Gold medal in Men's Javelin Throw with an Olympic record distance of:",
            "a": "89.45 meters",
            "b": "90.18 meters",
            "c": "92.97 meters",
            "d": "94.12 meters",
            "ans": "C",
            "exp": "Arshad Nadeem threw 92.97 meters on August 8, 2024 in Paris, setting a new Olympic record and winning gold.",
            "_id": "fia84_pak_18_q1"
          },
          {
            "q": "How many times has Pakistan won the Men's FIH Hockey World Cup (the most by any nation in history)?",
            "a": "2 times",
            "b": "3 times",
            "c": "4 times (1971, 1978, 1982, 1994)",
            "d": "5 times",
            "ans": "C",
            "exp": "Pakistan holds the record with 4 Hockey World Cup titles: 1971, 1978, 1982, and 1994.",
            "_id": "fia84_pak_18_q2"
          },
          {
            "q": "In which Olympic Games did Pakistan win its first-ever Olympic Gold medal (in Field Hockey)?",
            "a": "1956 Melbourne",
            "b": "1960 Rome",
            "c": "1968 Mexico City",
            "d": "1984 Los Angeles",
            "ans": "B",
            "exp": "Pakistan defeated India 1–0 at the 1960 Rome Olympics to win its first Olympic gold medal.",
            "_id": "fia84_pak_18_q3"
          },
          {
            "q": "Which Pakistani squash legend won the World Open Squash Championship a record 8 times?",
            "a": "Hashim Khan",
            "b": "Jahangir Khan",
            "c": "Jansher Khan",
            "d": "Qamar Zaman",
            "ans": "C",
            "exp": "Jansher Khan won the World Open 8 times (and British Open 6 times), whereas Jahangir Khan won the British Open 10 times (and World Open 6 times).",
            "_id": "fia84_pak_18_q4"
          }
        ]
      },
      {
        "id": "pak_19",
        "no": 19,
        "title": "National Symbols Including Military Awards",
        "summary": "Official national symbols of Pakistan and the Nishan-e-Haider gallantry roll of honor.",
        "facts": [
          "National Flag: Designed by Amiruddin Kidwai (dark green 3/4 + white vertical strip 1/4 + crescent & 5-pointed star; adopted by Constituent Assembly on Aug 11, 1947). National Anthem (Qaumi Tarana): Lyrics by Hafeez Jalandhari (1952), music composed by Ahmed G. Chagla (1949), officially adopted August 1954 (duration: 80 seconds, 15 lines).",
          "Flora & Fauna Symbols: National Animal: Markhor; State Bird: Shaheen Falcon (National Bird: Chakor Partridge); National Aquatic Animal: Indus Blind Dolphin; National Predator: Snow Leopard; National Tree: Deodar (Cedrus deodara); National Flower: Jasmine (Chambeli); National Fruit: Mango (Summer) & Guava (Winter); National Vegetable: Ladyfinger (Okra); National Juice: Sugarcane Juice; National Mosque: Faisal Mosque; National Monument: Shakarparian (Islamabad).",
          "State Emblem (adopted 1954): Four crops inside the shield — Cotton, Wheat, Tea, and Jute — encircled by a jasmine wreath and Quaid's motto 'Iman, Ittihad, Nazm' (Faith, Unity, Discipline).",
          "Nishan-e-Haider (highest military gallantry award, instituted March 16, 1957, retro-effective from Aug 14, 1947; 11 recipients): 1. Capt. Muhammad Sarwar (1948, 1st recipient), 2. Maj. Tufail Muhammad (1958, East Pakistan), 3. Maj. Raja Aziz Bhatti (1965, BRB Canal), 4. Pilot Officer Rashid Minhas (1971, youngest & only PAF recipient), 5. Maj. Muhammad Akram (1971), 6. Maj. Shabbir Sharif (1971), 7. Sowar Muhammad Hussain (1971, 1st jawan), 8. Lance Naik Muhammad Mahfuz (1971), 9. Capt. Karnal Sher Khan (1999 Kargil), 10. Havildar Lalak Jan (1999 Kargil), 11. Naik Saif Ali Janjua (1948, Hilal-e-Kashmir declared equivalent to Nishan-e-Haider in 1995)."
        ],
        "mcqs": [
          {
            "q": "Who designed the National Flag of Pakistan, and who composed the tune (music) of the National Anthem?",
            "a": "Hafeez Jalandhari and Amiruddin Kidwai",
            "b": "Amiruddin Kidwai (Flag) and Ahmed G. Chagla (Anthem Music)",
            "c": "Chaudhry Rehmat Ali and Hafeez Jalandhari",
            "d": "Abdur Rahman Chughtai and Sohail Rana",
            "ans": "B",
            "exp": "Amiruddin Kidwai designed the National Flag; Ahmed G. Chagla composed the anthem music in 1949, and Hafeez Jalandhari wrote the lyrics in 1952.",
            "_id": "fia84_pak_19_q1"
          },
          {
            "q": "Which four agricultural crops are depicted inside the four quarters of the shield on Pakistan's State Emblem?",
            "a": "Wheat, Rice, Sugarcane, and Maize",
            "b": "Cotton, Wheat, Tea, and Jute",
            "c": "Cotton, Rice, Tobacco, and Wheat",
            "d": "Wheat, Barley, Dates, and Cotton",
            "ans": "B",
            "exp": "Pakistan's State Emblem shield displays Cotton, Wheat, Tea, and Jute.",
            "_id": "fia84_pak_19_q2"
          },
          {
            "q": "Who was the first recipient of the Nishan-e-Haider (martyred in Kashmir in July 1948), and who is the youngest and only Pakistan Air Force recipient?",
            "a": "Major Aziz Bhatti and Major Shabbir Sharif",
            "b": "Captain Muhammad Sarwar (1st) and Pilot Officer Rashid Minhas (youngest / only PAF)",
            "c": "Major Tufail Muhammad and Captain Karnal Sher Khan",
            "d": "Sowar Muhammad Hussain and Havildar Lalak Jan",
            "ans": "B",
            "exp": "Captain Muhammad Sarwar Shaheed (1948) was the first recipient; Pilot Officer Rashid Minhas Shaheed (age 20, 1971) is the youngest and sole PAF recipient.",
            "_id": "fia84_pak_19_q3"
          },
          {
            "q": "What are the National Tree and the National Animal of Pakistan?",
            "a": "Banyan Tree and Bengal Tiger",
            "b": "Deodar (Cedrus deodara) and Markhor",
            "c": "Neem Tree and Snow Leopard",
            "d": "Chinar Tree and Chinkara",
            "ans": "B",
            "exp": "Deodar is the National Tree and the flare-horned Markhor is the National Animal of Pakistan.",
            "_id": "fia84_pak_19_q4"
          }
        ]
      },
      {
        "id": "pak_20",
        "no": 20,
        "title": "Kashmir Problem",
        "summary": "Historical treaties, UN Security Council resolutions, wars, Article 370 revocation (2019), and diplomatic status of Jammu & Kashmir.",
        "facts": [
          "Treaty of Amritsar (March 16, 1846): British East India Company sold Kashmir Valley to Dogra Raja Gulab Singh for 7.5 million Nanakshahi rupees.",
          "1947 Accession Crisis & UNSC Resolutions: Maharaja Hari Singh's disputed Instrument of Accession (Oct 26–27, 1947); India took issue to UNSC on Jan 1, 1948; UNSC Resolution 47 (April 21, 1948) and UNCIP Resolutions (Aug 13, 1948 & Jan 5, 1949) mandated a free and impartial plebiscite under UN supervision; UNMOGIP (United Nations Military Observer Group in India and Pakistan) deployed in Jan 1949.",
          "Key Dates Observed in Pakistan: February 5 (Kashmir Solidarity Day — first observed in 1990); July 13 (Kashmir Martyrs' Day — 1931 Srinagar Central Jail firing of 22 Muslims); October 27 (Kashmir Black Day — 1947 Indian troop landing in Srinagar); August 5 (Youm-e-Istehsal — India's unilateral revocation of Articles 370 & 35A on August 5, 2019).",
          "Chenab Formula & Bilateral Talks: 1953–54 Bogra–Nehru talks; 1962–63 Swaran Singh–Z.A. Bhutto 6 rounds; 2004–07 Composite Dialogue (4-Point Formula)."
        ],
        "mcqs": [
          {
            "q": "Under which treaty signed on March 16, 1846 did the British East India Company sell Jammu and Kashmir to Dogra ruler Gulab Singh for 7.5 million Nanakshahi rupees?",
            "a": "Treaty of Lahore",
            "b": "Treaty of Amritsar",
            "c": "Treaty of Gandamak",
            "d": "Treaty of Rawalpindi",
            "ans": "B",
            "exp": "The Treaty of Amritsar (March 16, 1846) transferred Kashmir to Maharaja Gulab Singh for 7.5 million Nanakshahi rupees.",
            "_id": "fia84_pak_20_q1"
          },
          {
            "q": "Which landmark United Nations Security Council Resolution adopted on April 21, 1948 called for a free and impartial plebiscite in Jammu and Kashmir?",
            "a": "UNSC Resolution 39",
            "b": "UNSC Resolution 47",
            "c": "UNSC Resolution 242",
            "d": "UNSC Resolution 1325",
            "ans": "B",
            "exp": "UNSC Resolution 47 (April 21, 1948), reinforced by the UNCIP resolutions of Aug 13, 1948 and Jan 5, 1949, mandated a UN-supervised plebiscite.",
            "_id": "fia84_pak_20_q2"
          },
          {
            "q": "On what date did India unilaterally revoke Articles 370 and 35A of the Indian Constitution, commemorated annually in Pakistan as 'Youm-e-Istehsal'?",
            "a": "February 5, 2019",
            "b": "August 5, 2019",
            "c": "October 27, 2019",
            "d": "July 13, 2020",
            "ans": "B",
            "exp": "India revoked Article 370 and 35A on August 5, 2019, which Pakistan observes as Youm-e-Istehsal (Day of Exploitation).",
            "_id": "fia84_pak_20_q3"
          },
          {
            "q": "Why is October 27 observed every year as 'Kashmir Black Day'?",
            "a": "Signing of the Treaty of Amritsar",
            "b": "Landing of Indian military forces in Srinagar in 1947 against the will of the Kashmiri people",
            "c": "Martyrdom of Burhan Wani",
            "d": "Abrogation of Article 370",
            "ans": "B",
            "exp": "On October 27, 1947, Indian troops air-landed in Srinagar to occupy Jammu & Kashmir.",
            "_id": "fia84_pak_20_q4"
          }
        ]
      },
      {
        "id": "pak_21",
        "no": 21,
        "title": "Agriculture in Pakistan",
        "summary": "Rabi vs. Kharif cropping seasons, Indus Basin irrigation network (barrages & link canals), and major crops.",
        "facts": [
          "Economic Share: Agriculture contributes ~23–24% to Pakistan's GDP and employs ~37.4% of the national labor force.",
          "Cropping Seasons: Kharif Crops (sown April–June, harvested Oct–Dec): Cotton ('White Gold'), Rice, Sugarcane, Maize, Bajra, Jowar; Rabi Crops (sown Oct–Dec, harvested April–May): Wheat (staple food crop), Gram (Chickpea), Barley, Lentils (Masoor), Mustard/Oilseeds.",
          "Indus Basin Irrigation System (world's largest contiguous irrigation network): 3 major reservoirs (Tarbela, Mangla, Chashma), 19 Barrages, 12 inter-river Link Canals, and 45 main canal commands.",
          "Major Barrages on Indus: Jinnah Barrage (Kalabagh), Chashma, Taunsa, Guddu (1962), Sukkur (Lloyd Barrage, commissioned Jan 13, 1932 — largest single irrigation network with 7 canals including Nara Canal, Pakistan's longest canal), and Kotri (Ghulam Muhammad Barrage, 1955)."
        ],
        "mcqs": [
          {
            "q": "Which of the following is a 'Rabi' crop (sown in October–December and harvested in April–May) in Pakistan?",
            "a": "Cotton",
            "b": "Rice",
            "c": "Wheat",
            "d": "Sugarcane",
            "ans": "C",
            "exp": "Wheat (along with gram, barley, and mustard) is a winter Rabi crop; Cotton, Rice, Sugarcane, and Maize are summer Kharif crops.",
            "_id": "fia84_pak_21_q1"
          },
          {
            "q": "Which is the oldest and largest barrage network on the Indus River in Sindh, commissioned in January 1932 (originally named Lloyd Barrage)?",
            "a": "Guddu Barrage",
            "b": "Sukkur Barrage",
            "c": "Kotri Barrage",
            "d": "Taunsa Barrage",
            "ans": "B",
            "exp": "Sukkur Barrage (Lloyd Barrage, 1932) feeds 7 major canals including the Nara Canal, the longest canal in Pakistan.",
            "_id": "fia84_pak_21_q2"
          },
          {
            "q": "Under the Indus Waters Treaty (1960), which three Western Rivers were allocated to Pakistan for unrestricted use?",
            "a": "Ravi, Beas, and Sutlej",
            "b": "Indus, Jhelum, and Chenab",
            "c": "Indus, Ravi, and Sutlej",
            "d": "Kabul, Chenab, and Ravi",
            "ans": "B",
            "exp": "The three Western Rivers (Indus, Jhelum, Chenab) were allocated to Pakistan, while the three Eastern Rivers (Ravi, Beas, Sutlej) went to India.",
            "_id": "fia84_pak_21_q3"
          },
          {
            "q": "Which canal, originating from Sukkur Barrage, is the longest irrigation canal in Pakistan?",
            "a": "Rohri Canal",
            "b": "Nara Canal",
            "c": "Upper Chenab Canal",
            "d": "Thal Canal",
            "ans": "B",
            "exp": "The Nara Canal (~364 km / 226 miles), off-taking from the left bank of Sukkur Barrage, is the longest canal in Pakistan.",
            "_id": "fia84_pak_21_q4"
          }
        ]
      },
      {
        "id": "pak_22",
        "no": 22,
        "title": "Scientists in Pakistan Including Famous Personalities",
        "summary": "Nobel laureates, nuclear pioneers, aerospace scientists, philanthropists, and national icons of Pakistan.",
        "facts": [
          "Dr. Abdus Salam (1926–1996): Pakistan's 1st Nobel Laureate; won the 1979 Nobel Prize in Physics (with Steven Weinberg & Sheldon Glashow) for the Electroweak Unification Theory; founded SUPARCO (1961) and ICTP (Trieste, Italy, 1964).",
          "Dr. Abdul Qadeer Khan (1936–2021): 'Father of Pakistan's Atomic Bomb' & founder of Kahuta Research Laboratories (KRL, 1976) for uranium enrichment; only Pakistani awarded Nishan-e-Imtiaz twice (1996 & 1998) plus Hilal-e-Imtiaz.",
          "Dr. Samar Mubarakmand: Headed PAEC's technical team that conducted the May 28 & 30, 1998 Chagai-I & Chagai-II nuclear tests and led the Shaheen missile program; Dr. Munir Ahmad Khan: Long-serving PAEC Chairman (1972–1991).",
          "Dr. Salimuzzaman Siddiqui (organic chemist, isolated Ajmaline from Rauwolfia serpentina, founder of HEJ Research Institute); Dr. Atta-ur-Rahman (FRS, UNESCO Science Prize 1999); Dr. Ruth Pfau ('Mother Teresa of Pakistan', eradicated leprosy); Abdul Sattar Edhi (Edhi Foundation, Guinness Record for world's largest volunteer ambulance network); Malala Yousafzai (2014 Nobel Peace Prize, youngest Nobel laureate at age 17); PAF Pilot Muhammad Zeeshan Ali (1st Pakistani astronaut in orbital space aboard Shenzhou-24 in Nov 2026)."
        ],
        "mcqs": [
          {
            "q": "For which breakthrough in theoretical physics was Dr. Abdus Salam awarded the 1979 Nobel Prize in Physics?",
            "a": "Discovery of the neutron",
            "b": "Electroweak Unification Theory (unifying electromagnetic and weak nuclear forces)",
            "c": "Photoelectric effect",
            "d": "Quantum chromodynamics",
            "ans": "B",
            "exp": "Dr. Abdus Salam shared the 1979 Nobel Prize in Physics with Steven Weinberg and Sheldon Glashow for the electroweak unification theory.",
            "_id": "fia84_pak_22_q1"
          },
          {
            "q": "Which renowned Pakistani organic chemist isolated the anti-arrhythmic alkaloid 'Ajmaline' from Rauwolfia serpentina (Chota Chand) and founded the HEJ Research Institute?",
            "a": "Dr. Atta-ur-Rahman",
            "b": "Dr. Salimuzzaman Siddiqui",
            "c": "Dr. Munir Ahmad Khan",
            "d": "Dr. Raziuddin Siddiqui",
            "ans": "B",
            "exp": "Dr. Salimuzzaman Siddiqui isolated Ajmaline (named after Hakim Ajmal Khan) in 1931 and founded the HEJ Research Institute at Karachi University.",
            "_id": "fia84_pak_22_q2"
          },
          {
            "q": "Who led the Pakistan Atomic Energy Commission (PAEC) diagnostic and firing team at the Chagai nuclear tests on May 28, 1998?",
            "a": "Dr. Ishfaq Ahmad and Dr. Samar Mubarakmand",
            "b": "Dr. Abdus Salam",
            "c": "Dr. Salimuzzaman Siddiqui",
            "d": "Dr. Pervez Hoodbhoy",
            "ans": "A",
            "exp": "PAEC Chairman Dr. Ishfaq Ahmad and Member (Technical) Dr. Samar Mubarakmand supervised the Chagai nuclear tests alongside Dr. A.Q. Khan.",
            "_id": "fia84_pak_22_q3"
          },
          {
            "q": "Dr. Ruth Pfau, who dedicated over 55 years of her life in Pakistan and gained control over which disease in 1996, was originally from which country?",
            "a": "Switzerland; Polio",
            "b": "Germany; Leprosy",
            "c": "Austria; Tuberculosis",
            "d": "France; Malaria",
            "ans": "B",
            "exp": "German physician Dr. Ruth Pfau (Marie Adelaide Leprosy Centre, Karachi) spearheaded Pakistan's leprosy control program.",
            "_id": "fia84_pak_22_q4"
          }
        ]
      },
      {
        "id": "pak_23",
        "no": 23,
        "title": "Books About Pakistan",
        "summary": "Classic historical, constitutional, and political books authored on the Pakistan Movement and Pakistan's governance.",
        "facts": [
          "Chaudhry Rehmat Ali: Pamphlet 'Now or Never: Are We to Live or Perish Forever?' (Jan 28, 1933 — coined 'PAKSTAN') and book 'Pakistan: The Fatherland of the Pak Nation'.",
          "Quaid-e-Azam Biographies: Hector Bolitho ('Jinnah: Creator of Pakistan', 1954), Stanley Wolpert ('Jinnah of Pakistan', 1984), Ayesha Jalal ('The Sole Spokesman', 1985), Jaswant Singh ('Jinnah: India, Partition, Independence').",
          "Pakistani Leaders' Books: Field Marshal Ayub Khan ('Friends Not Masters'); Zulfikar Ali Bhutto ('The Myth of Independence', 'If I Am Assassinated'); Benazir Bhutto ('Daughter of the East', 'Reconciliation: Islam, Democracy, and the West'); Pervez Musharraf ('In the Line of Fire'); Chaudhry Muhammad Ali ('The Emergence of Pakistan', 1967); Sharif al Mujahid ('Quaid-i-Azam Jinnah: Studies in Interpretation').",
          "Classic Movement & Governance Works: I.H. Qureshi ('The Struggle for Pakistan'); Khalid bin Sayeed ('Pakistan: The Formative Phase 1857–1948'); K.K. Aziz ('The Making of Pakistan'); Sir Syed Ahmad Khan ('Asbab-e-Baghawat-e-Hind' & 'The Loyal Muhammadans of India'); Syed Ameer Ali ('The Spirit of Islam' & 'A Short History of the Saracens')."
        ],
        "mcqs": [
          {
            "q": "Who is the author of the famous biography 'Jinnah of Pakistan' (1984), which opens with the quote: 'Few individuals significantly alter the course of history...'?",
            "a": "Hector Bolitho",
            "b": "Stanley Wolpert",
            "c": "Stephen P. Cohen",
            "d": "Anatol Lieven",
            "ans": "B",
            "exp": "American historian Stanley Wolpert authored 'Jinnah of Pakistan' (1984).",
            "_id": "fia84_pak_23_q1"
          },
          {
            "q": "Which former Prime Minister of Pakistan authored the landmark historical book 'The Emergence of Pakistan' (1967)?",
            "a": "Liaquat Ali Khan",
            "b": "Chaudhry Muhammad Ali",
            "c": "Feroz Khan Noon",
            "d": "Zulfikar Ali Bhutto",
            "ans": "B",
            "exp": "Former Prime Minister Chaudhry Muhammad Ali (architect of the 1956 Constitution) wrote 'The Emergence of Pakistan'.",
            "_id": "fia84_pak_23_q2"
          },
          {
            "q": "Who authored the political autobiography 'Friends Not Masters' and who wrote 'The Myth of Independence'?",
            "a": "Z.A. Bhutto and Ayub Khan",
            "b": "Field Marshal Ayub Khan ('Friends Not Masters') and Zulfikar Ali Bhutto ('The Myth of Independence')",
            "c": "Iskander Mirza and Benazir Bhutto",
            "d": "Pervez Musharraf and Imran Khan",
            "ans": "B",
            "exp": "Ayub Khan authored 'Friends Not Masters' (1967), and Zulfikar Ali Bhutto wrote 'The Myth of Independence' (1969).",
            "_id": "fia84_pak_23_q3"
          },
          {
            "q": "Who wrote the famous scholarly works 'The Spirit of Islam' and 'A Short History of the Saracens'?",
            "a": "Sir Syed Ahmad Khan",
            "b": "Justice Syed Ameer Ali",
            "c": "Allama Shibli Nomani",
            "d": "Maulana Abul Kalam Azad",
            "ans": "B",
            "exp": "Justice Syed Ameer Ali authored both 'The Spirit of Islam' (1891) and 'A Short History of the Saracens' (1899).",
            "_id": "fia84_pak_23_q4"
          }
        ]
      }
    ]
  },
  {
    "id": "iq",
    "num": "III",
    "title": "I.Q. & QUANTITATIVE ABILITY",
    "icon": "fa-brain",
    "color": "#d97706",
    "description": "Official 5 I.Q. & Quantitative sub-topics from the FIA AD & Inspector syllabus: Word Problems, Arithmetic Questions, Diagnostic Tests, Graphs, and Ratio.",
    "topics": [
      {
        "id": "iq_1",
        "no": 1,
        "title": "Word Problems",
        "summary": "Covers work & time, speed/distance/time, age problems, profit/loss, and mixtures tested in FIA screening papers.",
        "facts": [
          "Work & Time Formula: If A takes x days and B takes y days, together they finish in (x × y) / (x + y) days.",
          "Distance, Speed & Time: Distance = Speed × Time; To convert km/h to m/s, multiply by 5/18; to convert m/s to km/h, multiply by 18/5.",
          "Age Problems: Translate 'n years ago' as (Age - n) and 'after n years' as (Age + n), then cross-multiply the given ratio.",
          "Direction Sense: Use Pythagoras theorem Distance = √(ΔNorth² + ΔEast²) for right-angle turns."
        ],
        "mcqs": [
          {
            "q": "A can complete an investigation file in 12 days and B can complete the same work in 18 days. Working together, in how many days will they finish it?",
            "a": "6.5 days",
            "b": "7.2 days",
            "c": "8.0 days",
            "d": "9.0 days",
            "ans": "B",
            "exp": "Time together = (12 × 18) / (12 + 18) = 216 / 30 = 7.2 days.",
            "_id": "fia84_iq_1_q1"
          },
          {
            "q": "An officer walks 10 km North, then 6 km South, and finally 3 km East. How far and in which direction is he from his starting point?",
            "a": "5 km North-East",
            "b": "7 km North-East",
            "c": "5 km South-West",
            "d": "13 km East",
            "ans": "A",
            "exp": "Net North = 10 - 6 = 4 km; East = 3 km. Distance = √(4² + 3²) = 5 km North-East.",
            "_id": "fia84_iq_1_q2"
          },
          {
            "q": "A train 150 meters long is running at a speed of 54 km/h. How much time will it take to cross a stationary pole?",
            "a": "8 seconds",
            "b": "10 seconds",
            "c": "12 seconds",
            "d": "15 seconds",
            "ans": "B",
            "exp": "Speed in m/s = 54 × (5/18) = 15 m/s. Time = 150 m / 15 m/s = 10 seconds.",
            "_id": "fia84_iq_1_q3"
          },
          {
            "q": "In a batch of 45 trainees, Kashif ranks 15th from the top. What is his rank from the bottom?",
            "a": "30th",
            "b": "31st",
            "c": "32nd",
            "d": "29th",
            "ans": "B",
            "exp": "Rank from bottom = Total - Top Rank + 1 = 45 - 15 + 1 = 31st.",
            "_id": "fia84_iq_1_q4"
          }
        ]
      },
      {
        "id": "iq_2",
        "no": 2,
        "title": "Arithmetic Questions",
        "summary": "Covers averages, percentages, BODMAS decimals/fractions, arithmetic/geometric progressions, and number properties.",
        "facts": [
          "Average Formula: Sum of Observations = Average × Number of Observations.",
          "Arithmetic Progression (AP): n-th term a_n = a + (n - 1)d; Sum S_n = (n/2)[2a + (n - 1)d].",
          "Geometric Progression (GP): n-th term a_n = a × r^(n - 1).",
          "Percentage Change: Net change of +x% followed by +y% is (x + y + xy/100)%."
        ],
        "mcqs": [
          {
            "q": "The average age of 24 students is 15 years. When the instructor's age is included, the average increases by 1 year. What is the instructor's age?",
            "a": "39 years",
            "b": "40 years",
            "c": "41 years",
            "d": "45 years",
            "ans": "B",
            "exp": "24 × 15 = 360; 25 × 16 = 400. Instructor's age = 400 - 360 = 40 years.",
            "_id": "fia84_iq_2_q1"
          },
          {
            "q": "What is the 25th term of the arithmetic sequence: 7, 12, 17, 22, 27, ...?",
            "a": "122",
            "b": "127",
            "c": "132",
            "d": "137",
            "ans": "B",
            "exp": "a_25 = 7 + (25 - 1) × 5 = 7 + 120 = 127.",
            "_id": "fia84_iq_2_q2"
          },
          {
            "q": "Evaluate using BODMAS: (0.072 ÷ 0.009) × (0.25 – 0.65) + 5.4",
            "a": "3.2",
            "b": "–2.2",
            "c": "2.2",
            "d": "8.6",
            "ans": "C",
            "exp": "(0.072 ÷ 0.009) = 8; (0.25 - 0.65) = -0.4; 8 × (-0.4) + 5.4 = -3.2 + 5.4 = 2.2.",
            "_id": "fia84_iq_2_q3"
          },
          {
            "q": "If the price of an item is increased by 20% and then decreased by 20%, the net change in price is:",
            "a": "No change (0%)",
            "b": "4% decrease",
            "c": "4% increase",
            "d": "2% decrease",
            "ans": "B",
            "exp": "Net change = +20 - 20 + (20 × -20)/100 = -4% (a 4% decrease).",
            "_id": "fia84_iq_2_q4"
          }
        ]
      },
      {
        "id": "iq_3",
        "no": 3,
        "title": "Diagnostic Tests (Logical Deduction, Coding-Decoding, Series & Syllogisms)",
        "summary": "Tests pattern recognition, alphanumeric coding, syllogisms, blood relations, linear seating, and clock/mirror reasoning.",
        "facts": [
          "Coding-Decoding: Check letter shift (+1, -1, +2), reverse alphabet pairing (A↔Z, B↔Y where positions sum to 27), or position reversal.",
          "Clock Angle Formula: |30H - 5.5M|°; Mirror Time of a clock = 11:60 minus shown time.",
          "Painted Cube Formula: When a cube is cut into n³ small cubes, cubes with 0 faces painted = (n - 2)³; 1 face = 6(n - 2)²; 2 faces = 12(n - 2); 3 faces = 8.",
          "Syllogisms: 'All A are B' and 'Some B are C' does NOT guarantee any overlap between A and C."
        ],
        "mcqs": [
          {
            "q": "If 'LIGHT' is coded as 'MJHIU', how is 'FRAME' coded in that same code?",
            "a": "GSBNF",
            "b": "EQZLD",
            "c": "GSBNE",
            "d": "HTCOG",
            "ans": "A",
            "exp": "Each letter shifts +1 forward: F→G, R→S, A→B, M→N, E→F = GSBNF.",
            "_id": "fia84_iq_3_q1"
          },
          {
            "q": "What is the next number in the diagnostic number series: 3, 8, 18, 38, 78, ?",
            "a": "148",
            "b": "156",
            "c": "158",
            "d": "168",
            "ans": "C",
            "exp": "Rule: ×2 + 2 (or differences doubling +5, +10, +20, +40, +80): 78 × 2 + 2 = 158.",
            "_id": "fia84_iq_3_q2"
          },
          {
            "q": "At 3:30, what is the acute angle between the hour hand and the minute hand of a clock?",
            "a": "60°",
            "b": "75°",
            "c": "80°",
            "d": "90°",
            "ans": "B",
            "exp": "|30(3) - 5.5(30)| = |90 - 165| = 75°.",
            "_id": "fia84_iq_3_q3"
          },
          {
            "q": "A cube painted blue on all faces is cut into 64 equal small cubes. How many small cubes have NO face painted?",
            "a": "4",
            "b": "8",
            "c": "16",
            "d": "24",
            "ans": "B",
            "exp": "Since n³ = 64 => n = 4. Unpainted inner cubes = (n - 2)³ = (4 - 2)³ = 8.",
            "_id": "fia84_iq_3_q4"
          }
        ]
      },
      {
        "id": "iq_4",
        "no": 4,
        "title": "Graphs & Data Interpretation",
        "summary": "Covers coordinate geometry graphs, pie charts (360° conversion), bar/line chart growth rates, and statistical distributions.",
        "facts": [
          "Pie Chart Angle Conversion: Central Angle = (Category Value / Total Value) × 360°; 1% of a Pie Chart = 3.6°.",
          "Coordinate Graph Slope: m = (y₂ - y₁) / (x₂ - x₁); x-intercept occurs where y = 0; y-intercept occurs where x = 0.",
          "Distance-Time Graph: The slope (gradient) equals Speed; Velocity-Time Graph: The slope equals Acceleration and the area under the curve equals Distance travelled.",
          "Bar & Histogram Difference: A histogram has contiguous bars (no gaps) representing continuous frequency class intervals, while a bar chart compares discrete categories."
        ],
        "mcqs": [
          {
            "q": "In a pie chart representing an agency's annual budget of Rs. 720 million, if Cybercrime Operations receive 25% of the budget, what is the central angle of that sector?",
            "a": "45°",
            "b": "75°",
            "c": "90°",
            "d": "108°",
            "ans": "C",
            "exp": "25% of 360° = 0.25 × 360° = 90°.",
            "_id": "fia84_iq_4_q1"
          },
          {
            "q": "On a velocity-time (v–t) graph, what does the area enclosed under the line/curve represent?",
            "a": "Acceleration",
            "b": "Total distance (displacement) covered",
            "c": "Rate of change of momentum",
            "d": "Instantaneous speed",
            "ans": "B",
            "exp": "On a velocity-time graph, the gradient represents acceleration while the area under the curve represents displacement/distance.",
            "_id": "fia84_iq_4_q2"
          },
          {
            "q": "What is the slope (gradient) of a straight line passing through the points (2, 5) and (6, 17) on a Cartesian graph?",
            "a": "2",
            "b": "3",
            "c": "4",
            "d": "6",
            "ans": "B",
            "exp": "Slope m = (17 - 5) / (6 - 2) = 12 / 4 = 3.",
            "_id": "fia84_iq_4_q3"
          },
          {
            "q": "If 18% of candidates in a circular pie-chart qualified for the interview, what central angle in degrees represents the qualified candidates?",
            "a": "54.0°",
            "b": "64.8°",
            "c": "72.0°",
            "d": "68.4°",
            "ans": "B",
            "exp": "Since 1% = 3.6°, 18% = 18 × 3.6° = 64.8°.",
            "_id": "fia84_iq_4_q4"
          }
        ]
      },
      {
        "id": "iq_5",
        "no": 5,
        "title": "Ratio & Proportion",
        "summary": "Covers direct/inverse proportion, compound ratios, partnership profit sharing, and age/mixture ratios.",
        "facts": [
          "Sharing a total T in ratio a : b : c -> First share = [a / (a + b + c)] × T.",
          "Combining Ratios: If A : B = 2 : 3 and B : C = 4 : 5, then A : B : C = (2×4) : (3×4) : (3×5) = 8 : 12 : 15.",
          "Mean Proportional between a and b is √(a × b); Third Proportional to a and b is b² / a; Fourth Proportional to a, b, c is (b × c) / a.",
          "Inverse Proportion (Men & Days): M₁ × D₁ = M₂ × D₂."
        ],
        "mcqs": [
          {
            "q": "The ratio of the present ages of Ali and Bilal is 4 : 5. After 6 years, the ratio of their ages will become 5 : 6. What is Ali's present age?",
            "a": "18 years",
            "b": "20 years",
            "c": "24 years",
            "d": "30 years",
            "ans": "C",
            "exp": "(4x + 6)/(5x + 6) = 5/6 => 24x + 36 = 25x + 30 => x = 6. Ali's age = 4 × 6 = 24 years.",
            "_id": "fia84_iq_5_q1"
          },
          {
            "q": "If A : B = 3 : 4 and B : C = 8 : 9, what is the simplified ratio A : C?",
            "a": "1 : 2",
            "b": "2 : 3",
            "c": "3 : 8",
            "d": "4 : 9",
            "ans": "B",
            "exp": "A/C = (A/B) × (B/C) = (3/4) × (8/9) = 24/36 = 2/3 (2 : 3).",
            "_id": "fia84_iq_5_q2"
          },
          {
            "q": "A reward of Rs. 63,000 is divided among three officers X, Y, and Z in the ratio 2 : 3 : 4. What is Z's share?",
            "a": "Rs. 14,000",
            "b": "Rs. 21,000",
            "c": "Rs. 28,000",
            "d": "Rs. 32,000",
            "ans": "C",
            "exp": "Total parts = 2 + 3 + 4 = 9. Z's share = (4 / 9) × 63,000 = Rs. 28,000.",
            "_id": "fia84_iq_5_q3"
          },
          {
            "q": "If 15 investigators can audit a bank record in 12 days, how many investigators are required to complete the same audit in 9 days?",
            "a": "18",
            "b": "20",
            "c": "22",
            "d": "24",
            "ans": "B",
            "exp": "By inverse proportion M₁D₁ = M₂D₂: 15 × 12 = M₂ × 9 => M₂ = 180 / 9 = 20 investigators.",
            "_id": "fia84_iq_5_q4"
          }
        ]
      }
    ]
  },
  {
    "id": "islamic_studies",
    "num": "IV",
    "title": "ISLAMIC STUDIES",
    "icon": "fa-kaaba",
    "color": "#059669",
    "description": "Complete 20 Islamic Studies sub-topics from the FIA AD & Inspector syllabus: Holy Quran, Hadith & Sunnah, Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat), Personalities, Seerat-un-Nabi (PBUH), Khilafat-e-Rashida, Early Battles/Ghazwat, Islamic Books, Countries/Cities, OIC, Hajj, Roza/Ramzan, Angels & Revealed Books, Sihah-e-Sitta, Conquest of Spain, Earlier Prophets, Landmarks, Learning Centers, Umayyads/Abbasids, and Spread of Islam in Indo-Pak.",
    "topics": [
      {
        "id": "isl_1",
        "no": 1,
        "title": "Basic Information about Holy Quran",
        "summary": "Core statistics, revelation history, compilation, Surahs, Makki vs. Madani classification, and titles of Surahs.",
        "facts": [
          "Structure: 30 Paras (Juz), 114 Surahs (86 Makki + 28 Madani), 7 Manzils, 558 Rukus, 6,236 (commonly 6,666) Ayats, and 14 Sajdah Tilawat.",
          "Revelation & Compilation: Revealed over 22 years, 5 months, 14 days (~23 years); 1st revelation: first 5 verses of Surah Al-Alaq (Cave Hira); Chief compiler under Hazrat Abu Bakr (RA): Hazrat Zaid bin Thabit (RA); Standardized Mushaf distributed by Hazrat Usman (RA) ('Jami-ul-Quran').",
          "Special Surahs: Longest: Al-Baqarah (286 verses, also called 'Fustat-ul-Quran'); Shortest: Al-Kawthar (3 verses); Heart of Quran: Surah Yaseen; Bride of Quran: Surah Ar-Rahman; Mother of Quran: Surah Al-Fatiha; Without Bismillah: Surah At-Taubah; Twice Bismillah: Surah An-Naml (Verse 30)."
        ],
        "mcqs": [
          {
            "q": "How many Makki and Madani Surahs are there in the Holy Quran (out of 114 total Surahs)?",
            "a": "80 Makki and 34 Madani",
            "b": "86 Makki and 28 Madani",
            "c": "90 Makki and 24 Madani",
            "d": "84 Makki and 30 Madani",
            "ans": "B",
            "exp": "Of the 114 Surahs in the Holy Quran, 86 are Makki and 28 are Madani.",
            "_id": "fia84_isl_1_q1"
          },
          {
            "q": "Which Surah of the Holy Quran does NOT begin with Bismillah, and which Surah contains Bismillah twice?",
            "a": "Al-Baqarah and Al-Kahf",
            "b": "Surah At-Taubah (no Bismillah) and Surah An-Naml (twice)",
            "c": "Surah Al-Anfal and Surah Yaseen",
            "d": "Surah Al-Maidah and Surah Maryam",
            "ans": "B",
            "exp": "Surah At-Taubah (9) has no Bismillah at its start; Surah An-Naml (27:30) includes a second Bismillah in Prophet Sulaiman's letter.",
            "_id": "fia84_isl_1_q2"
          },
          {
            "q": "Which Surah is uniquely titled 'Fustat-ul-Quran' (The Tent/Pinnacle of the Quran) and contains Ayat-ul-Kursi (Verse 255)?",
            "a": "Surah Al-Imran",
            "b": "Surah Al-Baqarah",
            "c": "Surah An-Nisa",
            "d": "Surah Al-An'am",
            "ans": "B",
            "exp": "Surah Al-Baqarah (286 verses) is known as 'Fustat-ul-Quran' and contains Ayat-ul-Kursi (2:255).",
            "_id": "fia84_isl_1_q3"
          },
          {
            "q": "Who was appointed by Caliph Hazrat Abu Bakr (RA) to head the committee for compiling the Holy Quran into a single volume (Mushaf)?",
            "a": "Hazrat Abdullah ibn Masud (RA)",
            "b": "Hazrat Zaid bin Thabit (RA)",
            "c": "Hazrat Ubayy ibn Ka'b (RA)",
            "d": "Hazrat Muadh ibn Jabal (RA)",
            "ans": "B",
            "exp": "Hazrat Zaid bin Thabit (RA), the chief scribe of revelation, led the compilation committee.",
            "_id": "fia84_isl_1_q4"
          }
        ]
      },
      {
        "id": "isl_2",
        "no": 2,
        "title": "Basic Information about Hadith & Sunnah",
        "summary": "Terminology of Hadith sciences (Sanad, Matn, Sahih, Hasan, Da'if, Marfu, Mawquf, Maqtu, Mutawatir, Qudsi).",
        "facts": [
          "Two Parts of a Hadith: Sanad / Isnad (chain of narrators) and Matn (actual text/wording of the report). Asma-ur-Rijal: biographical evaluation of narrators.",
          "By End of Chain: Hadith Qudsi (meaning from Allah, wording of Prophet PBUH); Hadith Marfu (attributed to Prophet PBUH); Hadith Mawquf (stops at a Companion/Sahabi); Hadith Maqtu (stops at a Tabi'i/Successor).",
          "By Authenticity: Sahih (sound/authentic), Hasan (good), Da'if (weak), Mawdu (fabricated); First compiled legal Hadith book: Al-Muwatta by Imam Malik (RA). Most Hadiths narrated by: Hazrat Abu Hurairah (RA) (5,374 Hadiths) and among women: Hazrat Aisha (RA) (2,210 Hadiths)."
        ],
        "mcqs": [
          {
            "q": "In the science of Hadith, what is the technical term for a Hadith whose chain of narration (Isnad) stops at a Companion (Sahabi)?",
            "a": "Hadith Marfu",
            "b": "Hadith Mawquf",
            "c": "Hadith Maqtu",
            "d": "Hadith Qudsi",
            "ans": "B",
            "exp": "Hadith Mawquf ('stopped') terminates at a Sahabi; 'Marfu' reaches the Holy Prophet (PBUH); 'Maqtu' stops at a Tabi'i.",
            "_id": "fia84_isl_2_q1"
          },
          {
            "q": "Which Companion (Sahabi) narrated the highest number of Hadiths (5,374 Hadiths)?",
            "a": "Hazrat Anas bin Malik (RA)",
            "b": "Hazrat Abu Hurairah (RA)",
            "c": "Hazrat Abdullah ibn Umar (RA)",
            "d": "Hazrat Abdullah ibn Abbas (RA)",
            "ans": "B",
            "exp": "Hazrat Abu Hurairah (RA) narrated 5,374 Hadiths, the highest among all Companions.",
            "_id": "fia84_isl_2_q2"
          },
          {
            "q": "What are the two fundamental structural components of any Hadith report?",
            "a": "Fiqh and Tafsir",
            "b": "Sanad (Chain of Narrators) and Matn (Text)",
            "c": "Qiyas and Ijma",
            "d": "Sahih and Hasan",
            "ans": "B",
            "exp": "Every Hadith consists of the Sanad/Isnad (chain of transmitters) and the Matn (the actual statement).",
            "_id": "fia84_isl_2_q3"
          },
          {
            "q": "Which biographical discipline in Hadith sciences evaluates the reliability, memory, and character of narrators?",
            "a": "Ilm-ul-Kalam",
            "b": "Asma-ur-Rijal",
            "c": "Ilm-ul-Faraid",
            "d": "Ilm-ul-Balagha",
            "ans": "B",
            "exp": "'Asma-ur-Rijal' (and Jarh wa Ta'dil) examines the biographies and trustworthiness of Hadith narrators.",
            "_id": "fia84_isl_2_q4"
          }
        ]
      },
      {
        "id": "isl_3",
        "no": 3,
        "title": "Basic Information about Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat System)",
        "summary": "Covers the 4 sub-branches explicitly listed in the FIA syllabus: Inheritance (Faraid), Qisas & Diyat, Tazir, and Zakat.",
        "facts": [
          "1. Inheritance (Ilm-ul-Faraid — Surah An-Nisa 4:11–12 & 4:176): Husband's share is 1/2 (if deceased wife has no child) or 1/4 (if she leaves children); Wife's share is 1/4 (if husband has no child) or 1/8 (if he leaves children); Male receives double the share of a female of the same class (2:1). Bequest (Wasiyyah) cannot exceed 1/3 (one-third) of the net estate and cannot be made in favor of a legal heir without other heirs' consent.",
          "2. Qisas & Diyat (Islamic Criminal Law & PPC Sections 299–338): Qisas means 'equal retaliation in kind' (life for life, eye for eye — Surah Al-Baqarah 2:178–179) which may be waived/compounded (Afw/Badl-e-Sulh) by the victim's legal heirs (Wali); Diyat is statutory blood-money compensation payable for homicide/hurt, fixed in Sharia at 100 camels or 1,000 dinars of gold or 10,000 dirhams of silver (under PPC Section 323, minimum value equivalent to 30,630 grams of silver).",
          "3. Tazir vs. Hadd: Hudood (plural of Hadd) are punishments fixed strictly by the Quran or Sunnah (e.g., Sariqah/Theft, Zina, Qazf, Hirabah, Shurb al-Khamr); Tazir refers to discretionary punishments (fine, imprisonment, reprimand) determined by the judge (Qadi) or state statute for offences where no fixed Hadd applies or where strict evidentiary criteria of Hadd are not met.",
          "4. Zakat System: Made obligatory in 2 AH; standard rate 2.5% (1/40th) on savings held for one lunar year (Hawl) above Nisab: Gold = 7.5 Tolas (87.48 grams / 20 Mithqal); Silver = 52.5 Tolas (612.36 grams / 200 Dirhams); Camels Nisab = 5 camels; Goats/Sheep Nisab = 40; Cows/Buffaloes Nisab = 30; Mines/Buried Treasure (Rikaz) = 20% (Khums). 8 heads of Zakat recipients (Masarif-e-Zakat) are specified in Surah At-Taubah (9:60)."
        ],
        "mcqs": [
          {
            "q": "In Islamic inheritance law (Ilm-ul-Faraid, Surah An-Nisa 4:12), what is the fixed share of a husband when his deceased wife leaves behind children, and what is a wife's share when her deceased husband leaves behind children?",
            "a": "Husband 1/2; Wife 1/4",
            "b": "Husband 1/4 (one-fourth); Wife 1/8 (one-eighth)",
            "c": "Husband 1/3; Wife 1/6",
            "d": "Husband 1/8; Wife 1/4",
            "ans": "B",
            "exp": "When the deceased spouse leaves children, the surviving husband receives 1/4 and the surviving wife receives 1/8.",
            "_id": "fia84_isl_3_q1"
          },
          {
            "q": "Under Islamic criminal law (and PPC Section 323), what is the minimum statutory value of Diyat (blood money) expressed in silver, and what differentiates 'Tazir' from 'Hadd'?",
            "a": "10,000 grams of silver; Tazir is fixed by Quran",
            "b": "30,630 grams of silver (100 camels); Tazir is discretionary punishment determined by the court/state whereas Hadd is fixed by Quran/Sunnah",
            "c": "612.36 grams of silver; Tazir is blood money",
            "d": "50,000 grams of silver; Tazir applies only to civil debt",
            "ans": "B",
            "exp": "Diyat equals at least 30,630 grams of silver (or 100 camels), and Tazir is discretionary judicial/statutory punishment as distinct from fixed Hadd penalties.",
            "_id": "fia84_isl_3_q2"
          },
          {
            "q": "What is the exact Nisab of Gold and Silver for Zakat, and in which Surah/Verse are the 8 eligible categories of Zakat recipients (Masarif-e-Zakat) enumerated?",
            "a": "5 Tolas Gold & 40 Tolas Silver; Surah Al-Baqarah 2:183",
            "b": "7.5 Tolas (87.48g) Gold & 52.5 Tolas (612.36g) Silver; Surah At-Taubah (9:60)",
            "c": "10 Tolas Gold & 50 Tolas Silver; Surah An-Nisa 4:11",
            "d": "7.5 Tolas Gold & 60 Tolas Silver; Surah Al-Maidah 5:38",
            "ans": "B",
            "exp": "Nisab is 7.5 Tolas (87.48g) gold or 52.5 Tolas (612.36g) silver, and the 8 Masarif-e-Zakat are stated in Surah At-Taubah (9:60).",
            "_id": "fia84_isl_3_q3"
          },
          {
            "q": "In Islamic law, what is the maximum fraction of one's estate that a Muslim can bequeath through a will (Wasiyyah) to a non-heir?",
            "a": "One-half (1/2)",
            "b": "One-third (1/3)",
            "c": "One-fourth (1/4)",
            "d": "The entire estate",
            "ans": "B",
            "exp": "By the Hadith of Hazrat Sa'd ibn Abi Waqqas (RA), a bequest (Wasiyyah) is limited to a maximum of one-third (1/3) of the net estate.",
            "_id": "fia84_isl_3_q4"
          }
        ]
      },
      {
        "id": "isl_4",
        "no": 4,
        "title": "Famous Personalities (Warriors, Sahaba, Scientists, Kings, Scholars)",
        "summary": "Key titles, conquests, and scientific/jurisprudential treatises of renowned Muslim figures.",
        "facts": [
          "Warriors & Sahaba: Hazrat Khalid ibn al-Walid (RA) ('Saifullah' at Mu'tah; victor of Yarmouk); Hazrat Abu Ubaidah ibn al-Jarrah (RA) ('Amin-ul-Ummah'); Hazrat Saad ibn Abi Waqqas (RA) (Conqueror of Persia at Qadisiyyah 636 CE); Hazrat Amr ibn al-As (RA) (Conqueror of Egypt); Salahuddin Ayyubi (recaptured Jerusalem at Battle of Hattin 1187 CE); Tariq ibn Ziyad (Conqueror of Spain 711 CE); Muhammad bin Qasim (Conqueror of Sindh 712 CE).",
          "Four Imams of Fiqh: Imam Abu Hanifa (699–767 CE, Kufa), Imam Malik ibn Anas (711–795 CE, Madinah, Al-Muwatta), Imam Muhammad ibn Idris al-Shafi'i (767–820 CE, Al-Risalah), Imam Ahmad ibn Hanbal (780–855 CE, Al-Musnad).",
          "Scientists & Polymaths: Jabir ibn Hayyan (Father of Chemistry); Al-Khwarizmi (Father of Algebra, Hisab al-Jabr wal-Muqabala); Ibn Sina / Avicenna (Al-Qanun fi al-Tibb); Al-Zahrawi (Father of Surgery, Kitab al-Tasrif); Ibn al-Haytham (Father of Optics, Kitab al-Manazir); Al-Biruni (Kitab al-Hind); Ibn Khaldun (Founder of Sociology/Historiography, Al-Muqaddimah)."
        ],
        "mcqs": [
          {
            "q": "Which Companion (Sahabi) was titled 'Amin-ul-Ummah' (Trustworthy of the Ummah) by the Holy Prophet (PBUH)?",
            "a": "Hazrat Khalid ibn al-Walid (RA)",
            "b": "Hazrat Abu Ubaidah ibn al-Jarrah (RA)",
            "c": "Hazrat Salman al-Farsi (RA)",
            "d": "Hazrat Bilal (RA)",
            "ans": "B",
            "exp": "Hazrat Abu Ubaidah ibn al-Jarrah (RA) was given the title 'Amin-ul-Ummah' by the Holy Prophet (PBUH).",
            "_id": "fia84_isl_4_q1"
          },
          {
            "q": "Who was the renowned Andalusian surgeon (d. 1013 CE) who authored 'Kitab al-Tasrif' and invented over 200 surgical instruments?",
            "a": "Ibn Sina",
            "b": "Al-Zahrawi (Albucasis)",
            "c": "Ibn al-Nafis",
            "d": "Al-Razi",
            "ans": "B",
            "exp": "Abu al-Qasim al-Zahrawi of Cordoba wrote the 30-volume 'Kitab al-Tasrif' and pioneered modern surgical instruments.",
            "_id": "fia84_isl_4_q2"
          },
          {
            "q": "In which decisive battle of 1187 CE did Sultan Salahuddin Ayyubi defeat the Crusaders and liberate Jerusalem?",
            "a": "Battle of Manzikert",
            "b": "Battle of Hattin",
            "c": "Battle of Ain Jalut",
            "d": "Battle of Yarmouk",
            "ans": "B",
            "exp": "Salahuddin Ayyubi defeated the Crusader kingdom at the Battle of Hattin on July 4, 1187.",
            "_id": "fia84_isl_4_q3"
          },
          {
            "q": "Which Muslim polymath authored 'Kitab al-Manazir' (Book of Optics) and is regarded as the Father of Modern Optics?",
            "a": "Al-Khwarizmi",
            "b": "Ibn al-Haytham (Alhazen)",
            "c": "Jabir ibn Hayyan",
            "d": "Al-Kindi",
            "ans": "B",
            "exp": "Ibn al-Haytham (965–1040 CE) authored 'Kitab al-Manazir', revolutionizing experimental optics.",
            "_id": "fia84_isl_4_q4"
          }
        ]
      },
      {
        "id": "isl_5",
        "no": 5,
        "title": "Life of Holy Prophet (P.B.U.H)",
        "summary": "Chronology of Seerat-un-Nabi (PBUH) from 571 CE (Year of the Elephant) to 11 AH (632 CE).",
        "facts": [
          "Early Life: Born 12 Rabi-ul-Awwal (Year of the Elephant, 571 CE) in Makkah; Foster mothers: Hazrat Thuwaybah & Hazrat Halima Sa'dia (RA); Mother Hazrat Amina passed away at Abwa (age 6); Grandfather Abdul Muttalib passed away (age 8); raised by uncle Abu Talib; participated in Hilf al-Fudul (League of the Virtuous) & fixed Hajr-e-Aswad (age 35); married Hazrat Khadija (RA) at age 25.",
          "Prophethood & Makkan Era (610–622 CE): First revelation at age 40 in Cave Hira; 3 years secret preaching; Boycott of Banu Hashim in Shi'b Abi Talib (7th–10th year of Prophethood); Am-ul-Huzn (Year of Grief, 10th year: death of Hazrat Khadija RA & Abu Talib); Journey to Ta'if (10th year); Mi'raj (Night Journey, 27 Rajab); Pledges of Aqabah (1st in 12th year with 12 people; 2nd in 13th year with 75 people).",
          "Madani Era (1 AH / 622 CE – 11 AH / 632 CE): Hijrah with Hazrat Abu Bakr (RA) (stayed 3 days in Cave Thawr; arrived at Quba on 8 Rabi-ul-Awwal, built Masjid-e-Quba); Mawakhat-e-Madinah (Brotherhood) & Charter of Madinah (Mithaq-e-Madinah, 1 AH, 47 clauses); Change of Qiblah (2 AH); Treaty of Hudaybiyyah (6 AH); Conquest of Makkah (Ramadan 8 AH); Farewell Sermon (Khutbah Hajjat-ul-Wida, 9 Dhul-Hijjah 10 AH); Demise: 12 Rabi-ul-Awwal 11 AH (June 632 CE) at age 63."
        ],
        "mcqs": [
          {
            "q": "In which cave did the Holy Prophet (PBUH) and Hazrat Abu Bakr (RA) take refuge for three nights during the Hijrah (migration) from Makkah to Madinah?",
            "a": "Cave Hira",
            "b": "Cave Thawr (Saur)",
            "c": "Cave Kahf",
            "d": "Mount Uhud",
            "ans": "B",
            "exp": "During the Hijrah in 622 CE, they stayed for three days inside Cave Thawr (Jabal Thawr) south of Makkah.",
            "_id": "fia84_isl_5_q1"
          },
          {
            "q": "Which was the first mosque built by the Holy Prophet (PBUH) upon reaching the outskirts of Madinah during the Hijrah?",
            "a": "Masjid-e-Nabawi",
            "b": "Masjid-e-Quba",
            "c": "Masjid-e-Qiblatain",
            "d": "Masjid-e-Haram",
            "ans": "B",
            "exp": "Masjid-e-Quba, laid on the arrival at Quba before entering Madinah, is the first mosque in Islamic history.",
            "_id": "fia84_isl_5_q2"
          },
          {
            "q": "Why is the 10th year of Prophethood known as 'Aam-ul-Huzn' (The Year of Grief)?",
            "a": "Because of the Battle of Uhud",
            "b": "Because both Hazrat Khadija (RA) and uncle Abu Talib passed away in that year",
            "c": "Because of the migration to Abyssinia",
            "d": "Because of the siege of Khandaq",
            "ans": "B",
            "exp": "The 10th year of Prophethood is called Aam-ul-Huzn due to the passing of Umm-ul-Momineen Hazrat Khadija (RA) and Abu Talib.",
            "_id": "fia84_isl_5_q3"
          },
          {
            "q": "In which Hijri year was the Treaty of Hudaybiyyah signed, which the Holy Quran termed 'Fath-e-Mubeen' (A Clear Victory) in Surah Al-Fath?",
            "a": "4 AH",
            "b": "5 AH",
            "c": "6 AH",
            "d": "8 AH",
            "ans": "C",
            "exp": "The 10-year truce of Hudaybiyyah was signed in Dhul-Qa'dah 6 AH (628 CE).",
            "_id": "fia84_isl_5_q4"
          }
        ]
      },
      {
        "id": "isl_6",
        "no": 6,
        "title": "Khilafat-e-Rashida (Rightly Guided Caliphate, 11–40 AH / 632–661 CE)",
        "summary": "Tenures, reforms, and major campaigns of the four Rightly Guided Caliphs (total 30 years).",
        "facts": [
          "1. Hazrat Abu Bakr Siddiq (RA) (11–13 AH / 632–634 CE, ~2 yrs 3 mos): Suppressed Riddah (Apostasy) wars & false prophets (Musaylimah defeated at Battle of Yamama 11 AH); dispatched Usama bin Zaid's army; compiled the Holy Quran into a single Mushaf.",
          "2. Hazrat Umar Farooq (RA) (13–23 AH / 634–644 CE, ~10 yrs 6 mos): Established Hijri Calendar (starting from 622 CE), Diwan (payroll/treasury register), regular police (Shurta), prisons, postal system, judicial separation (Qadis), canals, and conquered Levant (Yarmouk 636), Jerusalem (637), Persia (Qadisiyyah 636, Nahawand 642), and Egypt.",
          "3. Hazrat Usman Ghani (RA) (23–35 AH / 644–656 CE, 12 years — longest tenure): Established the first Muslim Navy (under Muawiyah RA & Abdullah bin Sa'd RA, Battle of the Masts 655 CE), expanded Masjid-e-Nabawi, and standardized the canonical Quranic Mushaf.",
          "4. Hazrat Ali al-Murtaza (RA) (35–40 AH / 656–661 CE, ~4 yrs 9 mos): Shifted capital from Madinah to Kufa (Iraq); reorganized police and market inspection."
        ],
        "mcqs": [
          {
            "q": "Which Rightly Guided Caliph introduced the Islamic Hijri Calendar, the Diwan (state register), and an organized police and judicial department?",
            "a": "Hazrat Abu Bakr (RA)",
            "b": "Hazrat Umar ibn Al-Khattab (RA)",
            "c": "Hazrat Usman (RA)",
            "d": "Hazrat Ali (RA)",
            "ans": "B",
            "exp": "Hazrat Umar Farooq (RA) instituted the Hijri calendar (in 16/17 AH), the Diwan, prisons, police, and independent Qadis.",
            "_id": "fia84_isl_6_q1"
          },
          {
            "q": "During the caliphate of which Rightly Guided Caliph was the first Islamic naval fleet established?",
            "a": "Hazrat Abu Bakr (RA)",
            "b": "Hazrat Umar (RA)",
            "c": "Hazrat Usman ibn Affan (RA)",
            "d": "Hazrat Ali (RA)",
            "ans": "C",
            "exp": "The first Muslim naval fleet was built during the Caliphate of Hazrat Usman (RA), winning the Battle of the Masts (655 CE).",
            "_id": "fia84_isl_6_q2"
          },
          {
            "q": "Which Rightly Guided Caliph shifted the capital of the Islamic Caliphate from Madinah to Kufa?",
            "a": "Hazrat Umar (RA)",
            "b": "Hazrat Usman (RA)",
            "c": "Hazrat Ali ibn Abi Talib (RA)",
            "d": "Hazrat Muawiyah (RA)",
            "ans": "C",
            "exp": "Hazrat Ali (RA) moved the administrative capital from Madinah to Kufa in 36 AH (656 CE).",
            "_id": "fia84_isl_6_q3"
          },
          {
            "q": "Who had the longest tenure among the four Rightly Guided Caliphs (12 years, from 23 AH to 35 AH)?",
            "a": "Hazrat Abu Bakr (RA)",
            "b": "Hazrat Umar (RA)",
            "c": "Hazrat Usman Ghani (RA)",
            "d": "Hazrat Ali (RA)",
            "ans": "C",
            "exp": "Hazrat Usman (RA) served as Caliph for 12 years (23–35 AH / 644–656 CE), the longest among the Khulafa-e-Rashideen.",
            "_id": "fia84_isl_6_q4"
          }
        ]
      },
      {
        "id": "isl_7",
        "no": 7,
        "title": "Early Battles of Islam Including Ghazwat",
        "summary": "Dates, troop strengths, and outcomes of major Ghazwat (27 total) and Saraya.",
        "facts": [
          "Total Ghazwat (campaigns personally led by Prophet PBUH): 27 (fighting occurred in 9); First Ghazwah: Abwa (Waddan, 2 AH); Last Ghazwah: Tabuk (9 AH).",
          "Battle of Badr (17 Ramadan 2 AH — 'Yawm al-Furqan'): 313 Muslims vs 1,000 Quraysh; 14 Muslims martyred, 70 Quraysh killed (including Abu Jahl) and 70 captured.",
          "Battle of Uhud (Shawwal 3 AH): 700 Muslims vs 3,000 Quraysh; 70 Muslims martyred (including Hazrat Hamza RA, 'Sayyid-ush-Shuhada'). Battle of Khandaq / Ahzab (5 AH): Trench dug on Northern Flank of Madinah on advice of Hazrat Salman al-Farsi (RA).",
          "Ghazwah Banu Mustaliq (5/6 AH, Incident of Ifk); Conquest of Khaybar (7 AH, Qamus Fort conquered by Hazrat Ali RA); Battle of Mu'tah (8 AH, 3,000 Muslims vs Byzantines, Khalid bin Walid RA earned title 'Saifullah'); Battle of Hunayn (Shawwal 8 AH, mentioned by name in Surah At-Taubah 9:25); Expedition of Tabuk (Rajab 9 AH, 'Jaish-ul-Usrah')."
        ],
        "mcqs": [
          {
            "q": "How many total Ghazwat did the Holy Prophet (PBUH) personally lead, and which were the first and last Ghazwat?",
            "a": "19 Ghazwat; Badr and Hunayn",
            "b": "27 Ghazwat; First: Ghazwah Abwa (Waddan) and Last: Ghazwah Tabuk (9 AH)",
            "c": "12 Ghazwat; Uhud and Khaybar",
            "d": "31 Ghazwat; Badr and Tabuk",
            "ans": "B",
            "exp": "Historians record 27 Ghazwat in total, beginning with Abwa (Waddan, 2 AH) and concluding with Tabuk (9 AH).",
            "_id": "fia84_isl_7_q1"
          },
          {
            "q": "During Ghazwah Ahzab (Battle of the Trench, 5 AH), on which flank of Madinah was the defensive trench dug on the advice of Hazrat Salman al-Farsi (RA)?",
            "a": "Southern Flank",
            "b": "Eastern Flank",
            "c": "Northern Flank",
            "d": "Western Flank",
            "ans": "C",
            "exp": "The trench was excavated across the exposed Northern Flank of Madinah.",
            "_id": "fia84_isl_7_q2"
          },
          {
            "q": "Which two battles are explicitly mentioned by their names ('Badr' and 'Hunayn') in the Holy Quran?",
            "a": "Badr and Uhud",
            "b": "Badr (Surah Al-Imran 3:123) and Hunayn (Surah At-Taubah 9:25)",
            "c": "Khandaq and Khaybar",
            "d": "Uhud and Tabuk",
            "ans": "B",
            "exp": "Badr (3:123) and Hunayn (9:25) are mentioned explicitly by name in the Quran (while Khandaq is referred to as Al-Ahzab).",
            "_id": "fia84_isl_7_q3"
          },
          {
            "q": "During which Ghazwah did the incident of 'Ifk' (false slander against Hazrat Aisha RA, refuted in Surah An-Nur) take place?",
            "a": "Ghazwah Khaybar",
            "b": "Ghazwah Banu Mustaliq (Al-Muraysi)",
            "c": "Ghazwah Zat-ur-Riqa",
            "d": "Ghazwah Badr",
            "ans": "B",
            "exp": "The incident of Ifk occurred on the return from Ghazwah Banu Mustaliq.",
            "_id": "fia84_isl_7_q4"
          }
        ]
      },
      {
        "id": "isl_8",
        "no": 8,
        "title": "Famous Islamic Books",
        "summary": "Foundational classical works in Tafsir, Hadith, Fiqh, Philosophy, History, and Sufism.",
        "facts": [
          "Jurisprudence & Hadith: Al-Muwatta (Imam Malik), Kitab al-Kharaj (Imam Abu Yusuf, taxation/public finance), Al-Risalah & Kitab al-Umm (Imam al-Shafi'i), Al-Musnad (Imam Ahmad ibn Hanbal), Al-Hidayah (Burhan al-Din al-Marghinani).",
          "Theology, Philosophy & Sufism: Ihya Ulum al-Din & Tahafut al-Falasifah (Imam Al-Ghazali), Tahafut al-Tahafut (Ibn Rushd / Averroes), Kashf al-Mahjub (Data Ganj Bakhsh Ali Hujwiri — oldest Persian treatise on Sufism), Futuh al-Ghaib (Sheikh Abdul Qadir Jilani), Hujjatullah al-Baligha & Al-Fawz al-Kabir (Shah Waliullah Dehlawi).",
          "History & Biography: Sirat Rasul Allah (Ibn Ishaq / Ibn Hisham), Tarikh al-Rusul wal-Muluk (Al-Tabari), Al-Kamil fi al-Tarikh (Ibn al-Athir), Al-Muqaddimah (Ibn Khaldun), Al-Faruq & Sirat-un-Nabi (Allama Shibli Nomani & Syed Sulaiman Nadvi)."
        ],
        "mcqs": [
          {
            "q": "Who authored 'Hujjatullah al-Baligha' and translated the Holy Quran into Persian under the title 'Fath-ur-Rahman'?",
            "a": "Imam Al-Ghazali",
            "b": "Shah Waliullah Muhaddith Dehlawi",
            "c": "Mujaddid Alf Sani",
            "d": "Allama Shibli Nomani",
            "ans": "B",
            "exp": "Shah Waliullah Dehlawi (1703–1762) authored 'Hujjatullah al-Baligha' and 'Al-Fawz al-Kabir' and translated the Quran into Persian.",
            "_id": "fia84_isl_8_q1"
          },
          {
            "q": "Which classic treatise is the oldest surviving Persian work on Sufism, authored by Hazrat Data Ganj Bakhsh Ali Hujwiri (RA) in Lahore?",
            "a": "Ihya Ulum al-Din",
            "b": "Kashf al-Mahjub",
            "c": "Awarif al-Ma'arif",
            "d": "Maktubat",
            "ans": "B",
            "exp": "Hazrat Data Ganj Bakhsh Ali Hujwiri authored 'Kashf al-Mahjub' (Unveiling of the Veiled) in the 11th century.",
            "_id": "fia84_isl_8_q2"
          },
          {
            "q": "Who wrote 'Ihya Ulum al-Din' (Revival of the Religious Sciences) and 'Tahafut al-Falasifah' (Incoherence of the Philosophers)?",
            "a": "Ibn Rushd",
            "b": "Imam Abu Hamid Al-Ghazali",
            "c": "Fakhr al-Din al-Razi",
            "d": "Ibn Taymiyyah",
            "ans": "B",
            "exp": "Hujjat-ul-Islam Imam Al-Ghazali (1058–1111 CE) authored both 'Ihya Ulum al-Din' and 'Tahafut al-Falasifah'.",
            "_id": "fia84_isl_8_q3"
          },
          {
            "q": "Who authored 'Kitab al-Kharaj', the classic Islamic treatise on public finance, land revenue, and taxation commissioned by Caliph Harun al-Rashid?",
            "a": "Imam Muhammad al-Shaybani",
            "b": "Qadi Abu Yusuf",
            "c": "Ibn Khaldun",
            "d": "Al-Mawardi",
            "ans": "B",
            "exp": "Chief Justice (Qadi al-Qudat) Imam Abu Yusuf, senior disciple of Imam Abu Hanifa, authored 'Kitab al-Kharaj'.",
            "_id": "fia84_isl_8_q4"
          }
        ]
      },
      {
        "id": "isl_9",
        "no": 9,
        "title": "Islamic Countries & Cities",
        "summary": "Demographics, geography, historical titles, and capitals of Muslim-majority nations and holy cities.",
        "facts": [
          "Largest Muslim Countries: By Population: 1st Indonesia (~242M), 2nd Pakistan (~241M); By Area: 1st Kazakhstan (2,724,900 sq. km — also largest landlocked country in the world), 2nd Algeria (largest in Africa/Arab world: 2,381,741 sq. km), 3rd Saudi Arabia.",
          "Sacred Cities & Titles: Makkah al-Mukarramah ('Umm al-Qura' — Mother of Cities, Bakkah, Al-Balad al-Amin); Madinah al-Munawwarah (formerly Yathrib, 'Taybah / Taba'); Jerusalem / Al-Quds (Bait-ul-Maqdis — 1st Qiblah & 3rd holiest mosque Masjid al-Aqsa); Cairo ('Al-Qahirah', City of a Thousand Minarets); Baghdad ('Madinat-us-Salam' — City of Peace).",
          "Geographic Facts: Only Muslim country spanning two continents (Asia & Europe): Türkiye; Only nuclear-armed Muslim nation: Pakistan; Smallest OIC/Arab state by area: Maldives (in Asia/OIC) and Bahrain (in Arab League)."
        ],
        "mcqs": [
          {
            "q": "Which is the largest Muslim-majority country in the world by land area, and which is the largest by population?",
            "a": "Saudi Arabia (area) and Pakistan (population)",
            "b": "Kazakhstan (largest by area) and Indonesia (largest by population)",
            "c": "Algeria (area) and Bangladesh (population)",
            "d": "Sudan (area) and Egypt (population)",
            "ans": "B",
            "exp": "Kazakhstan (2.72M sq. km) is the largest Muslim country by area (followed by Algeria), while Indonesia has the largest Muslim population.",
            "_id": "fia84_isl_9_q1"
          },
          {
            "q": "Which city is called 'Umm al-Qura' (Mother of Cities) in the Holy Quran, and what was the pre-Islamic name of Madinah?",
            "a": "Jerusalem and Ta'if",
            "b": "Makkah ('Umm al-Qura') and Yathrib (Madinah)",
            "c": "Damascus and Kufa",
            "d": "Baghdad and Basra",
            "ans": "B",
            "exp": "Makkah is titled 'Umm al-Qura' in the Quran (6:92, 42:7), and Madinah was previously known as Yathrib.",
            "_id": "fia84_isl_9_q2"
          },
          {
            "q": "Which historic Abbasid capital city on the Tigris River was officially named 'Madinat-us-Salam' (The City of Peace) at its founding in 762 CE?",
            "a": "Damascus",
            "b": "Baghdad",
            "c": "Cairo",
            "d": "Samarra",
            "ans": "B",
            "exp": "Caliph Abu Jafar al-Mansur founded Baghdad in 762 CE under the official name 'Madinat-us-Salam'.",
            "_id": "fia84_isl_9_q3"
          },
          {
            "q": "Which is the largest Muslim and Arab country on the African continent by land area?",
            "a": "Egypt",
            "b": "Algeria",
            "c": "Sudan",
            "d": "Morocco",
            "ans": "B",
            "exp": "Algeria (2.38 million sq. km) is the largest country in Africa and the Arab world by area.",
            "_id": "fia84_isl_9_q4"
          }
        ]
      },
      {
        "id": "isl_10",
        "no": 10,
        "title": "OIC — Organization of Islamic Cooperation (IOC)",
        "summary": "Founding, membership, organs, headquarters, summits, and official languages of the OIC.",
        "facts": [
          "Founding: Established on September 25, 1969 at the 1st Islamic Summit in Rabat, Morocco (convened in response to the August 21, 1969 arson attack on Masjid al-Aqsa in Jerusalem).",
          "Name Change: Originally named 'Organization of the Islamic Conference'; renamed 'Organization of Islamic Cooperation' (OIC) on June 28, 2011 at the 38th Council of Foreign Ministers (CFM) in Astana, Kazakhstan.",
          "Headquarters & Membership: Permanent General Secretariat: Jeddah, Saudi Arabia; Total Members: 57 member states across 4 continents (2nd largest intergovernmental organization after the UN); 3 Official Languages: Arabic, English, and French.",
          "Pakistan & OIC: Hosted the historic 2nd Islamic Summit Conference in Lahore (Feb 22–24, 1974 under PM Zulfikar Ali Bhutto); 1st Secretary-General: Tunku Abdul Rahman (Malaysia); Current Secretary-General: Hissein Brahim Taha (Chad); Financial arm: Islamic Development Bank (IsDB, founded 1973/1975, HQ: Jeddah)."
        ],
        "mcqs": [
          {
            "q": "When and where was the Organization of Islamic Cooperation (OIC) founded, and where is its permanent General Secretariat located?",
            "a": "1974 in Lahore; HQ in Riyadh",
            "b": "September 25, 1969 in Rabat, Morocco; General Secretariat in Jeddah, Saudi Arabia",
            "c": "1971 in Cairo; HQ in Cairo",
            "d": "1967 in Makkah; HQ in Makkah",
            "ans": "B",
            "exp": "The OIC was founded at the Rabat Summit on September 25, 1969, with its permanent Secretariat in Jeddah.",
            "_id": "fia84_isl_10_q1"
          },
          {
            "q": "How many member states and official languages does the Organization of Islamic Cooperation (OIC) have?",
            "a": "55 members and 2 languages",
            "b": "57 member states and 3 official languages (Arabic, English, French)",
            "c": "58 members and 4 languages",
            "d": "54 members and 3 languages",
            "ans": "B",
            "exp": "The OIC comprises 57 member states and uses Arabic, English, and French as its three official languages.",
            "_id": "fia84_isl_10_q2"
          },
          {
            "q": "In which city and year did Pakistan host the Second Islamic Summit Conference of the OIC?",
            "a": "Islamabad, 1980",
            "b": "Lahore, February 1974",
            "c": "Karachi, 1972",
            "d": "Islamabad, 1997",
            "ans": "B",
            "exp": "Pakistan hosted the historic 2nd OIC Islamic Summit in Lahore from February 22 to 24, 1974.",
            "_id": "fia84_isl_10_q3"
          },
          {
            "q": "At which meeting in June 2011 was the OIC renamed from 'Organization of the Islamic Conference' to 'Organization of Islamic Cooperation'?",
            "a": "Makkah Summit",
            "b": "38th Council of Foreign Ministers in Astana, Kazakhstan",
            "c": "Istanbul Summit",
            "d": "Cairo Summit",
            "ans": "B",
            "exp": "The OIC adopted its current name and emblem at the 38th CFM in Astana on June 28, 2011.",
            "_id": "fia84_isl_10_q4"
          }
        ]
      },
      {
        "id": "isl_11",
        "no": 11,
        "title": "Questions about Hajj",
        "summary": "Obligation year, 3 types of Hajj, 3 Faraiz (Rukn), Wajibat, Miqat, Arafat, Muzdalifah, and Rami.",
        "facts": [
          "Obligation: Made obligatory in 9 AH (Holy Prophet PBUH performed his only Hajj — Hajjat-ul-Wida — in 10 AH); performed from 8th to 12th/13th Dhul-Hijjah.",
          "Three Faraiz (Mandatory Pillars) of Hajj: 1. Ihram (with Niyyah from Miqat), 2. Wuquf-e-Arafat (standing at Arafat on 9th Dhul-Hijjah — the supreme Rukn: 'Al-Hajju Arafah'), 3. Tawaf-e-Ziyarah (Tawaf-e-Ifadah, performed on 10th–12th Dhul-Hijjah).",
          "Three Types of Hajj: 1. Hajj-e-Ifrad (Hajj alone without Umrah, no obligatory animal sacrifice), 2. Hajj-e-Qiran (Umrah and Hajj combined in a single consecutive Ihram), 3. Hajj-e-Tamattu (Umrah in Hajj months, exit Ihram, then re-enter Ihram on 8th Dhul-Hijjah for Hajj).",
          "Key Rites: Sa'i (7 walks between Safa & Marwah); Night at Muzdalifah (between Arafat & Mina on night of 9th/10th Dhul-Hijjah, combining Maghrib & Isha and collecting 49 or 70 pebbles); Rami al-Jamarat (stoning 3 pillars in Mina); Istilam (kissing or gesturing toward Hajr-e-Aswad); Tawaf-e-Wida (Farewell Tawaf)."
        ],
        "mcqs": [
          {
            "q": "Which rite of Hajj performed on the 9th of Dhul-Hijjah is declared by the Holy Prophet (PBUH) as the supreme pillar without which Hajj is invalid?",
            "a": "Rami at Mina",
            "b": "Wuquf-e-Arafat (Stay in the Plain of Arafat)",
            "c": "Tawaf-e-Qudum",
            "d": "Halq or Qasr",
            "ans": "B",
            "exp": "The Holy Prophet (PBUH) declared 'Al-Hajju Arafah' (Hajj is Wuquf-e-Arafat on the 9th of Dhul-Hijjah).",
            "_id": "fia84_isl_11_q1"
          },
          {
            "q": "In which Hijri year did Hajj become obligatory, and where do pilgrims spend the night between the 9th and 10th of Dhul-Hijjah after leaving Arafat?",
            "a": "6 AH; Mina",
            "b": "9 AH; Muzdalifah (combining Maghrib and Isha prayers)",
            "c": "8 AH; Safa",
            "d": "10 AH; Tan'im",
            "ans": "B",
            "exp": "Hajj was made obligatory in 9 AH; on the night following 9th Dhul-Hijjah, pilgrims stay at Muzdalifah between Arafat and Mina.",
            "_id": "fia84_isl_11_q2"
          },
          {
            "q": "What is the type of Hajj in which a pilgrim performs both Umrah and Hajj within a single continuous state of Ihram?",
            "a": "Hajj-e-Ifrad",
            "b": "Hajj-e-Qiran",
            "c": "Hajj-e-Tamattu",
            "d": "Hajj-e-Badal",
            "ans": "B",
            "exp": "Hajj-e-Qiran combines Umrah and Hajj in one unbroken Ihram.",
            "_id": "fia84_isl_11_q3"
          },
          {
            "q": "What is the technical term for kissing or gesturing toward the Black Stone (Hajr-e-Aswad) at the start of each circuit of Tawaf?",
            "a": "Raml",
            "b": "Istilam",
            "c": "Idtiba",
            "d": "Talbiyah",
            "ans": "B",
            "exp": "'Istilam' is kissing, touching, or pointing toward Hajr-e-Aswad during Tawaf.",
            "_id": "fia84_isl_11_q4"
          }
        ]
      },
      {
        "id": "isl_12",
        "no": 12,
        "title": "Questions about Roza / Ramzan",
        "summary": "Obligation verse, hijri year, Rayyan gate, Laylat-ul-Qadr, I'tikaf, Fidyah, and Kaffarah of fasting.",
        "facts": [
          "Obligation: Made obligatory in Sha'ban 2 AH via Surah Al-Baqarah (2:183): 'O you who believe! Fasting is prescribed for you as it was prescribed for those before you, so that you may attain Taqwa (piety).'",
          "Literal Meaning: Sawm literally means 'to abstain' or 'to stop'; Gate of Paradise reserved exclusively for fasting believers: Bab ar-Rayyan.",
          "Laylat-ul-Qadr (Night of Decree/Power — Surah Al-Qadr 97:3): 'Better than a thousand months' (83 years and 4 months), sought in the odd nights of the last Ashra (21, 23, 25, 27, 29 Ramadan); Sunnah I'tikaf is observed during the last 10 days of Ramadan.",
          "Kaffarah & Sadqa-e-Fitr: Deliberately breaking a Ramadan fast without valid Sharia excuse requires Qada (1 day) + Kaffarah (freeing a slave, or fasting 60 consecutive days, or feeding 60 poor people); Sadqa-e-Fitr (Zakat-ul-Fitr) is Wajib on every Muslim possessing Nisab before Eid-ul-Fitr prayer."
        ],
        "mcqs": [
          {
            "q": "In which Hijri year and by which verse of the Holy Quran was fasting (Sawm) in Ramadan made obligatory?",
            "a": "1 AH; Surah Al-Imran 3:97",
            "b": "2 AH; Surah Al-Baqarah (2:183)",
            "c": "3 AH; Surah Al-Maidah 5:6",
            "d": "4 AH; Surah An-Nisa 4:103",
            "ans": "B",
            "exp": "Fasting in Ramadan was enjoined in 2 AH in Surah Al-Baqarah, verse 183.",
            "_id": "fia84_isl_12_q1"
          },
          {
            "q": "Which special gate of Paradise (Jannah) is reserved exclusively for those who observe fasting (Sawm)?",
            "a": "Bab al-Jihad",
            "b": "Bab ar-Rayyan",
            "c": "Bab as-Salah",
            "d": "Bab as-Sadaqah",
            "ans": "B",
            "exp": "Bab ar-Rayyan is the gate of Paradise through which only the fasting believers will enter.",
            "_id": "fia84_isl_12_q2"
          },
          {
            "q": "In Surah Al-Qadr (97:3), Laylat-ul-Qadr (The Night of Decree) is declared to be better than how many months (and equivalent years)?",
            "a": "100 months (8 years 4 months)",
            "b": "1,000 months (83 years and 4 months)",
            "c": "500 months (41 years 8 months)",
            "d": "10,000 months",
            "ans": "B",
            "exp": "1,000 lunar months equals 83 years and 4 months.",
            "_id": "fia84_isl_12_q3"
          },
          {
            "q": "What is the expiation (Kaffarah) for intentionally breaking an obligatory Ramadan fast without a valid Sharia excuse?",
            "a": "Fasting 3 days",
            "b": "Fasting 60 consecutive days (or feeding 60 needy persons) in addition to 1 Qada fast",
            "c": "Fasting 10 days",
            "d": "Paying Rs. 500 only",
            "ans": "B",
            "exp": "Kaffarah requires 60 consecutive days of fasting (or feeding 60 poor persons if physically unable) plus 1 day of Qada.",
            "_id": "fia84_isl_12_q4"
          }
        ]
      },
      {
        "id": "isl_13",
        "no": 13,
        "title": "Questions about Angels & Revealed Books",
        "summary": "The four Archangels (Mala'ikah), other named angels, and the four divine books (Kutub-e-Samawiyyah) and Suhuf.",
        "facts": [
          "Four Archangels: 1. Hazrat Jibrail (AS) ('Ruh-ul-Qudus' / 'Ruh-ul-Amin' — brings divine revelation/Wahi to Prophets), 2. Hazrat Mikail (AS) (in charge of rain, winds, and sustenance/Rizq), 3. Hazrat Israfil (AS) (will blow the Trumpet/Sur on Day of Judgment), 4. Hazrat Izrail (AS) ('Malak-ul-Mawt' — Angel of Death).",
          "Other Angels: Kiraman Katibin (two recording angels on right and left shoulders); Munkar and Nakir (questioning angels in the grave); Malik (guardian of Hell/Jahannam); Ridwan (guardian of Paradise/Jannah).",
          "Four Major Revealed Books (Kutub): 1. Taurat (Torah) -> Hazrat Musa (AS) (Hebrew), 2. Zabur (Psalms) -> Hazrat Dawood (AS) (Syriac/Hebrew), 3. Injeel (Gospel) -> Hazrat Isa (AS) (Aramaic/Syriac), 4. Holy Quran -> Holy Prophet Muhammad (PBUH) (Arabic). Scrolls (Suhuf): revealed to Hazrat Ibrahim (AS), Hazrat Adam (AS), Hazrat Shees (AS), and Hazrat Idris (AS)."
        ],
        "mcqs": [
          {
            "q": "Which Archangel is referred to in the Holy Quran as 'Ruh-ul-Qudus' and 'Ruh-ul-Amin', and which Archangel is entrusted with blowing the Trumpet (Sur)?",
            "a": "Hazrat Mikail (AS) and Hazrat Izrail (AS)",
            "b": "Hazrat Jibrail (AS) (Ruh-ul-Amin) and Hazrat Israfil (AS) (Trumpet/Sur)",
            "c": "Hazrat Israfil (AS) and Hazrat Malik (AS)",
            "d": "Hazrat Ridwan (AS) and Hazrat Mikail (AS)",
            "ans": "B",
            "exp": "Hazrat Jibrail (AS) is titled Ruh-ul-Amin / Ruh-ul-Qudus, while Hazrat Israfil (AS) will blow the Trumpet (Sur).",
            "_id": "fia84_isl_13_q1"
          },
          {
            "q": "Which angel is the Chief Guardian of Hell (Jahannam) mentioned in Surah Az-Zukhruf (43:77), and who is the Guardian of Paradise (Jannah)?",
            "a": "Munkar and Nakir",
            "b": "Malik (Guardian of Hell) and Ridwan (Guardian of Paradise)",
            "c": "Harut and Marut",
            "d": "Kiraman and Katibin",
            "ans": "B",
            "exp": "Malik is the keeper of Hell (43:77), and Ridwan is the custodian of Paradise.",
            "_id": "fia84_isl_13_q2"
          },
          {
            "q": "Match the Revealed Books correctly with the Prophets to whom they were revealed:",
            "a": "Taurat: Isa (AS); Zabur: Musa (AS); Injeel: Dawood (AS)",
            "b": "Taurat: Hazrat Musa (AS); Zabur: Hazrat Dawood (AS); Injeel: Hazrat Isa (AS); Holy Quran: Prophet Muhammad (PBUH)",
            "c": "Taurat: Ibrahim (AS); Zabur: Sulaiman (AS); Injeel: Yahya (AS)",
            "d": "Taurat: Dawood (AS); Zabur: Isa (AS); Injeel: Musa (AS)",
            "ans": "B",
            "exp": "Taurat was revealed to Musa (AS), Zabur to Dawood (AS), Injeel to Isa (AS), and the Holy Quran to Prophet Muhammad (PBUH).",
            "_id": "fia84_isl_13_q3"
          },
          {
            "q": "What is the Quranic name for the two angels appointed to record every person's good and bad deeds (Surah Al-Infitar 82:11)?",
            "a": "Munkar and Nakir",
            "b": "Kiraman Katibin (Honorable Recorders)",
            "c": "Ashab-ul-A'raf",
            "d": "Mu'aqqibat",
            "ans": "B",
            "exp": "Surah Al-Infitar (82:10–11) names the recording angels 'Kiraman Katibin'.",
            "_id": "fia84_isl_13_q4"
          }
        ]
      },
      {
        "id": "isl_14",
        "no": 14,
        "title": "Questions about Sihah-e-Sitta (The Six Authentic Hadith Books)",
        "summary": "Compilers, origins, and rankings of the six canonical Sunni Hadith collections (Al-Kutub al-Sittah).",
        "facts": [
          "1. Sahih al-Bukhari: Compiled by Imam Muhammad bin Ismail al-Bukhari (194–256 AH, born in Bukhara); most authentic book after the Holy Quran ('Asahh al-Kutub ba'd Kitab Allah'); ~7,275 Hadiths with repetitions (~2,602 unique).",
          "2. Sahih Muslim: Compiled by Imam Muslim bin al-Hajjaj al-Qushayri (204–261 AH, born in Nishapur). Together, Bukhari and Muslim are called 'Sahihayn' (and a Hadith in both is 'Muttafaqun Alayh').",
          "3. Sunan Abu Dawood: Imam Abu Dawood Sulaiman bin Ash'ath al-Sijistani (202–275 AH); 4. Jami al-Tirmidhi: Imam Abu Isa Muhammad al-Tirmidhi (209–279 AH); 5. Sunan al-Nasa'i: Imam Ahmad bin Shu'ayb al-Nasa'i (215–303 AH); 6. Sunan Ibn Majah: Imam Muhammad bin Yazid Ibn Majah (209–273 AH). (The last four are collectively called 'Sunan Arba'ah')."
        ],
        "mcqs": [
          {
            "q": "Which two canonical Hadith collections are jointly referred to as 'Al-Sahihayn', and what is a Hadith agreed upon by both called?",
            "a": "Sunan Abu Dawood and Jami al-Tirmidhi; Hadith Hasan",
            "b": "Sahih al-Bukhari and Sahih Muslim; 'Muttafaqun Alayh'",
            "c": "Al-Muwatta and Al-Musnad; Hadith Qudsi",
            "d": "Sunan al-Nasa'i and Sunan Ibn Majah; Hadith Aziz",
            "ans": "B",
            "exp": "Sahih al-Bukhari and Sahih Muslim are the 'Sahihayn', and a Hadith recorded by both is termed 'Muttafaqun Alayh'.",
            "_id": "fia84_isl_14_q1"
          },
          {
            "q": "What was the full name and birthplace of Imam Bukhari (194–256 AH), compiler of Sahih al-Bukhari?",
            "a": "Muslim bin al-Hajjaj of Nishapur",
            "b": "Abu Abdullah Muhammad bin Ismail al-Bukhari, born in Bukhara (modern Uzbekistan)",
            "c": "Muhammad bin Isa of Termez",
            "d": "Ahmad bin Shu'ayb of Nasa",
            "ans": "B",
            "exp": "Imam Bukhari's full name was Abu Abdullah Muhammad bin Ismail al-Bukhari, born in Bukhara in 194 AH.",
            "_id": "fia84_isl_14_q2"
          },
          {
            "q": "Which of the following books is NOT one of the Sihah-e-Sitta (Six Canonical Sunni Hadith Collections)?",
            "a": "Jami al-Tirmidhi",
            "b": "Sunan al-Nasa'i",
            "c": "Al-Kafi (by Al-Kulayni)",
            "d": "Sunan Abu Dawood",
            "ans": "C",
            "exp": "'Al-Kafi' is one of the Shia Kutub-e-Arba'ah, whereas Bukhari, Muslim, Abu Dawood, Tirmidhi, Nasa'i, and Ibn Majah form the Sunni Sihah-e-Sitta.",
            "_id": "fia84_isl_14_q3"
          },
          {
            "q": "Where was Imam Muslim bin al-Hajjaj (204–261 AH), compiler of Sahih Muslim, born?",
            "a": "Baghdad",
            "b": "Nishapur (Khorasan, Iran)",
            "c": "Damascus",
            "d": "Cairo",
            "ans": "B",
            "exp": "Imam Muslim was born in Nishapur in 204 AH (817/818 CE).",
            "_id": "fia84_isl_14_q4"
          }
        ]
      },
      {
        "id": "isl_15",
        "no": 15,
        "title": "Questions about Islamic Conquest of Spain (Al-Andalus)",
        "summary": "Tariq ibn Ziyad, Musa ibn Nusayr, Battle of Guadalete (711 CE), Emirate/Caliphate of Cordoba, and Fall of Granada (1492).",
        "facts": [
          "Conquest (92 AH / 711 CE): During the reign of Umayyad Caliph Al-Walid I (Walid bin Abdul Malik) and North African Governor Musa ibn Nusayr, General Tariq ibn Ziyad crossed the Strait of Gibraltar ('Jabal al-Tariq' — Mount of Tariq) with ~7,000–12,000 troops and defeated Visigothic King Roderic at the Battle of Guadalete (July 711 CE).",
          "Umayyad Emirate & Caliphate of Cordoba (756–1031 CE): Founded in 756 CE by Umayyad prince Abd al-Rahman I ('Al-Dakhil' — The Falcon of Quraysh) after escaping the 750 CE Abbasid revolution; elevated to the Caliphate of Cordoba in 929 CE by Abd al-Rahman III ('Al-Nasir'), who built the royal city of Madinat al-Zahra.",
          "Battle of Tours / Poitiers (732 CE / 114 AH — 'Balat al-Shuhada'): Muslim advance into France under Abdul Rahman al-Ghafiqi was halted by Charles Martel; End of Muslim Rule in Spain: Fall of the Nasrid Emirate of Granada (Sultan Abu Abdullah / Boabdil) to Ferdinand and Isabella on January 2, 1492."
        ],
        "mcqs": [
          {
            "q": "In 711 CE (92 AH), which Muslim commander crossed the Strait of Gibraltar ('Jabal al-Tariq') and defeated Visigothic King Roderic at the Battle of Guadalete?",
            "a": "Musa ibn Nusayr",
            "b": "Tariq ibn Ziyad",
            "c": "Uqba ibn Nafi",
            "d": "Abd al-Rahman al-Ghafiqi",
            "ans": "B",
            "exp": "General Tariq ibn Ziyad led the 711 CE conquest of Visigothic Spain; 'Gibraltar' is derived from 'Jabal al-Tariq'.",
            "_id": "fia84_isl_15_q1"
          },
          {
            "q": "During the reign of which Umayyad Caliph in Damascus did the Islamic conquest of Spain (711 CE), Sindh (712 CE), and Transoxiana take place?",
            "a": "Abdul Malik bin Marwan",
            "b": "Al-Walid I (Al-Walid ibn Abd al-Malik)",
            "c": "Umar bin Abdul Aziz",
            "d": "Hisham bin Abdul Malik",
            "ans": "B",
            "exp": "All three major expansions (Tariq bin Ziyad in Spain, Muhammad bin Qasim in Sindh, and Qutayba bin Muslim in Central Asia) occurred under Caliph Al-Walid I (705–715 CE).",
            "_id": "fia84_isl_15_q2"
          },
          {
            "q": "Which Umayyad prince escaped the Abbasid takeover of 750 CE and established the independent Umayyad Emirate of Cordoba in Spain in 756 CE?",
            "a": "Abd al-Rahman III",
            "b": "Abd al-Rahman I (Al-Dakhil)",
            "c": "Al-Hakam II",
            "d": "Tariq ibn Ziyad",
            "ans": "B",
            "exp": "Abd al-Rahman I ('Al-Dakhil') founded the Umayyad Emirate of Cordoba in 756 CE.",
            "_id": "fia84_isl_15_q3"
          },
          {
            "q": "Which was the last Muslim stronghold in Spain (Al-Andalus) that fell to King Ferdinand and Queen Isabella on January 2, 1492?",
            "a": "Cordoba",
            "b": "Seville",
            "c": "Granada (Nasrid Kingdom, Alhambra Palace)",
            "d": "Toledo",
            "ans": "C",
            "exp": "The Nasrid Emirate of Granada (famed for the Alhambra Palace) was the last Muslim kingdom in Spain, falling in January 1492.",
            "_id": "fia84_isl_15_q4"
          }
        ]
      },
      {
        "id": "isl_16",
        "no": 16,
        "title": "Events about Earlier Prophets (Qisas al-Anbiya)",
        "summary": "25 Prophets mentioned in the Quran, Ulul-Azm Prophets, titles (Laqab), miracles, and destroyed nations.",
        "facts": [
          "Number of Prophets: 25 Prophets are mentioned by name in the Holy Quran (traditionally ~124,000 total); Surah Al-An'am mentions 18 Prophets in one place; Prophet mentioned most frequently by name in the Quran: Hazrat Musa (AS) (136 times).",
          "Five Ulul-Azm (Arch-Resolute) Prophets (Surah Al-Ahzab 33:7 & Ash-Shura 42:13): 1. Hazrat Nuh (AS), 2. Hazrat Ibrahim (AS), 3. Hazrat Musa (AS), 4. Hazrat Isa (AS), 5. Holy Prophet Muhammad (PBUH).",
          "Titles of Prophets: Hazrat Adam (AS): 'Abu al-Bashar' & 'Safiullah'; Hazrat Nuh (AS): 'Adam-e-Sani' & 'Shaikh-ul-Anbiya' (preached 950 years; Ark rested on Mount Judi); Hazrat Ibrahim (AS): 'Khalilullah' & 'Abu al-Anbiya'; Hazrat Ismail (AS): 'Zabihullah'; Hazrat Ishaq (AS) -> Hazrat Yaqub (AS) ('Israel') -> Hazrat Yusuf (AS) ('Ahsan-ul-Qasas' in Surah Yusuf); Hazrat Musa (AS): 'Kalimullah'; Hazrat Dawood (AS): 'Nabiullah / Khalifatullah' (softened iron); Hazrat Sulaiman (AS) (ruled winds, jinn, birds); Hazrat Ayyub (AS) (exemplar of Sabr/patience); Hazrat Yunus (AS) ('Zun-Nun / Sahib-ul-Hut' — swallowed by whale); Hazrat Isa (AS): 'Ruhullah & Kalimatullah'."
        ],
        "mcqs": [
          {
            "q": "How many Prophets are mentioned by name in the Holy Quran, and which Prophet's name is mentioned the most times (136 times)?",
            "a": "20 Prophets; Hazrat Ibrahim (AS)",
            "b": "25 Prophets; Hazrat Musa (AS) (mentioned 136 times)",
            "c": "30 Prophets; Hazrat Isa (AS)",
            "d": "28 Prophets; Hazrat Nuh (AS)",
            "ans": "B",
            "exp": "Exactly 25 Prophets are named in the Holy Quran, and Hazrat Musa (AS) is mentioned the most frequently (136 times).",
            "_id": "fia84_isl_16_q1"
          },
          {
            "q": "Which Prophet is titled 'Adam-e-Sani' (The Second Adam) and 'Shaikh-ul-Anbiya', and on which mountain did his Ark come to rest (Surah Hud 11:44)?",
            "a": "Hazrat Idris (AS); Mount Sinai",
            "b": "Hazrat Nuh (AS); Mount Judi",
            "c": "Hazrat Hud (AS); Mount Safa",
            "d": "Hazrat Salih (AS); Mount Uhud",
            "ans": "B",
            "exp": "Hazrat Nuh (AS) is called Adam-e-Sani, and his Ark rested on Mount Judi (Surah Hud 11:44).",
            "_id": "fia84_isl_16_q2"
          },
          {
            "q": "Match the prophetic titles correctly: Khalilullah, Kalimullah, Ruhullah, and Zabihullah:",
            "a": "Khalilullah: Musa; Kalimullah: Ibrahim; Ruhullah: Ismail; Zabihullah: Isa",
            "b": "Khalilullah: Hazrat Ibrahim (AS); Kalimullah: Hazrat Musa (AS); Ruhullah: Hazrat Isa (AS); Zabihullah: Hazrat Ismail (AS)",
            "c": "Khalilullah: Adam; Kalimullah: Dawood; Ruhullah: Yahya; Zabihullah: Ishaq",
            "d": "Khalilullah: Nuh; Kalimullah: Musa; Ruhullah: Idris; Zabihullah: Ismail",
            "ans": "B",
            "exp": "Ibrahim (AS) is Khalilullah, Musa (AS) is Kalimullah, Isa (AS) is Ruhullah, and Ismail (AS) is Zabihullah.",
            "_id": "fia84_isl_16_q3"
          },
          {
            "q": "Which Prophet is called 'Zun-Nun' and 'Sahib-ul-Hut' (Companion of the Fish/Whale) in the Holy Quran?",
            "a": "Hazrat Ayyub (AS)",
            "b": "Hazrat Yunus (AS)",
            "c": "Hazrat Ilyas (AS)",
            "d": "Hazrat Shoaib (AS)",
            "ans": "B",
            "exp": "Hazrat Yunus (AS) is referred to as 'Zun-Nun' (Surah Al-Anbiya 21:87) and 'Sahib-ul-Hut' (Surah Al-Qalam 68:48).",
            "_id": "fia84_isl_16_q4"
          }
        ]
      },
      {
        "id": "isl_17",
        "no": 17,
        "title": "Famous Islamic Landmarks",
        "summary": "Three Holiest Mosques, Dome of the Rock, Umayyad Mosque, Alhambra, Taj Mahal, and Badshahi/Faisal Mosques.",
        "facts": [
          "Three Holiest Sanctuaries in Islam: 1. Masjid al-Haram (Makkah — houses the Holy Kaaba, Maqam-e-Ibrahim, Hijr Ismail/Hateem, and Zamzam Well; 1 prayer = 100,000 rewards), 2. Masjid-e-Nabawi (Madinah — built 1 AH, houses Rawdah/Riyad-ul-Jannah and Green Dome/Gumbad-e-Khizra), 3. Masjid al-Aqsa / Al-Haram al-Sharif (Jerusalem — 1st Qiblah of Islam & site of Isra/Mi'raj).",
          "Dome of the Rock (Qubbat al-Sakhrah, Jerusalem): Completed in 691–692 CE by Umayyad Caliph Abdul Malik bin Marwan.",
          "Masterpieces of Islamic Architecture: Great Mosque of Cordoba (Mezquita, Spain, begun 785 CE by Abd al-Rahman I); Alhambra Palace (Granada, Spain, built by Nasrid rulers); Umayyad Mosque (Damascus, completed 715 CE by Al-Walid I); Blue Mosque (Sultan Ahmed Mosque, Istanbul, 1616); Badshahi Mosque (Lahore, built 1673 by Mughal Emperor Aurangzeb); Shah Faisal Mosque (Islamabad, designed by Turkish architect Vedat Dalokay, funded by King Faisal)."
        ],
        "mcqs": [
          {
            "q": "Which Umayyad Caliph commissioned and completed the iconic Dome of the Rock (Qubbat al-Sakhrah) in Jerusalem in 691–692 CE?",
            "a": "Muawiyah ibn Abi Sufyan",
            "b": "Abd al-Malik ibn Marwan",
            "c": "Umar ibn Abd al-Aziz",
            "d": "Marwan II",
            "ans": "B",
            "exp": "Umayyad Caliph Abd al-Malik ibn Marwan built the Dome of the Rock in Jerusalem in 691–692 CE.",
            "_id": "fia84_isl_17_q1"
          },
          {
            "q": "Who was the Turkish architect who designed the Shah Faisal Mosque in Islamabad, and which Mughal Emperor built the Badshahi Mosque in Lahore (1673)?",
            "a": "Mimar Sinan; Shah Jahan",
            "b": "Vedat Dalokay (Faisal Mosque) and Emperor Aurangzeb Alamgir (Badshahi Mosque)",
            "c": "Ustad Ahmad Lahori; Akbar",
            "d": "Kamal-ud-Din Bihzad; Jahangir",
            "ans": "B",
            "exp": "Turkish architect Vedat Dalokay designed Faisal Mosque, and Mughal Emperor Aurangzeb built the Badshahi Mosque in 1673.",
            "_id": "fia84_isl_17_q2"
          },
          {
            "q": "Which historic palace-fortress complex in Granada, Spain, renowned for its Court of the Lions, was built by the Nasrid Dynasty?",
            "a": "Topkapi Palace",
            "b": "The Alhambra (Al-Hamra)",
            "c": "Madinat al-Zahra",
            "d": "Qasr Amra",
            "ans": "B",
            "exp": "The Alhambra ('The Red One') in Granada was built by the Nasrid Sultans in the 13th–14th centuries.",
            "_id": "fia84_isl_17_q3"
          },
          {
            "q": "What is the reward of offering one obligatory prayer in Masjid al-Haram (Makkah) according to authentic Hadith?",
            "a": "1,000 prayers",
            "b": "50,000 prayers",
            "c": "100,000 prayers",
            "d": "10,000 prayers",
            "ans": "C",
            "exp": "A prayer in Masjid al-Haram is equal to 100,000 prayers elsewhere (and 1,000 in Masjid-e-Nabawi).",
            "_id": "fia84_isl_17_q4"
          }
        ]
      },
      {
        "id": "isl_18",
        "no": 18,
        "title": "Famous Islamic Learning Centers",
        "summary": "Suffah, Al-Qarawiyyin, Al-Azhar, Bayt al-Hikmah, Nizamiyyah Baghdad, Cordoba, and Deoband/Aligarh/Nadwa.",
        "facts": [
          "Ashab-us-Suffah (1 AH, Masjid-e-Nabawi, Madinah): Islam's first residential school/seminary established by the Holy Prophet (PBUH). University of Al-Qarawiyyin (Fez, Morocco): Founded in 859 CE by Fatima al-Fihri — recognized by UNESCO and Guinness World Records as the oldest continuously operating degree-granting university in the world.",
          "Bayt al-Hikmah (House of Wisdom, Baghdad): Founded by Abbasid Caliph Harun al-Rashid and formalized as a grand academy/observatory by Caliph Al-Ma'mun (813–833 CE); destroyed during Hulagu Khan's Mongol sack of Baghdad in 1258 CE.",
          "Al-Azhar University (Cairo, Egypt): Founded in 970–972 CE by the Fatimid Caliphate; Nizamiyyah Madrasa of Baghdad: Founded in 1065–1067 CE by Seljuk Vizier Nizam al-Mulk Tusi (where Imam Al-Ghazali served as chief professor).",
          "South Asian Centers: Darul Uloom Deoband (founded May 30, 1866 by Maulana Muhammad Qasim Nanautavi & Rashid Ahmad Gangohi); MAO College Aligarh (founded 1875/1877 by Sir Syed Ahmad Khan, became Aligarh Muslim University in 1920); Nadwat-ul-Ulama Lucknow (1894, Maulana Muhammad Ali Monghyri & Shibli Nomani); Sindh Madressatul Islam Karachi (Sept 1, 1885 by Hassanally Effendi)."
        ],
        "mcqs": [
          {
            "q": "Which university in Fez, Morocco, founded in 859 CE by a Muslim woman named Fatima al-Fihri, is recognized by UNESCO as the world's oldest continuously operating university?",
            "a": "Al-Azhar University",
            "b": "University of Al-Qarawiyyin",
            "c": "Nizamiyyah University",
            "d": "Zaytuna University",
            "ans": "B",
            "exp": "Founded in 859 CE by Fatima al-Fihri in Fez, Morocco, Al-Qarawiyyin is the oldest continuously operating university in the world.",
            "_id": "fia84_isl_18_q1"
          },
          {
            "q": "Who founded the famous Nizamiyyah Madrasa/University in Baghdad in 1065–1067 CE, where Imam Al-Ghazali later taught as rector?",
            "a": "Caliph Al-Mansur",
            "b": "Seljuk Grand Vizier Nizam al-Mulk Tusi",
            "c": "Salahuddin Ayyubi",
            "d": "Sultan Mahmud Ghaznavi",
            "ans": "B",
            "exp": "Seljuk Vizier Nizam al-Mulk Tusi established the Nizamiyyah system of colleges across Baghdad, Nishapur, and Isfahan.",
            "_id": "fia84_isl_18_q2"
          },
          {
            "q": "Which dynasty founded Al-Azhar Mosque and University in Cairo in 970–972 CE?",
            "a": "Umayyad Dynasty",
            "b": "Fatimid Caliphate",
            "c": "Ottoman Empire",
            "d": "Mamluk Sultanate",
            "ans": "B",
            "exp": "The Fatimid Caliphate (under General Jawhar al-Siqilli and Caliph al-Mu'izz) founded Cairo and Al-Azhar in 969–972 CE.",
            "_id": "fia84_isl_18_q3"
          },
          {
            "q": "Who founded Sindh Madressatul Islam (Quaid-e-Azam's alma mater) in Karachi on September 1, 1885, and who founded Darul Uloom Deoband in 1866?",
            "a": "Sir Syed Ahmad Khan and Shibli Nomani",
            "b": "Hassanally Effendi (Sindh Madressatul Islam) and Maulana Qasim Nanautavi (Darul Uloom Deoband)",
            "c": "Nawab Viqar-ul-Mulk and Maulana Maududi",
            "d": "Syed Ameer Ali and Hakim Ajmal Khan",
            "ans": "B",
            "exp": "Khan Bahadur Hassanally Effendi founded Sindh Madressatul Islam in 1885, and Maulana Qasim Nanautavi co-founded Darul Uloom Deoband in 1866.",
            "_id": "fia84_isl_18_q4"
          }
        ]
      },
      {
        "id": "isl_19",
        "no": 19,
        "title": "Questions about Umayyads and Abbasid Empire",
        "summary": "Founders, capitals, durations, administrative reforms, and fall of the Umayyad (661–750 CE) and Abbasid (750–1258 CE) Caliphates.",
        "facts": [
          "Umayyad Caliphate (41–132 AH / 661–750 CE, ~90 years, 14 Caliphs): Founded by Hazrat Muawiyah ibn Abi Sufyan (RA) in 661 CE; Capital: Damascus (Syria); First to introduce hereditary succession & postal system (Barid).",
          "Key Umayyad Caliphs: Abd al-Malik ibn Marwan (685–705 CE: made Arabic the official state language, minted first purely Islamic gold Dinar & silver Dirham coins, built Dome of the Rock); Al-Walid I (705–715 CE: greatest territorial expansion — Spain, Sindh, Central Asia); Umar ibn Abd al-Aziz (717–720 CE: revered as the 'Fifth Rightly Guided Caliph' / 'Umar-e-Sani' for piety, justice, and commissioning official Hadith compilation); Last Umayyad Caliph: Marwan II (defeated at Battle of the Great Zab in 750 CE).",
          "Abbasid Caliphate (132–656 AH / 750–1258 CE, 508 years, 37 Caliphs in Baghdad): Founded by Abu al-Abbas al-Saffah (descendant of Prophet's uncle Hazrat Abbas ibn Abd al-Muttalib RA); 2nd Caliph Abu Jafar al-Mansur (754–775 CE) founded Baghdad in 762 CE and consolidated the state; Golden Age under Harun al-Rashid (786–809 CE) and Al-Ma'mun (813–833 CE); Ended on February 10, 1258 when Mongol ruler Hulagu Khan sacked Baghdad and killed the last Baghdad Abbasid Caliph, Al-Musta'sim Billah."
        ],
        "mcqs": [
          {
            "q": "Who founded the Umayyad Caliphate in 661 CE with Damascus as its capital, and who is revered as the 'Fifth Rightly Guided Caliph' (Umar-e-Sani)?",
            "a": "Marwan I and Al-Walid I",
            "b": "Hazrat Muawiyah (RA) (founder) and Umar ibn Abd al-Aziz (5th Rightly Guided Caliph)",
            "c": "Abd al-Malik and Hisham",
            "d": "Yazid I and Sulaiman",
            "ans": "B",
            "exp": "Hazrat Muawiyah (RA) established the Umayyad Caliphate in 661 CE, and Umar ibn Abd al-Aziz (717–720 CE) is honored as the Fifth Rightly Guided Caliph.",
            "_id": "fia84_isl_19_q1"
          },
          {
            "q": "Which Umayyad Caliph declared Arabic the official administrative language of the Empire and minted the first purely Islamic gold Dinars and silver Dirhams?",
            "a": "Muawiyah I",
            "b": "Abd al-Malik ibn Marwan",
            "c": "Al-Walid I",
            "d": "Marwan II",
            "ans": "B",
            "exp": "Abd al-Malik ibn Marwan Arabized the imperial administration (Diwan) and introduced standard epigraphic Islamic coinage.",
            "_id": "fia84_isl_19_q2"
          },
          {
            "q": "Who was the first Caliph of the Abbasid Dynasty (750 CE), and who was the last Abbasid Caliph of Baghdad killed during Hulagu Khan's Mongol invasion in 1258 CE?",
            "a": "Al-Mansur and Al-Mutawakkil",
            "b": "Abu al-Abbas al-Saffah (first) and Al-Musta'sim Billah (last in Baghdad, 1258 CE)",
            "c": "Harun al-Rashid and Al-Amin",
            "d": "Al-Mahdi and Al-Qadir",
            "ans": "B",
            "exp": "Abu al-Abbas al-Saffah founded the Abbasid Caliphate in 750 CE, and Al-Musta'sim Billah was the 37th and last Abbasid Caliph of Baghdad (d. 1258 CE).",
            "_id": "fia84_isl_19_q3"
          },
          {
            "q": "Which battle in January 750 CE decisively ended Umayyad rule in the Middle East and ushered in the Abbasid Caliphate?",
            "a": "Battle of Siffin",
            "b": "Battle of the Great Zab",
            "c": "Battle of Nahrawan",
            "d": "Battle of Ain Jalut",
            "ans": "B",
            "exp": "At the Battle of the Great Zab (750 CE), Abbasid forces defeated Umayyad Caliph Marwan II.",
            "_id": "fia84_isl_19_q4"
          }
        ]
      },
      {
        "id": "isl_20",
        "no": 20,
        "title": "Spread of Islam in India & Pakistan",
        "summary": "Arab traders, Muhammad bin Qasim (712 CE), Mahmud Ghaznavi, Muhammad Ghori, Sufi Orders (Chishtiyya, Suhrawardiyya, Naqshbandiyya, Qadiriyya), and Reformers.",
        "facts": [
          "Arrival in Sindh (93 AH / 712 CE): Sent by Iraq Governor Hajjaj bin Yusuf under Umayyad Caliph Al-Walid I, 17-year-old Arab general Muhammad bin Qasim landed at Debal, defeated Raja Dahir at Aror (Rohri) in 712 CE, and advanced up to Multan ('Madinat-ul-Zahab' / City of Gold), making Sindh 'Bab-ul-Islam' (Gateway of Islam).",
          "Ghaznavids, Ghorids & Delhi Sultanate: Sultan Mahmud of Ghazni (17 campaigns 1000–1027 CE, Somnath 1025–26, accompanied by Al-Biruni); Sultan Mu'izz ad-Din Muhammad Ghori (defeated Prithviraj Chauhan in 2nd Battle of Tarain 1192 CE); Qutb-ud-Din Aibak founded the Delhi Sultanate (Mamluk/Slave Dynasty) in 1206 CE (5 dynasties: Mamluk 1206–90, Khilji 1290–1320, Tughlaq 1320–1414, Sayyid 1414–51, Lodi 1451–1526), followed by the Mughal Empire (1526–1857, founded by Zahir-ud-Din Babur at 1st Battle of Panipat).",
          "Four Major Sufi Silsilahs & Saints: 1. Chishtiyya: Khwaja Moinuddin Chishti Ajmeri (Gharib Nawaz), Khwaja Qutbuddin Bakhtiyar Kaki, Baba Fariduddin Ganjshakar (Pakpattan), Khwaja Nizamuddin Auliya (Delhi); 2. Suhrawardiyya: Bahauddin Zakariya Multani & Shah Rukn-e-Alam (Multan); 3. Qadiriyya: Mian Mir (Lahore), Sultan Bahu, Sachal Sarmast; 4. Naqshbandiyya: Khwaja Baqi Billah & Sheikh Ahmad Sirhindi (Mujaddid Alf Sani, 1564–1624, opposed Akbar's Din-e-Ilahi). Also Hazrat Data Ganj Bakhsh Ali Hujwiri (Lahore), Lal Shahbaz Qalandar (Sehwan), and Shah Abdul Latif Bhittai (Bhit Shah)."
        ],
        "mcqs": [
          {
            "q": "In which year did Muhammad bin Qasim conquer Debal and defeat Raja Dahir in Sindh, earning Sindh the title 'Bab-ul-Islam' (Gateway of Islam)?",
            "a": "705 CE",
            "b": "712 CE (93 AH)",
            "c": "732 CE",
            "d": "750 CE",
            "ans": "B",
            "exp": "Muhammad bin Qasim defeated Raja Dahir at Aror in 712 CE (93 AH).",
            "_id": "fia84_isl_20_q1"
          },
          {
            "q": "Which battle in 1192 CE won by Sultan Muhammad Ghori against Prithviraj Chauhan laid the permanent foundation of Muslim rule in Northern India?",
            "a": "First Battle of Panipat",
            "b": "Second Battle of Tarain (1192 CE)",
            "c": "Battle of Khanwa",
            "d": "Battle of Plassey",
            "ans": "B",
            "exp": "Muhammad Ghori's victory in the Second Battle of Tarain (1192 CE) paved the way for the Delhi Sultanate in 1206.",
            "_id": "fia84_isl_20_q2"
          },
          {
            "q": "Which renowned 16th–17th century scholar and Naqshbandi Sufi saint is honored as 'Mujaddid Alf Sani' (Reviver of the Second Millennium) for countering Akbar's syncretic Din-e-Ilahi?",
            "a": "Shah Waliullah Dehlawi",
            "b": "Sheikh Ahmad Sirhindi",
            "c": "Khwaja Moinuddin Chishti",
            "d": "Bahauddin Zakariya Multani",
            "ans": "B",
            "exp": "Sheikh Ahmad Sirhindi (1564–1624) is titled Mujaddid Alf Sani.",
            "_id": "fia84_isl_20_q3"
          },
          {
            "q": "Which Sufi order (Silsilah) was introduced into the Indian Subcontinent by Khwaja Moinuddin Chishti (Gharib Nawaz) of Ajmer, and which order was led in Multan by Hazrat Bahauddin Zakariya?",
            "a": "Qadiriyya and Naqshbandiyya",
            "b": "Chishtiyya (Ajmer) and Suhrawardiyya (Multan)",
            "c": "Naqshbandiyya and Chishtiyya",
            "d": "Shattariyya and Qadiriyya",
            "ans": "B",
            "exp": "Khwaja Moinuddin Chishti established the Chishtiyya order in Ajmer, while Hazrat Bahauddin Zakariya established the Suhrawardiyya center in Multan.",
            "_id": "fia84_isl_20_q4"
          }
        ]
      }
    ]
  },
  {
    "id": "general_knowledge",
    "num": "V",
    "title": "GENERAL KNOWLEDGE",
    "icon": "fa-globe",
    "color": "#7c3aed",
    "description": "Complete 20 General Knowledge sub-topics from the FIA AD & Inspector syllabus: World Geography, World Demography, Major Forests, Historical & Archaeological Sites, Major Deserts, Famous Rivers/Lakes/Seas, GMT/Latitude/Longitude, Human Anatomy, Discoveries & Inventions, International Organizations, International Treaties, INTERPOL, Heads of States, World Wars & Conflicts, International Sports, Living Personalities, Nobel Winners, Abbreviations, Vaccines/Medicines, and Internet Info.",
    "topics": [
      {
        "id": "gk_1",
        "no": 1,
        "title": "World Geography",
        "summary": "Continents, oceans, straits, canals, highest peaks, and geographical superlatives.",
        "facts": [
          "7 Continents by Area & Population: 1. Asia (~44.6M sq. km, ~60% of world population), 2. Africa (most countries: 54), 3. North America, 4. South America, 5. Antarctica, 6. Europe, 7. Australia/Oceania (smallest continent).",
          "5 Oceans by Size: 1. Pacific Ocean (largest & deepest — Mariana Trench / Challenger Deep: ~10,994 m), 2. Atlantic Ocean ('S'-shaped, busiest shipping), 3. Indian Ocean, 4. Southern (Antarctic) Ocean, 5. Arctic Ocean (smallest & shallowest).",
          "Strategic Chokepoints & Canals: Strait of Hormuz (links Persian Gulf & Gulf of Oman); Bab el-Mandeb (links Red Sea & Gulf of Aden); Strait of Malacca (links Andaman/Indian Ocean & South China Sea); Suez Canal (Egypt, opened 1869, 193 km, links Mediterranean & Red Sea, nationalized by Nasser in July 1956); Panama Canal (opened 1914, links Atlantic & Pacific)."
        ],
        "mcqs": [
          {
            "q": "Which strait connects the Persian Gulf with the Gulf of Oman and the Arabian Sea, carrying roughly one-fifth of global petroleum trade?",
            "a": "Strait of Malacca",
            "b": "Strait of Hormuz",
            "c": "Bab el-Mandeb",
            "d": "Strait of Gibraltar",
            "ans": "B",
            "exp": "The Strait of Hormuz lies between Iran and Oman/UAE, connecting the Persian Gulf to the Gulf of Oman.",
            "_id": "fia84_gk_1_q1"
          },
          {
            "q": "Where is the deepest point on Earth (Challenger Deep in the Mariana Trench, ~10,994 meters) located?",
            "a": "Atlantic Ocean",
            "b": "Western Pacific Ocean",
            "c": "Indian Ocean",
            "d": "Arctic Ocean",
            "ans": "B",
            "exp": "The Mariana Trench (Challenger Deep) is located in the western Pacific Ocean east of the Mariana Islands.",
            "_id": "fia84_gk_1_q2"
          },
          {
            "q": "Which continent has the highest number of sovereign countries (54 UN member states)?",
            "a": "Asia",
            "b": "Africa",
            "c": "Europe",
            "d": "South America",
            "ans": "B",
            "exp": "Africa has 54 recognized sovereign states, the most of any continent.",
            "_id": "fia84_gk_1_q3"
          },
          {
            "q": "In which year was the Suez Canal (connecting the Mediterranean Sea and the Red Sea) opened, and in which year was it nationalized by Egyptian President Gamal Abdel Nasser?",
            "a": "1850 and 1948",
            "b": "1869 (opened) and July 1956 (nationalized)",
            "c": "1914 and 1967",
            "d": "1888 and 1973",
            "ans": "B",
            "exp": "The Suez Canal opened in November 1869 and was nationalized by President Nasser on July 26, 1956.",
            "_id": "fia84_gk_1_q4"
          }
        ]
      },
      {
        "id": "gk_2",
        "no": 2,
        "title": "World Demography",
        "summary": "Global population milestones (8+ billion), top populous nations, density, urbanization, and vital statistics.",
        "facts": [
          "World Population (~8.1–8.2 billion; crossed 8 billion on Nov 15, 2022 per UN): World Population Day is observed annually on July 11.",
          "Top 6 Most Populous Countries (2025–2026): 1. India (~1.45 billion — surpassed China in 2023), 2. China (~1.41 billion), 3. United States (~342M), 4. Indonesia (~281M), 5. Pakistan (~241.5M per 7th Census 2023; ~251M UN est.), 6. Nigeria (~232M — most populous in Africa).",
          "Density & Aging Superlatives: Most densely populated sovereign micro-state: Monaco (among large countries: Bangladesh & Singapore); Least densely populated sovereign country: Mongolia (and Greenland territory); Country with highest median age / oldest population: Japan (~49.5 years) & Monaco; Highest fertility rate region: Sub-Saharan Africa (Niger/Chad)."
        ],
        "mcqs": [
          {
            "q": "According to United Nations demographic data, which country surpassed China in 2023 to become the world's most populous nation, and what is Pakistan's global population rank?",
            "a": "United States; 4th",
            "b": "India (1st) and Pakistan (5th most populous country globally)",
            "c": "Indonesia; 6th",
            "d": "India (1st) and Pakistan (7th)",
            "ans": "B",
            "exp": "India is the world's most populous nation (~1.45B), followed by China, USA, Indonesia, and Pakistan (5th).",
            "_id": "fia84_gk_2_q1"
          },
          {
            "q": "Which is the most populous country on the African continent, and which sovereign country has the lowest population density in the world?",
            "a": "Egypt and Australia",
            "b": "Nigeria (most populous in Africa) and Mongolia (lowest population density globally)",
            "c": "Ethiopia and Canada",
            "d": "South Africa and Kazakhstan",
            "ans": "B",
            "exp": "Nigeria (~232M) is Africa's most populous nation, while Mongolia (~2.2 people/sq. km) is the least densely populated sovereign country.",
            "_id": "fia84_gk_2_q2"
          },
          {
            "q": "On which date is World Population Day observed annually by the United Nations?",
            "a": "June 5",
            "b": "July 11",
            "c": "October 24",
            "d": "December 10",
            "ans": "B",
            "exp": "World Population Day is observed every year on July 11 (commemorating the Day of Five Billion in 1987).",
            "_id": "fia84_gk_2_q3"
          },
          {
            "q": "According to Pakistan's 7th Population and Housing Census (First Digital Census, 2023), Pakistan's officially recorded population was approximately:",
            "a": "207.7 million",
            "b": "241.49 million",
            "c": "265.2 million",
            "d": "195.4 million",
            "ans": "B",
            "exp": "Pakistan's 2023 Digital Census recorded a national population of 241.49 million.",
            "_id": "fia84_gk_2_q4"
          }
        ]
      },
      {
        "id": "gk_3",
        "no": 3,
        "title": "Major Forests of the World",
        "summary": "Amazon Rainforest, Congo Basin, Boreal Taiga, Sundarbans Mangroves, Daintree, and Black Forest.",
        "facts": [
          "Amazon Rainforest (South America — 'Lungs of the Earth'): World's largest tropical rainforest (~5.5 million sq. km across 9 nations, ~60% in Brazil).",
          "Taiga / Boreal Forest (Russia, Canada, Scandinavia): World's largest terrestrial biome/forest belt overall (coniferous evergreen trees spanning subarctic Eurasia & North America).",
          "Congo Basin Rainforest (Central Africa, primarily DR Congo): World's 2nd largest tropical rainforest; Sundarbans (Ganges-Brahmaputra Delta, Bangladesh & India): World's largest contiguous mangrove forest.",
          "Famous Named Forests: Daintree Rainforest (Queensland, Australia — oldest continuously surviving tropical rainforest, ~180 million years old); Black Forest (Schwarzwald, Baden-Württemberg, Germany — source of the Danube River)."
        ],
        "mcqs": [
          {
            "q": "Which is the largest tropical rainforest in the world (often called the 'Lungs of the Earth'), and in which country does ~60% of it lie?",
            "a": "Congo Rainforest in DR Congo",
            "b": "Amazon Rainforest, with ~60% in Brazil",
            "c": "Sundarbans in Bangladesh",
            "d": "Daintree Rainforest in Australia",
            "ans": "B",
            "exp": "The Amazon Rainforest covers ~5.5 million sq. km across South America, with ~60% located in Brazil.",
            "_id": "fia84_gk_3_q1"
          },
          {
            "q": "Which subarctic coniferous belt stretching across Russia, Canada, and Scandinavia is the largest forest biome on Earth?",
            "a": "Tundra",
            "b": "Taiga (Boreal Forest)",
            "c": "Savanna",
            "d": "Pampas",
            "ans": "B",
            "exp": "The Boreal Forest (Taiga) is the world's largest terrestrial biome and forest belt.",
            "_id": "fia84_gk_3_q2"
          },
          {
            "q": "Which is the largest contiguous mangrove forest in the world, located in the delta of the Ganges, Brahmaputra, and Meghna rivers?",
            "a": "Indus Delta Mangroves",
            "b": "The Sundarbans (Bangladesh and India)",
            "c": "Everglades",
            "d": "Valdivian Forest",
            "ans": "B",
            "exp": "The Sundarbans across Bangladesh and West Bengal (India) is the world's largest single block of tidal halophytic mangrove forest.",
            "_id": "fia84_gk_3_q3"
          },
          {
            "q": "In which European country is the famous 'Black Forest' (Schwarzwald, where the Danube River originates) located?",
            "a": "France",
            "b": "Germany",
            "c": "Austria",
            "d": "Switzerland",
            "ans": "B",
            "exp": "The Black Forest (Schwarzwald) is a forested mountain range in southwestern Germany.",
            "_id": "fia84_gk_3_q4"
          }
        ]
      },
      {
        "id": "gk_4",
        "no": 4,
        "title": "Major Historical Places and Archaeological Sites",
        "summary": "UNESCO World Heritage sites in Pakistan (Mohenjo-daro, Taxila, Harappa, Mehrgarh) and world wonders.",
        "facts": [
          "Pakistan's 6 UNESCO World Heritage Sites: 1. Archaeological Ruins at Mohenjo-daro (Larkana, Sindh — discovered 1922 by R.D. Banerji, Indus Valley Civilization c. 2500 BCE), 2. Taxila (Rawalpindi/Haripur — Gandhara civilization, discovered by Sir Alexander Cunningham / Sir John Marshall), 3. Buddhist Ruins of Takht-i-Bahi & Sahr-i-Bahlol (Mardan, KPK), 4. Lahore Fort & Shalimar Gardens (Lahore), 5. Historical Monuments at Makli (Thatta, Sindh — one of world's largest necropolises), 6. Rohtas Fort (Jhelum, built 1541–43 by Sher Shah Suri).",
          "Other Key Pakistani Sites: Harappa (Sahiwal, Punjab on River Ravi — discovered 1921 by Daya Ram Sahni); Mehrgarh (Kacchi Plain near Bolan Pass, Balochistan — oldest Neolithic site in South Asia c. 7000 BCE, discovered 1974 by Jean-François Jarrige); Kot Diji (Khairpur, Sindh).",
          "World Wonders: Great Wall of China, Petra (Jordan — rose-red rock city carved by Nabataeans), Machu Picchu (Peru — Inca citadel), Angkor Wat (Cambodia — world's largest religious monument), Pyramids of Giza (Egypt), Colosseum (Rome), Göbekli Tepe (Türkiye — oldest megalithic temple c. 9600 BCE)."
        ],
        "mcqs": [
          {
            "q": "Which Neolithic archaeological site near the Bolan Pass in Balochistan (dating back to ~7000 BCE and discovered by French archaeologist Jean-François Jarrige in 1974) is the oldest known farming settlement in South Asia?",
            "a": "Mohenjo-daro",
            "b": "Mehrgarh",
            "c": "Harappa",
            "d": "Rehman Dheri",
            "ans": "B",
            "exp": "Mehrgarh (c. 7000–2500 BCE) in Balochistan predates the mature Indus Valley Civilization.",
            "_id": "fia84_gk_4_q1"
          },
          {
            "q": "In which year and by whom were the archaeological ruins of Mohenjo-daro (Larkana, Sindh) and Harappa (Sahiwal, Punjab) excavated?",
            "a": "1901 by Lord Curzon",
            "b": "Harappa in 1921 by Daya Ram Sahni; Mohenjo-daro in 1922 by R.D. Banerji (under Sir John Marshall)",
            "c": "1935 by Mortimer Wheeler",
            "d": "1947 by Ahmad Hasan Dani",
            "ans": "B",
            "exp": "Under ASI Director-General Sir John Marshall, Daya Ram Sahni excavated Harappa in 1921 and R.D. Banerji discovered Mohenjo-daro in 1922.",
            "_id": "fia84_gk_4_q2"
          },
          {
            "q": "In which countries are the ancient rock-cut city of Petra, the Inca citadel of Machu Picchu, and the temple complex of Angkor Wat located?",
            "a": "Egypt, Mexico, and Thailand",
            "b": "Petra in Jordan, Machu Picchu in Peru, and Angkor Wat in Cambodia",
            "c": "Syria, Chile, and Vietnam",
            "d": "Saudi Arabia, Brazil, and Indonesia",
            "ans": "B",
            "exp": "Petra is in Jordan, Machu Picchu is in Peru, and Angkor Wat is in Cambodia.",
            "_id": "fia84_gk_4_q3"
          },
          {
            "q": "Who constructed the historic Rohtas Fort near Jhelum (a UNESCO World Heritage Site) in the 1540s to check the Gakhars and Emperor Humayun?",
            "a": "Emperor Akbar",
            "b": "Sher Shah Suri (Farid Khan)",
            "c": "Emperor Babur",
            "d": "Ranjit Singh",
            "ans": "B",
            "exp": "Afghan ruler Sher Shah Suri built Rohtas Fort between 1541 and 1543.",
            "_id": "fia84_gk_4_q4"
          }
        ]
      },
      {
        "id": "gk_5",
        "no": 5,
        "title": "Major Deserts of the World",
        "summary": "Polar and non-polar deserts by size, continent, and climate (Sahara, Arabian, Gobi, Kalahari, Atacama).",
        "facts": [
          "Largest Deserts Overall: 1. Antarctic Polar Desert (~14.2M sq. km), 2. Arctic Polar Desert (~13.9M sq. km), 3. Sahara Desert (North Africa, ~9.2M sq. km — world's largest hot/non-polar desert, spanning 11 countries), 4. Arabian Desert (~2.33M sq. km, includes Rub' al Khali — largest contiguous sand desert), 5. Gobi Desert (~1.3M sq. km, cold winter desert in Mongolia & China).",
          "Regional Deserts: Kalahari & Namib Deserts (Southern Africa — Namib is the oldest desert); Atacama Desert (Chile/Peru, South America — driest non-polar desert on Earth, rich in copper & sodium nitrate); Patagonian Desert (Argentina — largest in Americas); Great Victoria & Gibson Deserts (Australia); Taklamakan Desert (Xinjiang, China); Dasht-e-Kavir & Dasht-e-Lut (Iran); Karakum (Turkmenistan) & Kyzylkum (Uzbekistan/Kazakhstan)."
        ],
        "mcqs": [
          {
            "q": "Which is the largest hot (non-polar) desert in the world, and which is the driest non-polar desert on Earth?",
            "a": "Arabian Desert and Gobi Desert",
            "b": "Sahara Desert (largest hot desert, North Africa) and Atacama Desert (driest non-polar desert, Chile)",
            "c": "Kalahari Desert and Namib Desert",
            "d": "Great Victoria Desert and Taklamakan Desert",
            "ans": "B",
            "exp": "The Sahara (~9.2M sq. km) is the largest hot desert, while the Atacama Desert in northern Chile is the driest non-polar desert.",
            "_id": "fia84_gk_5_q1"
          },
          {
            "q": "Across which two countries does the Gobi Desert (Asia's largest cold winter desert) extend?",
            "a": "Russia and Kazakhstan",
            "b": "Mongolia and China",
            "c": "China and India",
            "d": "Iran and Afghanistan",
            "ans": "B",
            "exp": "The Gobi Desert spans northern/northwestern China and southern Mongolia.",
            "_id": "fia84_gk_5_q2"
          },
          {
            "q": "Where is the Rub' al Khali ('The Empty Quarter'), the world's largest contiguous sand desert (erg), located?",
            "a": "North Africa",
            "b": "Southern Arabian Peninsula (Saudi Arabia, Oman, UAE, and Yemen)",
            "c": "Central Australia",
            "d": "Western Iran",
            "ans": "B",
            "exp": "The Rub' al Khali covers ~650,000 sq. km across the southern Arabian Peninsula.",
            "_id": "fia84_gk_5_q3"
          },
          {
            "q": "In which countries are the Taklamakan Desert, the Karakum Desert, and the Great Victoria Desert located?",
            "a": "Mongolia, Iran, and South Africa",
            "b": "Taklamakan in China (Xinjiang), Karakum in Turkmenistan, and Great Victoria in Australia",
            "c": "Kazakhstan, Uzbekistan, and Argentina",
            "d": "Russia, Iraq, and Chile",
            "ans": "B",
            "exp": "Taklamakan is in northwest China, Karakum covers ~70% of Turkmenistan, and Great Victoria is Australia's largest desert.",
            "_id": "fia84_gk_5_q4"
          }
        ]
      },
      {
        "id": "gk_6",
        "no": 6,
        "title": "Famous Rivers, Lakes & Seas",
        "summary": "Longest/largest rivers (Nile, Amazon, Yangtze), deepest/largest lakes (Caspian, Superior, Baikal), and notable seas.",
        "facts": [
          "World's Major Rivers: Longest River: Nile River (Africa, ~6,650 km; White Nile from Lake Victoria + Blue Nile from Lake Tana meet at Khartoum and empty into the Mediterranean Sea); Largest River by Water Volume/Discharge & Basin Area: Amazon River (South America, ~6,400 km, empties into Atlantic); Longest in Asia: Yangtze River (China, ~6,300 km, Three Gorges Dam); Longest in Europe: Volga River (Russia, ~3,530 km, empties into Caspian Sea); River crossing Most Countries (10): Danube River; River crossing the Equator twice: Congo (Zaire) River.",
          "World's Major Lakes: Largest Lake / Inland Body of Water by Area: Caspian Sea (~371,000 sq. km, salt water, bordered by 5 countries: Kazakhstan, Russia, Turkmenistan, Iran, Azerbaijan); Largest Freshwater Lake by Surface Area: Lake Superior (North America, ~82,100 sq. km); Deepest & Oldest Freshwater Lake (and largest by volume, holding ~22% of world's liquid surface fresh water): Lake Baikal (Siberia, Russia, depth 1,642 m); Highest Navigable Lake: Lake Titicaca (Peru/Bolivia, 3,812 m); Lowest Lake / Lowest Land Elevation: Dead Sea (Jordan/Israel/Palestine, ~430 m below sea level).",
          "Famous Seas: Largest Sea: Philippine Sea / South China Sea (Mediterranean is largest intercontinental enclosed sea); Sea with no coastlines (bounded by ocean currents): Sargasso Sea (North Atlantic); Saltiest major open sea: Red Sea."
        ],
        "mcqs": [
          {
            "q": "Which is the longest river in the world, and which is the largest river in the world by water discharge volume?",
            "a": "Amazon (longest) and Mississippi (largest volume)",
            "b": "Nile River (longest, ~6,650 km) and Amazon River (largest by water volume and drainage basin)",
            "c": "Yangtze and Congo",
            "d": "Nile and Yangtze",
            "ans": "B",
            "exp": "The Nile is the longest river (~6,650 km), while the Amazon carries by far the greatest volume of water (more than the next seven largest rivers combined).",
            "_id": "fia84_gk_6_q1"
          },
          {
            "q": "Which is the deepest and largest-volume freshwater lake on Earth, and which is the largest freshwater lake by surface area?",
            "a": "Lake Victoria and Lake Tanganyika",
            "b": "Lake Baikal in Russia (deepest & largest volume) and Lake Superior in North America (largest surface area)",
            "c": "Caspian Sea and Aral Sea",
            "d": "Lake Titicaca and Lake Michigan",
            "ans": "B",
            "exp": "Lake Baikal (1,642 m deep) holds ~22% of global surface freshwater by volume, while Lake Superior is the largest freshwater lake by surface area.",
            "_id": "fia84_gk_6_q2"
          },
          {
            "q": "Which African river is the only major river in the world that crosses the Equator twice, and which European river flows through the highest number of countries (10)?",
            "a": "Niger River and Rhine River",
            "b": "Congo (Zaire) River (crosses Equator twice) and Danube River (flows through 10 countries)",
            "c": "Zambezi River and Volga River",
            "d": "Nile River and Thames River",
            "ans": "B",
            "exp": "The Congo River crosses the Equator twice, and the Danube flows through or borders 10 European countries.",
            "_id": "fia84_gk_6_q3"
          },
          {
            "q": "Which is the only sea in the world that has no land boundaries (defined entirely by four Atlantic ocean currents)?",
            "a": "Bering Sea",
            "b": "Sargasso Sea",
            "c": "Tasman Sea",
            "d": "Celebes Sea",
            "ans": "B",
            "exp": "The Sargasso Sea in the North Atlantic Gyre is the only sea bounded entirely by ocean currents rather than land.",
            "_id": "fia84_gk_6_q4"
          }
        ]
      },
      {
        "id": "gk_7",
        "no": 7,
        "title": "Greenwich Mean Time (GMT), Locations, Latitude & Longitude",
        "summary": "Prime Meridian (0°), International Date Line (180°), time-zone math (15° = 1 hour), Equator, Tropics, and Pakistan Standard Time (UTC+5).",
        "facts": [
          "Latitude (Parallels, 0° to 90° N/S): Run East–West, measure distance North or South of the Equator (0°); 1° of latitude ≈ 111 km (69 miles); Total parallels = 181 (including Equator & poles). Key parallels: Equator (0°), Tropic of Cancer (23.5° N), Tropic of Capricorn (23.5° S), Arctic Circle (66.5° N), Antarctic Circle (66.5° S).",
          "Longitude (Meridians, 0° to 180° E/W): Run Pole-to-Pole (North–South), measure angular distance East or West of the Prime Meridian (0°, passing through the Royal Observatory at Greenwich, London, adopted in 1884). Total meridians = 360.",
          "Time Calculation Rule: Earth rotates 360° in 24 hours -> 15° of longitude = 1 hour (60 minutes), and 1° of longitude = 4 minutes! Moving East of Greenwich ADDS time (+); moving West SUBTRACTS time (-).",
          "Pakistan Standard Time (PKT) & International Date Line (IDL): Pakistan Standard Time (adopted 1951, pioneered by Prof. Mahmood Anwar) is GMT + 5 hours (based on the 75° East meridian passing near Shakargarh/Narowal, since 75° ÷ 15° = +5 hours). The International Date Line (180° meridian in the Pacific Ocean) causes a 1-day shift: crossing Westward advances the calendar by +1 day; crossing Eastward subtracts 1 day."
        ],
        "mcqs": [
          {
            "q": "Earth rotates 360° in 24 hours. How many degrees of longitude correspond to 1 hour of time difference, and how many minutes correspond to 1° of longitude?",
            "a": "10° = 1 hour; 1° = 6 minutes",
            "b": "15° = 1 hour; 1° = 4 minutes",
            "c": "20° = 1 hour; 1° = 3 minutes",
            "d": "12° = 1 hour; 1° = 5 minutes",
            "ans": "B",
            "exp": "360° ÷ 24 hours = 15° per hour, and 60 minutes ÷ 15° = 4 minutes per 1° of longitude.",
            "_id": "fia84_gk_7_q1"
          },
          {
            "q": "Pakistan Standard Time (PKT) is 5 hours ahead of Greenwich Mean Time (GMT + 5). Which standard meridian of East Longitude determines Pakistan Standard Time?",
            "a": "60° East",
            "b": "75° East (5 × 15° = 75° E)",
            "c": "90° East",
            "d": "68° East",
            "ans": "B",
            "exp": "Because 1 hour equals 15° of longitude, GMT + 5 corresponds to the 75° East meridian.",
            "_id": "fia84_gk_7_q2"
          },
          {
            "q": "If it is 12:00 Noon at Greenwich (0° Longitude), what is the local solar time at a city located at 45° East Longitude?",
            "a": "9:00 AM",
            "b": "3:00 PM (15:00)",
            "c": "2:00 PM",
            "d": "4:00 PM",
            "ans": "B",
            "exp": "45° East ÷ 15°/hour = +3 hours ahead of Greenwich, so 12:00 Noon + 3 hours = 3:00 PM.",
            "_id": "fia84_gk_7_q3"
          },
          {
            "q": "Which imaginary line at roughly 180° longitude in the Pacific Ocean marks the boundary where the calendar date changes by one full day?",
            "a": "Tropic of Cancer",
            "b": "International Date Line (IDL)",
            "c": "Prime Meridian",
            "d": "Arctic Circle",
            "ans": "B",
            "exp": "The International Date Line follows roughly the 180° meridian opposite the Prime Meridian.",
            "_id": "fia84_gk_7_q4"
          }
        ]
      },
      {
        "id": "gk_8",
        "no": 8,
        "title": "Human Anatomy & Physiology",
        "summary": "Skeletal, circulatory, nervous, excretory, endocrine, and sensory systems tested in FPSC Everyday Science/GK.",
        "facts": [
          "Bones & Muscles: Adult human skeleton has 206 bones (newborn baby ~300); Longest & strongest bone: Femur (thigh bone); Smallest bone: Stapes (stirrup in middle ear, ~3 mm); Strongest muscle (by weight/force): Masseter (jaw); Largest external organ: Skin; Largest internal solid organ & gland: Liver (~1.5 kg).",
          "Blood & Heart: Normal blood volume ~5 liters; normal pH ~7.35–7.45 (slightly alkaline); RBC (Erythrocytes) lifespan ~120 days (formed in red bone marrow, destroyed in spleen — 'graveyard of RBCs'); Universal Donor: O Negative (O−); Universal Recipient: AB Positive (AB+); Normal BP: 120/80 mmHg; Heart has 4 chambers (left ventricle has thickest wall).",
          "Brain, Kidneys & Glands: Largest part of brain: Cerebrum (memory/intelligence); Cerebellum controls balance & posture; Medulla Oblongata controls involuntary actions (breathing, heartbeat); Functional unit of Kidney: Nephron (~1 million per kidney); Master Endocrine Gland: Pituitary Gland; Both Exocrine & Endocrine (Heterocrine) gland: Pancreas (Beta cells in Islets of Langerhans secrete Insulin)."
        ],
        "mcqs": [
          {
            "q": "Which is the longest and strongest bone in the human body, and which is the smallest bone?",
            "a": "Tibia and Malleus",
            "b": "Femur (thigh bone — longest) and Stapes (middle ear — smallest)",
            "c": "Humerus and Incus",
            "d": "Fibula and Patella",
            "ans": "B",
            "exp": "The femur is the longest and strongest bone, while the stapes in the middle ear is the smallest bone in the human body.",
            "_id": "fia84_gk_8_q1"
          },
          {
            "q": "What is the average lifespan of human Red Blood Cells (RBCs), and which organ is known as the 'graveyard of RBCs'?",
            "a": "60 days; Liver",
            "b": "120 days; Spleen",
            "c": "90 days; Kidney",
            "d": "14 days; Pancreas",
            "ans": "B",
            "exp": "Human erythrocytes (RBCs) live approximately 120 days and are recycled in the spleen.",
            "_id": "fia84_gk_8_q2"
          },
          {
            "q": "Which part of the human brain maintains body balance, posture, and muscular coordination, and what is the basic functional filtration unit of the kidney?",
            "a": "Cerebrum; Neuron",
            "b": "Cerebellum (balance/posture) and Nephron (functional unit of kidney)",
            "c": "Hypothalamus; Alveoli",
            "d": "Medulla; Axon",
            "ans": "B",
            "exp": "The cerebellum regulates balance and coordination, while the nephron is the microscopic filtering unit of the kidney.",
            "_id": "fia84_gk_8_q3"
          },
          {
            "q": "Which blood group is the Universal Red-Cell Donor, and which is the Universal Recipient?",
            "a": "AB+ donor and O- recipient",
            "b": "O Negative (Universal Donor) and AB Positive (Universal Recipient)",
            "c": "A+ donor and B- recipient",
            "d": "O Positive donor and AB Negative recipient",
            "ans": "B",
            "exp": "O Negative (lacking A, B, and Rh antigens) is the universal red-cell donor, while AB Positive is the universal recipient.",
            "_id": "fia84_gk_8_q4"
          }
        ]
      },
      {
        "id": "gk_9",
        "no": 9,
        "title": "Scientific Discoveries & Inventions",
        "summary": "Landmark physics, chemistry, medical, and engineering inventions and their discoverers.",
        "facts": [
          "Physics & Engineering: Telephone: Alexander Graham Bell (1876); Light Bulb & Phonograph: Thomas Alva Edison; Alternating Current (AC) & Induction Motor: Nikola Tesla; Radio: Guglielmo Marconi; Television: John Logie Baird; Airplane: Wright Brothers (1903); Dynamite: Alfred Nobel (1867); Steam Engine: James Watt; Printing Press: Johannes Gutenberg (~1440); World Wide Web (WWW): Sir Tim Berners-Lee (1989 at CERN).",
          "Subatomic Particles & Radiation: Electron: J.J. Thomson (1897); Proton: Ernest Rutherford (1917/1919); Neutron: James Chadwick (1932); X-Rays: Wilhelm Conrad Röntgen (1895 — 1st Physics Nobel 1901); Radioactivity: Henri Becquerel (1896); Radium & Polonium: Marie & Pierre Curie; Theory of Relativity & Photoelectric Effect: Albert Einstein.",
          "Medical & Biological: Penicillin (1st antibiotic): Sir Alexander Fleming (1928); Smallpox Vaccine (1st vaccine): Edward Jenner (1796); Rabies Vaccine & Pasteurization: Louis Pasteur; Tuberculosis & Cholera Bacilli: Robert Koch; Insulin: Frederick Banting & Charles Best (1921); Blood Groups (ABO): Karl Landsteiner (1901); Circulation of Blood: William Harvey (pulmonary circulation earlier by Ibn al-Nafis); DNA Double Helix: James Watson & Francis Crick (with Rosalind Franklin, 1953)."
        ],
        "mcqs": [
          {
            "q": "Who discovered the subatomic particles Electron (1897), Proton (1917), and Neutron (1932) respectively?",
            "a": "Bohr, Einstein, and Fermi",
            "b": "J.J. Thomson (Electron), Ernest Rutherford (Proton), and James Chadwick (Neutron)",
            "c": "Chadwick, Thomson, and Rutherford",
            "d": "Dalton, Faraday, and Planck",
            "ans": "B",
            "exp": "J.J. Thomson discovered the electron, Ernest Rutherford identified the proton/atomic nucleus, and James Chadwick discovered the neutron.",
            "_id": "fia84_gk_9_q1"
          },
          {
            "q": "Who discovered Penicillin (the world's first antibiotic) in 1928, and who developed the world's first vaccine (against smallpox) in 1796?",
            "a": "Louis Pasteur and Robert Koch",
            "b": "Sir Alexander Fleming (Penicillin) and Edward Jenner (Smallpox vaccine)",
            "c": "Jonas Salk and Ronald Ross",
            "d": "Joseph Lister and Frederick Banting",
            "ans": "B",
            "exp": "Alexander Fleming discovered penicillin in 1928, and Edward Jenner pioneered the smallpox vaccine in 1796.",
            "_id": "fia84_gk_9_q2"
          },
          {
            "q": "Who discovered X-rays in 1895 (receiving the first Nobel Prize in Physics in 1901), and who invented the World Wide Web (WWW) in 1989?",
            "a": "Henri Becquerel and Vint Cerf",
            "b": "Wilhelm Conrad Röntgen (X-rays) and Sir Tim Berners-Lee (World Wide Web)",
            "c": "Max Planck and Bill Gates",
            "d": "Michael Faraday and Charles Babbage",
            "ans": "B",
            "exp": "Wilhelm Röntgen discovered X-rays in 1895, and Tim Berners-Lee invented the World Wide Web at CERN in 1989.",
            "_id": "fia84_gk_9_q3"
          },
          {
            "q": "Which scientist discovered the ABO human blood group system in 1901?",
            "a": "William Harvey",
            "b": "Karl Landsteiner",
            "c": "Gregor Mendel",
            "d": "Louis Pasteur",
            "ans": "B",
            "exp": "Austrian immunologist Karl Landsteiner discovered the ABO blood groups in 1901 (winning the 1930 Nobel Prize).",
            "_id": "fia84_gk_9_q4"
          }
        ]
      },
      {
        "id": "gk_10",
        "no": 10,
        "title": "International Organizations",
        "summary": "Founding years, headquarters, membership counts, and heads of the UN, specialized agencies, and regional blocs.",
        "facts": [
          "United Nations (UN): Founded October 24, 1945 (San Francisco Charter signed June 26, 1945); HQ: New York; 193 Member States (newest: South Sudan 2011) + 2 Observer States (Palestine, Holy See); 6 Official Languages (Arabic, Chinese, English, French, Russian, Spanish); 6 Principal Organs (UNGA, UNSC, ECOSOC, Trusteeship Council, Secretariat, ICJ in The Hague); 9th Secretary-General: António Guterres (Portugal). Pakistan joined UN on Sept 30, 1947 and serves as non-permanent UNSC member for 2025–2026 (8th term).",
          "UN Agencies & Bretton Woods: IMF & World Bank (founded July 1944 at Bretton Woods; HQ: Washington, D.C.); WTO (Jan 1, 1995, HQ: Geneva); WHO, ILO, WIPO, UNHCR, ITU, WMO (HQ: Geneva); UNESCO & OECD & FATF (HQ: Paris); FAO & WFP (HQ: Rome); IAEA, UNIDO, OPEC (HQ: Vienna); UNICEF & UNFPA (HQ: New York); IMO & Commonwealth & Amnesty International (HQ: London); ICJ, ICC, OPCW (HQ: The Hague).",
          "Major Blocs: NATO (April 4, 1949, HQ: Brussels, 32 members — Finland 31st in 2023, Sweden 32nd in March 2024); EU (27 members, HQ: Brussels; Eurozone expanded to 21 members with Bulgaria in Jan 2026); ASEAN (Aug 8, 1967, HQ: Jakarta, 10 members, 2026 Chair: Philippines); African Union (55 members, HQ: Addis Ababa); BRICS+ (expanded with Egypt, Ethiopia, Iran, UAE, Indonesia; 2026 Chair: India); G-24 (chaired by Pakistan in 2026)."
        ],
        "mcqs": [
          {
            "q": "Which is the only one of the six principal organs of the United Nations that is NOT headquartered in New York?",
            "a": "ECOSOC",
            "b": "International Court of Justice (ICJ — Peace Palace, The Hague, Netherlands)",
            "c": "Trusteeship Council",
            "d": "UN Secretariat",
            "ans": "B",
            "exp": "Five of the six principal UN organs are based in New York; only the International Court of Justice (ICJ) is located in The Hague, Netherlands.",
            "_id": "fia84_gk_10_q1"
          },
          {
            "q": "Where are the headquarters of the IAEA (International Atomic Energy Agency) and OPEC located?",
            "a": "Geneva, Switzerland",
            "b": "Vienna, Austria",
            "c": "Brussels, Belgium",
            "d": "Paris, France",
            "ans": "B",
            "exp": "Both the IAEA, UNIDO, and OPEC are headquartered in Vienna, Austria.",
            "_id": "fia84_gk_10_q2"
          },
          {
            "q": "After the accession of Finland (2023) and Sweden (March 2024), how many total member states does NATO have, and where is its headquarters?",
            "a": "30 members; London",
            "b": "32 member states; Brussels, Belgium",
            "c": "31 members; Paris",
            "d": "28 members; Berlin",
            "ans": "B",
            "exp": "Sweden became NATO's 32nd member on March 7, 2024; NATO headquarters is in Brussels, Belgium.",
            "_id": "fia84_gk_10_q3"
          },
          {
            "q": "Pakistan was elected by the UN General Assembly as a non-permanent member of the UN Security Council (UNSC) for which two-year term (its 8th overall term on the Council)?",
            "a": "2023–2024",
            "b": "2025–2026",
            "c": "2027–2028",
            "d": "2024–2025",
            "ans": "B",
            "exp": "Pakistan serves on the UN Security Council for the 2025–2026 term.",
            "_id": "fia84_gk_10_q4"
          }
        ]
      },
      {
        "id": "gk_11",
        "no": 11,
        "title": "International Treaties",
        "summary": "Landmark treaties in arms control, environment/climate, diplomacy, and human rights.",
        "facts": [
          "Nuclear & Arms Control Treaties: NPT (Nuclear Non-Proliferation Treaty, opened 1968, entered into force 1970 — Pakistan, India, Israel, South Sudan are non-signatories); CTBT (Comprehensive Nuclear-Test-Ban Treaty, 1996); Chemical Weapons Convention (CWC, 1993/1997, enforced by OPCW); New START Treaty (US–Russia strategic nuclear arms treaty signed 2010, expired February 5, 2026).",
          "Climate & Environment Treaties: Montreal Protocol (1987 — ozone-depleting substances/CFCs); UNFCCC (Rio Earth Summit 1992); Kyoto Protocol (adopted 1997, entered into force 2005); Paris Climate Agreement (COP21, Dec 12, 2015 — limit warming to well below 2 °C, preferably 1.5 °C); COP29 (Baku 2024), COP30 (Belém, Brazil 2025), COP31 (Nov 2026, co-hosted by Türkiye & Australia).",
          "Historical & Regional Treaties: Peace of Westphalia (1648 — modern sovereign nation-state system); Treaty of Versailles (June 28, 1919 — ended WWI); Geneva Conventions (1949 — international humanitarian law of war); Indus Waters Treaty (Sept 19, 1960); Maastricht Treaty (1992 — created European Union); Schengen Agreement (1985 — border-free European travel)."
        ],
        "mcqs": [
          {
            "q": "Which bilateral Strategic Nuclear Arms Reduction Treaty between the United States and Russia (signed in 2010 and extended in 2021) officially expired in February 2026?",
            "a": "INF Treaty",
            "b": "New START Treaty",
            "c": "ABM Treaty",
            "d": "SALT II",
            "ans": "B",
            "exp": "The New START treaty between the US and Russia expired on February 5, 2026.",
            "_id": "fia84_gk_11_q1"
          },
          {
            "q": "Which international environmental treaty signed in 1987 successfully phased out chlorofluorocarbons (CFCs) to protect the stratospheric ozone layer?",
            "a": "Kyoto Protocol",
            "b": "Montreal Protocol",
            "c": "Cartagena Protocol",
            "d": "Ramsar Convention",
            "ans": "B",
            "exp": "The 1987 Montreal Protocol regulates substances that deplete the ozone layer.",
            "_id": "fia84_gk_11_q2"
          },
          {
            "q": "The 1648 treaty that ended the Thirty Years' War in Europe and established the modern principle of state sovereignty is known as:",
            "a": "Treaty of Utrecht",
            "b": "Peace of Westphalia",
            "c": "Congress of Vienna",
            "d": "Treaty of Tordesillas",
            "ans": "B",
            "exp": "The Peace of Westphalia (1648) established the Westphalian system of sovereign nation-states.",
            "_id": "fia84_gk_11_q3"
          },
          {
            "q": "Which two countries co-hosted the UN Climate Change Conference (COP31) in November 2026?",
            "a": "Brazil and Colombia",
            "b": "Australia and Türkiye",
            "c": "UAE and Azerbaijan",
            "d": "France and Germany",
            "ans": "B",
            "exp": "COP31 (November 2026) was co-hosted by Türkiye (host city Antalya) and Australia.",
            "_id": "fia84_gk_11_q4"
          }
        ]
      },
      {
        "id": "gk_12",
        "no": 12,
        "title": "INTERPOL (International Criminal Police Organization)",
        "summary": "Core FIA syllabus topic: INTERPOL founding, Lyon HQ, 196 members, Pakistan's NCB (FIA), and the 8 Color-Coded Notices.",
        "facts": [
          "Founding & Headquarters: Founded on September 7, 1923 in Vienna, Austria as the International Criminal Police Commission (ICPC); adopted the name INTERPOL in 1956; Permanent General Secretariat since 1989: Lyon, France (Global Complex for Innovation is in Singapore); Total Member Countries: 196 (largest international police organization; Pakistan joined on Nov 10, 1952).",
          "Pakistan's National Central Bureau (NCB — INTERPOL Islamabad): Under the FIA Act 1974, the Federal Investigation Agency (FIA) Headquarters in Islamabad serves as Pakistan's official National Central Bureau (NCB) connecting Pakistani law enforcement to INTERPOL's I-24/7 secure global police communications system. Official Languages (4): Arabic, English, French, and Spanish.",
          "INTERPOL's 8 Color-Coded Notices (Critical for FIA AD/Inspector): 1. Red Notice: Seek the location and provisional arrest of a wanted person with a view to extradition; 2. Blue Notice: Collect additional information about a person's identity, location, or activities in relation to a criminal investigation; 3. Green Notice: Provide warnings and criminal intelligence about persons who have committed criminal offences and are likely to repeat them in other countries; 4. Yellow Notice: Help locate missing persons (especially minors) or identify persons unable to identify themselves; 5. Black Notice: Seek information on unidentified dead bodies; 6. Orange Notice: Warn of an event, a person, an object, or a process representing a serious and imminent threat to public safety; 7. Purple Notice: Seek or provide information on modus operandi, objects, devices, and concealment methods used by criminals; 8. INTERPOL–UN Security Council Special Notice: Issued for entities and individuals subject to UNSC sanctions (e.g., Al-Qaida, ISIL/Da'esh, Taliban)."
        ],
        "mcqs": [
          {
            "q": "When and where was INTERPOL originally founded (as ICPC), and where is its permanent General Secretariat located today?",
            "a": "1945 in New York; HQ in Geneva",
            "b": "September 7, 1923 in Vienna, Austria; General Secretariat in Lyon, France",
            "c": "1956 in Paris; HQ in Brussels",
            "d": "1919 in London; HQ in The Hague",
            "ans": "B",
            "exp": "INTERPOL was founded on September 7, 1923 in Vienna, and its General Secretariat is located in Lyon, France.",
            "_id": "fia84_gk_12_q1"
          },
          {
            "q": "In Pakistan, which agency functions as the official National Central Bureau (NCB — INTERPOL Islamabad) interfacing with INTERPOL's I-24/7 global network?",
            "a": "Intelligence Bureau (IB)",
            "b": "Federal Investigation Agency (FIA)",
            "c": "National Accountability Bureau (NAB)",
            "d": "Anti-Narcotics Force (ANF)",
            "ans": "B",
            "exp": "The Director-General FIA heads NCB-INTERPOL Islamabad at FIA Headquarters.",
            "_id": "fia84_gk_12_q2"
          },
          {
            "q": "Which INTERPOL color-coded notice requests the location and provisional arrest of a wanted fugitive with a view to extradition, and which notice is issued to locate missing persons?",
            "a": "Blue Notice and Black Notice",
            "b": "Red Notice (wanted for arrest/extradition) and Yellow Notice (missing persons)",
            "c": "Orange Notice and Green Notice",
            "d": "Purple Notice and Blue Notice",
            "ans": "B",
            "exp": "A Red Notice seeks the location/arrest of a wanted fugitive for extradition, while a Yellow Notice helps locate missing persons.",
            "_id": "fia84_gk_12_q3"
          },
          {
            "q": "Which INTERPOL notice is issued to seek information on unidentified dead bodies, and which notice shares criminals' modus operandi (methods and concealment devices)?",
            "a": "Yellow Notice and Orange Notice",
            "b": "Black Notice (unidentified bodies) and Purple Notice (modus operandi)",
            "c": "Green Notice and Blue Notice",
            "d": "Red Notice and Special Notice",
            "ans": "B",
            "exp": "A Black Notice seeks identification of unidentified bodies, and a Purple Notice details criminal modus operandi.",
            "_id": "fia84_gk_12_q4"
          }
        ]
      },
      {
        "id": "gk_13",
        "no": 13,
        "title": "Heads of States & Governments",
        "summary": "Official titles, residences, parliaments, and current (2025–2026) leaders of major global powers.",
        "facts": [
          "Current Global Leaders (2025–2026): USA: President Donald J. Trump (47th President, inaugurated Jan 20, 2025); UK: King Charles III & PM Sir Keir Starmer (Labour); China: President Xi Jinping & Premier Li Qiang; Russia: President Vladimir Putin & PM Mikhail Mishustin; France: President Emmanuel Macron; Germany: Federal President Frank-Walter Steinmeier & Chancellor Friedrich Merz; Türkiye: President Recep Tayyip Erdoğan; Saudi Arabia: King Salman bin Abdulaziz & Crown Prince/PM Mohammed bin Salman (MBS); Iran: President Masoud Pezeshkian; India: President Droupadi Murmu & PM Narendra Modi; Bangladesh: Interim Chief Adviser Dr. Muhammad Yunus / post-transition leadership; Japan: Emperor Naruhito.",
          "Famous Parliaments: USA: Congress (Senate + House of Representatives); UK: Parliament (House of Lords + House of Commons); Russia: Federal Assembly (Federation Council + State Duma); Japan: The National Diet; Iran: Majles; Afghanistan: Shura; Israel: Knesset; Germany: Bundestag & Bundesrat; Spain: Cortes Generales; Norway: Storting; Malaysia: Dewan Rakyat / Dewan Negara; Pakistan: Majlis-e-Shoora (Senate + National Assembly).",
          "Official Residences: White House (US President), 10 Downing Street (UK PM), Élysée Palace (French President), Kremlin (Russian President), Blue House / Yongsan (South Korea), Aiwan-e-Sadr (President of Pakistan)."
        ],
        "mcqs": [
          {
            "q": "What are the official names of the parliaments of Japan, Russia (Lower House), Israel, and Germany (Lower House)?",
            "a": "Knesset, Diet, Duma, and Cortes",
            "b": "Diet (Japan), State Duma (Russia), Knesset (Israel), and Bundestag (Germany)",
            "c": "Storting, Majles, Folketing, and Sejm",
            "d": "Congress, Senate, Bundestag, and Diet",
            "ans": "B",
            "exp": "Japan's parliament is the National Diet, Russia's lower house is the State Duma, Israel's is the Knesset, and Germany's federal parliament is the Bundestag.",
            "_id": "fia84_gk_13_q1"
          },
          {
            "q": "What is the official residence and office of the President of the French Republic in Paris, and what is the official residence of the British Prime Minister?",
            "a": "Buckingham Palace and Versailles",
            "b": "Élysée Palace (French President) and 10 Downing Street (UK Prime Minister)",
            "c": "Quirinal Palace and Whitehall",
            "d": "Bellevue Palace and Westminster",
            "ans": "B",
            "exp": "The French President resides at the Élysée Palace, and the British Prime Minister's office/residence is at 10 Downing Street.",
            "_id": "fia84_gk_13_q2"
          },
          {
            "q": "Who was sworn in as the 47th President of the United States on January 20, 2025 (becoming only the second US President after Grover Cleveland to serve non-consecutive terms)?",
            "a": "Joe Biden",
            "b": "Donald J. Trump",
            "c": "JD Vance",
            "d": "Barack Obama",
            "ans": "B",
            "exp": "Donald J. Trump was inaugurated as the 47th US President in January 2025 (having previously served as the 45th President).",
            "_id": "fia84_gk_13_q3"
          },
          {
            "q": "What is the official constitutional name of the Parliament of Pakistan under Article 50 of the 1973 Constitution?",
            "a": "National Council",
            "b": "Majlis-e-Shoora (Parliament)",
            "c": "Federal Assembly",
            "d": "Diwan-e-Aam",
            "ans": "B",
            "exp": "Under Article 50, the Parliament of Pakistan is titled Majlis-e-Shoora (Parliament), consisting of the President, the National Assembly, and the Senate.",
            "_id": "fia84_gk_13_q4"
          }
        ]
      },
      {
        "id": "gk_14",
        "no": 14,
        "title": "World Wars and International Conflicts",
        "summary": "World War I (1914–1918), World War II (1939–1945), Cold War, Russia–Ukraine War, and Middle East conflicts.",
        "facts": [
          "World War I (July 28, 1914 – Nov 11, 1918): Triggered by the June 28, 1914 assassination of Austro-Hungarian Archduke Franz Ferdinand in Sarajevo; Allied Powers (Britain, France, Russia, Italy 1915, USA April 1917) vs. Central Powers (Germany, Austria-Hungary, Ottoman Empire, Bulgaria); ended with the Armistice of Nov 11, 1918 and Treaty of Versailles (June 28, 1919), which established the League of Nations (1920).",
          "World War II (Sept 1, 1939 – Sept 2, 1945): Began with Germany's invasion of Poland on Sept 1, 1939; Axis Powers (Germany, Italy, Japan) vs. Allies (UK, USSR, USA, France, China); Pearl Harbor attack (Dec 7, 1941); Battle of Stalingrad (1942–43 turning point); D-Day Normandy landing (Operation Overlord, June 6, 1944); Atomic bombings of Hiroshima (Aug 6, 1945, 'Little Boy') and Nagasaki (Aug 9, 1945, 'Fat Man'); formal Japanese surrender aboard USS Missouri on Sept 2, 1945.",
          "Cold War & Modern Conflicts: Korean War (1950–53, 38th Parallel DMZ); Cuban Missile Crisis (Oct 1962); Vietnam War (ended 1975); Soviet-Afghan War (1979–89, Geneva Accords April 14, 1988); Fall of Berlin Wall (Nov 9, 1989) & Dissolution of USSR (Dec 26, 1991); Russia–Ukraine War (Crimea 2014; full-scale invasion Feb 24, 2022)."
        ],
        "mcqs": [
          {
            "q": "What immediate event on June 28, 1914 triggered World War I, and on what date did the Armistice end the fighting?",
            "a": "Invasion of Belgium; June 28, 1919",
            "b": "Assassination of Archduke Franz Ferdinand of Austria in Sarajevo (June 28, 1914); Armistice on November 11, 1918",
            "c": "Sinking of the Lusitania; May 8, 1918",
            "d": "Russian Revolution; October 24, 1918",
            "ans": "B",
            "exp": "The assassination of Archduke Franz Ferdinand in Sarajevo sparked WWI, and fighting ended with the Armistice of November 11, 1918.",
            "_id": "fia84_gk_14_q1"
          },
          {
            "q": "What were the code names and dates of the two atomic bombs dropped on Hiroshima and Nagasaki in August 1945?",
            "a": "'Fat Man' on Aug 6 and 'Little Boy' on Aug 9",
            "b": "'Little Boy' on Hiroshima (August 6, 1945) and 'Fat Man' on Nagasaki (August 9, 1945)",
            "c": "'Trinity' on Aug 6 and 'Enola Gay' on Aug 9",
            "d": "'Manhattan' on Aug 5 and 'Overlord' on Aug 10",
            "ans": "B",
            "exp": "'Little Boy' (uranium-235) was dropped on Hiroshima on August 6, 1945, and 'Fat Man' (plutonium-239) on Nagasaki on August 9, 1945.",
            "_id": "fia84_gk_14_q2"
          },
          {
            "q": "Which parallel of latitude divides North Korea and South Korea, and which parallel divides the United States and Canada?",
            "a": "17th Parallel and 45th Parallel",
            "b": "38th Parallel (North & South Korea) and 49th Parallel (USA & Canada)",
            "c": "24th Parallel and 38th Parallel",
            "d": "49th Parallel and 17th Parallel",
            "ans": "B",
            "exp": "The 38th Parallel North divides the Korean Peninsula, and the 49th Parallel North forms the main US–Canada border.",
            "_id": "fia84_gk_14_q3"
          },
          {
            "q": "In which year did the Berlin Wall fall, and on what date was the Soviet Union (USSR) formally dissolved?",
            "a": "1985 and 1989",
            "b": "November 9, 1989 (Fall of Berlin Wall) and December 26, 1991 (Dissolution of USSR)",
            "c": "1990 and 1993",
            "d": "1988 and 1991",
            "ans": "B",
            "exp": "The Berlin Wall fell on November 9, 1989, and the USSR formally dissolved on December 26, 1991.",
            "_id": "fia84_gk_14_q4"
          }
        ]
      },
      {
        "id": "gk_15",
        "no": 15,
        "title": "International Sports Events",
        "summary": "Summer/Winter Olympics, FIFA World Cup 2026/2030/2034, ICC Cricket tournaments, Commonwealth & Asian Games.",
        "facts": [
          "Olympic Games (IOC founded June 23, 1894 by Baron Pierre de Coubertin; HQ: Lausanne, Switzerland; 1st Modern Olympics: 1896 Athens): 2024 Summer Olympics: Paris; 2026 Winter Olympics: Milan–Cortina d'Ampezzo (Italy); 2028 Summer Olympics: Los Angeles (USA); 2032 Summer Olympics: Brisbane (Australia).",
          "FIFA Men's World Cup (FIFA founded 1904; HQ: Zurich; 1st World Cup: 1930 Uruguay; Most titles: Brazil 5; 2022 Winner: Argentina in Qatar): 2026 FIFA World Cup (first with 48 teams): Co-hosted by USA, Canada, and Mexico; 2030 FIFA World Cup: Morocco, Portugal, and Spain (with centenary matches in Uruguay, Argentina, Paraguay); 2034 FIFA World Cup: Saudi Arabia.",
          "Commonwealth Games, Asian Games & Cricket: 2026 Commonwealth Games: Glasgow, Scotland (UK, July–Aug 2026); 2026 Asian Games: Aichi–Nagoya, Japan; 2026 ICC Men's T20 World Cup: India & Sri Lanka; 2026 Formula 1 World Champion: Kimi Antonelli (youngest F1 world champion in history at age 20 in Nov 2026)."
        ],
        "mcqs": [
          {
            "q": "Which three countries are jointly hosting the 2026 FIFA World Cup (the first edition expanded to 48 teams), and which country will host the 2034 FIFA World Cup?",
            "a": "Spain, Portugal, Morocco (2026) and Qatar (2034)",
            "b": "United States, Canada, and Mexico (2026) and Saudi Arabia (2034)",
            "c": "Brazil, Argentina, Uruguay (2026) and Australia (2034)",
            "d": "Germany, France, Italy (2026) and China (2034)",
            "ans": "B",
            "exp": "USA, Canada, and Mexico co-host the 48-team 2026 FIFA World Cup, while Saudi Arabia hosts the 2034 edition.",
            "_id": "fia84_gk_15_q1"
          },
          {
            "q": "Where were the first modern Olympic Games held in 1896, where is the International Olympic Committee (IOC) headquartered, and which city will host the 2028 Summer Olympics?",
            "a": "Paris 1896; Geneva; Brisbane 2028",
            "b": "Athens (1896); Lausanne, Switzerland (IOC HQ); and Los Angeles (2028 Summer Olympics)",
            "c": "London 1896; Zurich; Tokyo 2028",
            "d": "Rome 1896; Brussels; Madrid 2028",
            "ans": "B",
            "exp": "The first modern Olympics took place in Athens in 1896; the IOC is based in Lausanne, Switzerland; and Los Angeles hosts the 2028 Summer Games.",
            "_id": "fia84_gk_15_q2"
          },
          {
            "q": "Which city hosted the 2026 Commonwealth Games in July–August 2026, and which Italian cities hosted the 2026 Winter Olympics?",
            "a": "Melbourne and Rome",
            "b": "Glasgow, Scotland (UK — 2026 Commonwealth Games) and Milan–Cortina d'Ampezzo (2026 Winter Olympics)",
            "c": "Birmingham and Turin",
            "d": "Toronto and Venice",
            "ans": "B",
            "exp": "Glasgow (Scotland) hosted the 2026 Commonwealth Games, and Milan–Cortina d'Ampezzo hosted the 2026 Winter Olympics.",
            "_id": "fia84_gk_15_q3"
          },
          {
            "q": "In November 2026, who became the youngest Formula One World Drivers' Champion in history at age 20?",
            "a": "Max Verstappen",
            "b": "Oscar Piastri",
            "c": "Kimi Antonelli",
            "d": "Lando Norris",
            "ans": "C",
            "exp": "Italian driver Andrea Kimi Antonelli won the 2026 Formula One World Drivers' Championship in November 2026 at age 20.",
            "_id": "fia84_gk_15_q4"
          }
        ]
      },
      {
        "id": "gk_16",
        "no": 16,
        "title": "Famous International Living Personalities",
        "summary": "Global heads of international bodies, tech pioneers, human rights figures, and statespersons (2025–2026).",
        "facts": [
          "International Organization Heads (2026): António Guterres (UN Secretary-General, Portugal); Kristalina Georgieva (Managing Director IMF, Bulgaria); Ajay Banga (President World Bank); Dr. Tedros Adhanom Ghebreyesus (Director-General WHO, Ethiopia); Ngozi Okonjo-Iweala (Director-General WTO, Nigeria — 1st woman & 1st African); Mark Rutte (Secretary-General NATO, Netherlands, succeeded Jens Stoltenberg in Oct 2024); Ursula von der Leyen (President European Commission); Karin Kneissl / Karim Khan (ICC); Rafael Grossi (Director-General IAEA).",
          "Science, Tech & AI Pioneers: Jensen Huang (Co-founder & CEO of Nvidia — marketed GeForce 256 in 1999 as the world's first GPU); Sam Altman (CEO OpenAI); Sir Demis Hassabis (CEO Google DeepMind, 2024 Chemistry Nobel Laureate for AlphaFold); Elon Musk (SpaceX, Tesla, xAI); Tim Berners-Lee (Inventor of WWW).",
          "Human Rights & Peace Figures: Navi Pillay (South African jurist & former UN High Commissioner for Human Rights — 2026 Nobel Peace Prize laureate); Malala Yousafzai (UN Messenger of Peace, 2014 Nobel Peace Prize)."
        ],
        "mcqs": [
          {
            "q": "Who assumed office as Secretary-General of NATO in October 2024 (succeeding Jens Stoltenberg), and who is the first female and first African Director-General of the World Trade Organization (WTO)?",
            "a": "Emmanuel Macron and Kristalina Georgieva",
            "b": "Mark Rutte (NATO Secretary-General) and Dr. Ngozi Okonjo-Iweala (WTO Director-General)",
            "c": "Olaf Scholz and Amina Mohammed",
            "d": "Alexander Stubb and Ajay Banga",
            "ans": "B",
            "exp": "Former Dutch PM Mark Rutte became NATO Secretary-General in October 2024, and Nigeria's Dr. Ngozi Okonjo-Iweala leads the WTO.",
            "_id": "fia84_gk_16_q1"
          },
          {
            "q": "Who is the co-founder and CEO of Nvidia (which released the GeForce 256 in 1999 as the world's first GPU and became the world's leading AI chipmaker)?",
            "a": "Lisa Su",
            "b": "Jensen Huang",
            "c": "Pat Gelsinger",
            "d": "Satya Nadella",
            "ans": "B",
            "exp": "Jensen Huang co-founded Nvidia in 1993 and serves as its President and CEO.",
            "_id": "fia84_gk_16_q2"
          },
          {
            "q": "Who is the current Managing Director of the International Monetary Fund (IMF) and who is the President of the World Bank Group?",
            "a": "Christine Lagarde and David Malpass",
            "b": "Kristalina Georgieva (IMF Managing Director) and Ajay Banga (World Bank President)",
            "c": "Janet Yellen and Gita Gopinath",
            "d": "Mario Draghi and Raghuram Rajan",
            "ans": "B",
            "exp": "Kristalina Georgieva leads the IMF and Ajay Banga serves as President of the World Bank.",
            "_id": "fia84_gk_16_q3"
          },
          {
            "q": "Which South African jurist and former UN High Commissioner for Human Rights was awarded the 2026 Nobel Peace Prize?",
            "a": "Naledi Pandor",
            "b": "Navi Pillay (Navanethem Pillay)",
            "c": "Volker Türk",
            "d": "Francesca Albanese",
            "ans": "B",
            "exp": "Navi Pillay was awarded the 2026 Nobel Peace Prize for her decades of leadership in international law and human rights.",
            "_id": "fia84_gk_16_q4"
          }
        ]
      },
      {
        "id": "gk_17",
        "no": 17,
        "title": "Nobel Prize Winners (Noble Winners)",
        "summary": "History of the Nobel Prizes (1901–2026), categories, awarding institutions, double laureates, and 2024–2026 winners.",
        "facts": [
          "Founding & Categories: Established by the 1895 will of Swedish chemist Alfred Nobel (inventor of dynamite) and first awarded on December 10, 1901 across 5 original categories (Physics, Chemistry, Physiology or Medicine, Literature, Peace); 6th category (Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel) was added in 1968 (first awarded 1969). All prizes are presented in Stockholm, Sweden EXCEPT the Nobel Peace Prize, which is awarded in Oslo, Norway!",
          "Famous Firsts & Multiple Laureates: 1st Woman to win a Nobel Prize & ONLY person to win in two different scientific fields: Marie Curie (Physics 1903, Chemistry 1911); Other 2-time winners: Linus Pauling (Chemistry 1954, Peace 1962), John Bardeen (Physics 1956 & 1972), Frederick Sanger (Chemistry 1958 & 1980), Barry Sharpless (Chemistry 2001 & 2022); ICRC won Peace Prize 3 times (1917, 1944, 1963); Youngest Laureate: Malala Yousafzai (age 17, Peace 2014); Pakistani Laureates: Dr. Abdus Salam (Physics 1979) & Malala Yousafzai (Peace 2014); 1st Asian Literature Laureate: Rabindranath Tagore (1913, Gitanjali).",
          "Recent Laureates (2024–2026): 2024 Physics: John Hopfield & Geoffrey Hinton (Artificial Neural Networks); 2024 Chemistry: David Baker, Demis Hassabis & John Jumper (Protein Design & AlphaFold); 2026 Peace Prize: Navi Pillay; 2026 Chemistry Prize: Henri B. Kagan & Kenso Soai."
        ],
        "mcqs": [
          {
            "q": "In how many total categories are Nobel Prizes currently awarded, and which is the ONLY Nobel Prize presented in Oslo, Norway rather than Stockholm, Sweden?",
            "a": "5 categories; Literature",
            "b": "6 categories (5 original 1901 + Economics 1968/69); the Nobel Peace Prize is awarded in Oslo, Norway",
            "c": "7 categories; Mathematics in Oslo",
            "d": "6 categories; Medicine in Oslo",
            "ans": "B",
            "exp": "There are 6 Nobel categories (Mathematics is not one of them), and the Nobel Peace Prize is awarded in Oslo, Norway.",
            "_id": "fia84_gk_17_q1"
          },
          {
            "q": "Who was the first woman to win a Nobel Prize and remains the only person in history to win Nobel Prizes in two different sciences (Physics 1903 and Chemistry 1911)?",
            "a": "Dorothy Hodgkin",
            "b": "Marie Skłodowska Curie",
            "c": "Irène Joliot-Curie",
            "d": "Rosalind Franklin",
            "ans": "B",
            "exp": "Marie Curie won the 1903 Nobel Prize in Physics and the 1911 Nobel Prize in Chemistry.",
            "_id": "fia84_gk_17_q2"
          },
          {
            "q": "Who won the 2026 Nobel Peace Prize and the 2026 Nobel Prize in Chemistry respectively?",
            "a": "António Guterres and Omar Yaghi",
            "b": "Navi Pillay (2026 Peace) and Henri B. Kagan & Kenso Soai (2026 Chemistry)",
            "c": "Volker Türk and Carolyn Bertozzi",
            "d": "Narges Mohammadi and Moungi Bawendi",
            "ans": "B",
            "exp": "Navi Pillay received the 2026 Nobel Peace Prize, while Henri B. Kagan and Kenso Soai won the 2026 Nobel Prize in Chemistry.",
            "_id": "fia84_gk_17_q3"
          },
          {
            "q": "Who are the two Nobel Laureates from Pakistan and in which years and categories did they win?",
            "a": "Dr. A.Q. Khan (1998) and Abdul Sattar Edhi (2011)",
            "b": "Dr. Abdus Salam (Physics, 1979) and Malala Yousafzai (Peace, 2014)",
            "c": "Dr. Salimuzzaman Siddiqui (Chemistry, 1965) and Dr. Abdus Salam (1979)",
            "d": "Faiz Ahmad Faiz (Literature, 1981) and Malala Yousafzai (2014)",
            "ans": "B",
            "exp": "Dr. Abdus Salam won the 1979 Nobel Prize in Physics and Malala Yousafzai won the 2014 Nobel Peace Prize.",
            "_id": "fia84_gk_17_q4"
          }
        ]
      },
      {
        "id": "gk_18",
        "no": 18,
        "title": "Abbreviations (National, Legal, Financial & International)",
        "summary": "High-frequency acronyms tested in FIA AD, Inspector, FPSC, and CSS MPT papers.",
        "facts": [
          "FIA, Law & Security Acronyms: FIA = Federal Investigation Agency; PECA = Prevention of Electronic Crimes Act (2016); AMLA = Anti-Money Laundering Act (2010); FATF = Financial Action Task Force; NACTA = National Counter Terrorism Authority; NADRA = National Database and Registration Authority; INTERPOL = International Criminal Police Organization; CrPC = Code of Criminal Procedure (1898); PPC = Pakistan Penal Code (1860); QSO = Qanun-e-Shahadat Order (1984).",
          "Economic & Diplomatic Acronyms: CPEC = China-Pakistan Economic Corridor; BRI = Belt and Road Initiative; SIFC = Special Investment Facilitation Council; NFC = National Finance Commission; SWIFT = Society for Worldwide Interbank Financial Telecommunication; SDR = Special Drawing Rights (IMF); OPEC = Organization of the Petroleum Exporting Countries; ASEAN = Association of Southeast Asian Nations; SAARC = South Asian Association for Regional Cooperation.",
          "Science & Tech Acronyms: LASER = Light Amplification by Stimulated Emission of Radiation; RADAR = Radio Detection and Ranging; SONAR = Sound Navigation and Ranging; GPS = Global Positioning System; SUPARCO = Space and Upper Atmosphere Research Commission; DNA = Deoxyribonucleic Acid; ELISA = Enzyme-Linked Immunosorbent Assay."
        ],
        "mcqs": [
          {
            "q": "What do the acronyms 'PECA' (2016) and 'FATF' stand for in law enforcement and financial regulation?",
            "a": "Pakistan Electronic Code Act; Federal Anti-Terrorism Force",
            "b": "Prevention of Electronic Crimes Act; Financial Action Task Force",
            "c": "Public Electronic Communications Authority; Financial Audit Task Force",
            "d": "Pakistani Cyber Crime Act; Foreign Assets Tracking Forum",
            "ans": "B",
            "exp": "PECA stands for Prevention of Electronic Crimes Act (2016), and FATF stands for Financial Action Task Force.",
            "_id": "fia84_gk_18_q1"
          },
          {
            "q": "What does the global banking messaging acronym 'SWIFT' stand for?",
            "a": "System for World International Funds Transfer",
            "b": "Society for Worldwide Interbank Financial Telecommunication",
            "c": "Standard Worldwide Integrated Finance Terminal",
            "d": "Secure Wire International Financial Transaction",
            "ans": "B",
            "exp": "SWIFT stands for Society for Worldwide Interbank Financial Telecommunication (headquartered in Belgium).",
            "_id": "fia84_gk_18_q2"
          },
          {
            "q": "In physics and defense technology, what do 'LASER' and 'RADAR' stand for?",
            "a": "Light Absorption by Solar Emission; Radio Direction and Ranging",
            "b": "Light Amplification by Stimulated Emission of Radiation; Radio Detection and Ranging",
            "c": "Long Aperture Stimulated Emission Ray; Rapid Detection and Ranging",
            "d": "Linear Amplification of Sound and Electromagnetic Radiation; Radar Detection Array",
            "ans": "B",
            "exp": "LASER = Light Amplification by Stimulated Emission of Radiation; RADAR = Radio Detection and Ranging.",
            "_id": "fia84_gk_18_q3"
          },
          {
            "q": "What does 'SIFC' (established in Pakistan to fast-track foreign investment across key sectors) stand for?",
            "a": "State Industrial Finance Corporation",
            "b": "Special Investment Facilitation Council",
            "c": "Strategic Infrastructure Funding Committee",
            "d": "Sindh Investment and Finance Commission",
            "ans": "B",
            "exp": "SIFC stands for Special Investment Facilitation Council.",
            "_id": "fia84_gk_18_q4"
          }
        ]
      },
      {
        "id": "gk_19",
        "no": 19,
        "title": "Vaccines, Medicines & Vitamin Deficiencies",
        "summary": "Key vaccines (BCG, Polio, MMR), diseases by pathogen (virus vs. bacteria), and vitamin deficiencies.",
        "facts": [
          "Landmark Vaccines: Smallpox: Edward Jenner (1796 — 1st disease globally eradicated by WHO in 1980); Rabies & Anthrax: Louis Pasteur (1885); Polio (IPV Injectable / killed virus): Jonas Salk (1955); Polio (OPV Oral drops / live attenuated): Albert Sabin (1961); BCG (Bacillus Calmette–Guérin): Vaccine against Tuberculosis (TB); DPT: Diphtheria, Pertussis (Whooping Cough), and Tetanus; MMR: Measles, Mumps, and Rubella.",
          "Pathogen Classification: Viral Diseases: Polio, Rabies, Measles, Dengue (Aedes aegypti mosquito), Influenza, Hepatitis (A, B, C), HIV/AIDS, COVID-19, Smallpox; Bacterial Diseases: Tuberculosis (Mycobacterium tuberculosis), Cholera (Vibrio cholerae), Typhoid (Salmonella typhi), Tetanus, Diphtheria, Plague; Protozoan Disease: Malaria (Plasmodium, transmitted by Female Anopheles mosquito, treated with Quinine/Artemisinin).",
          "Vitamins & Deficiencies: Fat-Soluble Vitamins: A, D, E, K; Water-Soluble Vitamins: B-Complex & Vitamin C. Deficiencies: Vitamin A (Retinol) -> Night Blindness (Nyctalopia); Vitamin B1 (Thiamine) -> Beriberi; Vitamin B3 (Niacin) -> Pellagra; Vitamin B12 (Cyanocobalamin, contains Cobalt) -> Pernicious Anemia; Vitamin C (Ascorbic Acid) -> Scurvy (bleeding gums); Vitamin D (Calciferol, Sunlight vitamin) -> Rickets / Osteomalacia; Vitamin E (Tocopherol) -> Sterility/Fragile RBCs; Vitamin K -> Failure of Blood Clotting."
        ],
        "mcqs": [
          {
            "q": "The 'BCG' (Bacillus Calmette–Guérin) vaccine is administered to newborns to provide immunity against which bacterial disease?",
            "a": "Polio",
            "b": "Tuberculosis (TB)",
            "c": "Diphtheria",
            "d": "Measles",
            "ans": "B",
            "exp": "BCG vaccine protects against Tuberculosis (TB), caused by Mycobacterium tuberculosis.",
            "_id": "fia84_gk_19_q1"
          },
          {
            "q": "Who developed the first injectable Inactivated Polio Vaccine (IPV) in 1955, and who developed the Oral Polio Vaccine (OPV) drops in 1961?",
            "a": "Edward Jenner and Louis Pasteur",
            "b": "Dr. Jonas Salk (Injectable IPV) and Dr. Albert Sabin (Oral OPV)",
            "c": "Alexander Fleming and Robert Koch",
            "d": "Ronald Ross and Walter Reed",
            "ans": "B",
            "exp": "Jonas Salk developed the injectable killed-virus polio vaccine (IPV), and Albert Sabin developed the oral attenuated polio vaccine (OPV).",
            "_id": "fia84_gk_19_q2"
          },
          {
            "q": "Match the vitamin deficiency diseases correctly: Vitamin A, Vitamin B1, Vitamin C, Vitamin D, and Vitamin K:",
            "a": "Vit A: Scurvy; Vit B1: Rickets; Vit C: Beriberi; Vit D: Night blindness",
            "b": "Vit A: Night Blindness; Vit B1: Beriberi; Vit C: Scurvy; Vit D: Rickets; Vit K: Impaired Blood Clotting",
            "c": "Vit A: Pellagra; Vit B1: Anemia; Vit C: Goiter; Vit D: Scurvy",
            "d": "Vit A: Rickets; Vit B1: Scurvy; Vit C: Night Blindness; Vit D: Beriberi",
            "ans": "B",
            "exp": "Vitamin A deficiency causes Night Blindness, B1 causes Beriberi, C causes Scurvy, D causes Rickets, and K causes defective blood coagulation.",
            "_id": "fia84_gk_19_q3"
          },
          {
            "q": "Which species of mosquito transmits the Malaria parasite (Plasmodium), and which species transmits the Dengue virus?",
            "a": "Culex for both",
            "b": "Female Anopheles mosquito (Malaria) and Aedes aegypti mosquito (Dengue)",
            "c": "Aedes aegypti (Malaria) and Anopheles (Dengue)",
            "d": "Tsetse fly and Sandfly",
            "ans": "B",
            "exp": "Female Anopheles mosquitoes transmit Malaria, whereas Aedes aegypti mosquitoes transmit Dengue fever, Zika, and Yellow fever.",
            "_id": "fia84_gk_19_q4"
          }
        ]
      },
      {
        "id": "gk_20",
        "no": 20,
        "title": "Internet Related Information",
        "summary": "ARPANET, TCP/IP, HTTP/HTTPS, DNS, IPv4 vs. IPv6, Cloud, and Web milestones.",
        "facts": [
          "Origins: ARPANET (1969, US Dept. of Defense) was the precursor to the Internet; Vint Cerf & Bob Kahn invented TCP/IP (adopted Jan 1, 1983 — 'Fathers of the Internet'); Ray Tomlinson sent the first networked email (and introduced the '@' symbol) in 1971; Tim Berners-Lee invented the World Wide Web (HTML, HTTP, URL, 1st browser) at CERN in 1989–1991.",
          "Core Protocols & Ports: HTTP (Hypertext Transfer Protocol — Port 80); HTTPS (HTTP Secure via TLS/SSL — Port 443); FTP (File Transfer Protocol — Ports 20/21); SSH (Port 22); SMTP (Simple Mail Transfer Protocol for sending email — Port 25); DNS (Domain Name System, translates domain names like google.com to IP addresses — Port 53); POP3 (Port 110) & IMAP (Port 143) for retrieving email.",
          "IPv4 vs. IPv6: IPv4 uses 32-bit addresses written in 4 decimal octets (e.g., 192.168.1.1, ~4.3 billion addresses); IPv6 uses 128-bit hexadecimal addresses (8 groups of 4 hex digits). MAC Address (Media Access Control) is a 48-bit (6-byte) physical hardware address burned into the NIC."
        ],
        "mcqs": [
          {
            "q": "What is the bit-length of an IPv4 address versus an IPv6 address, and what is the bit-length of a physical MAC address?",
            "a": "16-bit IPv4, 64-bit IPv6, 32-bit MAC",
            "b": "32-bit (IPv4), 128-bit (IPv6), and 48-bit (MAC Address)",
            "c": "64-bit IPv4, 256-bit IPv6, 64-bit MAC",
            "d": "32-bit IPv4, 64-bit IPv6, 128-bit MAC",
            "ans": "B",
            "exp": "IPv4 addresses are 32 bits (4 bytes), IPv6 addresses are 128 bits (16 bytes), and MAC addresses are 48 bits (6 bytes).",
            "_id": "fia84_gk_20_q1"
          },
          {
            "q": "Which internet protocol translates human-readable domain names (such as www.fpsc.gov.pk) into numerical IP addresses?",
            "a": "DHCP",
            "b": "DNS (Domain Name System)",
            "c": "SMTP",
            "d": "SNMP",
            "ans": "B",
            "exp": "The Domain Name System (DNS, Port 53) resolves domain names to IP addresses.",
            "_id": "fia84_gk_20_q2"
          },
          {
            "q": "Which protocol is used for sending outgoing emails across the internet, and which protocols are used for retrieving incoming emails?",
            "a": "POP3 for sending; SMTP for receiving",
            "b": "SMTP (for sending outgoing email) and IMAP / POP3 (for retrieving incoming email)",
            "c": "FTP for sending; HTTP for receiving",
            "d": "ARP for sending; ICMP for receiving",
            "ans": "B",
            "exp": "Simple Mail Transfer Protocol (SMTP) sends outgoing email, while IMAP and POP3 retrieve incoming email from a mail server.",
            "_id": "fia84_gk_20_q3"
          },
          {
            "q": "Who are recognized as the 'Fathers of the Internet' for co-designing the TCP/IP protocol suite, and who sent the first email using the '@' symbol in 1971?",
            "a": "Bill Gates and Steve Jobs",
            "b": "Vint Cerf & Bob Kahn (TCP/IP) and Ray Tomlinson (First '@' Email, 1971)",
            "c": "Tim Berners-Lee and Marc Andreessen",
            "d": "Larry Page and Sergey Brin",
            "ans": "B",
            "exp": "Vint Cerf and Bob Kahn created TCP/IP, while Ray Tomlinson implemented the first networked email system using '@' in 1971.",
            "_id": "fia84_gk_20_q4"
          }
        ]
      }
    ]
  },
  {
    "id": "computer",
    "num": "VI",
    "title": "COMPUTER",
    "icon": "fa-laptop-code",
    "color": "#4f46e5",
    "description": "Official 6 Computer sub-topics from the FIA AD & Inspector syllabus: Basic Hardware Components, RAM and ROM Difference, Basic Abbreviations (CPU, AI, etc.), MS Word/Excel/PowerPoint, Basic Computer Terminology, and Internet & Social Media.",
    "topics": [
      {
        "id": "comp_1",
        "no": 1,
        "title": "Basic Hardware Components",
        "summary": "CPU (ALU, CU, Registers), Motherboard, PSU, GPU, Buses, Input/Output Devices, and Secondary Storage.",
        "facts": [
          "Central Processing Unit (CPU — 'Brain of the Computer'): Comprises 1. Arithmetic Logic Unit (ALU — performs arithmetic +, -, ×, ÷ and logical AND, OR, NOT comparisons), 2. Control Unit (CU — fetches, decodes, and directs instruction execution), and 3. Registers (ultra-fast on-chip temporary storage like PC, IR, MAR, MDR, Accumulator). Clock speed is measured in Gigahertz (GHz).",
          "Motherboard, PSU & Buses: Motherboard is the main printed circuit board (PCB) connecting all components via system buses (Data Bus: bidirectional; Address Bus: unidirectional, determines max addressable memory; Control Bus). PSU (Power Supply Unit / SMPS) converts wall-outlet AC into regulated DC voltages (+12V, +5V, +3.3V).",
          "Input, Output & Storage Devices: Input: Keyboard, Mouse, Scanner, MICR (Magnetic Ink Character Recognition — bank cheques), OMR (Optical Mark Reader — MCQ sheets), Barcode Reader, Microphone; Output: Monitor, Printer (Impact: Dot-Matrix/Daisy Wheel; Non-Impact: Laser, Inkjet, Thermal), Plotter (vector architectural drawings), Speaker; Secondary Storage: SSD (Solid State Drive — NAND flash, no moving parts) vs. HDD (magnetic platters)."
        ],
        "mcqs": [
          {
            "q": "Which internal sub-unit of the CPU actually performs mathematical calculations and logical comparisons?",
            "a": "Control Unit (CU)",
            "b": "Arithmetic Logic Unit (ALU)",
            "c": "Memory Address Register",
            "d": "Cache Controller",
            "ans": "B",
            "exp": "The Arithmetic Logic Unit (ALU) executes all arithmetic and logical operations inside the CPU.",
            "_id": "fia84_comp_1_q1"
          },
          {
            "q": "Which hardware component converts alternating current (AC) from a wall outlet into regulated direct current (DC) for a desktop computer, and which port transmits both HD video and digital audio over one cable?",
            "a": "UPS and VGA",
            "b": "PSU (Power Supply Unit) and HDMI (High-Definition Multimedia Interface)",
            "c": "CMOS and PS/2",
            "d": "BIOS and DVI",
            "ans": "B",
            "exp": "The PSU converts AC to DC for internal PC components, and HDMI carries both high-definition video and audio.",
            "_id": "fia84_comp_1_q2"
          },
          {
            "q": "Which input device is specifically used by banks to read the magnetic ink characters printed at the bottom of cheques, and which output device is used to print large engineering/architectural vector blueprints?",
            "a": "OCR and Laser Printer",
            "b": "MICR (Magnetic Ink Character Recognition) and Plotter",
            "c": "OMR and Dot-Matrix Printer",
            "d": "Barcode Reader and Thermal Printer",
            "ans": "B",
            "exp": "Banks use MICR readers to process cheques, and engineers use Plotters for large vector blueprints.",
            "_id": "fia84_comp_1_q3"
          },
          {
            "q": "What is the fastest memory location situated directly inside the CPU core itself (faster even than L1 Cache and RAM)?",
            "a": "Virtual Memory",
            "b": "CPU Registers",
            "c": "ROM",
            "d": "SSD",
            "ans": "B",
            "exp": "CPU Registers sit at the top of the memory hierarchy (Registers -> L1/L2/L3 Cache -> RAM -> SSD -> HDD).",
            "_id": "fia84_comp_1_q4"
          }
        ]
      },
      {
        "id": "comp_2",
        "no": 2,
        "title": "RAM and ROM Difference",
        "summary": "Volatility, read/write behavior, SRAM vs. DRAM, and PROM/EPROM/EEPROM firmware.",
        "facts": [
          "RAM (Random Access Memory): Volatile primary working memory (loses all data when power is turned off); Read-and-Write memory storing the currently running OS and active applications.",
          "Two Types of RAM: 1. SRAM (Static RAM): Uses 6-transistor flip-flops; very fast, expensive, does NOT need periodic refreshing; used for CPU Cache Memory (L1/L2/L3); 2. DRAM (Dynamic RAM): Uses 1 transistor + 1 capacitor per bit; slower, cheaper, must be refreshed thousands of times per second; used for main system RAM (DDR4 / DDR5).",
          "ROM (Read-Only Memory): Non-volatile permanent memory (retains data without power); stores boot firmware (BIOS / UEFI) and POST (Power-On Self-Test). Types of ROM: PROM (Programmable ROM — written once), EPROM (Erasable PROM — erased using Ultraviolet/UV light), EEPROM (Electrically Erasable PROM / Flash Memory — erased electrically byte-by-byte or block-by-block)."
        ],
        "mcqs": [
          {
            "q": "What is the fundamental difference between RAM and ROM regarding power and data retention?",
            "a": "RAM is non-volatile and read-only; ROM is volatile and read-write",
            "b": "RAM is volatile (loses data when power turns off) and read-write; ROM is non-volatile (retains data without power) and stores boot firmware (BIOS/UEFI)",
            "c": "Both RAM and ROM are volatile",
            "d": "RAM stores the BIOS permanently; ROM stores temporary clipboard data",
            "ans": "B",
            "exp": "RAM is volatile read/write working memory, whereas ROM is non-volatile memory storing permanent boot firmware.",
            "_id": "fia84_comp_2_q1"
          },
          {
            "q": "Which type of RAM uses flip-flop transistors, does NOT require periodic electrical refreshing, and is used to build ultra-fast CPU Cache memory?",
            "a": "DRAM (Dynamic RAM)",
            "b": "SRAM (Static RAM)",
            "c": "SDRAM",
            "d": "EEPROM",
            "ans": "B",
            "exp": "Static RAM (SRAM) uses flip-flop latches, requires no refresh cycle, and serves as CPU cache memory.",
            "_id": "fia84_comp_2_q2"
          },
          {
            "q": "Which type of ROM is erased by exposing its quartz window to Ultraviolet (UV) light, and which type is erased electrically (forming the basis of modern Flash memory and BIOS chips)?",
            "a": "PROM and DRAM",
            "b": "EPROM (erased by UV light) and EEPROM (erased electrically)",
            "c": "SRAM and CD-ROM",
            "d": "Mask ROM and Virtual Memory",
            "ans": "B",
            "exp": "EPROM is erased with ultraviolet light, while EEPROM is erased and reprogrammed electrically.",
            "_id": "fia84_comp_2_q3"
          },
          {
            "q": "Which small battery on the motherboard powers the CMOS chip to keep the system clock and BIOS configuration settings alive when the PC is unplugged?",
            "a": "Lithium-ion laptop battery",
            "b": "CR2032 CMOS Coin-Cell Battery",
            "c": "PSU Capacitor",
            "d": "UPS Lead-Acid Battery",
            "ans": "B",
            "exp": "A CR2032 coin-cell battery on the motherboard maintains CMOS settings and the real-time clock.",
            "_id": "fia84_comp_2_q4"
          }
        ]
      },
      {
        "id": "comp_3",
        "no": 3,
        "title": "Basic Abbreviations Used in Computer (CPU, AI & IT Acronyms)",
        "summary": "Essential hardware, networking, AI, storage, and software abbreviations tested in FPSC/FIA exams.",
        "facts": [
          "Processor, Memory & Hardware: CPU = Central Processing Unit; ALU = Arithmetic Logic Unit; GPU = Graphics Processing Unit; BIOS = Basic Input/Output System; UEFI = Unified Extensible Firmware Interface; CMOS = Complementary Metal-Oxide-Semiconductor; RAM = Random Access Memory; ROM = Read-Only Memory; USB = Universal Serial Bus; HDMI = High-Definition Multimedia Interface; ASCII = American Standard Code for Information Interchange (7-bit / 8-bit).",
          "Artificial Intelligence (AI) & Modern Computing: AI = Artificial Intelligence (term coined by John McCarthy at the 1956 Dartmouth Conference); ML = Machine Learning; DL = Deep Learning; NLP = Natural Language Processing; LLM = Large Language Model; GPT = Generative Pre-trained Transformer; NPU = Neural Processing Unit; TPU = Tensor Processing Unit.",
          "Networking, Web & Security: HTTP = Hypertext Transfer Protocol; HTTPS = Hypertext Transfer Protocol Secure; HTML = Hypertext Markup Language; URL = Uniform Resource Locator; VPN = Virtual Private Network; LAN / WAN / MAN = Local / Wide / Metropolitan Area Network; SQL = Structured Query Language; DBMS = Database Management System; CAPTCHA = Completely Automated Public Turing test to tell Computers and Humans Apart; PDF = Portable Document Format."
        ],
        "mcqs": [
          {
            "q": "In Artificial Intelligence, what does 'AI' stand for, who coined the term in 1956, and what does 'GPT' stand for?",
            "a": "Automated Information; Alan Turing; General Processing Terminal",
            "b": "Artificial Intelligence (coined by John McCarthy in 1956) and Generative Pre-trained Transformer (GPT)",
            "c": "Algorithmic Integration; Marvin Minsky; Global Parallel Transformer",
            "d": "Advanced Informatics; Claude Shannon; Guided Prompt Technology",
            "ans": "B",
            "exp": "John McCarthy coined the term 'Artificial Intelligence' in 1956, and GPT stands for Generative Pre-trained Transformer.",
            "_id": "fia84_comp_3_q1"
          },
          {
            "q": "What do the core computer abbreviations 'BIOS', 'ASCII', and 'USB' stand for?",
            "a": "Binary Input System; American Standard Code for Internet; Universal System Bus",
            "b": "Basic Input/Output System; American Standard Code for Information Interchange; Universal Serial Bus",
            "c": "Base Internal Operating System; Advanced System Code for Information; Unified Serial Bus",
            "d": "Built-in Operating Software; Automated Standard Character Index; Universal Storage Bus",
            "ans": "B",
            "exp": "BIOS = Basic Input/Output System; ASCII = American Standard Code for Information Interchange; USB = Universal Serial Bus.",
            "_id": "fia84_comp_3_q2"
          },
          {
            "q": "What do the web and database abbreviations 'URL', 'VPN', and 'SQL' stand for?",
            "a": "Universal Routing Link; Virtual Public Node; System Query Logic",
            "b": "Uniform Resource Locator; Virtual Private Network; Structured Query Language",
            "c": "Unified Resource Language; Visual Private Network; Standard Question Language",
            "d": "Uniform Reference Line; Virtual Protocol Number; Sequential Query Language",
            "ans": "B",
            "exp": "URL = Uniform Resource Locator; VPN = Virtual Private Network; SQL = Structured Query Language.",
            "_id": "fia84_comp_3_q3"
          },
          {
            "q": "What does 'CAPTCHA' stand for in cybersecurity and web verification?",
            "a": "Computer Aided Protection Against Trojan and Cyber Hacking Attempts",
            "b": "Completely Automated Public Turing test to tell Computers and Humans Apart",
            "c": "Centralized Authentication Protocol for Testing Client Host Access",
            "d": "Coded Alphanumeric Password Test for Controlling Human Access",
            "ans": "B",
            "exp": "CAPTCHA stands for Completely Automated Public Turing test to tell Computers and Humans Apart.",
            "_id": "fia84_comp_3_q4"
          }
        ]
      },
      {
        "id": "comp_4",
        "no": 4,
        "title": "MS Word, MS Excel & MS PowerPoint",
        "summary": "File extensions, keyboard shortcuts, formulas, and features across Microsoft Office.",
        "facts": [
          "File Extensions (Office 2007–2026): MS Word: .docx (template .dotx, macro .docm); MS Excel: .xlsx (macro .xlsm); MS PowerPoint: .pptx (slide show .ppsx).",
          "MS Word High-Yield Shortcuts: Ctrl + N (New), Ctrl + O (Open), Ctrl + S (Save), F12 (Save As), Ctrl + P (Print), Ctrl + Z (Undo), Ctrl + Y (Redo), Ctrl + F (Find), Ctrl + H (Replace), Ctrl + K (Insert Hyperlink), Ctrl + D (Font Dialog), Ctrl + Shift + D (Double Underline), Ctrl + L / E / R / J (Left / Center / Right / Justify alignment), Ctrl + Enter (Page Break), Shift + F7 (Thesaurus), F7 (Spell Check), Ctrl + ] / [ (Increase / Decrease font size by 1 pt). Default zoom range: 10% to 500%.",
          "MS Excel High-Yield Shortcuts & Formulas: Every formula MUST begin with '=' (e.g., =SUM(A1:A10), =AVERAGE(B1:B5), =COUNT(), =IF(), =VLOOKUP()); F2 (Edit active cell), F4 (Toggle Absolute Reference $A$1), F11 (Create instant chart on a separate Chart Sheet; Alt + F1 creates embedded chart), Alt + = (AutoSum), Ctrl + ; (Insert current Date), Ctrl + Shift + : (Insert current Time), Shift + F11 (Insert new worksheet), Ctrl + Space (Select entire column), Shift + Space (Select entire row). Max zoom: 10% to 400%.",
          "MS PowerPoint High-Yield Shortcuts: F5 (Start Slide Show from beginning), Shift + F5 (Start Slide Show from current slide), Ctrl + M (Insert a new slide in current presentation; note Ctrl + N creates a new presentation!), Esc (End Slide Show), B / W during slide show (Black / White screen)."
        ],
        "mcqs": [
          {
            "q": "In Microsoft Word, which shortcut key applies 'Double Underline' to selected text, and which shortcut key inserts a Hyperlink?",
            "a": "Ctrl + U and Ctrl + L",
            "b": "Ctrl + Shift + D (Double Underline) and Ctrl + K (Insert Hyperlink)",
            "c": "Ctrl + D and Ctrl + H",
            "d": "Ctrl + Alt + U and Ctrl + J",
            "ans": "B",
            "exp": "Ctrl + Shift + D applies Double Underline (Ctrl + D opens the Font dialog), and Ctrl + K inserts a hyperlink.",
            "_id": "fia84_comp_4_q1"
          },
          {
            "q": "In Microsoft Excel, which function key immediately creates a chart from selected data on a separate Chart Sheet, and which key edits the active cell?",
            "a": "F5 and F7",
            "b": "F11 (instant Chart Sheet) and F2 (Edit active cell)",
            "c": "F4 and F9",
            "d": "Alt + F4 and F12",
            "ans": "B",
            "exp": "Pressing F11 in Excel creates a chart on a new Chart Sheet, while F2 puts the active cell into edit mode.",
            "_id": "fia84_comp_4_q2"
          },
          {
            "q": "In Microsoft PowerPoint, which shortcut key inserts a NEW SLIDE into the active presentation, and which key starts the Slide Show from the CURRENT slide?",
            "a": "Ctrl + N and F5",
            "b": "Ctrl + M (New Slide) and Shift + F5 (Start Slide Show from Current Slide)",
            "c": "Ctrl + S and Alt + F5",
            "d": "Ctrl + Shift + M and F7",
            "ans": "B",
            "exp": "In PowerPoint, Ctrl + M inserts a new slide (Ctrl + N opens a new presentation file), F5 starts from Slide 1, and Shift + F5 starts from the current slide.",
            "_id": "fia84_comp_4_q3"
          },
          {
            "q": "In MS Excel, what symbol locks both the column and row in an Absolute Cell Reference (toggled with F4), and what shortcut inserts the current date?",
            "a": "#A#1; Ctrl + D",
            "b": "$A$1 (dollar signs); Ctrl + ; (semicolon) inserts the current date",
            "c": "@A@1; Ctrl + T",
            "d": "&A&1; Alt + =",
            "ans": "B",
            "exp": "$A$1 denotes an absolute cell reference, and Ctrl + ; inserts the current date (Ctrl + Shift + : inserts current time).",
            "_id": "fia84_comp_4_q4"
          }
        ]
      },
      {
        "id": "comp_5",
        "no": 5,
        "title": "Basic Computer Terminology",
        "summary": "Data hierarchy (Bit to Petabyte), Operating Systems, Compilers vs. Interpreters, Malware, and Number Systems.",
        "facts": [
          "Digital Data Hierarchy: 1 Bit (Binary Digit: 0 or 1 — smallest unit of data); 4 Bits = 1 Nibble; 8 Bits = 1 Byte (1 character); 1,024 Bytes (2¹⁰) = 1 Kilobyte (KB); 1,024 KB = 1 Megabyte (MB); 1,024 MB = 1 Gigabyte (GB); 1,024 GB = 1 Terabyte (TB); 1,024 TB = 1 Petabyte (PB).",
          "System Software & Translators: Operating System (OS — Windows, Linux, macOS, Android, iOS) manages hardware, memory, processes, and file systems; Kernel is the core of the OS; Virtual Memory (Swap/Paging) uses disk space as an extension of RAM; Compiler translates an entire high-level program into machine code at once, whereas an Interpreter translates and executes line-by-line; Assembler translates Assembly language.",
          "Cybersecurity & Malware Terms: Phishing (fraudulent emails/links impersonating legitimate entities to steal credentials); Ransomware (encrypts victim's files and demands ransom); Trojan Horse (malware disguised as legitimate software; does not self-replicate); Worm (standalone malware that self-replicates across networks without needing a host file); Spyware / Keylogger (secretly records user keystrokes/activity); Firewall (filters incoming/outgoing network traffic based on security rules)."
        ],
        "mcqs": [
          {
            "q": "What is the smallest unit of digital information in computing, and how many bits make up 1 Nibble and 1 Byte respectively?",
            "a": "Byte; 2 bits and 4 bits",
            "b": "Bit (Binary Digit); 4 bits = 1 Nibble and 8 bits = 1 Byte",
            "c": "Nibble; 8 bits and 16 bits",
            "d": "Word; 4 bits and 32 bits",
            "ans": "B",
            "exp": "A bit (0 or 1) is the smallest unit of data; 4 bits form a nibble, and 8 bits form a byte.",
            "_id": "fia84_comp_5_q1"
          },
          {
            "q": "What is the difference between a 'Compiler' and an 'Interpreter' in programming languages?",
            "a": "A compiler runs only in browsers; an interpreter runs in hardware",
            "b": "A Compiler translates the entire high-level source program into machine code at once, whereas an Interpreter translates and executes it line-by-line",
            "c": "An interpreter is faster than a compiler and produces an .exe file",
            "d": "A compiler translates assembly language only",
            "ans": "B",
            "exp": "A compiler translates the whole program before execution, whereas an interpreter translates and executes statement by statement.",
            "_id": "fia84_comp_5_q2"
          },
          {
            "q": "Which type of malware self-replicates and spreads automatically across computer networks WITHOUT needing to attach itself to a host file or human action?",
            "a": "Trojan Horse",
            "b": "Computer Worm",
            "c": "Adware",
            "d": "Rootkit",
            "ans": "B",
            "exp": "Unlike a virus (which attaches to a host file) or a Trojan (which does not self-replicate), a Worm propagates autonomously over networks.",
            "_id": "fia84_comp_5_q3"
          },
          {
            "q": "What is the core component of an Operating System that remains resident in memory and directly manages CPU scheduling, memory, and hardware devices?",
            "a": "Shell",
            "b": "Kernel",
            "c": "Registry",
            "d": "Clipboard",
            "ans": "B",
            "exp": "The Kernel is the central core of an operating system bridging applications and physical hardware.",
            "_id": "fia84_comp_5_q4"
          }
        ]
      },
      {
        "id": "comp_6",
        "no": 6,
        "title": "Internet and Social Media",
        "summary": "Founding years, founders, parent companies, and features of major internet, search, and social media platforms.",
        "facts": [
          "Search Engines & Web Browsers: Search Engines: Google (founded Sept 4, 1998 by Larry Page & Sergey Brin; parent company: Alphabet Inc.; CEO: Sundar Pichai), Bing (Microsoft), DuckDuckGo, Baidu, Yahoo!; Web Browsers: Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, Opera. (First graphical web browser: Mosaic / WorldWideWeb).",
          "Major Social Media Platforms (Founders & Years): Facebook: Feb 2004 by Mark Zuckerberg (parent: Meta Platforms); YouTube: Feb 2005 by Jawed Karim, Chad Hurley & Steve Chen (acquired by Google in 2006; first video: 'Me at the zoo' by Jawed Karim on April 23, 2005); Twitter / X: March 2006 by Jack Dorsey, Noah Glass, Biz Stone & Evan Williams (acquired by Elon Musk in Oct 2022 and rebranded to X); WhatsApp: 2009 by Jan Koum & Brian Acton (acquired by Meta in 2014); Instagram: Oct 2010 by Kevin Systrom & Mike Krieger (acquired by Meta in 2012); LinkedIn: 2002/2003 by Reid Hoffman (acquired by Microsoft in 2016); TikTok (Douyin): 2016 by Zhang Yiming (parent: ByteDance).",
          "Email & Cloud Concepts: CC = Carbon Copy (visible to all recipients); BCC = Blind Carbon Copy (hidden from other recipients); Cookies = small text files stored by websites in the user's browser to remember session state/preferences; Incognito / Private Mode = prevents browser from saving local history/cookies after closing the window (does not hide traffic from ISP)."
        ],
        "mcqs": [
          {
            "q": "In an email message, what do 'CC' and 'BCC' stand for, and what is the difference between them?",
            "a": "Current Copy and Backup Copy",
            "b": "Carbon Copy (visible to all recipients) and Blind Carbon Copy (hidden from other recipients)",
            "c": "Common Copy and Blank Carbon Copy",
            "d": "Client Copy and Broadcast Copy",
            "ans": "B",
            "exp": "CC (Carbon Copy) shows recipient addresses to everyone, while BCC (Blind Carbon Copy) hides the BCC recipient list from other recipients.",
            "_id": "fia84_comp_6_q1"
          },
          {
            "q": "Who founded Google in September 1998, and who were the three co-founders of YouTube in February 2005?",
            "a": "Bill Gates & Paul Allen; Mark Zuckerberg",
            "b": "Larry Page & Sergey Brin (Google, 1998) and Jawed Karim, Chad Hurley & Steve Chen (YouTube, 2005)",
            "c": "Jeff Bezos; Jack Dorsey & Biz Stone",
            "d": "Tim Berners-Lee; Jan Koum & Brian Acton",
            "ans": "B",
            "exp": "Larry Page and Sergey Brin founded Google in 1998; Jawed Karim, Chad Hurley, and Steve Chen founded YouTube in 2005.",
            "_id": "fia84_comp_6_q2"
          },
          {
            "q": "Who co-founded WhatsApp in 2009 and Instagram in 2010 (both later acquired by Meta Platforms)?",
            "a": "Reid Hoffman and Zhang Yiming",
            "b": "Jan Koum & Brian Acton (WhatsApp, 2009) and Kevin Systrom & Mike Krieger (Instagram, 2010)",
            "c": "Jack Dorsey and Evan Williams",
            "d": "Pavel Durov and Elon Musk",
            "ans": "B",
            "exp": "Jan Koum and Brian Acton founded WhatsApp in 2009, while Kevin Systrom and Mike Krieger launched Instagram in 2010.",
            "_id": "fia84_comp_6_q3"
          },
          {
            "q": "Which of the following is a Web Browser rather than a Search Engine?",
            "a": "Google, Bing, and DuckDuckGo",
            "b": "Mozilla Firefox (and Google Chrome, Safari, Microsoft Edge)",
            "c": "Yahoo! Search and Baidu",
            "d": "Yandex Search",
            "ans": "B",
            "exp": "Mozilla Firefox, Chrome, Safari, and Edge are Web Browsers (client software used to view websites), whereas Google, Bing, Baidu, and DuckDuckGo are Search Engines.",
            "_id": "fia84_comp_6_q4"
          }
        ]
      }
    ]
  }
];

  const FIA_84_TOPICS_MCQS = [
  {
    "_id": "fia84_eng_1_q1",
    "questionText": "He was acquitted _____ all charges of corruption by the special court.",
    "options": {
      "A": "from",
      "B": "of",
      "C": "by",
      "D": "with"
    },
    "correctAnswer": "B",
    "explanation": "'Acquitted' always takes the fixed preposition 'of'.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_1",
    "topicNo": 1,
    "topicTitle": "Completion of Sentence",
    "subCategory": "ENGLISH: 1. Completion of Sentence",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_1_q2",
    "questionText": "No sooner had the FIA team reached the premises _____ the suspects attempted to flee.",
    "options": {
      "A": "when",
      "B": "then",
      "C": "than",
      "D": "before"
    },
    "correctAnswer": "C",
    "explanation": "'No sooner' is always followed by the conjunction 'than'.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_1",
    "topicNo": 1,
    "topicTitle": "Completion of Sentence",
    "subCategory": "ENGLISH: 1. Completion of Sentence",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_1_q3",
    "questionText": "If the witness _____ earlier, the investigation would have concluded on time.",
    "options": {
      "A": "testified",
      "B": "had testified",
      "C": "has testified",
      "D": "would testify"
    },
    "correctAnswer": "B",
    "explanation": "Third conditional requires 'If + had + past participle' in the if-clause.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_1",
    "topicNo": 1,
    "topicTitle": "Completion of Sentence",
    "subCategory": "ENGLISH: 1. Completion of Sentence",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_1_q4",
    "questionText": "His extravagant lifestyle is hardly commensurate _____ his declared monthly salary.",
    "options": {
      "A": "to",
      "B": "with",
      "C": "for",
      "D": "upon"
    },
    "correctAnswer": "B",
    "explanation": "'Commensurate' takes the fixed preposition 'with'.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_1",
    "topicNo": 1,
    "topicTitle": "Completion of Sentence",
    "subCategory": "ENGLISH: 1. Completion of Sentence",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_2_q1",
    "questionText": "A formal writ ordering a person to attend a court or investigation inquiry is called:",
    "options": {
      "A": "Affidavit",
      "B": "Subpoena",
      "C": "Caveat",
      "D": "Indictment"
    },
    "correctAnswer": "B",
    "explanation": "A subpoena commands a witness to appear or produce evidence before an authority.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_2",
    "topicNo": 2,
    "topicTitle": "Vocabulary",
    "subCategory": "ENGLISH: 2. Vocabulary",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_2_q2",
    "questionText": "A person who is indifferent or hostile to culture and the arts is known as a:",
    "options": {
      "A": "Connoisseur",
      "B": "Philistine",
      "C": "Dilettante",
      "D": "Aesthete"
    },
    "correctAnswer": "B",
    "explanation": "'Philistine' denotes a person indifferent or hostile to artistic and cultural values.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_2",
    "topicNo": 2,
    "topicTitle": "Vocabulary",
    "subCategory": "ENGLISH: 2. Vocabulary",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_2_q3",
    "questionText": "Misconduct or wrongdoing committed especially by a public official is termed:",
    "options": {
      "A": "Benevolence",
      "B": "Malfeasance",
      "C": "Jurisprudence",
      "D": "Probity"
    },
    "correctAnswer": "B",
    "explanation": "'Malfeasance' is unlawful or dishonest conduct by a public officeholder.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_2",
    "topicNo": 2,
    "topicTitle": "Vocabulary",
    "subCategory": "ENGLISH: 2. Vocabulary",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_2_q4",
    "questionText": "A formal public speech or written tribute delivered in high praise of a person is a:",
    "options": {
      "A": "Polemic",
      "B": "Panegyric",
      "C": "Parody",
      "D": "Diatribe"
    },
    "correctAnswer": "B",
    "explanation": "'Panegyric' means a formal eulogy or public tribute of high praise.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_2",
    "topicNo": 2,
    "topicTitle": "Vocabulary",
    "subCategory": "ENGLISH: 2. Vocabulary",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_3_q1",
    "questionText": "Choose the word most nearly OPPOSITE in meaning to 'MITIGATE':",
    "options": {
      "A": "Alleviate",
      "B": "Assuage",
      "C": "Exacerbate",
      "D": "Mollify"
    },
    "correctAnswer": "C",
    "explanation": "'Mitigate' means to make less severe; 'exacerbate' means to make worse.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_3",
    "topicNo": 3,
    "topicTitle": "Antonyms",
    "subCategory": "ENGLISH: 3. Antonyms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_3_q2",
    "questionText": "What is the antonym of 'ALACRITY'?",
    "options": {
      "A": "Eagerness",
      "B": "Briskness",
      "C": "Apathy",
      "D": "Zeal"
    },
    "correctAnswer": "C",
    "explanation": "'Alacrity' is cheerful readiness; 'apathy' is lack of interest or concern.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_3",
    "topicNo": 3,
    "topicTitle": "Antonyms",
    "subCategory": "ENGLISH: 3. Antonyms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_3_q3",
    "questionText": "What is the antonym of 'PARSIMONIOUS'?",
    "options": {
      "A": "Frugal",
      "B": "Stingy",
      "C": "Extravagant",
      "D": "Penurious"
    },
    "correctAnswer": "C",
    "explanation": "'Parsimonious' means extremely frugal/stingy; 'extravagant' is its antonym.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_3",
    "topicNo": 3,
    "topicTitle": "Antonyms",
    "subCategory": "ENGLISH: 3. Antonyms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_3_q4",
    "questionText": "Choose the antonym of 'CAPRICIOUS':",
    "options": {
      "A": "Whimsical",
      "B": "Fickle",
      "C": "Steadfast",
      "D": "Volatile"
    },
    "correctAnswer": "C",
    "explanation": "'Capricious' means unpredictable; 'steadfast' means resolute and unwavering.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_3",
    "topicNo": 3,
    "topicTitle": "Antonyms",
    "subCategory": "ENGLISH: 3. Antonyms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_4_q1",
    "questionText": "Which of the following is most nearly synonymous with 'RECALCITRANT'?",
    "options": {
      "A": "Defiant",
      "B": "Compliant",
      "C": "Ephemeral",
      "D": "Docile"
    },
    "correctAnswer": "A",
    "explanation": "'Recalcitrant' means obstinately defiant of authority or restraint.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_4",
    "topicNo": 4,
    "topicTitle": "Synonyms",
    "subCategory": "ENGLISH: 4. Synonyms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_4_q2",
    "questionText": "Which word is closest in meaning to 'ARCANE'?",
    "options": {
      "A": "Genuine",
      "B": "Obscure",
      "C": "Permanent",
      "D": "Public"
    },
    "correctAnswer": "B",
    "explanation": "'Arcane' means mysterious, esoteric, or obscure.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_4",
    "topicNo": 4,
    "topicTitle": "Synonyms",
    "subCategory": "ENGLISH: 4. Synonyms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_4_q3",
    "questionText": "Select the synonym of 'SUCCINCT':",
    "options": {
      "A": "Verbose",
      "B": "Concise",
      "C": "Ambiguous",
      "D": "Circuitous"
    },
    "correctAnswer": "B",
    "explanation": "'Succinct' means expressed briefly and clearly (concise).",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_4",
    "topicNo": 4,
    "topicTitle": "Synonyms",
    "subCategory": "ENGLISH: 4. Synonyms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_4_q4",
    "questionText": "Select the synonym of 'PUGNACIOUS':",
    "options": {
      "A": "Placid",
      "B": "Docile",
      "C": "Belligerent",
      "D": "Diffident"
    },
    "correctAnswer": "C",
    "explanation": "'Pugnacious' means quick to argue or fight (belligerent).",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_4",
    "topicNo": 4,
    "topicTitle": "Synonyms",
    "subCategory": "ENGLISH: 4. Synonyms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_5_q1",
    "questionText": "In reading comprehension, a valid 'inference' from a passage is a statement that:",
    "options": {
      "A": "Repeats the first sentence word-for-word",
      "B": "Is logically implied by the facts stated in the passage",
      "C": "Contradicts the author's main thesis",
      "D": "Introduces external opinions unrelated to the text"
    },
    "correctAnswer": "B",
    "explanation": "An inference is an unstated conclusion that follows logically from evidence in the text.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_5",
    "topicNo": 5,
    "topicTitle": "Comprehension on the Base of Given Para",
    "subCategory": "ENGLISH: 5. Comprehension on the Base of Given Para",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_5_q2",
    "questionText": "If an author presents both merits and demerits of a policy using verifiable data without emotional bias, the tone of the passage is:",
    "options": {
      "A": "Sarcastic",
      "B": "Objective and Analytical",
      "C": "Dogmatic",
      "D": "Belligerent"
    },
    "correctAnswer": "B",
    "explanation": "Presenting balanced facts without prejudice indicates an objective, analytical tone.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_5",
    "topicNo": 5,
    "topicTitle": "Comprehension on the Base of Given Para",
    "subCategory": "ENGLISH: 5. Comprehension on the Base of Given Para",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_5_q3",
    "questionText": "Which transition word in a paragraph signals a contrast or counter-argument to the preceding point?",
    "options": {
      "A": "Furthermore",
      "B": "Consequently",
      "C": "Nevertheless",
      "D": "Similarly"
    },
    "correctAnswer": "C",
    "explanation": "'Nevertheless' (like 'however' and 'nonetheless') introduces a contrasting point.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_5",
    "topicNo": 5,
    "topicTitle": "Comprehension on the Base of Given Para",
    "subCategory": "ENGLISH: 5. Comprehension on the Base of Given Para",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_5_q4",
    "questionText": "The best title for a comprehension passage is one that:",
    "options": {
      "A": "Is the longest sentence in the paragraph",
      "B": "Captures the central theme without being too broad or too narrow",
      "C": "Focuses only on an example in the last line",
      "D": "Uses figurative slang"
    },
    "correctAnswer": "B",
    "explanation": "A good title encapsulates the scope and thesis of the entire passage.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_5",
    "topicNo": 5,
    "topicTitle": "Comprehension on the Base of Given Para",
    "subCategory": "ENGLISH: 5. Comprehension on the Base of Given Para",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_6_q1",
    "questionText": "Choose the grammatically correct sentence:",
    "options": {
      "A": "Neither the Director nor his assistants was present at the briefing.",
      "B": "Neither the Director nor his assistants were present at the briefing.",
      "C": "Neither the Director or his assistants were present at the briefing.",
      "D": "Neither the Director nor his assistants is present at the briefing."
    },
    "correctAnswer": "B",
    "explanation": "With 'neither... nor', the verb agrees with the nearer subject ('assistants' = plural -> 'were').",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_6",
    "topicNo": 6,
    "topicTitle": "Sentence Correction",
    "subCategory": "ENGLISH: 6. Sentence Correction",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_6_q2",
    "questionText": "Identify the correct sentence:",
    "options": {
      "A": "The Inspector, along with two constables, have arrested the culprit.",
      "B": "The Inspector, along with two constables, has arrested the culprit.",
      "C": "The Inspector, along with two constables, were arresting the culprit.",
      "D": "The Inspector, along with two constables, are arresting the culprit."
    },
    "correctAnswer": "B",
    "explanation": "Parenthetical phrases like 'along with' do not alter the singular subject 'The Inspector' ('has').",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_6",
    "topicNo": 6,
    "topicTitle": "Sentence Correction",
    "subCategory": "ENGLISH: 6. Sentence Correction",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_6_q3",
    "questionText": "Choose the correct sentence:",
    "options": {
      "A": "Each of the shortlisted candidates have submitted their original certificates.",
      "B": "Each of the shortlisted candidates has submitted his or her original certificates.",
      "C": "Each of the shortlisted candidate has submitted original certificates.",
      "D": "Each shortlisted candidates have submitted certificates."
    },
    "correctAnswer": "B",
    "explanation": "'Each of + plural noun' is grammatically singular and requires singular verb 'has'.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_6",
    "topicNo": 6,
    "topicTitle": "Sentence Correction",
    "subCategory": "ENGLISH: 6. Sentence Correction",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_6_q4",
    "questionText": "Choose the correct sentence:",
    "options": {
      "A": "Walking down the corridor, the confidential file was found on the floor.",
      "B": "While I was walking down the corridor, I found the confidential file on the floor.",
      "C": "Walking down the corridor, the floor had the confidential file.",
      "D": "Having walked down the corridor, the file was found."
    },
    "correctAnswer": "B",
    "explanation": "Option A has a dangling participle ('file' wasn't walking); Option B supplies the true subject 'I'.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_6",
    "topicNo": 6,
    "topicTitle": "Sentence Correction",
    "subCategory": "ENGLISH: 6. Sentence Correction",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_7_q1",
    "questionText": "What is the standard target length of an official précis in competitive examinations?",
    "options": {
      "A": "One-half (1/2) of the original passage",
      "B": "One-third (1/3) of the original passage",
      "C": "Two-thirds (2/3) of the original passage",
      "D": "One-fifth (1/5) of the original passage"
    },
    "correctAnswer": "B",
    "explanation": "A standard précis compresses a passage to approximately one-third (1/3) of its original word count.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_7",
    "topicNo": 7,
    "topicTitle": "Précis Writing (Precise Writing)",
    "subCategory": "ENGLISH: 7. Précis Writing (Precise Writing)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_7_q2",
    "questionText": "In which grammatical person and speech should a standard précis be written?",
    "options": {
      "A": "First person and direct speech",
      "B": "Second person and active imperative",
      "C": "Third person and indirect (reported) speech",
      "D": "First person plural with direct quotations"
    },
    "correctAnswer": "C",
    "explanation": "A précis is always written in the third person and indirect speech using the candidate's own words.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_7",
    "topicNo": 7,
    "topicTitle": "Précis Writing (Precise Writing)",
    "subCategory": "ENGLISH: 7. Précis Writing (Precise Writing)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_7_q3",
    "questionText": "Which of the following must be EXCLUDED when writing a précis?",
    "options": {
      "A": "The central argument of the passage",
      "B": "Ornamental examples, proverbs, direct quotes, and personal commentary",
      "C": "A suitable title",
      "D": "Logical connection between main ideas"
    },
    "correctAnswer": "B",
    "explanation": "Illustrations, anecdotes, direct quotations, and personal opinions are excluded from a précis.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_7",
    "topicNo": 7,
    "topicTitle": "Précis Writing (Precise Writing)",
    "subCategory": "ENGLISH: 7. Précis Writing (Precise Writing)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_7_q4",
    "questionText": "How many paragraphs should a standard examination précis contain?",
    "options": {
      "A": "As many paragraphs as the original passage",
      "B": "A single, well-knit continuous paragraph",
      "C": "At least three paragraphs with bullet points",
      "D": "A numbered list of sentences"
    },
    "correctAnswer": "B",
    "explanation": "A standard précis is written as a single continuous paragraph.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_7",
    "topicNo": 7,
    "topicTitle": "Précis Writing (Precise Writing)",
    "subCategory": "ENGLISH: 7. Précis Writing (Precise Writing)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_8_q1",
    "questionText": "Which section of an official investigation report outlines the mandate, scope, and authority under which the inquiry was initiated?",
    "options": {
      "A": "Executive Recommendations",
      "B": "Terms of Reference (ToR)",
      "C": "Appendices and Annexures",
      "D": "Bibliography"
    },
    "correctAnswer": "B",
    "explanation": "The Terms of Reference (ToR) define the authority, scope, and objectives of an official inquiry report.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_8",
    "topicNo": 8,
    "topicTitle": "Report Writing",
    "subCategory": "ENGLISH: 8. Report Writing",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_8_q2",
    "questionText": "What is the appropriate tone and style of an official FIA inquiry report?",
    "options": {
      "A": "Emotional, persuasive, and colloquial",
      "B": "Objective, factual, concise, and evidence-based",
      "C": "Poetic and figurative",
      "D": "Speculative and anonymous"
    },
    "correctAnswer": "B",
    "explanation": "Official investigative reports must be impartial, factual, clear, and supported by evidence.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_8",
    "topicNo": 8,
    "topicTitle": "Report Writing",
    "subCategory": "ENGLISH: 8. Report Writing",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_8_q3",
    "questionText": "In investigative report writing, the 'Findings' section should present:",
    "options": {
      "A": "Unverified rumors",
      "B": "Facts and evidence established during the inquiry in logical/chronological order",
      "C": "Only the personal biography of the investigator",
      "D": "Blanket policy wishes without evidence"
    },
    "correctAnswer": "B",
    "explanation": "Findings strictly record verified facts and evidence uncovered during the investigation.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_8",
    "topicNo": 8,
    "topicTitle": "Report Writing",
    "subCategory": "ENGLISH: 8. Report Writing",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_8_q4",
    "questionText": "Which section immediately follows the 'Conclusions' in an actionable administrative or inquiry report?",
    "options": {
      "A": "Table of Contents",
      "B": "Recommendations / Proposed Action",
      "C": "Title Page",
      "D": "Glossary"
    },
    "correctAnswer": "B",
    "explanation": "Actionable recommendations follow logically from the conclusions of the inquiry.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_8",
    "topicNo": 8,
    "topicTitle": "Report Writing",
    "subCategory": "ENGLISH: 8. Report Writing",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_9_q1",
    "questionText": "What does the idiom 'To cross the Rubicon' mean?",
    "options": {
      "A": "To embark on a sea voyage",
      "B": "To make an irrevocable decision committing one to a course of action",
      "C": "To betray a colleague",
      "D": "To postpone an investigation"
    },
    "correctAnswer": "B",
    "explanation": "'To cross the Rubicon' means to pass a point of no return.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_9",
    "topicNo": 9,
    "topicTitle": "Idioms",
    "subCategory": "ENGLISH: 9. Idioms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_9_q2",
    "questionText": "What does 'A Hobson's choice' signify?",
    "options": {
      "A": "A choice between two equally lucrative offers",
      "B": "An apparent free choice where only one option is actually offered (take it or leave it)",
      "C": "A hasty decision",
      "D": "A unanimous vote"
    },
    "correctAnswer": "B",
    "explanation": "A Hobson's choice offers no real alternative—one must accept what is offered or nothing.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_9",
    "topicNo": 9,
    "topicTitle": "Idioms",
    "subCategory": "ENGLISH: 9. Idioms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_9_q3",
    "questionText": "The idiom 'By the skin of one's teeth' means:",
    "options": {
      "A": "With great physical strength",
      "B": "Narrowly or barely escaping a failure or disaster",
      "C": "With thorough preparation",
      "D": "At great financial cost"
    },
    "correctAnswer": "B",
    "explanation": "'By the skin of one's teeth' means by an extremely narrow margin.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_9",
    "topicNo": 9,
    "topicTitle": "Idioms",
    "subCategory": "ENGLISH: 9. Idioms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_9_q4",
    "questionText": "What does 'To wash dirty linen in public' mean?",
    "options": {
      "A": "To expose municipal corruption",
      "B": "To discuss private or embarrassing personal matters in front of strangers",
      "C": "To launder illicit money",
      "D": "To apologize publicly"
    },
    "correctAnswer": "B",
    "explanation": "It means airing private quarrels or embarrassing domestic matters in public.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_9",
    "topicNo": 9,
    "topicTitle": "Idioms",
    "subCategory": "ENGLISH: 9. Idioms",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_10_q1",
    "questionText": "Choose the correct pair to fill in the blanks: 'The investigator managed to _____ a confession regarding the _____ trade.'",
    "options": {
      "A": "illicit, elicit",
      "B": "elicit, illicit",
      "C": "elicit, elisit",
      "D": "illicit, illisit"
    },
    "correctAnswer": "B",
    "explanation": "'Elicit' (verb) means to draw out a response; 'illicit' (adjective) means unlawful.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_10",
    "topicNo": 10,
    "topicTitle": "Pair of Words (Pire of Words)",
    "subCategory": "ENGLISH: 10. Pair of Words (Pire of Words)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_10_q2",
    "questionText": "Under Section 3 of the _____, the agency is empowered to _____ offenders in a court of law.",
    "options": {
      "A": "Statue, persecute",
      "B": "Statute, prosecute",
      "C": "Statute, persecute",
      "D": "Statue, prosecute"
    },
    "correctAnswer": "B",
    "explanation": "A 'statute' is an Act of Parliament; to 'prosecute' is to bring legal proceedings against an offender.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_10",
    "topicNo": 10,
    "topicTitle": "Pair of Words (Pire of Words)",
    "subCategory": "ENGLISH: 10. Pair of Words (Pire of Words)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_10_q3",
    "questionText": "The police van remained _____ outside the _____ shop.",
    "options": {
      "A": "stationery, stationary",
      "B": "stationary, stationery",
      "C": "stationary, stationary",
      "D": "stationery, stationery"
    },
    "correctAnswer": "B",
    "explanation": "'Stationary' (with 'a') means standing still; 'stationery' (with 'e') means writing materials/paper.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_10",
    "topicNo": 10,
    "topicTitle": "Pair of Words (Pire of Words)",
    "subCategory": "ENGLISH: 10. Pair of Words (Pire of Words)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_eng_10_q4",
    "questionText": "The _____ of the college is a man of strict moral _____.",
    "options": {
      "A": "Principle, principal",
      "B": "Principal, principles",
      "C": "Principals, principle",
      "D": "Principle, principles"
    },
    "correctAnswer": "B",
    "explanation": "'Principal' means head of an institution; 'principles' are moral rules or truths.",
    "sectionId": "english",
    "sectionTitle": "ENGLISH",
    "topicId": "eng_10",
    "topicNo": 10,
    "topicTitle": "Pair of Words (Pire of Words)",
    "subCategory": "ENGLISH: 10. Pair of Words (Pire of Words)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_1_q1",
    "questionText": "What is the approximate total length of Pakistan's coastline along the Arabian Sea?",
    "options": {
      "A": "750 km",
      "B": "1,046 km",
      "C": "1,450 km",
      "D": "620 km"
    },
    "correctAnswer": "B",
    "explanation": "Pakistan's coastline along the Arabian Sea is approximately 1,046 km (~770 km in Balochistan and ~276 km in Sindh).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_1",
    "topicNo": 1,
    "topicTitle": "Geography of Pakistan",
    "subCategory": "PAKISTAN STUDIES: 1. Geography of Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_1_q2",
    "questionText": "Which narrow strip of Afghan territory separates Pakistan from Tajikistan?",
    "options": {
      "A": "Khyber Corridor",
      "B": "Wakhan Corridor",
      "C": "Bolan Corridor",
      "D": "Chaman Strip"
    },
    "correctAnswer": "B",
    "explanation": "The Wakhan Corridor of Afghanistan separates northern Pakistan from Tajikistan.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_1",
    "topicNo": 1,
    "topicTitle": "Geography of Pakistan",
    "subCategory": "PAKISTAN STUDIES: 1. Geography of Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_1_q3",
    "questionText": "The Sino-Pakistan Frontier Agreement demarcating the Pakistan-China border was signed on:",
    "options": {
      "A": "March 2, 1963",
      "B": "September 19, 1960",
      "C": "January 10, 1966",
      "D": "July 2, 1972"
    },
    "correctAnswer": "A",
    "explanation": "Pakistan and China signed their boundary agreement on March 2, 1963.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_1",
    "topicNo": 1,
    "topicTitle": "Geography of Pakistan",
    "subCategory": "PAKISTAN STUDIES: 1. Geography of Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_1_q4",
    "questionText": "Which pass connects Upper Chitral in Pakistan with the Wakhan Corridor of Afghanistan?",
    "options": {
      "A": "Babusar Pass",
      "B": "Broghil Pass",
      "C": "Khojak Pass",
      "D": "Bolan Pass"
    },
    "correctAnswer": "B",
    "explanation": "Broghil Pass (~3,798 m) connects Chitral directly with the Wakhan Corridor.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_1",
    "topicNo": 1,
    "topicTitle": "Geography of Pakistan",
    "subCategory": "PAKISTAN STUDIES: 1. Geography of Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_2_q1",
    "questionText": "Tarbela Dam, the largest earth-filled dam in Pakistan, is constructed on which river?",
    "options": {
      "A": "Jhelum River",
      "B": "Chenab River",
      "C": "Indus River",
      "D": "Kabul River"
    },
    "correctAnswer": "C",
    "explanation": "Tarbela Dam is built on the Indus River in Haripur/Swabi, Khyber Pakhtunkhwa.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_2",
    "topicNo": 2,
    "topicTitle": "Dams in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 2. Dams in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_2_q2",
    "questionText": "Warsak Dam is located on which river near the Peshawar Valley?",
    "options": {
      "A": "Swat River",
      "B": "Kabul River",
      "C": "Kurram River",
      "D": "Gomal River"
    },
    "correctAnswer": "B",
    "explanation": "Warsak Dam (completed in 1960) is built on the Kabul River.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_2",
    "topicNo": 2,
    "topicTitle": "Dams in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 2. Dams in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_2_q3",
    "questionText": "Mirani Dam in Kech District, Balochistan is built across which river?",
    "options": {
      "A": "Hub River",
      "B": "Dasht River",
      "C": "Hingol River",
      "D": "Zhob River"
    },
    "correctAnswer": "B",
    "explanation": "Mirani Dam impounds the Dasht River (at the confluence of Kech and Nihing rivers) in Balochistan.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_2",
    "topicNo": 2,
    "topicTitle": "Dams in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 2. Dams in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_2_q4",
    "questionText": "What is the planned power generation capacity of the under-construction Diamer-Bhasha Dam on the Indus River?",
    "options": {
      "A": "2,400 MW",
      "B": "3,200 MW",
      "C": "4,500 MW",
      "D": "6,000 MW"
    },
    "correctAnswer": "C",
    "explanation": "Diamer-Bhasha Dam is a 272-meter RCC dam with a designed power generation capacity of 4,500 MW.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_2",
    "topicNo": 2,
    "topicTitle": "Dams in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 2. Dams in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_3_q1",
    "questionText": "Which desert of Pakistan lies in the Sindh Sagar Doab between the Indus and Jhelum rivers?",
    "options": {
      "A": "Cholistan Desert",
      "B": "Thal Desert",
      "C": "Thar Desert",
      "D": "Kharan Desert"
    },
    "correctAnswer": "B",
    "explanation": "The Thal Desert in Punjab is located between the Indus and Jhelum rivers (Sindh Sagar Doab).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_3",
    "topicNo": 3,
    "topicTitle": "Deserts in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 3. Deserts in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_3_q2",
    "questionText": "The Cholistan Desert in southern Punjab is locally known as:",
    "options": {
      "A": "Nara",
      "B": "Rohi",
      "C": "Registan",
      "D": "Katpana"
    },
    "correctAnswer": "B",
    "explanation": "Cholistan (spanning Bahawalpur, Bahawalnagar, and Rahim Yar Khan) is locally called 'Rohi'.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_3",
    "topicNo": 3,
    "topicTitle": "Deserts in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 3. Deserts in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_3_q3",
    "questionText": "Where is the Katpana Cold Desert (one of the world's highest cold deserts) located?",
    "options": {
      "A": "Chitral",
      "B": "Skardu (Gilgit-Baltistan)",
      "C": "Ziarat",
      "D": "Quetta"
    },
    "correctAnswer": "B",
    "explanation": "Katpana Cold Desert is situated near Skardu in Gilgit-Baltistan at an elevation of ~2,226 meters.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_3",
    "topicNo": 3,
    "topicTitle": "Deserts in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 3. Deserts in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_3_q4",
    "questionText": "In which desert did Pakistan conduct its sixth nuclear test on May 30, 1998?",
    "options": {
      "A": "Thal Desert",
      "B": "Cholistan Desert",
      "C": "Kharan Desert",
      "D": "Nara Desert"
    },
    "correctAnswer": "C",
    "explanation": "After five tests at Ras Koh (Chagai) on May 28, 1998, Pakistan conducted its sixth test in the Kharan Desert on May 30, 1998.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_3",
    "topicNo": 3,
    "topicTitle": "Deserts in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 3. Deserts in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_4_q1",
    "questionText": "Tirich Mir (7,708 m), located in Chitral, is the highest peak of which mountain range?",
    "options": {
      "A": "Karakoram Range",
      "B": "Himalayan Range",
      "C": "Hindu Kush Range",
      "D": "Sulaiman Range"
    },
    "correctAnswer": "C",
    "explanation": "Tirich Mir (7,708 meters) is the highest peak of the Hindu Kush mountain range.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_4",
    "topicNo": 4,
    "topicTitle": "Mountains in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 4. Mountains in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_4_q2",
    "questionText": "What is the official height of K2 (Godwin-Austen), the highest peak in Pakistan?",
    "options": {
      "A": "8,126 meters",
      "B": "8,611 meters",
      "C": "8,848 meters",
      "D": "7,788 meters"
    },
    "correctAnswer": "B",
    "explanation": "K2 in the Karakoram Range stands at 8,611 meters (28,251 feet), second only to Mount Everest.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_4",
    "topicNo": 4,
    "topicTitle": "Mountains in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 4. Mountains in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_4_q3",
    "questionText": "Sakesar (1,522 m) is the highest peak of which mountain range in Punjab?",
    "options": {
      "A": "Kirthar Range",
      "B": "Salt Range",
      "C": "Margalla Hills",
      "D": "Pab Range"
    },
    "correctAnswer": "B",
    "explanation": "Sakesar is the highest peak of the Salt Range in Punjab.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_4",
    "topicNo": 4,
    "topicTitle": "Mountains in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 4. Mountains in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_4_q4",
    "questionText": "Nanga Parbat (8,126 m), the ninth-highest mountain in the world, belongs to which mountain system?",
    "options": {
      "A": "Hindu Kush",
      "B": "Western Himalayas",
      "C": "Karakoram",
      "D": "Pamir Knot"
    },
    "correctAnswer": "B",
    "explanation": "Nanga Parbat forms the western anchor of the Himalayan mountain range in Diamer, Gilgit-Baltistan.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_4",
    "topicNo": 4,
    "topicTitle": "Mountains in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 4. Mountains in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_5_q1",
    "questionText": "From which country did Pakistan purchase Gwadar enclave on September 8, 1958?",
    "options": {
      "A": "Iran",
      "B": "Oman (Sultanate of Muscat and Oman)",
      "C": "United Arab Emirates",
      "D": "United Kingdom"
    },
    "correctAnswer": "B",
    "explanation": "Under PM Feroz Khan Noon, Pakistan purchased Gwadar from the Sultanate of Muscat and Oman in September 1958.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_5",
    "topicNo": 5,
    "topicTitle": "Ports in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 5. Ports in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_5_q2",
    "questionText": "Port Muhammad Bin Qasim (Port Qasim) is situated along which natural creek near Karachi?",
    "options": {
      "A": "Korangi Creek",
      "B": "Phitti Creek (Indus Delta)",
      "C": "Gizri Creek",
      "D": "Sonmiani Bay"
    },
    "correctAnswer": "B",
    "explanation": "Port Qasim was developed in the 1970s–1980s along Phitti Creek on the northwestern edge of the Indus Delta.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_5",
    "topicNo": 5,
    "topicTitle": "Ports in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 5. Ports in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_5_q3",
    "questionText": "Jinnah Naval Base, a major strategic facility of the Pakistan Navy, is located at which coastal town?",
    "options": {
      "A": "Pasni",
      "B": "Ormara",
      "C": "Jiwani",
      "D": "Gadani"
    },
    "correctAnswer": "B",
    "explanation": "Jinnah Naval Base is located at Ormara on the Makran coast of Balochistan.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_5",
    "topicNo": 5,
    "topicTitle": "Ports in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 5. Ports in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_5_q4",
    "questionText": "Where and when was Pakistan's first Dry Port established?",
    "options": {
      "A": "Sialkot (1985)",
      "B": "Lahore (Moghalpura, 1973)",
      "C": "Faisalabad (1990)",
      "D": "Rawalpindi (1978)"
    },
    "correctAnswer": "B",
    "explanation": "Pakistan Railways established the country's first dry port at Moghalpura, Lahore in 1973.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_5",
    "topicNo": 5,
    "topicTitle": "Ports in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 5. Ports in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_6_q1",
    "questionText": "As per the Pakistan Economic Survey 2025–26, Pakistan's total forest area is approximately:",
    "options": {
      "A": "5.23 million hectares",
      "B": "4.11 million hectares",
      "C": "3.22 million hectares",
      "D": "6.50 million hectares"
    },
    "correctAnswer": "B",
    "explanation": "Pakistan's total forest area stands at approximately 4.11 million hectares (~4.7% of total land area).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_6",
    "topicNo": 6,
    "topicTitle": "Forests in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 6. Forests in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_6_q2",
    "questionText": "Which town in Balochistan is famous for housing one of the world's oldest and largest ancient Juniper forests?",
    "options": {
      "A": "Chaman",
      "B": "Ziarat",
      "C": "Turbat",
      "D": "Lasbela"
    },
    "correctAnswer": "B",
    "explanation": "The Ziarat Juniper Forest in Balochistan is the second-largest juniper forest in the world.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_6",
    "topicNo": 6,
    "topicTitle": "Forests in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 6. Forests in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_6_q3",
    "questionText": "Changa Manga, a historic man-made irrigated forest planted in 1866, is located in which district of Punjab?",
    "options": {
      "A": "Chakwal",
      "B": "Kasur",
      "C": "Jhelum",
      "D": "Bahawalpur"
    },
    "correctAnswer": "B",
    "explanation": "Changa Manga forest lies primarily in Kasur District (near Chunian), Punjab.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_6",
    "topicNo": 6,
    "topicTitle": "Forests in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 6. Forests in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_6_q4",
    "questionText": "Which province of Pakistan has the highest percentage of its land area under forest cover?",
    "options": {
      "A": "Punjab",
      "B": "Khyber Pakhtunkhwa",
      "C": "Sindh",
      "D": "Balochistan"
    },
    "correctAnswer": "B",
    "explanation": "Khyber Pakhtunkhwa accounts for the largest share of natural coniferous and alpine forest cover in Pakistan.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_6",
    "topicNo": 6,
    "topicTitle": "Forests in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 6. Forests in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_7_q1",
    "questionText": "Which agreement signed on January 10, 1966 formally ended the 1965 Indo-Pak War?",
    "options": {
      "A": "Simla Agreement",
      "B": "Tashkent Declaration",
      "C": "Karachi Agreement",
      "D": "Lahore Declaration"
    },
    "correctAnswer": "B",
    "explanation": "The Tashkent Declaration was signed on January 10, 1966 by President Ayub Khan and Indian PM Lal Bahadur Shastri.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_7",
    "topicNo": 7,
    "topicTitle": "Wars Fought by Pakistan",
    "subCategory": "PAKISTAN STUDIES: 7. Wars Fought by Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_7_q2",
    "questionText": "Which 1972 accord renamed the 1949 Kashmir Ceasefire Line as the 'Line of Control' (LoC)?",
    "options": {
      "A": "Tashkent Declaration",
      "B": "Simla Agreement",
      "C": "Delhi Pact",
      "D": "Indus Pact"
    },
    "correctAnswer": "B",
    "explanation": "The Simla Agreement (July 2, 1972) converted the Ceasefire Line into the Line of Control (LoC).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_7",
    "topicNo": 7,
    "topicTitle": "Wars Fought by Pakistan",
    "subCategory": "PAKISTAN STUDIES: 7. Wars Fought by Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_7_q3",
    "questionText": "Where was one of the largest tank battles since World War II fought during the September 1965 War?",
    "options": {
      "A": "Wagah Sector",
      "B": "Chawinda (Sialkot Sector)",
      "C": "Sulemanki Sector",
      "D": "Hussainiwala"
    },
    "correctAnswer": "B",
    "explanation": "The Battle of Chawinda in the Sialkot sector (September 1965) saw one of the largest armored engagements since WWII.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_7",
    "topicNo": 7,
    "topicTitle": "Wars Fought by Pakistan",
    "subCategory": "PAKISTAN STUDIES: 7. Wars Fought by Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_7_q4",
    "questionText": "On what date did the Pakistan Armed Forces launch Operation Zarb-e-Azb in North Waziristan?",
    "options": {
      "A": "June 15, 2014",
      "B": "February 22, 2017",
      "C": "December 16, 2014",
      "D": "May 10, 2009"
    },
    "correctAnswer": "A",
    "explanation": "Operation Zarb-e-Azb was launched on June 15, 2014.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_7",
    "topicNo": 7,
    "topicTitle": "Wars Fought by Pakistan",
    "subCategory": "PAKISTAN STUDIES: 7. Wars Fought by Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_8_q1",
    "questionText": "Who became the first President of the Islamic Republic of Pakistan on March 23, 1956?",
    "options": {
      "A": "Khawaja Nazimuddin",
      "B": "Ghulam Muhammad",
      "C": "Major General Iskander Mirza",
      "D": "Field Marshal Ayub Khan"
    },
    "correctAnswer": "C",
    "explanation": "Under the 1956 Constitution, last Governor-General Iskander Mirza became the first President of Pakistan on March 23, 1956.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_8",
    "topicNo": 8,
    "topicTitle": "Presidents, Prime Ministers, Chief Ministers & Governors in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 8. Presidents, Prime Ministers, Chief Ministers & Governors in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_8_q2",
    "questionText": "Who is the first woman in Pakistan's history to serve as Chief Minister of a province?",
    "options": {
      "A": "Benazir Bhutto",
      "B": "Fehmida Mirza",
      "C": "Maryam Nawaz Sharif",
      "D": "Hina Rabbani Khar"
    },
    "correctAnswer": "C",
    "explanation": "Maryam Nawaz Sharif took oath in February 2024 as Chief Minister of Punjab, becoming Pakistan's first female Chief Minister.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_8",
    "topicNo": 8,
    "topicTitle": "Presidents, Prime Ministers, Chief Ministers & Governors in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 8. Presidents, Prime Ministers, Chief Ministers & Governors in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_8_q3",
    "questionText": "Who had the shortest tenure as Prime Minister of Pakistan (only 13 days in December 1971)?",
    "options": {
      "A": "I.I. Chundrigar",
      "B": "Nurul Amin",
      "C": "Malik Feroz Khan Noon",
      "D": "Chaudhry Muhammad Ali"
    },
    "correctAnswer": "B",
    "explanation": "Nurul Amin served as Prime Minister for 13 days (Dec 7–20, 1971); I.I. Chundrigar served ~59 days in 1957.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_8",
    "topicNo": 8,
    "topicTitle": "Presidents, Prime Ministers, Chief Ministers & Governors in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 8. Presidents, Prime Ministers, Chief Ministers & Governors in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_8_q4",
    "questionText": "Who is the current (14th) President of the Islamic Republic of Pakistan?",
    "options": {
      "A": "Dr. Arif Alvi",
      "B": "Mamnoon Hussain",
      "C": "Asif Ali Zardari",
      "D": "Raza Rabbani"
    },
    "correctAnswer": "C",
    "explanation": "Asif Ali Zardari was elected the 14th President of Pakistan in March 2024.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_8",
    "topicNo": 8,
    "topicTitle": "Presidents, Prime Ministers, Chief Ministers & Governors in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 8. Presidents, Prime Ministers, Chief Ministers & Governors in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_9_q1",
    "questionText": "Who was appointed the 30th Chief Justice of Pakistan in October 2024 following the 26th Constitutional Amendment?",
    "options": {
      "A": "Justice Qazi Faez Isa",
      "B": "Justice Mansoor Ali Shah",
      "C": "Justice Yahya Afridi",
      "D": "Justice Munib Akhtar"
    },
    "correctAnswer": "C",
    "explanation": "Justice Yahya Afridi took oath as the 30th Chief Justice of Pakistan on October 26, 2024.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_9",
    "topicNo": 9,
    "topicTitle": "Heads of Institutions (SCP, Senate, NA, State Bank, Army, Air Force, Navy, FIA)",
    "subCategory": "PAKISTAN STUDIES: 9. Heads of Institutions (SCP, Senate, NA, State Bank, Army, Air Force, Navy, FIA)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_9_q2",
    "questionText": "Who was the first Governor of the State Bank of Pakistan when it was inaugurated by Quaid-e-Azam on July 1, 1948?",
    "options": {
      "A": "Abdul Qadir",
      "B": "Zahid Husain",
      "C": "Ghulam Ishaq Khan",
      "D": "Mahbub ul Haq"
    },
    "correctAnswer": "B",
    "explanation": "Zahid Husain served as the first Governor of the State Bank of Pakistan (1948–1953).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_9",
    "topicNo": 9,
    "topicTitle": "Heads of Institutions (SCP, Senate, NA, State Bank, Army, Air Force, Navy, FIA)",
    "subCategory": "PAKISTAN STUDIES: 9. Heads of Institutions (SCP, Senate, NA, State Bank, Army, Air Force, Navy, FIA)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_9_q3",
    "questionText": "Who was the first Chairman of the Senate of Pakistan in 1973?",
    "options": {
      "A": "Ghulam Ishaq Khan",
      "B": "Habibullah Khan",
      "C": "Wasim Sajjad",
      "D": "Farooq Naek"
    },
    "correctAnswer": "B",
    "explanation": "Justice (R) Habibullah Khan served as the first Chairman of the Senate of Pakistan from 1973 to 1977.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_9",
    "topicNo": 9,
    "topicTitle": "Heads of Institutions (SCP, Senate, NA, State Bank, Army, Air Force, Navy, FIA)",
    "subCategory": "PAKISTAN STUDIES: 9. Heads of Institutions (SCP, Senate, NA, State Bank, Army, Air Force, Navy, FIA)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_9_q4",
    "questionText": "Under Section 3(2) of the Federal Investigation Agency (FIA) Act, 1974, who is the executive head of the FIA?",
    "options": {
      "A": "Inspector General of Police",
      "B": "Director-General appointed by the Federal Government",
      "C": "Attorney General for Pakistan",
      "D": "Secretary Interior"
    },
    "correctAnswer": "B",
    "explanation": "Section 3(2) of the FIA Act 1974 provides that the Agency is headed by a Director-General appointed by the Federal Government.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_9",
    "topicNo": 9,
    "topicTitle": "Heads of Institutions (SCP, Senate, NA, State Bank, Army, Air Force, Navy, FIA)",
    "subCategory": "PAKISTAN STUDIES: 9. Heads of Institutions (SCP, Senate, NA, State Bank, Army, Air Force, Navy, FIA)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_10_q1",
    "questionText": "Which Constitutional Amendment abolished the Concurrent Legislative List, merged NWFP's new name as Khyber Pakhtunkhwa, and inserted Article 25A (Right to Education)?",
    "options": {
      "A": "17th Amendment",
      "B": "18th Amendment (2010)",
      "C": "21st Amendment",
      "D": "25th Amendment"
    },
    "correctAnswer": "B",
    "explanation": "The landmark 18th Constitutional Amendment (2010) devolved ministries by abolishing the Concurrent List, renamed KPK, and added Articles 10A, 19A, and 25A.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_10",
    "topicNo": 10,
    "topicTitle": "Constitutional Amendments (Basics) and History",
    "subCategory": "PAKISTAN STUDIES: 10. Constitutional Amendments (Basics) and History",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_10_q2",
    "questionText": "Which Constitutional Amendment merged the Federally Administered Tribal Areas (FATA) with Khyber Pakhtunkhwa in May 2018?",
    "options": {
      "A": "22nd Amendment",
      "B": "24th Amendment",
      "C": "25th Amendment",
      "D": "26th Amendment"
    },
    "correctAnswer": "C",
    "explanation": "The 25th Constitutional Amendment (May 2018) integrated FATA into Khyber Pakhtunkhwa.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_10",
    "topicNo": 10,
    "topicTitle": "Constitutional Amendments (Basics) and History",
    "subCategory": "PAKISTAN STUDIES: 10. Constitutional Amendments (Basics) and History",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_10_q3",
    "questionText": "Under the 26th Constitutional Amendment (October 2024), the tenure of the Chief Justice of Pakistan was fixed at:",
    "options": {
      "A": "5 years",
      "B": "3 years (or until age 65, whichever is earlier)",
      "C": "Until age 68 regardless of years",
      "D": "2 years"
    },
    "correctAnswer": "B",
    "explanation": "The 26th Amendment fixed the CJP's term at a maximum of 3 years (retiring at age 65).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_10",
    "topicNo": 10,
    "topicTitle": "Constitutional Amendments (Basics) and History",
    "subCategory": "PAKISTAN STUDIES: 10. Constitutional Amendments (Basics) and History",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_10_q4",
    "questionText": "When was the Objectives Resolution passed by the First Constituent Assembly of Pakistan?",
    "options": {
      "A": "August 14, 1947",
      "B": "March 12, 1949",
      "C": "March 23, 1956",
      "D": "October 27, 1958"
    },
    "correctAnswer": "B",
    "explanation": "Moved by PM Liaquat Ali Khan, the Objectives Resolution was adopted on March 12, 1949 (now substantive Article 2A of the Constitution).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_10",
    "topicNo": 10,
    "topicTitle": "Constitutional Amendments (Basics) and History",
    "subCategory": "PAKISTAN STUDIES: 10. Constitutional Amendments (Basics) and History",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_11_q1",
    "questionText": "On what date was the Zakat and Ushr Ordinance promulgated in Pakistan?",
    "options": {
      "A": "August 14, 1979",
      "B": "June 20, 1980",
      "C": "March 23, 1981",
      "D": "July 1, 1982"
    },
    "correctAnswer": "B",
    "explanation": "The Zakat and Ushr Ordinance (XVIII of 1980) was promulgated on June 20, 1980.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_11",
    "topicNo": 11,
    "topicTitle": "Islamic Provisions in Pakistan's Constitution and Laws (Zakat Ordinance)",
    "subCategory": "PAKISTAN STUDIES: 11. Islamic Provisions in Pakistan's Constitution and Laws (Zakat Ordinance)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_11_q2",
    "questionText": "Under the Zakat and Ushr Ordinance 1980, what is the rate of Ushr on agricultural land irrigated by natural rain (Barani) versus artificial/canal irrigation?",
    "options": {
      "A": "5% rain-fed, 10% canal-irrigated",
      "B": "10% rain-fed (Barani), 5% artificially irrigated",
      "C": "2.5% on both",
      "D": "20% on both"
    },
    "correctAnswer": "B",
    "explanation": "Following Islamic jurisprudence, Ushr is 10% (one-tenth) on rain-fed land and 5% (one-twentieth, Nisf-Ushr) on artificially irrigated land.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_11",
    "topicNo": 11,
    "topicTitle": "Islamic Provisions in Pakistan's Constitution and Laws (Zakat Ordinance)",
    "subCategory": "PAKISTAN STUDIES: 11. Islamic Provisions in Pakistan's Constitution and Laws (Zakat Ordinance)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_11_q3",
    "questionText": "Under Article 228 of the 1973 Constitution, the Council of Islamic Ideology (CII) consists of how many members?",
    "options": {
      "A": "5 to 10 members",
      "B": "8 to 20 members",
      "C": "12 to 25 members",
      "D": "Exactly 15 members"
    },
    "correctAnswer": "B",
    "explanation": "Article 228(2) stipulates that the Council of Islamic Ideology shall consist of not less than 8 and not more than 20 members.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_11",
    "topicNo": 11,
    "topicTitle": "Islamic Provisions in Pakistan's Constitution and Laws (Zakat Ordinance)",
    "subCategory": "PAKISTAN STUDIES: 11. Islamic Provisions in Pakistan's Constitution and Laws (Zakat Ordinance)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_11_q4",
    "questionText": "Which Article of the 1973 Constitution declares that 'Islam shall be the State religion of Pakistan'?",
    "options": {
      "A": "Article 1",
      "B": "Article 2",
      "C": "Article 25",
      "D": "Article 227"
    },
    "correctAnswer": "B",
    "explanation": "Article 2 of the 1973 Constitution declares Islam to be the State religion of Pakistan.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_11",
    "topicNo": 11,
    "topicTitle": "Islamic Provisions in Pakistan's Constitution and Laws (Zakat Ordinance)",
    "subCategory": "PAKISTAN STUDIES: 11. Islamic Provisions in Pakistan's Constitution and Laws (Zakat Ordinance)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_12_q1",
    "questionText": "Which is the longest National Highway in Pakistan, stretching 1,819 km from Karachi to Torkham?",
    "options": {
      "A": "N-55 (Indus Highway)",
      "B": "N-5 (Grand Trunk / National Highway)",
      "C": "N-35 (Karakoram Highway)",
      "D": "N-10 (Makran Coastal Highway)"
    },
    "correctAnswer": "B",
    "explanation": "National Highway N-5 is Pakistan's longest highway (1,819 km), connecting Karachi to Torkham via Lahore, Rawalpindi, and Peshawar.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_12",
    "topicNo": 12,
    "topicTitle": "Economy of Pakistan (CPEC, Motorways, Highways, Energy, Water, Circular Debt, GDP)",
    "subCategory": "PAKISTAN STUDIES: 12. Economy of Pakistan (CPEC, Motorways, Highways, Energy, Water, Circular Debt, GDP)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_12_q2",
    "questionText": "As per the Pakistan Economic Survey 2025–26, what was Pakistan's per capita income in FY 2025–26 and total installed electricity generation capacity (March 2026)?",
    "options": {
      "A": "US$ 1,751 and 44,398 MW",
      "B": "US$ 1,901 and 49,651 MW",
      "C": "US$ 1,823 and 55,462 MW",
      "D": "US$ 2,100 and 57,785 MW"
    },
    "correctAnswer": "B",
    "explanation": "Per the Economic Survey 2025–26, per capita income rose to US$ 1,901 and installed power capacity stood at 49,651 MW as of March 2026.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_12",
    "topicNo": 12,
    "topicTitle": "Economy of Pakistan (CPEC, Motorways, Highways, Energy, Water, Circular Debt, GDP)",
    "subCategory": "PAKISTAN STUDIES: 12. Economy of Pakistan (CPEC, Motorways, Highways, Energy, Water, Circular Debt, GDP)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_12_q3",
    "questionText": "The China-Pakistan Economic Corridor (CPEC) connects Gwadar Port in Balochistan with which city in China's Xinjiang region?",
    "options": {
      "A": "Urumqi",
      "B": "Kashgar",
      "C": "Shenzhen",
      "D": "Chengdu"
    },
    "correctAnswer": "B",
    "explanation": "CPEC runs from Gwadar Port on the Arabian Sea to Kashgar in China's Xinjiang Uygur Autonomous Region.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_12",
    "topicNo": 12,
    "topicTitle": "Economy of Pakistan (CPEC, Motorways, Highways, Energy, Water, Circular Debt, GDP)",
    "subCategory": "PAKISTAN STUDIES: 12. Economy of Pakistan (CPEC, Motorways, Highways, Energy, Water, Circular Debt, GDP)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_12_q4",
    "questionText": "Which motorway was the first motorway constructed in South Asia, inaugurated in November 1997?",
    "options": {
      "A": "M-1 (Peshawar–Islamabad)",
      "B": "M-2 (Lahore–Islamabad)",
      "C": "M-3 (Lahore–Abdul Hakeem)",
      "D": "M-9 (Karachi–Hyderabad)"
    },
    "correctAnswer": "B",
    "explanation": "The 375-km M-2 Motorway between Lahore and Islamabad (inaugurated in 1997) was South Asia's first motorway.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_12",
    "topicNo": 12,
    "topicTitle": "Economy of Pakistan (CPEC, Motorways, Highways, Energy, Water, Circular Debt, GDP)",
    "subCategory": "PAKISTAN STUDIES: 12. Economy of Pakistan (CPEC, Motorways, Highways, Energy, Water, Circular Debt, GDP)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_13_q1",
    "questionText": "In which year did Quaid-e-Azam Muhammad Ali Jinnah formally join the All-India Muslim League?",
    "options": {
      "A": "1906",
      "B": "1909",
      "C": "1913",
      "D": "1916"
    },
    "correctAnswer": "C",
    "explanation": "Quaid-e-Azam joined the All-India Muslim League in October 1913 while retaining Congress membership until 1920.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_13",
    "topicNo": 13,
    "topicTitle": "Life of Quaid-e-Azam Muhammad Ali Jinnah",
    "subCategory": "PAKISTAN STUDIES: 13. Life of Quaid-e-Azam Muhammad Ali Jinnah",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_13_q2",
    "questionText": "Who conferred the title 'Ambassador of Hindu-Muslim Unity' upon Quaid-e-Azam after the 1916 Lucknow Pact?",
    "options": {
      "A": "Mahatma Gandhi",
      "B": "Sarojini Naidu",
      "C": "Motilal Nehru",
      "D": "Gopal Krishna Gokhale"
    },
    "correctAnswer": "B",
    "explanation": "Sarojini Naidu (and Gokhale) hailed Jinnah as the 'Ambassador of Hindu-Muslim Unity'.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_13",
    "topicNo": 13,
    "topicTitle": "Life of Quaid-e-Azam Muhammad Ali Jinnah",
    "subCategory": "PAKISTAN STUDIES: 13. Life of Quaid-e-Azam Muhammad Ali Jinnah",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_13_q3",
    "questionText": "Why did Quaid-e-Azam resign from the Imperial Legislative Council in 1919?",
    "options": {
      "A": "In protest against the Partition of Bengal",
      "B": "In protest against the draconian Rowlatt Act (Black Act)",
      "C": "Due to the Simon Commission",
      "D": "Over the Cripps Proposals"
    },
    "correctAnswer": "B",
    "explanation": "Jinnah resigned from the Imperial Legislative Council in March 1919 in protest against the Rowlatt Act.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_13",
    "topicNo": 13,
    "topicTitle": "Life of Quaid-e-Azam Muhammad Ali Jinnah",
    "subCategory": "PAKISTAN STUDIES: 13. Life of Quaid-e-Azam Muhammad Ali Jinnah",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_13_q4",
    "questionText": "When did Quaid-e-Azam present his famous Fourteen Points in Delhi?",
    "options": {
      "A": "August 1928",
      "B": "March 28, 1929",
      "C": "March 23, 1940",
      "D": "December 1930"
    },
    "correctAnswer": "B",
    "explanation": "Quaid-e-Azam presented his Fourteen Points on March 28, 1929 in response to the Nehru Report.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_13",
    "topicNo": 13,
    "topicTitle": "Life of Quaid-e-Azam Muhammad Ali Jinnah",
    "subCategory": "PAKISTAN STUDIES: 13. Life of Quaid-e-Azam Muhammad Ali Jinnah",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_14_q1",
    "questionText": "From which German university did Allama Muhammad Iqbal earn his PhD in 1907 for his thesis 'The Development of Metaphysics in Persia'?",
    "options": {
      "A": "Heidelberg University",
      "B": "Munich University (LMU Munich)",
      "C": "Berlin University",
      "D": "Bonn University"
    },
    "correctAnswer": "B",
    "explanation": "Allama Iqbal received his doctorate from Ludwig Maximilian University of Munich in 1907 (having studied at Heidelberg and Cambridge).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_14",
    "topicNo": 14,
    "topicTitle": "Life of Allama Muhammad Iqbal",
    "subCategory": "PAKISTAN STUDIES: 14. Life of Allama Muhammad Iqbal",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_14_q2",
    "questionText": "Which was Allama Iqbal's first published collection of Urdu poetry (1924), and which was his posthumous collection containing both Urdu and Persian verses (1938)?",
    "options": {
      "A": "Bal-e-Jibril and Zarb-e-Kalim",
      "B": "Bang-e-Dra (1924) and Armaghan-e-Hijaz (1938)",
      "C": "Asrar-e-Khudi and Javid Nama",
      "D": "Payam-e-Mashriq and Bang-e-Dra"
    },
    "correctAnswer": "B",
    "explanation": "'Bang-e-Dra' (1924) was his first Urdu collection, while 'Armaghan-e-Hijaz' (1938) was published posthumously in both Urdu and Persian.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_14",
    "topicNo": 14,
    "topicTitle": "Life of Allama Muhammad Iqbal",
    "subCategory": "PAKISTAN STUDIES: 14. Life of Allama Muhammad Iqbal",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_14_q3",
    "questionText": "On what date did Allama Iqbal deliver his landmark Allahabad Presidential Address proposing a consolidated Muslim state in North-West India?",
    "options": {
      "A": "March 23, 1940",
      "B": "December 29, 1930",
      "C": "November 9, 1927",
      "D": "April 21, 1938"
    },
    "correctAnswer": "B",
    "explanation": "Allama Iqbal delivered the 21st Annual Session presidential address of the AIML at Allahabad on December 29, 1930.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_14",
    "topicNo": 14,
    "topicTitle": "Life of Allama Muhammad Iqbal",
    "subCategory": "PAKISTAN STUDIES: 14. Life of Allama Muhammad Iqbal",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_14_q4",
    "questionText": "Which Round Table Conferences in London were attended by Allama Muhammad Iqbal?",
    "options": {
      "A": "First and Second only",
      "B": "Second (1931) and Third (1932) Round Table Conferences",
      "C": "First (1930) only",
      "D": "All three Round Table Conferences"
    },
    "correctAnswer": "B",
    "explanation": "Allama Iqbal attended the Second (1931) and Third (1932) Round Table Conferences in London.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_14",
    "topicNo": 14,
    "topicTitle": "Life of Allama Muhammad Iqbal",
    "subCategory": "PAKISTAN STUDIES: 14. Life of Allama Muhammad Iqbal",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_15_q1",
    "questionText": "At which summit and on what date did Pakistan become a full member of the Shanghai Cooperation Organisation (SCO)?",
    "options": {
      "A": "Tashkent Summit, June 2016",
      "B": "Astana Summit, June 9, 2017",
      "C": "Qingdao Summit, June 2018",
      "D": "Samarkand Summit, September 2022"
    },
    "correctAnswer": "B",
    "explanation": "Pakistan and India were admitted as full members of the SCO at the Astana Summit in Kazakhstan on June 9, 2017.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_15",
    "topicNo": 15,
    "topicTitle": "Pakistan's International Treaties & Blocs (CENTO, SCO, SAARC, ECO, SEATO, OIC)",
    "subCategory": "PAKISTAN STUDIES: 15. Pakistan's International Treaties & Blocs (CENTO, SCO, SAARC, ECO, SEATO, OIC)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_15_q2",
    "questionText": "Regional Cooperation for Development (RCD) was established in July 1964 by Pakistan, Iran, and Turkey and was renamed in 1985 as:",
    "options": {
      "A": "CENTO",
      "B": "Economic Cooperation Organization (ECO)",
      "C": "D-8 Organization",
      "D": "SAARC"
    },
    "correctAnswer": "B",
    "explanation": "RCD (1964) was restructured and renamed the Economic Cooperation Organization (ECO) in 1985, with headquarters in Tehran.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_15",
    "topicNo": 15,
    "topicTitle": "Pakistan's International Treaties & Blocs (CENTO, SCO, SAARC, ECO, SEATO, OIC)",
    "subCategory": "PAKISTAN STUDIES: 15. Pakistan's International Treaties & Blocs (CENTO, SCO, SAARC, ECO, SEATO, OIC)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_15_q3",
    "questionText": "In which year did Pakistan withdraw from the Baghdad Pact / CENTO?",
    "options": {
      "A": "1971",
      "B": "1973",
      "C": "1979",
      "D": "1985"
    },
    "correctAnswer": "C",
    "explanation": "Pakistan withdrew from SEATO in 1972/73 and from CENTO in March 1979 following the Iranian Revolution.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_15",
    "topicNo": 15,
    "topicTitle": "Pakistan's International Treaties & Blocs (CENTO, SCO, SAARC, ECO, SEATO, OIC)",
    "subCategory": "PAKISTAN STUDIES: 15. Pakistan's International Treaties & Blocs (CENTO, SCO, SAARC, ECO, SEATO, OIC)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_15_q4",
    "questionText": "Where was SAARC founded on December 8, 1985, and where is its permanent Secretariat located?",
    "options": {
      "A": "Founded in Kathmandu; Secretariat in Dhaka",
      "B": "Founded in Dhaka; Secretariat in Kathmandu",
      "C": "Founded in Islamabad; Secretariat in Colombo",
      "D": "Founded in New Delhi; Secretariat in Kathmandu"
    },
    "correctAnswer": "B",
    "explanation": "The SAARC Charter was signed in Dhaka on December 8, 1985, and the SAARC Secretariat was established in Kathmandu, Nepal in 1987.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_15",
    "topicNo": 15,
    "topicTitle": "Pakistan's International Treaties & Blocs (CENTO, SCO, SAARC, ECO, SEATO, OIC)",
    "subCategory": "PAKISTAN STUDIES: 15. Pakistan's International Treaties & Blocs (CENTO, SCO, SAARC, ECO, SEATO, OIC)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_16_q1",
    "questionText": "Who hosted the historic December 30, 1906 Dhaka session and moved the resolution for the founding of the All-India Muslim League?",
    "options": {
      "A": "Sir Syed Ahmad Khan",
      "B": "Nawab Salimullah Khan of Dhaka",
      "C": "Nawab Mohsin-ul-Mulk",
      "D": "Maulana Zafar Ali Khan"
    },
    "correctAnswer": "B",
    "explanation": "Nawab Salimullah Khan of Dhaka hosted the conference at Shahbagh/Ahsan Manzil and moved the resolution founding the AIML on December 30, 1906.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_16",
    "topicNo": 16,
    "topicTitle": "Main Events of Pakistan Movement (1905–1932)",
    "subCategory": "PAKISTAN STUDIES: 16. Main Events of Pakistan Movement (1905–1932)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_16_q2",
    "questionText": "The Partition of Bengal was enforced on October 16, 1905 by which Viceroy, and annulled on December 12, 1911 during the tenure of which Viceroy?",
    "options": {
      "A": "Lord Minto and Lord Chelmsford",
      "B": "Lord Curzon (1905) and Lord Hardinge (1911)",
      "C": "Lord Ripon and Lord Curzon",
      "D": "Lord Wavell and Lord Mountbatten"
    },
    "correctAnswer": "B",
    "explanation": "Lord Curzon partitioned Bengal in 1905, and King George V announced its annulment at the 1911 Delhi Durbar during Lord Hardinge's viceroyalty.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_16",
    "topicNo": 16,
    "topicTitle": "Main Events of Pakistan Movement (1905–1932)",
    "subCategory": "PAKISTAN STUDIES: 16. Main Events of Pakistan Movement (1905–1932)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_16_q3",
    "questionText": "In which historic agreement of December 1916 did the Indian National Congress officially accept the Muslim demand for separate electorates?",
    "options": {
      "A": "Delhi Proposals",
      "B": "Lucknow Pact",
      "C": "Gandhi-Irwin Pact",
      "D": "Poona Pact"
    },
    "correctAnswer": "B",
    "explanation": "In the December 1916 Lucknow Pact, Congress and the Muslim League agreed on separate electorates and constitutional weightage.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_16",
    "topicNo": 16,
    "topicTitle": "Main Events of Pakistan Movement (1905–1932)",
    "subCategory": "PAKISTAN STUDIES: 16. Main Events of Pakistan Movement (1905–1932)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_16_q4",
    "questionText": "Why did both the Indian National Congress and the Jinnah faction of the Muslim League boycott the Simon Commission (1927–1928)?",
    "options": {
      "A": "Because it proposed immediate partition",
      "B": "Because all seven of its members were British parliamentarians with zero Indian representation",
      "C": "Because it abolished provincial assemblies",
      "D": "Because it was led by Lord Mountbatten"
    },
    "correctAnswer": "B",
    "explanation": "Chaired by Sir John Simon, the seven-member statutory commission included no Indian member, prompting a nationwide boycott.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_16",
    "topicNo": 16,
    "topicTitle": "Main Events of Pakistan Movement (1905–1932)",
    "subCategory": "PAKISTAN STUDIES: 16. Main Events of Pakistan Movement (1905–1932)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_17_q1",
    "questionText": "Who moved the historic Lahore Resolution on March 23, 1940 at Minto Park, Lahore?",
    "options": {
      "A": "Quaid-e-Azam Muhammad Ali Jinnah",
      "B": "A.K. Fazlul Huq (Sher-e-Bangla)",
      "C": "Liaquat Ali Khan",
      "D": "Chaudhry Khaliquzzaman"
    },
    "correctAnswer": "B",
    "explanation": "Bengal Premier A.K. Fazlul Huq moved the Lahore Resolution on March 23, 1940.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_17",
    "topicNo": 17,
    "topicTitle": "1937 Elections, Lahore Resolution, 1945–46 Elections & Partition Plan (3rd June 1947)",
    "subCategory": "PAKISTAN STUDIES: 17. 1937 Elections, Lahore Resolution, 1945–46 Elections & Partition Plan (3rd June 1947)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_17_q2",
    "questionText": "When did the All-India Muslim League observe the 'Day of Deliverance' (Youm-e-Nijat) following the resignation of Congress provincial ministries?",
    "options": {
      "A": "October 22, 1939",
      "B": "December 22, 1939",
      "C": "March 23, 1940",
      "D": "August 16, 1946"
    },
    "correctAnswer": "B",
    "explanation": "On Quaid-e-Azam's call, Muslims observed the Day of Deliverance on December 22, 1939.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_17",
    "topicNo": 17,
    "topicTitle": "1937 Elections, Lahore Resolution, 1945–46 Elections & Partition Plan (3rd June 1947)",
    "subCategory": "PAKISTAN STUDIES: 17. 1937 Elections, Lahore Resolution, 1945–46 Elections & Partition Plan (3rd June 1947)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_17_q3",
    "questionText": "In the December 1945 Central Legislative Assembly elections, how many reserved Muslim seats did the All-India Muslim League win?",
    "options": {
      "A": "25 out of 30",
      "B": "28 out of 30",
      "C": "30 out of 30",
      "D": "29 out of 30"
    },
    "correctAnswer": "C",
    "explanation": "The All-India Muslim League swept all 30 out of 30 reserved Muslim seats in the Central Legislative Assembly.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_17",
    "topicNo": 17,
    "topicTitle": "1937 Elections, Lahore Resolution, 1945–46 Elections & Partition Plan (3rd June 1947)",
    "subCategory": "PAKISTAN STUDIES: 17. 1937 Elections, Lahore Resolution, 1945–46 Elections & Partition Plan (3rd June 1947)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_17_q4",
    "questionText": "Who were the three British Cabinet Ministers comprising the 1946 Cabinet Mission to India?",
    "options": {
      "A": "Lord Wavell, Lord Mountbatten, and Clement Attlee",
      "B": "Lord Pethick-Lawrence, Sir Stafford Cripps, and A.V. Alexander",
      "C": "Sir John Simon, Ramsay MacDonald, and Lord Irwin",
      "D": "Sir Cyril Radcliffe, Stafford Cripps, and Lord Ismay"
    },
    "correctAnswer": "B",
    "explanation": "The 1946 Cabinet Mission consisted of Secretary of State Lord Pethick-Lawrence, Sir Stafford Cripps, and First Lord of the Admiralty A.V. Alexander.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_17",
    "topicNo": 17,
    "topicTitle": "1937 Elections, Lahore Resolution, 1945–46 Elections & Partition Plan (3rd June 1947)",
    "subCategory": "PAKISTAN STUDIES: 17. 1937 Elections, Lahore Resolution, 1945–46 Elections & Partition Plan (3rd June 1947)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_18_q1",
    "questionText": "At the 2024 Paris Olympics, Arshad Nadeem won Pakistan's first-ever individual Olympic Gold medal in Men's Javelin Throw with an Olympic record distance of:",
    "options": {
      "A": "89.45 meters",
      "B": "90.18 meters",
      "C": "92.97 meters",
      "D": "94.12 meters"
    },
    "correctAnswer": "C",
    "explanation": "Arshad Nadeem threw 92.97 meters on August 8, 2024 in Paris, setting a new Olympic record and winning gold.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_18",
    "topicNo": 18,
    "topicTitle": "Sports in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 18. Sports in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_18_q2",
    "questionText": "How many times has Pakistan won the Men's FIH Hockey World Cup (the most by any nation in history)?",
    "options": {
      "A": "2 times",
      "B": "3 times",
      "C": "4 times (1971, 1978, 1982, 1994)",
      "D": "5 times"
    },
    "correctAnswer": "C",
    "explanation": "Pakistan holds the record with 4 Hockey World Cup titles: 1971, 1978, 1982, and 1994.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_18",
    "topicNo": 18,
    "topicTitle": "Sports in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 18. Sports in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_18_q3",
    "questionText": "In which Olympic Games did Pakistan win its first-ever Olympic Gold medal (in Field Hockey)?",
    "options": {
      "A": "1956 Melbourne",
      "B": "1960 Rome",
      "C": "1968 Mexico City",
      "D": "1984 Los Angeles"
    },
    "correctAnswer": "B",
    "explanation": "Pakistan defeated India 1–0 at the 1960 Rome Olympics to win its first Olympic gold medal.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_18",
    "topicNo": 18,
    "topicTitle": "Sports in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 18. Sports in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_18_q4",
    "questionText": "Which Pakistani squash legend won the World Open Squash Championship a record 8 times?",
    "options": {
      "A": "Hashim Khan",
      "B": "Jahangir Khan",
      "C": "Jansher Khan",
      "D": "Qamar Zaman"
    },
    "correctAnswer": "C",
    "explanation": "Jansher Khan won the World Open 8 times (and British Open 6 times), whereas Jahangir Khan won the British Open 10 times (and World Open 6 times).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_18",
    "topicNo": 18,
    "topicTitle": "Sports in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 18. Sports in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_19_q1",
    "questionText": "Who designed the National Flag of Pakistan, and who composed the tune (music) of the National Anthem?",
    "options": {
      "A": "Hafeez Jalandhari and Amiruddin Kidwai",
      "B": "Amiruddin Kidwai (Flag) and Ahmed G. Chagla (Anthem Music)",
      "C": "Chaudhry Rehmat Ali and Hafeez Jalandhari",
      "D": "Abdur Rahman Chughtai and Sohail Rana"
    },
    "correctAnswer": "B",
    "explanation": "Amiruddin Kidwai designed the National Flag; Ahmed G. Chagla composed the anthem music in 1949, and Hafeez Jalandhari wrote the lyrics in 1952.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_19",
    "topicNo": 19,
    "topicTitle": "National Symbols Including Military Awards",
    "subCategory": "PAKISTAN STUDIES: 19. National Symbols Including Military Awards",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_19_q2",
    "questionText": "Which four agricultural crops are depicted inside the four quarters of the shield on Pakistan's State Emblem?",
    "options": {
      "A": "Wheat, Rice, Sugarcane, and Maize",
      "B": "Cotton, Wheat, Tea, and Jute",
      "C": "Cotton, Rice, Tobacco, and Wheat",
      "D": "Wheat, Barley, Dates, and Cotton"
    },
    "correctAnswer": "B",
    "explanation": "Pakistan's State Emblem shield displays Cotton, Wheat, Tea, and Jute.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_19",
    "topicNo": 19,
    "topicTitle": "National Symbols Including Military Awards",
    "subCategory": "PAKISTAN STUDIES: 19. National Symbols Including Military Awards",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_19_q3",
    "questionText": "Who was the first recipient of the Nishan-e-Haider (martyred in Kashmir in July 1948), and who is the youngest and only Pakistan Air Force recipient?",
    "options": {
      "A": "Major Aziz Bhatti and Major Shabbir Sharif",
      "B": "Captain Muhammad Sarwar (1st) and Pilot Officer Rashid Minhas (youngest / only PAF)",
      "C": "Major Tufail Muhammad and Captain Karnal Sher Khan",
      "D": "Sowar Muhammad Hussain and Havildar Lalak Jan"
    },
    "correctAnswer": "B",
    "explanation": "Captain Muhammad Sarwar Shaheed (1948) was the first recipient; Pilot Officer Rashid Minhas Shaheed (age 20, 1971) is the youngest and sole PAF recipient.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_19",
    "topicNo": 19,
    "topicTitle": "National Symbols Including Military Awards",
    "subCategory": "PAKISTAN STUDIES: 19. National Symbols Including Military Awards",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_19_q4",
    "questionText": "What are the National Tree and the National Animal of Pakistan?",
    "options": {
      "A": "Banyan Tree and Bengal Tiger",
      "B": "Deodar (Cedrus deodara) and Markhor",
      "C": "Neem Tree and Snow Leopard",
      "D": "Chinar Tree and Chinkara"
    },
    "correctAnswer": "B",
    "explanation": "Deodar is the National Tree and the flare-horned Markhor is the National Animal of Pakistan.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_19",
    "topicNo": 19,
    "topicTitle": "National Symbols Including Military Awards",
    "subCategory": "PAKISTAN STUDIES: 19. National Symbols Including Military Awards",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_20_q1",
    "questionText": "Under which treaty signed on March 16, 1846 did the British East India Company sell Jammu and Kashmir to Dogra ruler Gulab Singh for 7.5 million Nanakshahi rupees?",
    "options": {
      "A": "Treaty of Lahore",
      "B": "Treaty of Amritsar",
      "C": "Treaty of Gandamak",
      "D": "Treaty of Rawalpindi"
    },
    "correctAnswer": "B",
    "explanation": "The Treaty of Amritsar (March 16, 1846) transferred Kashmir to Maharaja Gulab Singh for 7.5 million Nanakshahi rupees.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_20",
    "topicNo": 20,
    "topicTitle": "Kashmir Problem",
    "subCategory": "PAKISTAN STUDIES: 20. Kashmir Problem",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_20_q2",
    "questionText": "Which landmark United Nations Security Council Resolution adopted on April 21, 1948 called for a free and impartial plebiscite in Jammu and Kashmir?",
    "options": {
      "A": "UNSC Resolution 39",
      "B": "UNSC Resolution 47",
      "C": "UNSC Resolution 242",
      "D": "UNSC Resolution 1325"
    },
    "correctAnswer": "B",
    "explanation": "UNSC Resolution 47 (April 21, 1948), reinforced by the UNCIP resolutions of Aug 13, 1948 and Jan 5, 1949, mandated a UN-supervised plebiscite.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_20",
    "topicNo": 20,
    "topicTitle": "Kashmir Problem",
    "subCategory": "PAKISTAN STUDIES: 20. Kashmir Problem",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_20_q3",
    "questionText": "On what date did India unilaterally revoke Articles 370 and 35A of the Indian Constitution, commemorated annually in Pakistan as 'Youm-e-Istehsal'?",
    "options": {
      "A": "February 5, 2019",
      "B": "August 5, 2019",
      "C": "October 27, 2019",
      "D": "July 13, 2020"
    },
    "correctAnswer": "B",
    "explanation": "India revoked Article 370 and 35A on August 5, 2019, which Pakistan observes as Youm-e-Istehsal (Day of Exploitation).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_20",
    "topicNo": 20,
    "topicTitle": "Kashmir Problem",
    "subCategory": "PAKISTAN STUDIES: 20. Kashmir Problem",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_20_q4",
    "questionText": "Why is October 27 observed every year as 'Kashmir Black Day'?",
    "options": {
      "A": "Signing of the Treaty of Amritsar",
      "B": "Landing of Indian military forces in Srinagar in 1947 against the will of the Kashmiri people",
      "C": "Martyrdom of Burhan Wani",
      "D": "Abrogation of Article 370"
    },
    "correctAnswer": "B",
    "explanation": "On October 27, 1947, Indian troops air-landed in Srinagar to occupy Jammu & Kashmir.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_20",
    "topicNo": 20,
    "topicTitle": "Kashmir Problem",
    "subCategory": "PAKISTAN STUDIES: 20. Kashmir Problem",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_21_q1",
    "questionText": "Which of the following is a 'Rabi' crop (sown in October–December and harvested in April–May) in Pakistan?",
    "options": {
      "A": "Cotton",
      "B": "Rice",
      "C": "Wheat",
      "D": "Sugarcane"
    },
    "correctAnswer": "C",
    "explanation": "Wheat (along with gram, barley, and mustard) is a winter Rabi crop; Cotton, Rice, Sugarcane, and Maize are summer Kharif crops.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_21",
    "topicNo": 21,
    "topicTitle": "Agriculture in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 21. Agriculture in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_21_q2",
    "questionText": "Which is the oldest and largest barrage network on the Indus River in Sindh, commissioned in January 1932 (originally named Lloyd Barrage)?",
    "options": {
      "A": "Guddu Barrage",
      "B": "Sukkur Barrage",
      "C": "Kotri Barrage",
      "D": "Taunsa Barrage"
    },
    "correctAnswer": "B",
    "explanation": "Sukkur Barrage (Lloyd Barrage, 1932) feeds 7 major canals including the Nara Canal, the longest canal in Pakistan.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_21",
    "topicNo": 21,
    "topicTitle": "Agriculture in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 21. Agriculture in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_21_q3",
    "questionText": "Under the Indus Waters Treaty (1960), which three Western Rivers were allocated to Pakistan for unrestricted use?",
    "options": {
      "A": "Ravi, Beas, and Sutlej",
      "B": "Indus, Jhelum, and Chenab",
      "C": "Indus, Ravi, and Sutlej",
      "D": "Kabul, Chenab, and Ravi"
    },
    "correctAnswer": "B",
    "explanation": "The three Western Rivers (Indus, Jhelum, Chenab) were allocated to Pakistan, while the three Eastern Rivers (Ravi, Beas, Sutlej) went to India.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_21",
    "topicNo": 21,
    "topicTitle": "Agriculture in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 21. Agriculture in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_21_q4",
    "questionText": "Which canal, originating from Sukkur Barrage, is the longest irrigation canal in Pakistan?",
    "options": {
      "A": "Rohri Canal",
      "B": "Nara Canal",
      "C": "Upper Chenab Canal",
      "D": "Thal Canal"
    },
    "correctAnswer": "B",
    "explanation": "The Nara Canal (~364 km / 226 miles), off-taking from the left bank of Sukkur Barrage, is the longest canal in Pakistan.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_21",
    "topicNo": 21,
    "topicTitle": "Agriculture in Pakistan",
    "subCategory": "PAKISTAN STUDIES: 21. Agriculture in Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_22_q1",
    "questionText": "For which breakthrough in theoretical physics was Dr. Abdus Salam awarded the 1979 Nobel Prize in Physics?",
    "options": {
      "A": "Discovery of the neutron",
      "B": "Electroweak Unification Theory (unifying electromagnetic and weak nuclear forces)",
      "C": "Photoelectric effect",
      "D": "Quantum chromodynamics"
    },
    "correctAnswer": "B",
    "explanation": "Dr. Abdus Salam shared the 1979 Nobel Prize in Physics with Steven Weinberg and Sheldon Glashow for the electroweak unification theory.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_22",
    "topicNo": 22,
    "topicTitle": "Scientists in Pakistan Including Famous Personalities",
    "subCategory": "PAKISTAN STUDIES: 22. Scientists in Pakistan Including Famous Personalities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_22_q2",
    "questionText": "Which renowned Pakistani organic chemist isolated the anti-arrhythmic alkaloid 'Ajmaline' from Rauwolfia serpentina (Chota Chand) and founded the HEJ Research Institute?",
    "options": {
      "A": "Dr. Atta-ur-Rahman",
      "B": "Dr. Salimuzzaman Siddiqui",
      "C": "Dr. Munir Ahmad Khan",
      "D": "Dr. Raziuddin Siddiqui"
    },
    "correctAnswer": "B",
    "explanation": "Dr. Salimuzzaman Siddiqui isolated Ajmaline (named after Hakim Ajmal Khan) in 1931 and founded the HEJ Research Institute at Karachi University.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_22",
    "topicNo": 22,
    "topicTitle": "Scientists in Pakistan Including Famous Personalities",
    "subCategory": "PAKISTAN STUDIES: 22. Scientists in Pakistan Including Famous Personalities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_22_q3",
    "questionText": "Who led the Pakistan Atomic Energy Commission (PAEC) diagnostic and firing team at the Chagai nuclear tests on May 28, 1998?",
    "options": {
      "A": "Dr. Ishfaq Ahmad and Dr. Samar Mubarakmand",
      "B": "Dr. Abdus Salam",
      "C": "Dr. Salimuzzaman Siddiqui",
      "D": "Dr. Pervez Hoodbhoy"
    },
    "correctAnswer": "A",
    "explanation": "PAEC Chairman Dr. Ishfaq Ahmad and Member (Technical) Dr. Samar Mubarakmand supervised the Chagai nuclear tests alongside Dr. A.Q. Khan.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_22",
    "topicNo": 22,
    "topicTitle": "Scientists in Pakistan Including Famous Personalities",
    "subCategory": "PAKISTAN STUDIES: 22. Scientists in Pakistan Including Famous Personalities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_22_q4",
    "questionText": "Dr. Ruth Pfau, who dedicated over 55 years of her life in Pakistan and gained control over which disease in 1996, was originally from which country?",
    "options": {
      "A": "Switzerland; Polio",
      "B": "Germany; Leprosy",
      "C": "Austria; Tuberculosis",
      "D": "France; Malaria"
    },
    "correctAnswer": "B",
    "explanation": "German physician Dr. Ruth Pfau (Marie Adelaide Leprosy Centre, Karachi) spearheaded Pakistan's leprosy control program.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_22",
    "topicNo": 22,
    "topicTitle": "Scientists in Pakistan Including Famous Personalities",
    "subCategory": "PAKISTAN STUDIES: 22. Scientists in Pakistan Including Famous Personalities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_23_q1",
    "questionText": "Who is the author of the famous biography 'Jinnah of Pakistan' (1984), which opens with the quote: 'Few individuals significantly alter the course of history...'?",
    "options": {
      "A": "Hector Bolitho",
      "B": "Stanley Wolpert",
      "C": "Stephen P. Cohen",
      "D": "Anatol Lieven"
    },
    "correctAnswer": "B",
    "explanation": "American historian Stanley Wolpert authored 'Jinnah of Pakistan' (1984).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_23",
    "topicNo": 23,
    "topicTitle": "Books About Pakistan",
    "subCategory": "PAKISTAN STUDIES: 23. Books About Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_23_q2",
    "questionText": "Which former Prime Minister of Pakistan authored the landmark historical book 'The Emergence of Pakistan' (1967)?",
    "options": {
      "A": "Liaquat Ali Khan",
      "B": "Chaudhry Muhammad Ali",
      "C": "Feroz Khan Noon",
      "D": "Zulfikar Ali Bhutto"
    },
    "correctAnswer": "B",
    "explanation": "Former Prime Minister Chaudhry Muhammad Ali (architect of the 1956 Constitution) wrote 'The Emergence of Pakistan'.",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_23",
    "topicNo": 23,
    "topicTitle": "Books About Pakistan",
    "subCategory": "PAKISTAN STUDIES: 23. Books About Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_23_q3",
    "questionText": "Who authored the political autobiography 'Friends Not Masters' and who wrote 'The Myth of Independence'?",
    "options": {
      "A": "Z.A. Bhutto and Ayub Khan",
      "B": "Field Marshal Ayub Khan ('Friends Not Masters') and Zulfikar Ali Bhutto ('The Myth of Independence')",
      "C": "Iskander Mirza and Benazir Bhutto",
      "D": "Pervez Musharraf and Imran Khan"
    },
    "correctAnswer": "B",
    "explanation": "Ayub Khan authored 'Friends Not Masters' (1967), and Zulfikar Ali Bhutto wrote 'The Myth of Independence' (1969).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_23",
    "topicNo": 23,
    "topicTitle": "Books About Pakistan",
    "subCategory": "PAKISTAN STUDIES: 23. Books About Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_pak_23_q4",
    "questionText": "Who wrote the famous scholarly works 'The Spirit of Islam' and 'A Short History of the Saracens'?",
    "options": {
      "A": "Sir Syed Ahmad Khan",
      "B": "Justice Syed Ameer Ali",
      "C": "Allama Shibli Nomani",
      "D": "Maulana Abul Kalam Azad"
    },
    "correctAnswer": "B",
    "explanation": "Justice Syed Ameer Ali authored both 'The Spirit of Islam' (1891) and 'A Short History of the Saracens' (1899).",
    "sectionId": "pak_studies",
    "sectionTitle": "PAKISTAN STUDIES",
    "topicId": "pak_23",
    "topicNo": 23,
    "topicTitle": "Books About Pakistan",
    "subCategory": "PAKISTAN STUDIES: 23. Books About Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_1_q1",
    "questionText": "A can complete an investigation file in 12 days and B can complete the same work in 18 days. Working together, in how many days will they finish it?",
    "options": {
      "A": "6.5 days",
      "B": "7.2 days",
      "C": "8.0 days",
      "D": "9.0 days"
    },
    "correctAnswer": "B",
    "explanation": "Time together = (12 × 18) / (12 + 18) = 216 / 30 = 7.2 days.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_1",
    "topicNo": 1,
    "topicTitle": "Word Problems",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 1. Word Problems",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_1_q2",
    "questionText": "An officer walks 10 km North, then 6 km South, and finally 3 km East. How far and in which direction is he from his starting point?",
    "options": {
      "A": "5 km North-East",
      "B": "7 km North-East",
      "C": "5 km South-West",
      "D": "13 km East"
    },
    "correctAnswer": "A",
    "explanation": "Net North = 10 - 6 = 4 km; East = 3 km. Distance = √(4² + 3²) = 5 km North-East.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_1",
    "topicNo": 1,
    "topicTitle": "Word Problems",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 1. Word Problems",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_1_q3",
    "questionText": "A train 150 meters long is running at a speed of 54 km/h. How much time will it take to cross a stationary pole?",
    "options": {
      "A": "8 seconds",
      "B": "10 seconds",
      "C": "12 seconds",
      "D": "15 seconds"
    },
    "correctAnswer": "B",
    "explanation": "Speed in m/s = 54 × (5/18) = 15 m/s. Time = 150 m / 15 m/s = 10 seconds.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_1",
    "topicNo": 1,
    "topicTitle": "Word Problems",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 1. Word Problems",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_1_q4",
    "questionText": "In a batch of 45 trainees, Kashif ranks 15th from the top. What is his rank from the bottom?",
    "options": {
      "A": "30th",
      "B": "31st",
      "C": "32nd",
      "D": "29th"
    },
    "correctAnswer": "B",
    "explanation": "Rank from bottom = Total - Top Rank + 1 = 45 - 15 + 1 = 31st.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_1",
    "topicNo": 1,
    "topicTitle": "Word Problems",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 1. Word Problems",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_2_q1",
    "questionText": "The average age of 24 students is 15 years. When the instructor's age is included, the average increases by 1 year. What is the instructor's age?",
    "options": {
      "A": "39 years",
      "B": "40 years",
      "C": "41 years",
      "D": "45 years"
    },
    "correctAnswer": "B",
    "explanation": "24 × 15 = 360; 25 × 16 = 400. Instructor's age = 400 - 360 = 40 years.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_2",
    "topicNo": 2,
    "topicTitle": "Arithmetic Questions",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 2. Arithmetic Questions",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_2_q2",
    "questionText": "What is the 25th term of the arithmetic sequence: 7, 12, 17, 22, 27, ...?",
    "options": {
      "A": "122",
      "B": "127",
      "C": "132",
      "D": "137"
    },
    "correctAnswer": "B",
    "explanation": "a_25 = 7 + (25 - 1) × 5 = 7 + 120 = 127.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_2",
    "topicNo": 2,
    "topicTitle": "Arithmetic Questions",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 2. Arithmetic Questions",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_2_q3",
    "questionText": "Evaluate using BODMAS: (0.072 ÷ 0.009) × (0.25 – 0.65) + 5.4",
    "options": {
      "A": "3.2",
      "B": "–2.2",
      "C": "2.2",
      "D": "8.6"
    },
    "correctAnswer": "C",
    "explanation": "(0.072 ÷ 0.009) = 8; (0.25 - 0.65) = -0.4; 8 × (-0.4) + 5.4 = -3.2 + 5.4 = 2.2.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_2",
    "topicNo": 2,
    "topicTitle": "Arithmetic Questions",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 2. Arithmetic Questions",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_2_q4",
    "questionText": "If the price of an item is increased by 20% and then decreased by 20%, the net change in price is:",
    "options": {
      "A": "No change (0%)",
      "B": "4% decrease",
      "C": "4% increase",
      "D": "2% decrease"
    },
    "correctAnswer": "B",
    "explanation": "Net change = +20 - 20 + (20 × -20)/100 = -4% (a 4% decrease).",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_2",
    "topicNo": 2,
    "topicTitle": "Arithmetic Questions",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 2. Arithmetic Questions",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_3_q1",
    "questionText": "If 'LIGHT' is coded as 'MJHIU', how is 'FRAME' coded in that same code?",
    "options": {
      "A": "GSBNF",
      "B": "EQZLD",
      "C": "GSBNE",
      "D": "HTCOG"
    },
    "correctAnswer": "A",
    "explanation": "Each letter shifts +1 forward: F→G, R→S, A→B, M→N, E→F = GSBNF.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_3",
    "topicNo": 3,
    "topicTitle": "Diagnostic Tests (Logical Deduction, Coding-Decoding, Series & Syllogisms)",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 3. Diagnostic Tests (Logical Deduction, Coding-Decoding, Series & Syllogisms)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_3_q2",
    "questionText": "What is the next number in the diagnostic number series: 3, 8, 18, 38, 78, ?",
    "options": {
      "A": "148",
      "B": "156",
      "C": "158",
      "D": "168"
    },
    "correctAnswer": "C",
    "explanation": "Rule: ×2 + 2 (or differences doubling +5, +10, +20, +40, +80): 78 × 2 + 2 = 158.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_3",
    "topicNo": 3,
    "topicTitle": "Diagnostic Tests (Logical Deduction, Coding-Decoding, Series & Syllogisms)",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 3. Diagnostic Tests (Logical Deduction, Coding-Decoding, Series & Syllogisms)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_3_q3",
    "questionText": "At 3:30, what is the acute angle between the hour hand and the minute hand of a clock?",
    "options": {
      "A": "60°",
      "B": "75°",
      "C": "80°",
      "D": "90°"
    },
    "correctAnswer": "B",
    "explanation": "|30(3) - 5.5(30)| = |90 - 165| = 75°.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_3",
    "topicNo": 3,
    "topicTitle": "Diagnostic Tests (Logical Deduction, Coding-Decoding, Series & Syllogisms)",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 3. Diagnostic Tests (Logical Deduction, Coding-Decoding, Series & Syllogisms)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_3_q4",
    "questionText": "A cube painted blue on all faces is cut into 64 equal small cubes. How many small cubes have NO face painted?",
    "options": {
      "A": "4",
      "B": "8",
      "C": "16",
      "D": "24"
    },
    "correctAnswer": "B",
    "explanation": "Since n³ = 64 => n = 4. Unpainted inner cubes = (n - 2)³ = (4 - 2)³ = 8.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_3",
    "topicNo": 3,
    "topicTitle": "Diagnostic Tests (Logical Deduction, Coding-Decoding, Series & Syllogisms)",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 3. Diagnostic Tests (Logical Deduction, Coding-Decoding, Series & Syllogisms)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_4_q1",
    "questionText": "In a pie chart representing an agency's annual budget of Rs. 720 million, if Cybercrime Operations receive 25% of the budget, what is the central angle of that sector?",
    "options": {
      "A": "45°",
      "B": "75°",
      "C": "90°",
      "D": "108°"
    },
    "correctAnswer": "C",
    "explanation": "25% of 360° = 0.25 × 360° = 90°.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_4",
    "topicNo": 4,
    "topicTitle": "Graphs & Data Interpretation",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 4. Graphs & Data Interpretation",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_4_q2",
    "questionText": "On a velocity-time (v–t) graph, what does the area enclosed under the line/curve represent?",
    "options": {
      "A": "Acceleration",
      "B": "Total distance (displacement) covered",
      "C": "Rate of change of momentum",
      "D": "Instantaneous speed"
    },
    "correctAnswer": "B",
    "explanation": "On a velocity-time graph, the gradient represents acceleration while the area under the curve represents displacement/distance.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_4",
    "topicNo": 4,
    "topicTitle": "Graphs & Data Interpretation",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 4. Graphs & Data Interpretation",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_4_q3",
    "questionText": "What is the slope (gradient) of a straight line passing through the points (2, 5) and (6, 17) on a Cartesian graph?",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "6"
    },
    "correctAnswer": "B",
    "explanation": "Slope m = (17 - 5) / (6 - 2) = 12 / 4 = 3.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_4",
    "topicNo": 4,
    "topicTitle": "Graphs & Data Interpretation",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 4. Graphs & Data Interpretation",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_4_q4",
    "questionText": "If 18% of candidates in a circular pie-chart qualified for the interview, what central angle in degrees represents the qualified candidates?",
    "options": {
      "A": "54.0°",
      "B": "64.8°",
      "C": "72.0°",
      "D": "68.4°"
    },
    "correctAnswer": "B",
    "explanation": "Since 1% = 3.6°, 18% = 18 × 3.6° = 64.8°.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_4",
    "topicNo": 4,
    "topicTitle": "Graphs & Data Interpretation",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 4. Graphs & Data Interpretation",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_5_q1",
    "questionText": "The ratio of the present ages of Ali and Bilal is 4 : 5. After 6 years, the ratio of their ages will become 5 : 6. What is Ali's present age?",
    "options": {
      "A": "18 years",
      "B": "20 years",
      "C": "24 years",
      "D": "30 years"
    },
    "correctAnswer": "C",
    "explanation": "(4x + 6)/(5x + 6) = 5/6 => 24x + 36 = 25x + 30 => x = 6. Ali's age = 4 × 6 = 24 years.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_5",
    "topicNo": 5,
    "topicTitle": "Ratio & Proportion",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 5. Ratio & Proportion",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_5_q2",
    "questionText": "If A : B = 3 : 4 and B : C = 8 : 9, what is the simplified ratio A : C?",
    "options": {
      "A": "1 : 2",
      "B": "2 : 3",
      "C": "3 : 8",
      "D": "4 : 9"
    },
    "correctAnswer": "B",
    "explanation": "A/C = (A/B) × (B/C) = (3/4) × (8/9) = 24/36 = 2/3 (2 : 3).",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_5",
    "topicNo": 5,
    "topicTitle": "Ratio & Proportion",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 5. Ratio & Proportion",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_5_q3",
    "questionText": "A reward of Rs. 63,000 is divided among three officers X, Y, and Z in the ratio 2 : 3 : 4. What is Z's share?",
    "options": {
      "A": "Rs. 14,000",
      "B": "Rs. 21,000",
      "C": "Rs. 28,000",
      "D": "Rs. 32,000"
    },
    "correctAnswer": "C",
    "explanation": "Total parts = 2 + 3 + 4 = 9. Z's share = (4 / 9) × 63,000 = Rs. 28,000.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_5",
    "topicNo": 5,
    "topicTitle": "Ratio & Proportion",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 5. Ratio & Proportion",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_iq_5_q4",
    "questionText": "If 15 investigators can audit a bank record in 12 days, how many investigators are required to complete the same audit in 9 days?",
    "options": {
      "A": "18",
      "B": "20",
      "C": "22",
      "D": "24"
    },
    "correctAnswer": "B",
    "explanation": "By inverse proportion M₁D₁ = M₂D₂: 15 × 12 = M₂ × 9 => M₂ = 180 / 9 = 20 investigators.",
    "sectionId": "iq",
    "sectionTitle": "I.Q. & QUANTITATIVE ABILITY",
    "topicId": "iq_5",
    "topicNo": 5,
    "topicTitle": "Ratio & Proportion",
    "subCategory": "I.Q. & QUANTITATIVE ABILITY: 5. Ratio & Proportion",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_1_q1",
    "questionText": "How many Makki and Madani Surahs are there in the Holy Quran (out of 114 total Surahs)?",
    "options": {
      "A": "80 Makki and 34 Madani",
      "B": "86 Makki and 28 Madani",
      "C": "90 Makki and 24 Madani",
      "D": "84 Makki and 30 Madani"
    },
    "correctAnswer": "B",
    "explanation": "Of the 114 Surahs in the Holy Quran, 86 are Makki and 28 are Madani.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_1",
    "topicNo": 1,
    "topicTitle": "Basic Information about Holy Quran",
    "subCategory": "ISLAMIC STUDIES: 1. Basic Information about Holy Quran",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_1_q2",
    "questionText": "Which Surah of the Holy Quran does NOT begin with Bismillah, and which Surah contains Bismillah twice?",
    "options": {
      "A": "Al-Baqarah and Al-Kahf",
      "B": "Surah At-Taubah (no Bismillah) and Surah An-Naml (twice)",
      "C": "Surah Al-Anfal and Surah Yaseen",
      "D": "Surah Al-Maidah and Surah Maryam"
    },
    "correctAnswer": "B",
    "explanation": "Surah At-Taubah (9) has no Bismillah at its start; Surah An-Naml (27:30) includes a second Bismillah in Prophet Sulaiman's letter.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_1",
    "topicNo": 1,
    "topicTitle": "Basic Information about Holy Quran",
    "subCategory": "ISLAMIC STUDIES: 1. Basic Information about Holy Quran",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_1_q3",
    "questionText": "Which Surah is uniquely titled 'Fustat-ul-Quran' (The Tent/Pinnacle of the Quran) and contains Ayat-ul-Kursi (Verse 255)?",
    "options": {
      "A": "Surah Al-Imran",
      "B": "Surah Al-Baqarah",
      "C": "Surah An-Nisa",
      "D": "Surah Al-An'am"
    },
    "correctAnswer": "B",
    "explanation": "Surah Al-Baqarah (286 verses) is known as 'Fustat-ul-Quran' and contains Ayat-ul-Kursi (2:255).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_1",
    "topicNo": 1,
    "topicTitle": "Basic Information about Holy Quran",
    "subCategory": "ISLAMIC STUDIES: 1. Basic Information about Holy Quran",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_1_q4",
    "questionText": "Who was appointed by Caliph Hazrat Abu Bakr (RA) to head the committee for compiling the Holy Quran into a single volume (Mushaf)?",
    "options": {
      "A": "Hazrat Abdullah ibn Masud (RA)",
      "B": "Hazrat Zaid bin Thabit (RA)",
      "C": "Hazrat Ubayy ibn Ka'b (RA)",
      "D": "Hazrat Muadh ibn Jabal (RA)"
    },
    "correctAnswer": "B",
    "explanation": "Hazrat Zaid bin Thabit (RA), the chief scribe of revelation, led the compilation committee.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_1",
    "topicNo": 1,
    "topicTitle": "Basic Information about Holy Quran",
    "subCategory": "ISLAMIC STUDIES: 1. Basic Information about Holy Quran",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_2_q1",
    "questionText": "In the science of Hadith, what is the technical term for a Hadith whose chain of narration (Isnad) stops at a Companion (Sahabi)?",
    "options": {
      "A": "Hadith Marfu",
      "B": "Hadith Mawquf",
      "C": "Hadith Maqtu",
      "D": "Hadith Qudsi"
    },
    "correctAnswer": "B",
    "explanation": "Hadith Mawquf ('stopped') terminates at a Sahabi; 'Marfu' reaches the Holy Prophet (PBUH); 'Maqtu' stops at a Tabi'i.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_2",
    "topicNo": 2,
    "topicTitle": "Basic Information about Hadith & Sunnah",
    "subCategory": "ISLAMIC STUDIES: 2. Basic Information about Hadith & Sunnah",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_2_q2",
    "questionText": "Which Companion (Sahabi) narrated the highest number of Hadiths (5,374 Hadiths)?",
    "options": {
      "A": "Hazrat Anas bin Malik (RA)",
      "B": "Hazrat Abu Hurairah (RA)",
      "C": "Hazrat Abdullah ibn Umar (RA)",
      "D": "Hazrat Abdullah ibn Abbas (RA)"
    },
    "correctAnswer": "B",
    "explanation": "Hazrat Abu Hurairah (RA) narrated 5,374 Hadiths, the highest among all Companions.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_2",
    "topicNo": 2,
    "topicTitle": "Basic Information about Hadith & Sunnah",
    "subCategory": "ISLAMIC STUDIES: 2. Basic Information about Hadith & Sunnah",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_2_q3",
    "questionText": "What are the two fundamental structural components of any Hadith report?",
    "options": {
      "A": "Fiqh and Tafsir",
      "B": "Sanad (Chain of Narrators) and Matn (Text)",
      "C": "Qiyas and Ijma",
      "D": "Sahih and Hasan"
    },
    "correctAnswer": "B",
    "explanation": "Every Hadith consists of the Sanad/Isnad (chain of transmitters) and the Matn (the actual statement).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_2",
    "topicNo": 2,
    "topicTitle": "Basic Information about Hadith & Sunnah",
    "subCategory": "ISLAMIC STUDIES: 2. Basic Information about Hadith & Sunnah",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_2_q4",
    "questionText": "Which biographical discipline in Hadith sciences evaluates the reliability, memory, and character of narrators?",
    "options": {
      "A": "Ilm-ul-Kalam",
      "B": "Asma-ur-Rijal",
      "C": "Ilm-ul-Faraid",
      "D": "Ilm-ul-Balagha"
    },
    "correctAnswer": "B",
    "explanation": "'Asma-ur-Rijal' (and Jarh wa Ta'dil) examines the biographies and trustworthiness of Hadith narrators.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_2",
    "topicNo": 2,
    "topicTitle": "Basic Information about Hadith & Sunnah",
    "subCategory": "ISLAMIC STUDIES: 2. Basic Information about Hadith & Sunnah",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_3_q1",
    "questionText": "In Islamic inheritance law (Ilm-ul-Faraid, Surah An-Nisa 4:12), what is the fixed share of a husband when his deceased wife leaves behind children, and what is a wife's share when her deceased husband leaves behind children?",
    "options": {
      "A": "Husband 1/2; Wife 1/4",
      "B": "Husband 1/4 (one-fourth); Wife 1/8 (one-eighth)",
      "C": "Husband 1/3; Wife 1/6",
      "D": "Husband 1/8; Wife 1/4"
    },
    "correctAnswer": "B",
    "explanation": "When the deceased spouse leaves children, the surviving husband receives 1/4 and the surviving wife receives 1/8.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_3",
    "topicNo": 3,
    "topicTitle": "Basic Information about Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat System)",
    "subCategory": "ISLAMIC STUDIES: 3. Basic Information about Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat System)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_3_q2",
    "questionText": "Under Islamic criminal law (and PPC Section 323), what is the minimum statutory value of Diyat (blood money) expressed in silver, and what differentiates 'Tazir' from 'Hadd'?",
    "options": {
      "A": "10,000 grams of silver; Tazir is fixed by Quran",
      "B": "30,630 grams of silver (100 camels); Tazir is discretionary punishment determined by the court/state whereas Hadd is fixed by Quran/Sunnah",
      "C": "612.36 grams of silver; Tazir is blood money",
      "D": "50,000 grams of silver; Tazir applies only to civil debt"
    },
    "correctAnswer": "B",
    "explanation": "Diyat equals at least 30,630 grams of silver (or 100 camels), and Tazir is discretionary judicial/statutory punishment as distinct from fixed Hadd penalties.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_3",
    "topicNo": 3,
    "topicTitle": "Basic Information about Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat System)",
    "subCategory": "ISLAMIC STUDIES: 3. Basic Information about Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat System)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_3_q3",
    "questionText": "What is the exact Nisab of Gold and Silver for Zakat, and in which Surah/Verse are the 8 eligible categories of Zakat recipients (Masarif-e-Zakat) enumerated?",
    "options": {
      "A": "5 Tolas Gold & 40 Tolas Silver; Surah Al-Baqarah 2:183",
      "B": "7.5 Tolas (87.48g) Gold & 52.5 Tolas (612.36g) Silver; Surah At-Taubah (9:60)",
      "C": "10 Tolas Gold & 50 Tolas Silver; Surah An-Nisa 4:11",
      "D": "7.5 Tolas Gold & 60 Tolas Silver; Surah Al-Maidah 5:38"
    },
    "correctAnswer": "B",
    "explanation": "Nisab is 7.5 Tolas (87.48g) gold or 52.5 Tolas (612.36g) silver, and the 8 Masarif-e-Zakat are stated in Surah At-Taubah (9:60).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_3",
    "topicNo": 3,
    "topicTitle": "Basic Information about Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat System)",
    "subCategory": "ISLAMIC STUDIES: 3. Basic Information about Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat System)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_3_q4",
    "questionText": "In Islamic law, what is the maximum fraction of one's estate that a Muslim can bequeath through a will (Wasiyyah) to a non-heir?",
    "options": {
      "A": "One-half (1/2)",
      "B": "One-third (1/3)",
      "C": "One-fourth (1/4)",
      "D": "The entire estate"
    },
    "correctAnswer": "B",
    "explanation": "By the Hadith of Hazrat Sa'd ibn Abi Waqqas (RA), a bequest (Wasiyyah) is limited to a maximum of one-third (1/3) of the net estate.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_3",
    "topicNo": 3,
    "topicTitle": "Basic Information about Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat System)",
    "subCategory": "ISLAMIC STUDIES: 3. Basic Information about Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat System)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_4_q1",
    "questionText": "Which Companion (Sahabi) was titled 'Amin-ul-Ummah' (Trustworthy of the Ummah) by the Holy Prophet (PBUH)?",
    "options": {
      "A": "Hazrat Khalid ibn al-Walid (RA)",
      "B": "Hazrat Abu Ubaidah ibn al-Jarrah (RA)",
      "C": "Hazrat Salman al-Farsi (RA)",
      "D": "Hazrat Bilal (RA)"
    },
    "correctAnswer": "B",
    "explanation": "Hazrat Abu Ubaidah ibn al-Jarrah (RA) was given the title 'Amin-ul-Ummah' by the Holy Prophet (PBUH).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_4",
    "topicNo": 4,
    "topicTitle": "Famous Personalities (Warriors, Sahaba, Scientists, Kings, Scholars)",
    "subCategory": "ISLAMIC STUDIES: 4. Famous Personalities (Warriors, Sahaba, Scientists, Kings, Scholars)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_4_q2",
    "questionText": "Who was the renowned Andalusian surgeon (d. 1013 CE) who authored 'Kitab al-Tasrif' and invented over 200 surgical instruments?",
    "options": {
      "A": "Ibn Sina",
      "B": "Al-Zahrawi (Albucasis)",
      "C": "Ibn al-Nafis",
      "D": "Al-Razi"
    },
    "correctAnswer": "B",
    "explanation": "Abu al-Qasim al-Zahrawi of Cordoba wrote the 30-volume 'Kitab al-Tasrif' and pioneered modern surgical instruments.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_4",
    "topicNo": 4,
    "topicTitle": "Famous Personalities (Warriors, Sahaba, Scientists, Kings, Scholars)",
    "subCategory": "ISLAMIC STUDIES: 4. Famous Personalities (Warriors, Sahaba, Scientists, Kings, Scholars)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_4_q3",
    "questionText": "In which decisive battle of 1187 CE did Sultan Salahuddin Ayyubi defeat the Crusaders and liberate Jerusalem?",
    "options": {
      "A": "Battle of Manzikert",
      "B": "Battle of Hattin",
      "C": "Battle of Ain Jalut",
      "D": "Battle of Yarmouk"
    },
    "correctAnswer": "B",
    "explanation": "Salahuddin Ayyubi defeated the Crusader kingdom at the Battle of Hattin on July 4, 1187.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_4",
    "topicNo": 4,
    "topicTitle": "Famous Personalities (Warriors, Sahaba, Scientists, Kings, Scholars)",
    "subCategory": "ISLAMIC STUDIES: 4. Famous Personalities (Warriors, Sahaba, Scientists, Kings, Scholars)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_4_q4",
    "questionText": "Which Muslim polymath authored 'Kitab al-Manazir' (Book of Optics) and is regarded as the Father of Modern Optics?",
    "options": {
      "A": "Al-Khwarizmi",
      "B": "Ibn al-Haytham (Alhazen)",
      "C": "Jabir ibn Hayyan",
      "D": "Al-Kindi"
    },
    "correctAnswer": "B",
    "explanation": "Ibn al-Haytham (965–1040 CE) authored 'Kitab al-Manazir', revolutionizing experimental optics.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_4",
    "topicNo": 4,
    "topicTitle": "Famous Personalities (Warriors, Sahaba, Scientists, Kings, Scholars)",
    "subCategory": "ISLAMIC STUDIES: 4. Famous Personalities (Warriors, Sahaba, Scientists, Kings, Scholars)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_5_q1",
    "questionText": "In which cave did the Holy Prophet (PBUH) and Hazrat Abu Bakr (RA) take refuge for three nights during the Hijrah (migration) from Makkah to Madinah?",
    "options": {
      "A": "Cave Hira",
      "B": "Cave Thawr (Saur)",
      "C": "Cave Kahf",
      "D": "Mount Uhud"
    },
    "correctAnswer": "B",
    "explanation": "During the Hijrah in 622 CE, they stayed for three days inside Cave Thawr (Jabal Thawr) south of Makkah.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_5",
    "topicNo": 5,
    "topicTitle": "Life of Holy Prophet (P.B.U.H)",
    "subCategory": "ISLAMIC STUDIES: 5. Life of Holy Prophet (P.B.U.H)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_5_q2",
    "questionText": "Which was the first mosque built by the Holy Prophet (PBUH) upon reaching the outskirts of Madinah during the Hijrah?",
    "options": {
      "A": "Masjid-e-Nabawi",
      "B": "Masjid-e-Quba",
      "C": "Masjid-e-Qiblatain",
      "D": "Masjid-e-Haram"
    },
    "correctAnswer": "B",
    "explanation": "Masjid-e-Quba, laid on the arrival at Quba before entering Madinah, is the first mosque in Islamic history.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_5",
    "topicNo": 5,
    "topicTitle": "Life of Holy Prophet (P.B.U.H)",
    "subCategory": "ISLAMIC STUDIES: 5. Life of Holy Prophet (P.B.U.H)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_5_q3",
    "questionText": "Why is the 10th year of Prophethood known as 'Aam-ul-Huzn' (The Year of Grief)?",
    "options": {
      "A": "Because of the Battle of Uhud",
      "B": "Because both Hazrat Khadija (RA) and uncle Abu Talib passed away in that year",
      "C": "Because of the migration to Abyssinia",
      "D": "Because of the siege of Khandaq"
    },
    "correctAnswer": "B",
    "explanation": "The 10th year of Prophethood is called Aam-ul-Huzn due to the passing of Umm-ul-Momineen Hazrat Khadija (RA) and Abu Talib.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_5",
    "topicNo": 5,
    "topicTitle": "Life of Holy Prophet (P.B.U.H)",
    "subCategory": "ISLAMIC STUDIES: 5. Life of Holy Prophet (P.B.U.H)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_5_q4",
    "questionText": "In which Hijri year was the Treaty of Hudaybiyyah signed, which the Holy Quran termed 'Fath-e-Mubeen' (A Clear Victory) in Surah Al-Fath?",
    "options": {
      "A": "4 AH",
      "B": "5 AH",
      "C": "6 AH",
      "D": "8 AH"
    },
    "correctAnswer": "C",
    "explanation": "The 10-year truce of Hudaybiyyah was signed in Dhul-Qa'dah 6 AH (628 CE).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_5",
    "topicNo": 5,
    "topicTitle": "Life of Holy Prophet (P.B.U.H)",
    "subCategory": "ISLAMIC STUDIES: 5. Life of Holy Prophet (P.B.U.H)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_6_q1",
    "questionText": "Which Rightly Guided Caliph introduced the Islamic Hijri Calendar, the Diwan (state register), and an organized police and judicial department?",
    "options": {
      "A": "Hazrat Abu Bakr (RA)",
      "B": "Hazrat Umar ibn Al-Khattab (RA)",
      "C": "Hazrat Usman (RA)",
      "D": "Hazrat Ali (RA)"
    },
    "correctAnswer": "B",
    "explanation": "Hazrat Umar Farooq (RA) instituted the Hijri calendar (in 16/17 AH), the Diwan, prisons, police, and independent Qadis.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_6",
    "topicNo": 6,
    "topicTitle": "Khilafat-e-Rashida (Rightly Guided Caliphate, 11–40 AH / 632–661 CE)",
    "subCategory": "ISLAMIC STUDIES: 6. Khilafat-e-Rashida (Rightly Guided Caliphate, 11–40 AH / 632–661 CE)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_6_q2",
    "questionText": "During the caliphate of which Rightly Guided Caliph was the first Islamic naval fleet established?",
    "options": {
      "A": "Hazrat Abu Bakr (RA)",
      "B": "Hazrat Umar (RA)",
      "C": "Hazrat Usman ibn Affan (RA)",
      "D": "Hazrat Ali (RA)"
    },
    "correctAnswer": "C",
    "explanation": "The first Muslim naval fleet was built during the Caliphate of Hazrat Usman (RA), winning the Battle of the Masts (655 CE).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_6",
    "topicNo": 6,
    "topicTitle": "Khilafat-e-Rashida (Rightly Guided Caliphate, 11–40 AH / 632–661 CE)",
    "subCategory": "ISLAMIC STUDIES: 6. Khilafat-e-Rashida (Rightly Guided Caliphate, 11–40 AH / 632–661 CE)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_6_q3",
    "questionText": "Which Rightly Guided Caliph shifted the capital of the Islamic Caliphate from Madinah to Kufa?",
    "options": {
      "A": "Hazrat Umar (RA)",
      "B": "Hazrat Usman (RA)",
      "C": "Hazrat Ali ibn Abi Talib (RA)",
      "D": "Hazrat Muawiyah (RA)"
    },
    "correctAnswer": "C",
    "explanation": "Hazrat Ali (RA) moved the administrative capital from Madinah to Kufa in 36 AH (656 CE).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_6",
    "topicNo": 6,
    "topicTitle": "Khilafat-e-Rashida (Rightly Guided Caliphate, 11–40 AH / 632–661 CE)",
    "subCategory": "ISLAMIC STUDIES: 6. Khilafat-e-Rashida (Rightly Guided Caliphate, 11–40 AH / 632–661 CE)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_6_q4",
    "questionText": "Who had the longest tenure among the four Rightly Guided Caliphs (12 years, from 23 AH to 35 AH)?",
    "options": {
      "A": "Hazrat Abu Bakr (RA)",
      "B": "Hazrat Umar (RA)",
      "C": "Hazrat Usman Ghani (RA)",
      "D": "Hazrat Ali (RA)"
    },
    "correctAnswer": "C",
    "explanation": "Hazrat Usman (RA) served as Caliph for 12 years (23–35 AH / 644–656 CE), the longest among the Khulafa-e-Rashideen.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_6",
    "topicNo": 6,
    "topicTitle": "Khilafat-e-Rashida (Rightly Guided Caliphate, 11–40 AH / 632–661 CE)",
    "subCategory": "ISLAMIC STUDIES: 6. Khilafat-e-Rashida (Rightly Guided Caliphate, 11–40 AH / 632–661 CE)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_7_q1",
    "questionText": "How many total Ghazwat did the Holy Prophet (PBUH) personally lead, and which were the first and last Ghazwat?",
    "options": {
      "A": "19 Ghazwat; Badr and Hunayn",
      "B": "27 Ghazwat; First: Ghazwah Abwa (Waddan) and Last: Ghazwah Tabuk (9 AH)",
      "C": "12 Ghazwat; Uhud and Khaybar",
      "D": "31 Ghazwat; Badr and Tabuk"
    },
    "correctAnswer": "B",
    "explanation": "Historians record 27 Ghazwat in total, beginning with Abwa (Waddan, 2 AH) and concluding with Tabuk (9 AH).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_7",
    "topicNo": 7,
    "topicTitle": "Early Battles of Islam Including Ghazwat",
    "subCategory": "ISLAMIC STUDIES: 7. Early Battles of Islam Including Ghazwat",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_7_q2",
    "questionText": "During Ghazwah Ahzab (Battle of the Trench, 5 AH), on which flank of Madinah was the defensive trench dug on the advice of Hazrat Salman al-Farsi (RA)?",
    "options": {
      "A": "Southern Flank",
      "B": "Eastern Flank",
      "C": "Northern Flank",
      "D": "Western Flank"
    },
    "correctAnswer": "C",
    "explanation": "The trench was excavated across the exposed Northern Flank of Madinah.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_7",
    "topicNo": 7,
    "topicTitle": "Early Battles of Islam Including Ghazwat",
    "subCategory": "ISLAMIC STUDIES: 7. Early Battles of Islam Including Ghazwat",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_7_q3",
    "questionText": "Which two battles are explicitly mentioned by their names ('Badr' and 'Hunayn') in the Holy Quran?",
    "options": {
      "A": "Badr and Uhud",
      "B": "Badr (Surah Al-Imran 3:123) and Hunayn (Surah At-Taubah 9:25)",
      "C": "Khandaq and Khaybar",
      "D": "Uhud and Tabuk"
    },
    "correctAnswer": "B",
    "explanation": "Badr (3:123) and Hunayn (9:25) are mentioned explicitly by name in the Quran (while Khandaq is referred to as Al-Ahzab).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_7",
    "topicNo": 7,
    "topicTitle": "Early Battles of Islam Including Ghazwat",
    "subCategory": "ISLAMIC STUDIES: 7. Early Battles of Islam Including Ghazwat",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_7_q4",
    "questionText": "During which Ghazwah did the incident of 'Ifk' (false slander against Hazrat Aisha RA, refuted in Surah An-Nur) take place?",
    "options": {
      "A": "Ghazwah Khaybar",
      "B": "Ghazwah Banu Mustaliq (Al-Muraysi)",
      "C": "Ghazwah Zat-ur-Riqa",
      "D": "Ghazwah Badr"
    },
    "correctAnswer": "B",
    "explanation": "The incident of Ifk occurred on the return from Ghazwah Banu Mustaliq.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_7",
    "topicNo": 7,
    "topicTitle": "Early Battles of Islam Including Ghazwat",
    "subCategory": "ISLAMIC STUDIES: 7. Early Battles of Islam Including Ghazwat",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_8_q1",
    "questionText": "Who authored 'Hujjatullah al-Baligha' and translated the Holy Quran into Persian under the title 'Fath-ur-Rahman'?",
    "options": {
      "A": "Imam Al-Ghazali",
      "B": "Shah Waliullah Muhaddith Dehlawi",
      "C": "Mujaddid Alf Sani",
      "D": "Allama Shibli Nomani"
    },
    "correctAnswer": "B",
    "explanation": "Shah Waliullah Dehlawi (1703–1762) authored 'Hujjatullah al-Baligha' and 'Al-Fawz al-Kabir' and translated the Quran into Persian.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_8",
    "topicNo": 8,
    "topicTitle": "Famous Islamic Books",
    "subCategory": "ISLAMIC STUDIES: 8. Famous Islamic Books",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_8_q2",
    "questionText": "Which classic treatise is the oldest surviving Persian work on Sufism, authored by Hazrat Data Ganj Bakhsh Ali Hujwiri (RA) in Lahore?",
    "options": {
      "A": "Ihya Ulum al-Din",
      "B": "Kashf al-Mahjub",
      "C": "Awarif al-Ma'arif",
      "D": "Maktubat"
    },
    "correctAnswer": "B",
    "explanation": "Hazrat Data Ganj Bakhsh Ali Hujwiri authored 'Kashf al-Mahjub' (Unveiling of the Veiled) in the 11th century.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_8",
    "topicNo": 8,
    "topicTitle": "Famous Islamic Books",
    "subCategory": "ISLAMIC STUDIES: 8. Famous Islamic Books",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_8_q3",
    "questionText": "Who wrote 'Ihya Ulum al-Din' (Revival of the Religious Sciences) and 'Tahafut al-Falasifah' (Incoherence of the Philosophers)?",
    "options": {
      "A": "Ibn Rushd",
      "B": "Imam Abu Hamid Al-Ghazali",
      "C": "Fakhr al-Din al-Razi",
      "D": "Ibn Taymiyyah"
    },
    "correctAnswer": "B",
    "explanation": "Hujjat-ul-Islam Imam Al-Ghazali (1058–1111 CE) authored both 'Ihya Ulum al-Din' and 'Tahafut al-Falasifah'.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_8",
    "topicNo": 8,
    "topicTitle": "Famous Islamic Books",
    "subCategory": "ISLAMIC STUDIES: 8. Famous Islamic Books",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_8_q4",
    "questionText": "Who authored 'Kitab al-Kharaj', the classic Islamic treatise on public finance, land revenue, and taxation commissioned by Caliph Harun al-Rashid?",
    "options": {
      "A": "Imam Muhammad al-Shaybani",
      "B": "Qadi Abu Yusuf",
      "C": "Ibn Khaldun",
      "D": "Al-Mawardi"
    },
    "correctAnswer": "B",
    "explanation": "Chief Justice (Qadi al-Qudat) Imam Abu Yusuf, senior disciple of Imam Abu Hanifa, authored 'Kitab al-Kharaj'.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_8",
    "topicNo": 8,
    "topicTitle": "Famous Islamic Books",
    "subCategory": "ISLAMIC STUDIES: 8. Famous Islamic Books",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_9_q1",
    "questionText": "Which is the largest Muslim-majority country in the world by land area, and which is the largest by population?",
    "options": {
      "A": "Saudi Arabia (area) and Pakistan (population)",
      "B": "Kazakhstan (largest by area) and Indonesia (largest by population)",
      "C": "Algeria (area) and Bangladesh (population)",
      "D": "Sudan (area) and Egypt (population)"
    },
    "correctAnswer": "B",
    "explanation": "Kazakhstan (2.72M sq. km) is the largest Muslim country by area (followed by Algeria), while Indonesia has the largest Muslim population.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_9",
    "topicNo": 9,
    "topicTitle": "Islamic Countries & Cities",
    "subCategory": "ISLAMIC STUDIES: 9. Islamic Countries & Cities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_9_q2",
    "questionText": "Which city is called 'Umm al-Qura' (Mother of Cities) in the Holy Quran, and what was the pre-Islamic name of Madinah?",
    "options": {
      "A": "Jerusalem and Ta'if",
      "B": "Makkah ('Umm al-Qura') and Yathrib (Madinah)",
      "C": "Damascus and Kufa",
      "D": "Baghdad and Basra"
    },
    "correctAnswer": "B",
    "explanation": "Makkah is titled 'Umm al-Qura' in the Quran (6:92, 42:7), and Madinah was previously known as Yathrib.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_9",
    "topicNo": 9,
    "topicTitle": "Islamic Countries & Cities",
    "subCategory": "ISLAMIC STUDIES: 9. Islamic Countries & Cities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_9_q3",
    "questionText": "Which historic Abbasid capital city on the Tigris River was officially named 'Madinat-us-Salam' (The City of Peace) at its founding in 762 CE?",
    "options": {
      "A": "Damascus",
      "B": "Baghdad",
      "C": "Cairo",
      "D": "Samarra"
    },
    "correctAnswer": "B",
    "explanation": "Caliph Abu Jafar al-Mansur founded Baghdad in 762 CE under the official name 'Madinat-us-Salam'.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_9",
    "topicNo": 9,
    "topicTitle": "Islamic Countries & Cities",
    "subCategory": "ISLAMIC STUDIES: 9. Islamic Countries & Cities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_9_q4",
    "questionText": "Which is the largest Muslim and Arab country on the African continent by land area?",
    "options": {
      "A": "Egypt",
      "B": "Algeria",
      "C": "Sudan",
      "D": "Morocco"
    },
    "correctAnswer": "B",
    "explanation": "Algeria (2.38 million sq. km) is the largest country in Africa and the Arab world by area.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_9",
    "topicNo": 9,
    "topicTitle": "Islamic Countries & Cities",
    "subCategory": "ISLAMIC STUDIES: 9. Islamic Countries & Cities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_10_q1",
    "questionText": "When and where was the Organization of Islamic Cooperation (OIC) founded, and where is its permanent General Secretariat located?",
    "options": {
      "A": "1974 in Lahore; HQ in Riyadh",
      "B": "September 25, 1969 in Rabat, Morocco; General Secretariat in Jeddah, Saudi Arabia",
      "C": "1971 in Cairo; HQ in Cairo",
      "D": "1967 in Makkah; HQ in Makkah"
    },
    "correctAnswer": "B",
    "explanation": "The OIC was founded at the Rabat Summit on September 25, 1969, with its permanent Secretariat in Jeddah.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_10",
    "topicNo": 10,
    "topicTitle": "OIC — Organization of Islamic Cooperation (IOC)",
    "subCategory": "ISLAMIC STUDIES: 10. OIC — Organization of Islamic Cooperation (IOC)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_10_q2",
    "questionText": "How many member states and official languages does the Organization of Islamic Cooperation (OIC) have?",
    "options": {
      "A": "55 members and 2 languages",
      "B": "57 member states and 3 official languages (Arabic, English, French)",
      "C": "58 members and 4 languages",
      "D": "54 members and 3 languages"
    },
    "correctAnswer": "B",
    "explanation": "The OIC comprises 57 member states and uses Arabic, English, and French as its three official languages.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_10",
    "topicNo": 10,
    "topicTitle": "OIC — Organization of Islamic Cooperation (IOC)",
    "subCategory": "ISLAMIC STUDIES: 10. OIC — Organization of Islamic Cooperation (IOC)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_10_q3",
    "questionText": "In which city and year did Pakistan host the Second Islamic Summit Conference of the OIC?",
    "options": {
      "A": "Islamabad, 1980",
      "B": "Lahore, February 1974",
      "C": "Karachi, 1972",
      "D": "Islamabad, 1997"
    },
    "correctAnswer": "B",
    "explanation": "Pakistan hosted the historic 2nd OIC Islamic Summit in Lahore from February 22 to 24, 1974.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_10",
    "topicNo": 10,
    "topicTitle": "OIC — Organization of Islamic Cooperation (IOC)",
    "subCategory": "ISLAMIC STUDIES: 10. OIC — Organization of Islamic Cooperation (IOC)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_10_q4",
    "questionText": "At which meeting in June 2011 was the OIC renamed from 'Organization of the Islamic Conference' to 'Organization of Islamic Cooperation'?",
    "options": {
      "A": "Makkah Summit",
      "B": "38th Council of Foreign Ministers in Astana, Kazakhstan",
      "C": "Istanbul Summit",
      "D": "Cairo Summit"
    },
    "correctAnswer": "B",
    "explanation": "The OIC adopted its current name and emblem at the 38th CFM in Astana on June 28, 2011.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_10",
    "topicNo": 10,
    "topicTitle": "OIC — Organization of Islamic Cooperation (IOC)",
    "subCategory": "ISLAMIC STUDIES: 10. OIC — Organization of Islamic Cooperation (IOC)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_11_q1",
    "questionText": "Which rite of Hajj performed on the 9th of Dhul-Hijjah is declared by the Holy Prophet (PBUH) as the supreme pillar without which Hajj is invalid?",
    "options": {
      "A": "Rami at Mina",
      "B": "Wuquf-e-Arafat (Stay in the Plain of Arafat)",
      "C": "Tawaf-e-Qudum",
      "D": "Halq or Qasr"
    },
    "correctAnswer": "B",
    "explanation": "The Holy Prophet (PBUH) declared 'Al-Hajju Arafah' (Hajj is Wuquf-e-Arafat on the 9th of Dhul-Hijjah).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_11",
    "topicNo": 11,
    "topicTitle": "Questions about Hajj",
    "subCategory": "ISLAMIC STUDIES: 11. Questions about Hajj",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_11_q2",
    "questionText": "In which Hijri year did Hajj become obligatory, and where do pilgrims spend the night between the 9th and 10th of Dhul-Hijjah after leaving Arafat?",
    "options": {
      "A": "6 AH; Mina",
      "B": "9 AH; Muzdalifah (combining Maghrib and Isha prayers)",
      "C": "8 AH; Safa",
      "D": "10 AH; Tan'im"
    },
    "correctAnswer": "B",
    "explanation": "Hajj was made obligatory in 9 AH; on the night following 9th Dhul-Hijjah, pilgrims stay at Muzdalifah between Arafat and Mina.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_11",
    "topicNo": 11,
    "topicTitle": "Questions about Hajj",
    "subCategory": "ISLAMIC STUDIES: 11. Questions about Hajj",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_11_q3",
    "questionText": "What is the type of Hajj in which a pilgrim performs both Umrah and Hajj within a single continuous state of Ihram?",
    "options": {
      "A": "Hajj-e-Ifrad",
      "B": "Hajj-e-Qiran",
      "C": "Hajj-e-Tamattu",
      "D": "Hajj-e-Badal"
    },
    "correctAnswer": "B",
    "explanation": "Hajj-e-Qiran combines Umrah and Hajj in one unbroken Ihram.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_11",
    "topicNo": 11,
    "topicTitle": "Questions about Hajj",
    "subCategory": "ISLAMIC STUDIES: 11. Questions about Hajj",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_11_q4",
    "questionText": "What is the technical term for kissing or gesturing toward the Black Stone (Hajr-e-Aswad) at the start of each circuit of Tawaf?",
    "options": {
      "A": "Raml",
      "B": "Istilam",
      "C": "Idtiba",
      "D": "Talbiyah"
    },
    "correctAnswer": "B",
    "explanation": "'Istilam' is kissing, touching, or pointing toward Hajr-e-Aswad during Tawaf.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_11",
    "topicNo": 11,
    "topicTitle": "Questions about Hajj",
    "subCategory": "ISLAMIC STUDIES: 11. Questions about Hajj",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_12_q1",
    "questionText": "In which Hijri year and by which verse of the Holy Quran was fasting (Sawm) in Ramadan made obligatory?",
    "options": {
      "A": "1 AH; Surah Al-Imran 3:97",
      "B": "2 AH; Surah Al-Baqarah (2:183)",
      "C": "3 AH; Surah Al-Maidah 5:6",
      "D": "4 AH; Surah An-Nisa 4:103"
    },
    "correctAnswer": "B",
    "explanation": "Fasting in Ramadan was enjoined in 2 AH in Surah Al-Baqarah, verse 183.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_12",
    "topicNo": 12,
    "topicTitle": "Questions about Roza / Ramzan",
    "subCategory": "ISLAMIC STUDIES: 12. Questions about Roza / Ramzan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_12_q2",
    "questionText": "Which special gate of Paradise (Jannah) is reserved exclusively for those who observe fasting (Sawm)?",
    "options": {
      "A": "Bab al-Jihad",
      "B": "Bab ar-Rayyan",
      "C": "Bab as-Salah",
      "D": "Bab as-Sadaqah"
    },
    "correctAnswer": "B",
    "explanation": "Bab ar-Rayyan is the gate of Paradise through which only the fasting believers will enter.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_12",
    "topicNo": 12,
    "topicTitle": "Questions about Roza / Ramzan",
    "subCategory": "ISLAMIC STUDIES: 12. Questions about Roza / Ramzan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_12_q3",
    "questionText": "In Surah Al-Qadr (97:3), Laylat-ul-Qadr (The Night of Decree) is declared to be better than how many months (and equivalent years)?",
    "options": {
      "A": "100 months (8 years 4 months)",
      "B": "1,000 months (83 years and 4 months)",
      "C": "500 months (41 years 8 months)",
      "D": "10,000 months"
    },
    "correctAnswer": "B",
    "explanation": "1,000 lunar months equals 83 years and 4 months.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_12",
    "topicNo": 12,
    "topicTitle": "Questions about Roza / Ramzan",
    "subCategory": "ISLAMIC STUDIES: 12. Questions about Roza / Ramzan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_12_q4",
    "questionText": "What is the expiation (Kaffarah) for intentionally breaking an obligatory Ramadan fast without a valid Sharia excuse?",
    "options": {
      "A": "Fasting 3 days",
      "B": "Fasting 60 consecutive days (or feeding 60 needy persons) in addition to 1 Qada fast",
      "C": "Fasting 10 days",
      "D": "Paying Rs. 500 only"
    },
    "correctAnswer": "B",
    "explanation": "Kaffarah requires 60 consecutive days of fasting (or feeding 60 poor persons if physically unable) plus 1 day of Qada.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_12",
    "topicNo": 12,
    "topicTitle": "Questions about Roza / Ramzan",
    "subCategory": "ISLAMIC STUDIES: 12. Questions about Roza / Ramzan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_13_q1",
    "questionText": "Which Archangel is referred to in the Holy Quran as 'Ruh-ul-Qudus' and 'Ruh-ul-Amin', and which Archangel is entrusted with blowing the Trumpet (Sur)?",
    "options": {
      "A": "Hazrat Mikail (AS) and Hazrat Izrail (AS)",
      "B": "Hazrat Jibrail (AS) (Ruh-ul-Amin) and Hazrat Israfil (AS) (Trumpet/Sur)",
      "C": "Hazrat Israfil (AS) and Hazrat Malik (AS)",
      "D": "Hazrat Ridwan (AS) and Hazrat Mikail (AS)"
    },
    "correctAnswer": "B",
    "explanation": "Hazrat Jibrail (AS) is titled Ruh-ul-Amin / Ruh-ul-Qudus, while Hazrat Israfil (AS) will blow the Trumpet (Sur).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_13",
    "topicNo": 13,
    "topicTitle": "Questions about Angels & Revealed Books",
    "subCategory": "ISLAMIC STUDIES: 13. Questions about Angels & Revealed Books",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_13_q2",
    "questionText": "Which angel is the Chief Guardian of Hell (Jahannam) mentioned in Surah Az-Zukhruf (43:77), and who is the Guardian of Paradise (Jannah)?",
    "options": {
      "A": "Munkar and Nakir",
      "B": "Malik (Guardian of Hell) and Ridwan (Guardian of Paradise)",
      "C": "Harut and Marut",
      "D": "Kiraman and Katibin"
    },
    "correctAnswer": "B",
    "explanation": "Malik is the keeper of Hell (43:77), and Ridwan is the custodian of Paradise.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_13",
    "topicNo": 13,
    "topicTitle": "Questions about Angels & Revealed Books",
    "subCategory": "ISLAMIC STUDIES: 13. Questions about Angels & Revealed Books",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_13_q3",
    "questionText": "Match the Revealed Books correctly with the Prophets to whom they were revealed:",
    "options": {
      "A": "Taurat: Isa (AS); Zabur: Musa (AS); Injeel: Dawood (AS)",
      "B": "Taurat: Hazrat Musa (AS); Zabur: Hazrat Dawood (AS); Injeel: Hazrat Isa (AS); Holy Quran: Prophet Muhammad (PBUH)",
      "C": "Taurat: Ibrahim (AS); Zabur: Sulaiman (AS); Injeel: Yahya (AS)",
      "D": "Taurat: Dawood (AS); Zabur: Isa (AS); Injeel: Musa (AS)"
    },
    "correctAnswer": "B",
    "explanation": "Taurat was revealed to Musa (AS), Zabur to Dawood (AS), Injeel to Isa (AS), and the Holy Quran to Prophet Muhammad (PBUH).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_13",
    "topicNo": 13,
    "topicTitle": "Questions about Angels & Revealed Books",
    "subCategory": "ISLAMIC STUDIES: 13. Questions about Angels & Revealed Books",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_13_q4",
    "questionText": "What is the Quranic name for the two angels appointed to record every person's good and bad deeds (Surah Al-Infitar 82:11)?",
    "options": {
      "A": "Munkar and Nakir",
      "B": "Kiraman Katibin (Honorable Recorders)",
      "C": "Ashab-ul-A'raf",
      "D": "Mu'aqqibat"
    },
    "correctAnswer": "B",
    "explanation": "Surah Al-Infitar (82:10–11) names the recording angels 'Kiraman Katibin'.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_13",
    "topicNo": 13,
    "topicTitle": "Questions about Angels & Revealed Books",
    "subCategory": "ISLAMIC STUDIES: 13. Questions about Angels & Revealed Books",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_14_q1",
    "questionText": "Which two canonical Hadith collections are jointly referred to as 'Al-Sahihayn', and what is a Hadith agreed upon by both called?",
    "options": {
      "A": "Sunan Abu Dawood and Jami al-Tirmidhi; Hadith Hasan",
      "B": "Sahih al-Bukhari and Sahih Muslim; 'Muttafaqun Alayh'",
      "C": "Al-Muwatta and Al-Musnad; Hadith Qudsi",
      "D": "Sunan al-Nasa'i and Sunan Ibn Majah; Hadith Aziz"
    },
    "correctAnswer": "B",
    "explanation": "Sahih al-Bukhari and Sahih Muslim are the 'Sahihayn', and a Hadith recorded by both is termed 'Muttafaqun Alayh'.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_14",
    "topicNo": 14,
    "topicTitle": "Questions about Sihah-e-Sitta (The Six Authentic Hadith Books)",
    "subCategory": "ISLAMIC STUDIES: 14. Questions about Sihah-e-Sitta (The Six Authentic Hadith Books)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_14_q2",
    "questionText": "What was the full name and birthplace of Imam Bukhari (194–256 AH), compiler of Sahih al-Bukhari?",
    "options": {
      "A": "Muslim bin al-Hajjaj of Nishapur",
      "B": "Abu Abdullah Muhammad bin Ismail al-Bukhari, born in Bukhara (modern Uzbekistan)",
      "C": "Muhammad bin Isa of Termez",
      "D": "Ahmad bin Shu'ayb of Nasa"
    },
    "correctAnswer": "B",
    "explanation": "Imam Bukhari's full name was Abu Abdullah Muhammad bin Ismail al-Bukhari, born in Bukhara in 194 AH.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_14",
    "topicNo": 14,
    "topicTitle": "Questions about Sihah-e-Sitta (The Six Authentic Hadith Books)",
    "subCategory": "ISLAMIC STUDIES: 14. Questions about Sihah-e-Sitta (The Six Authentic Hadith Books)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_14_q3",
    "questionText": "Which of the following books is NOT one of the Sihah-e-Sitta (Six Canonical Sunni Hadith Collections)?",
    "options": {
      "A": "Jami al-Tirmidhi",
      "B": "Sunan al-Nasa'i",
      "C": "Al-Kafi (by Al-Kulayni)",
      "D": "Sunan Abu Dawood"
    },
    "correctAnswer": "C",
    "explanation": "'Al-Kafi' is one of the Shia Kutub-e-Arba'ah, whereas Bukhari, Muslim, Abu Dawood, Tirmidhi, Nasa'i, and Ibn Majah form the Sunni Sihah-e-Sitta.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_14",
    "topicNo": 14,
    "topicTitle": "Questions about Sihah-e-Sitta (The Six Authentic Hadith Books)",
    "subCategory": "ISLAMIC STUDIES: 14. Questions about Sihah-e-Sitta (The Six Authentic Hadith Books)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_14_q4",
    "questionText": "Where was Imam Muslim bin al-Hajjaj (204–261 AH), compiler of Sahih Muslim, born?",
    "options": {
      "A": "Baghdad",
      "B": "Nishapur (Khorasan, Iran)",
      "C": "Damascus",
      "D": "Cairo"
    },
    "correctAnswer": "B",
    "explanation": "Imam Muslim was born in Nishapur in 204 AH (817/818 CE).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_14",
    "topicNo": 14,
    "topicTitle": "Questions about Sihah-e-Sitta (The Six Authentic Hadith Books)",
    "subCategory": "ISLAMIC STUDIES: 14. Questions about Sihah-e-Sitta (The Six Authentic Hadith Books)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_15_q1",
    "questionText": "In 711 CE (92 AH), which Muslim commander crossed the Strait of Gibraltar ('Jabal al-Tariq') and defeated Visigothic King Roderic at the Battle of Guadalete?",
    "options": {
      "A": "Musa ibn Nusayr",
      "B": "Tariq ibn Ziyad",
      "C": "Uqba ibn Nafi",
      "D": "Abd al-Rahman al-Ghafiqi"
    },
    "correctAnswer": "B",
    "explanation": "General Tariq ibn Ziyad led the 711 CE conquest of Visigothic Spain; 'Gibraltar' is derived from 'Jabal al-Tariq'.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_15",
    "topicNo": 15,
    "topicTitle": "Questions about Islamic Conquest of Spain (Al-Andalus)",
    "subCategory": "ISLAMIC STUDIES: 15. Questions about Islamic Conquest of Spain (Al-Andalus)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_15_q2",
    "questionText": "During the reign of which Umayyad Caliph in Damascus did the Islamic conquest of Spain (711 CE), Sindh (712 CE), and Transoxiana take place?",
    "options": {
      "A": "Abdul Malik bin Marwan",
      "B": "Al-Walid I (Al-Walid ibn Abd al-Malik)",
      "C": "Umar bin Abdul Aziz",
      "D": "Hisham bin Abdul Malik"
    },
    "correctAnswer": "B",
    "explanation": "All three major expansions (Tariq bin Ziyad in Spain, Muhammad bin Qasim in Sindh, and Qutayba bin Muslim in Central Asia) occurred under Caliph Al-Walid I (705–715 CE).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_15",
    "topicNo": 15,
    "topicTitle": "Questions about Islamic Conquest of Spain (Al-Andalus)",
    "subCategory": "ISLAMIC STUDIES: 15. Questions about Islamic Conquest of Spain (Al-Andalus)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_15_q3",
    "questionText": "Which Umayyad prince escaped the Abbasid takeover of 750 CE and established the independent Umayyad Emirate of Cordoba in Spain in 756 CE?",
    "options": {
      "A": "Abd al-Rahman III",
      "B": "Abd al-Rahman I (Al-Dakhil)",
      "C": "Al-Hakam II",
      "D": "Tariq ibn Ziyad"
    },
    "correctAnswer": "B",
    "explanation": "Abd al-Rahman I ('Al-Dakhil') founded the Umayyad Emirate of Cordoba in 756 CE.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_15",
    "topicNo": 15,
    "topicTitle": "Questions about Islamic Conquest of Spain (Al-Andalus)",
    "subCategory": "ISLAMIC STUDIES: 15. Questions about Islamic Conquest of Spain (Al-Andalus)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_15_q4",
    "questionText": "Which was the last Muslim stronghold in Spain (Al-Andalus) that fell to King Ferdinand and Queen Isabella on January 2, 1492?",
    "options": {
      "A": "Cordoba",
      "B": "Seville",
      "C": "Granada (Nasrid Kingdom, Alhambra Palace)",
      "D": "Toledo"
    },
    "correctAnswer": "C",
    "explanation": "The Nasrid Emirate of Granada (famed for the Alhambra Palace) was the last Muslim kingdom in Spain, falling in January 1492.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_15",
    "topicNo": 15,
    "topicTitle": "Questions about Islamic Conquest of Spain (Al-Andalus)",
    "subCategory": "ISLAMIC STUDIES: 15. Questions about Islamic Conquest of Spain (Al-Andalus)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_16_q1",
    "questionText": "How many Prophets are mentioned by name in the Holy Quran, and which Prophet's name is mentioned the most times (136 times)?",
    "options": {
      "A": "20 Prophets; Hazrat Ibrahim (AS)",
      "B": "25 Prophets; Hazrat Musa (AS) (mentioned 136 times)",
      "C": "30 Prophets; Hazrat Isa (AS)",
      "D": "28 Prophets; Hazrat Nuh (AS)"
    },
    "correctAnswer": "B",
    "explanation": "Exactly 25 Prophets are named in the Holy Quran, and Hazrat Musa (AS) is mentioned the most frequently (136 times).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_16",
    "topicNo": 16,
    "topicTitle": "Events about Earlier Prophets (Qisas al-Anbiya)",
    "subCategory": "ISLAMIC STUDIES: 16. Events about Earlier Prophets (Qisas al-Anbiya)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_16_q2",
    "questionText": "Which Prophet is titled 'Adam-e-Sani' (The Second Adam) and 'Shaikh-ul-Anbiya', and on which mountain did his Ark come to rest (Surah Hud 11:44)?",
    "options": {
      "A": "Hazrat Idris (AS); Mount Sinai",
      "B": "Hazrat Nuh (AS); Mount Judi",
      "C": "Hazrat Hud (AS); Mount Safa",
      "D": "Hazrat Salih (AS); Mount Uhud"
    },
    "correctAnswer": "B",
    "explanation": "Hazrat Nuh (AS) is called Adam-e-Sani, and his Ark rested on Mount Judi (Surah Hud 11:44).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_16",
    "topicNo": 16,
    "topicTitle": "Events about Earlier Prophets (Qisas al-Anbiya)",
    "subCategory": "ISLAMIC STUDIES: 16. Events about Earlier Prophets (Qisas al-Anbiya)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_16_q3",
    "questionText": "Match the prophetic titles correctly: Khalilullah, Kalimullah, Ruhullah, and Zabihullah:",
    "options": {
      "A": "Khalilullah: Musa; Kalimullah: Ibrahim; Ruhullah: Ismail; Zabihullah: Isa",
      "B": "Khalilullah: Hazrat Ibrahim (AS); Kalimullah: Hazrat Musa (AS); Ruhullah: Hazrat Isa (AS); Zabihullah: Hazrat Ismail (AS)",
      "C": "Khalilullah: Adam; Kalimullah: Dawood; Ruhullah: Yahya; Zabihullah: Ishaq",
      "D": "Khalilullah: Nuh; Kalimullah: Musa; Ruhullah: Idris; Zabihullah: Ismail"
    },
    "correctAnswer": "B",
    "explanation": "Ibrahim (AS) is Khalilullah, Musa (AS) is Kalimullah, Isa (AS) is Ruhullah, and Ismail (AS) is Zabihullah.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_16",
    "topicNo": 16,
    "topicTitle": "Events about Earlier Prophets (Qisas al-Anbiya)",
    "subCategory": "ISLAMIC STUDIES: 16. Events about Earlier Prophets (Qisas al-Anbiya)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_16_q4",
    "questionText": "Which Prophet is called 'Zun-Nun' and 'Sahib-ul-Hut' (Companion of the Fish/Whale) in the Holy Quran?",
    "options": {
      "A": "Hazrat Ayyub (AS)",
      "B": "Hazrat Yunus (AS)",
      "C": "Hazrat Ilyas (AS)",
      "D": "Hazrat Shoaib (AS)"
    },
    "correctAnswer": "B",
    "explanation": "Hazrat Yunus (AS) is referred to as 'Zun-Nun' (Surah Al-Anbiya 21:87) and 'Sahib-ul-Hut' (Surah Al-Qalam 68:48).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_16",
    "topicNo": 16,
    "topicTitle": "Events about Earlier Prophets (Qisas al-Anbiya)",
    "subCategory": "ISLAMIC STUDIES: 16. Events about Earlier Prophets (Qisas al-Anbiya)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_17_q1",
    "questionText": "Which Umayyad Caliph commissioned and completed the iconic Dome of the Rock (Qubbat al-Sakhrah) in Jerusalem in 691–692 CE?",
    "options": {
      "A": "Muawiyah ibn Abi Sufyan",
      "B": "Abd al-Malik ibn Marwan",
      "C": "Umar ibn Abd al-Aziz",
      "D": "Marwan II"
    },
    "correctAnswer": "B",
    "explanation": "Umayyad Caliph Abd al-Malik ibn Marwan built the Dome of the Rock in Jerusalem in 691–692 CE.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_17",
    "topicNo": 17,
    "topicTitle": "Famous Islamic Landmarks",
    "subCategory": "ISLAMIC STUDIES: 17. Famous Islamic Landmarks",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_17_q2",
    "questionText": "Who was the Turkish architect who designed the Shah Faisal Mosque in Islamabad, and which Mughal Emperor built the Badshahi Mosque in Lahore (1673)?",
    "options": {
      "A": "Mimar Sinan; Shah Jahan",
      "B": "Vedat Dalokay (Faisal Mosque) and Emperor Aurangzeb Alamgir (Badshahi Mosque)",
      "C": "Ustad Ahmad Lahori; Akbar",
      "D": "Kamal-ud-Din Bihzad; Jahangir"
    },
    "correctAnswer": "B",
    "explanation": "Turkish architect Vedat Dalokay designed Faisal Mosque, and Mughal Emperor Aurangzeb built the Badshahi Mosque in 1673.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_17",
    "topicNo": 17,
    "topicTitle": "Famous Islamic Landmarks",
    "subCategory": "ISLAMIC STUDIES: 17. Famous Islamic Landmarks",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_17_q3",
    "questionText": "Which historic palace-fortress complex in Granada, Spain, renowned for its Court of the Lions, was built by the Nasrid Dynasty?",
    "options": {
      "A": "Topkapi Palace",
      "B": "The Alhambra (Al-Hamra)",
      "C": "Madinat al-Zahra",
      "D": "Qasr Amra"
    },
    "correctAnswer": "B",
    "explanation": "The Alhambra ('The Red One') in Granada was built by the Nasrid Sultans in the 13th–14th centuries.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_17",
    "topicNo": 17,
    "topicTitle": "Famous Islamic Landmarks",
    "subCategory": "ISLAMIC STUDIES: 17. Famous Islamic Landmarks",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_17_q4",
    "questionText": "What is the reward of offering one obligatory prayer in Masjid al-Haram (Makkah) according to authentic Hadith?",
    "options": {
      "A": "1,000 prayers",
      "B": "50,000 prayers",
      "C": "100,000 prayers",
      "D": "10,000 prayers"
    },
    "correctAnswer": "C",
    "explanation": "A prayer in Masjid al-Haram is equal to 100,000 prayers elsewhere (and 1,000 in Masjid-e-Nabawi).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_17",
    "topicNo": 17,
    "topicTitle": "Famous Islamic Landmarks",
    "subCategory": "ISLAMIC STUDIES: 17. Famous Islamic Landmarks",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_18_q1",
    "questionText": "Which university in Fez, Morocco, founded in 859 CE by a Muslim woman named Fatima al-Fihri, is recognized by UNESCO as the world's oldest continuously operating university?",
    "options": {
      "A": "Al-Azhar University",
      "B": "University of Al-Qarawiyyin",
      "C": "Nizamiyyah University",
      "D": "Zaytuna University"
    },
    "correctAnswer": "B",
    "explanation": "Founded in 859 CE by Fatima al-Fihri in Fez, Morocco, Al-Qarawiyyin is the oldest continuously operating university in the world.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_18",
    "topicNo": 18,
    "topicTitle": "Famous Islamic Learning Centers",
    "subCategory": "ISLAMIC STUDIES: 18. Famous Islamic Learning Centers",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_18_q2",
    "questionText": "Who founded the famous Nizamiyyah Madrasa/University in Baghdad in 1065–1067 CE, where Imam Al-Ghazali later taught as rector?",
    "options": {
      "A": "Caliph Al-Mansur",
      "B": "Seljuk Grand Vizier Nizam al-Mulk Tusi",
      "C": "Salahuddin Ayyubi",
      "D": "Sultan Mahmud Ghaznavi"
    },
    "correctAnswer": "B",
    "explanation": "Seljuk Vizier Nizam al-Mulk Tusi established the Nizamiyyah system of colleges across Baghdad, Nishapur, and Isfahan.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_18",
    "topicNo": 18,
    "topicTitle": "Famous Islamic Learning Centers",
    "subCategory": "ISLAMIC STUDIES: 18. Famous Islamic Learning Centers",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_18_q3",
    "questionText": "Which dynasty founded Al-Azhar Mosque and University in Cairo in 970–972 CE?",
    "options": {
      "A": "Umayyad Dynasty",
      "B": "Fatimid Caliphate",
      "C": "Ottoman Empire",
      "D": "Mamluk Sultanate"
    },
    "correctAnswer": "B",
    "explanation": "The Fatimid Caliphate (under General Jawhar al-Siqilli and Caliph al-Mu'izz) founded Cairo and Al-Azhar in 969–972 CE.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_18",
    "topicNo": 18,
    "topicTitle": "Famous Islamic Learning Centers",
    "subCategory": "ISLAMIC STUDIES: 18. Famous Islamic Learning Centers",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_18_q4",
    "questionText": "Who founded Sindh Madressatul Islam (Quaid-e-Azam's alma mater) in Karachi on September 1, 1885, and who founded Darul Uloom Deoband in 1866?",
    "options": {
      "A": "Sir Syed Ahmad Khan and Shibli Nomani",
      "B": "Hassanally Effendi (Sindh Madressatul Islam) and Maulana Qasim Nanautavi (Darul Uloom Deoband)",
      "C": "Nawab Viqar-ul-Mulk and Maulana Maududi",
      "D": "Syed Ameer Ali and Hakim Ajmal Khan"
    },
    "correctAnswer": "B",
    "explanation": "Khan Bahadur Hassanally Effendi founded Sindh Madressatul Islam in 1885, and Maulana Qasim Nanautavi co-founded Darul Uloom Deoband in 1866.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_18",
    "topicNo": 18,
    "topicTitle": "Famous Islamic Learning Centers",
    "subCategory": "ISLAMIC STUDIES: 18. Famous Islamic Learning Centers",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_19_q1",
    "questionText": "Who founded the Umayyad Caliphate in 661 CE with Damascus as its capital, and who is revered as the 'Fifth Rightly Guided Caliph' (Umar-e-Sani)?",
    "options": {
      "A": "Marwan I and Al-Walid I",
      "B": "Hazrat Muawiyah (RA) (founder) and Umar ibn Abd al-Aziz (5th Rightly Guided Caliph)",
      "C": "Abd al-Malik and Hisham",
      "D": "Yazid I and Sulaiman"
    },
    "correctAnswer": "B",
    "explanation": "Hazrat Muawiyah (RA) established the Umayyad Caliphate in 661 CE, and Umar ibn Abd al-Aziz (717–720 CE) is honored as the Fifth Rightly Guided Caliph.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_19",
    "topicNo": 19,
    "topicTitle": "Questions about Umayyads and Abbasid Empire",
    "subCategory": "ISLAMIC STUDIES: 19. Questions about Umayyads and Abbasid Empire",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_19_q2",
    "questionText": "Which Umayyad Caliph declared Arabic the official administrative language of the Empire and minted the first purely Islamic gold Dinars and silver Dirhams?",
    "options": {
      "A": "Muawiyah I",
      "B": "Abd al-Malik ibn Marwan",
      "C": "Al-Walid I",
      "D": "Marwan II"
    },
    "correctAnswer": "B",
    "explanation": "Abd al-Malik ibn Marwan Arabized the imperial administration (Diwan) and introduced standard epigraphic Islamic coinage.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_19",
    "topicNo": 19,
    "topicTitle": "Questions about Umayyads and Abbasid Empire",
    "subCategory": "ISLAMIC STUDIES: 19. Questions about Umayyads and Abbasid Empire",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_19_q3",
    "questionText": "Who was the first Caliph of the Abbasid Dynasty (750 CE), and who was the last Abbasid Caliph of Baghdad killed during Hulagu Khan's Mongol invasion in 1258 CE?",
    "options": {
      "A": "Al-Mansur and Al-Mutawakkil",
      "B": "Abu al-Abbas al-Saffah (first) and Al-Musta'sim Billah (last in Baghdad, 1258 CE)",
      "C": "Harun al-Rashid and Al-Amin",
      "D": "Al-Mahdi and Al-Qadir"
    },
    "correctAnswer": "B",
    "explanation": "Abu al-Abbas al-Saffah founded the Abbasid Caliphate in 750 CE, and Al-Musta'sim Billah was the 37th and last Abbasid Caliph of Baghdad (d. 1258 CE).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_19",
    "topicNo": 19,
    "topicTitle": "Questions about Umayyads and Abbasid Empire",
    "subCategory": "ISLAMIC STUDIES: 19. Questions about Umayyads and Abbasid Empire",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_19_q4",
    "questionText": "Which battle in January 750 CE decisively ended Umayyad rule in the Middle East and ushered in the Abbasid Caliphate?",
    "options": {
      "A": "Battle of Siffin",
      "B": "Battle of the Great Zab",
      "C": "Battle of Nahrawan",
      "D": "Battle of Ain Jalut"
    },
    "correctAnswer": "B",
    "explanation": "At the Battle of the Great Zab (750 CE), Abbasid forces defeated Umayyad Caliph Marwan II.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_19",
    "topicNo": 19,
    "topicTitle": "Questions about Umayyads and Abbasid Empire",
    "subCategory": "ISLAMIC STUDIES: 19. Questions about Umayyads and Abbasid Empire",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_20_q1",
    "questionText": "In which year did Muhammad bin Qasim conquer Debal and defeat Raja Dahir in Sindh, earning Sindh the title 'Bab-ul-Islam' (Gateway of Islam)?",
    "options": {
      "A": "705 CE",
      "B": "712 CE (93 AH)",
      "C": "732 CE",
      "D": "750 CE"
    },
    "correctAnswer": "B",
    "explanation": "Muhammad bin Qasim defeated Raja Dahir at Aror in 712 CE (93 AH).",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_20",
    "topicNo": 20,
    "topicTitle": "Spread of Islam in India & Pakistan",
    "subCategory": "ISLAMIC STUDIES: 20. Spread of Islam in India & Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_20_q2",
    "questionText": "Which battle in 1192 CE won by Sultan Muhammad Ghori against Prithviraj Chauhan laid the permanent foundation of Muslim rule in Northern India?",
    "options": {
      "A": "First Battle of Panipat",
      "B": "Second Battle of Tarain (1192 CE)",
      "C": "Battle of Khanwa",
      "D": "Battle of Plassey"
    },
    "correctAnswer": "B",
    "explanation": "Muhammad Ghori's victory in the Second Battle of Tarain (1192 CE) paved the way for the Delhi Sultanate in 1206.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_20",
    "topicNo": 20,
    "topicTitle": "Spread of Islam in India & Pakistan",
    "subCategory": "ISLAMIC STUDIES: 20. Spread of Islam in India & Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_20_q3",
    "questionText": "Which renowned 16th–17th century scholar and Naqshbandi Sufi saint is honored as 'Mujaddid Alf Sani' (Reviver of the Second Millennium) for countering Akbar's syncretic Din-e-Ilahi?",
    "options": {
      "A": "Shah Waliullah Dehlawi",
      "B": "Sheikh Ahmad Sirhindi",
      "C": "Khwaja Moinuddin Chishti",
      "D": "Bahauddin Zakariya Multani"
    },
    "correctAnswer": "B",
    "explanation": "Sheikh Ahmad Sirhindi (1564–1624) is titled Mujaddid Alf Sani.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_20",
    "topicNo": 20,
    "topicTitle": "Spread of Islam in India & Pakistan",
    "subCategory": "ISLAMIC STUDIES: 20. Spread of Islam in India & Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_isl_20_q4",
    "questionText": "Which Sufi order (Silsilah) was introduced into the Indian Subcontinent by Khwaja Moinuddin Chishti (Gharib Nawaz) of Ajmer, and which order was led in Multan by Hazrat Bahauddin Zakariya?",
    "options": {
      "A": "Qadiriyya and Naqshbandiyya",
      "B": "Chishtiyya (Ajmer) and Suhrawardiyya (Multan)",
      "C": "Naqshbandiyya and Chishtiyya",
      "D": "Shattariyya and Qadiriyya"
    },
    "correctAnswer": "B",
    "explanation": "Khwaja Moinuddin Chishti established the Chishtiyya order in Ajmer, while Hazrat Bahauddin Zakariya established the Suhrawardiyya center in Multan.",
    "sectionId": "islamic_studies",
    "sectionTitle": "ISLAMIC STUDIES",
    "topicId": "isl_20",
    "topicNo": 20,
    "topicTitle": "Spread of Islam in India & Pakistan",
    "subCategory": "ISLAMIC STUDIES: 20. Spread of Islam in India & Pakistan",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_1_q1",
    "questionText": "Which strait connects the Persian Gulf with the Gulf of Oman and the Arabian Sea, carrying roughly one-fifth of global petroleum trade?",
    "options": {
      "A": "Strait of Malacca",
      "B": "Strait of Hormuz",
      "C": "Bab el-Mandeb",
      "D": "Strait of Gibraltar"
    },
    "correctAnswer": "B",
    "explanation": "The Strait of Hormuz lies between Iran and Oman/UAE, connecting the Persian Gulf to the Gulf of Oman.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_1",
    "topicNo": 1,
    "topicTitle": "World Geography",
    "subCategory": "GENERAL KNOWLEDGE: 1. World Geography",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_1_q2",
    "questionText": "Where is the deepest point on Earth (Challenger Deep in the Mariana Trench, ~10,994 meters) located?",
    "options": {
      "A": "Atlantic Ocean",
      "B": "Western Pacific Ocean",
      "C": "Indian Ocean",
      "D": "Arctic Ocean"
    },
    "correctAnswer": "B",
    "explanation": "The Mariana Trench (Challenger Deep) is located in the western Pacific Ocean east of the Mariana Islands.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_1",
    "topicNo": 1,
    "topicTitle": "World Geography",
    "subCategory": "GENERAL KNOWLEDGE: 1. World Geography",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_1_q3",
    "questionText": "Which continent has the highest number of sovereign countries (54 UN member states)?",
    "options": {
      "A": "Asia",
      "B": "Africa",
      "C": "Europe",
      "D": "South America"
    },
    "correctAnswer": "B",
    "explanation": "Africa has 54 recognized sovereign states, the most of any continent.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_1",
    "topicNo": 1,
    "topicTitle": "World Geography",
    "subCategory": "GENERAL KNOWLEDGE: 1. World Geography",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_1_q4",
    "questionText": "In which year was the Suez Canal (connecting the Mediterranean Sea and the Red Sea) opened, and in which year was it nationalized by Egyptian President Gamal Abdel Nasser?",
    "options": {
      "A": "1850 and 1948",
      "B": "1869 (opened) and July 1956 (nationalized)",
      "C": "1914 and 1967",
      "D": "1888 and 1973"
    },
    "correctAnswer": "B",
    "explanation": "The Suez Canal opened in November 1869 and was nationalized by President Nasser on July 26, 1956.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_1",
    "topicNo": 1,
    "topicTitle": "World Geography",
    "subCategory": "GENERAL KNOWLEDGE: 1. World Geography",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_2_q1",
    "questionText": "According to United Nations demographic data, which country surpassed China in 2023 to become the world's most populous nation, and what is Pakistan's global population rank?",
    "options": {
      "A": "United States; 4th",
      "B": "India (1st) and Pakistan (5th most populous country globally)",
      "C": "Indonesia; 6th",
      "D": "India (1st) and Pakistan (7th)"
    },
    "correctAnswer": "B",
    "explanation": "India is the world's most populous nation (~1.45B), followed by China, USA, Indonesia, and Pakistan (5th).",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_2",
    "topicNo": 2,
    "topicTitle": "World Demography",
    "subCategory": "GENERAL KNOWLEDGE: 2. World Demography",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_2_q2",
    "questionText": "Which is the most populous country on the African continent, and which sovereign country has the lowest population density in the world?",
    "options": {
      "A": "Egypt and Australia",
      "B": "Nigeria (most populous in Africa) and Mongolia (lowest population density globally)",
      "C": "Ethiopia and Canada",
      "D": "South Africa and Kazakhstan"
    },
    "correctAnswer": "B",
    "explanation": "Nigeria (~232M) is Africa's most populous nation, while Mongolia (~2.2 people/sq. km) is the least densely populated sovereign country.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_2",
    "topicNo": 2,
    "topicTitle": "World Demography",
    "subCategory": "GENERAL KNOWLEDGE: 2. World Demography",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_2_q3",
    "questionText": "On which date is World Population Day observed annually by the United Nations?",
    "options": {
      "A": "June 5",
      "B": "July 11",
      "C": "October 24",
      "D": "December 10"
    },
    "correctAnswer": "B",
    "explanation": "World Population Day is observed every year on July 11 (commemorating the Day of Five Billion in 1987).",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_2",
    "topicNo": 2,
    "topicTitle": "World Demography",
    "subCategory": "GENERAL KNOWLEDGE: 2. World Demography",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_2_q4",
    "questionText": "According to Pakistan's 7th Population and Housing Census (First Digital Census, 2023), Pakistan's officially recorded population was approximately:",
    "options": {
      "A": "207.7 million",
      "B": "241.49 million",
      "C": "265.2 million",
      "D": "195.4 million"
    },
    "correctAnswer": "B",
    "explanation": "Pakistan's 2023 Digital Census recorded a national population of 241.49 million.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_2",
    "topicNo": 2,
    "topicTitle": "World Demography",
    "subCategory": "GENERAL KNOWLEDGE: 2. World Demography",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_3_q1",
    "questionText": "Which is the largest tropical rainforest in the world (often called the 'Lungs of the Earth'), and in which country does ~60% of it lie?",
    "options": {
      "A": "Congo Rainforest in DR Congo",
      "B": "Amazon Rainforest, with ~60% in Brazil",
      "C": "Sundarbans in Bangladesh",
      "D": "Daintree Rainforest in Australia"
    },
    "correctAnswer": "B",
    "explanation": "The Amazon Rainforest covers ~5.5 million sq. km across South America, with ~60% located in Brazil.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_3",
    "topicNo": 3,
    "topicTitle": "Major Forests of the World",
    "subCategory": "GENERAL KNOWLEDGE: 3. Major Forests of the World",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_3_q2",
    "questionText": "Which subarctic coniferous belt stretching across Russia, Canada, and Scandinavia is the largest forest biome on Earth?",
    "options": {
      "A": "Tundra",
      "B": "Taiga (Boreal Forest)",
      "C": "Savanna",
      "D": "Pampas"
    },
    "correctAnswer": "B",
    "explanation": "The Boreal Forest (Taiga) is the world's largest terrestrial biome and forest belt.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_3",
    "topicNo": 3,
    "topicTitle": "Major Forests of the World",
    "subCategory": "GENERAL KNOWLEDGE: 3. Major Forests of the World",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_3_q3",
    "questionText": "Which is the largest contiguous mangrove forest in the world, located in the delta of the Ganges, Brahmaputra, and Meghna rivers?",
    "options": {
      "A": "Indus Delta Mangroves",
      "B": "The Sundarbans (Bangladesh and India)",
      "C": "Everglades",
      "D": "Valdivian Forest"
    },
    "correctAnswer": "B",
    "explanation": "The Sundarbans across Bangladesh and West Bengal (India) is the world's largest single block of tidal halophytic mangrove forest.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_3",
    "topicNo": 3,
    "topicTitle": "Major Forests of the World",
    "subCategory": "GENERAL KNOWLEDGE: 3. Major Forests of the World",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_3_q4",
    "questionText": "In which European country is the famous 'Black Forest' (Schwarzwald, where the Danube River originates) located?",
    "options": {
      "A": "France",
      "B": "Germany",
      "C": "Austria",
      "D": "Switzerland"
    },
    "correctAnswer": "B",
    "explanation": "The Black Forest (Schwarzwald) is a forested mountain range in southwestern Germany.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_3",
    "topicNo": 3,
    "topicTitle": "Major Forests of the World",
    "subCategory": "GENERAL KNOWLEDGE: 3. Major Forests of the World",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_4_q1",
    "questionText": "Which Neolithic archaeological site near the Bolan Pass in Balochistan (dating back to ~7000 BCE and discovered by French archaeologist Jean-François Jarrige in 1974) is the oldest known farming settlement in South Asia?",
    "options": {
      "A": "Mohenjo-daro",
      "B": "Mehrgarh",
      "C": "Harappa",
      "D": "Rehman Dheri"
    },
    "correctAnswer": "B",
    "explanation": "Mehrgarh (c. 7000–2500 BCE) in Balochistan predates the mature Indus Valley Civilization.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_4",
    "topicNo": 4,
    "topicTitle": "Major Historical Places and Archaeological Sites",
    "subCategory": "GENERAL KNOWLEDGE: 4. Major Historical Places and Archaeological Sites",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_4_q2",
    "questionText": "In which year and by whom were the archaeological ruins of Mohenjo-daro (Larkana, Sindh) and Harappa (Sahiwal, Punjab) excavated?",
    "options": {
      "A": "1901 by Lord Curzon",
      "B": "Harappa in 1921 by Daya Ram Sahni; Mohenjo-daro in 1922 by R.D. Banerji (under Sir John Marshall)",
      "C": "1935 by Mortimer Wheeler",
      "D": "1947 by Ahmad Hasan Dani"
    },
    "correctAnswer": "B",
    "explanation": "Under ASI Director-General Sir John Marshall, Daya Ram Sahni excavated Harappa in 1921 and R.D. Banerji discovered Mohenjo-daro in 1922.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_4",
    "topicNo": 4,
    "topicTitle": "Major Historical Places and Archaeological Sites",
    "subCategory": "GENERAL KNOWLEDGE: 4. Major Historical Places and Archaeological Sites",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_4_q3",
    "questionText": "In which countries are the ancient rock-cut city of Petra, the Inca citadel of Machu Picchu, and the temple complex of Angkor Wat located?",
    "options": {
      "A": "Egypt, Mexico, and Thailand",
      "B": "Petra in Jordan, Machu Picchu in Peru, and Angkor Wat in Cambodia",
      "C": "Syria, Chile, and Vietnam",
      "D": "Saudi Arabia, Brazil, and Indonesia"
    },
    "correctAnswer": "B",
    "explanation": "Petra is in Jordan, Machu Picchu is in Peru, and Angkor Wat is in Cambodia.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_4",
    "topicNo": 4,
    "topicTitle": "Major Historical Places and Archaeological Sites",
    "subCategory": "GENERAL KNOWLEDGE: 4. Major Historical Places and Archaeological Sites",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_4_q4",
    "questionText": "Who constructed the historic Rohtas Fort near Jhelum (a UNESCO World Heritage Site) in the 1540s to check the Gakhars and Emperor Humayun?",
    "options": {
      "A": "Emperor Akbar",
      "B": "Sher Shah Suri (Farid Khan)",
      "C": "Emperor Babur",
      "D": "Ranjit Singh"
    },
    "correctAnswer": "B",
    "explanation": "Afghan ruler Sher Shah Suri built Rohtas Fort between 1541 and 1543.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_4",
    "topicNo": 4,
    "topicTitle": "Major Historical Places and Archaeological Sites",
    "subCategory": "GENERAL KNOWLEDGE: 4. Major Historical Places and Archaeological Sites",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_5_q1",
    "questionText": "Which is the largest hot (non-polar) desert in the world, and which is the driest non-polar desert on Earth?",
    "options": {
      "A": "Arabian Desert and Gobi Desert",
      "B": "Sahara Desert (largest hot desert, North Africa) and Atacama Desert (driest non-polar desert, Chile)",
      "C": "Kalahari Desert and Namib Desert",
      "D": "Great Victoria Desert and Taklamakan Desert"
    },
    "correctAnswer": "B",
    "explanation": "The Sahara (~9.2M sq. km) is the largest hot desert, while the Atacama Desert in northern Chile is the driest non-polar desert.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_5",
    "topicNo": 5,
    "topicTitle": "Major Deserts of the World",
    "subCategory": "GENERAL KNOWLEDGE: 5. Major Deserts of the World",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_5_q2",
    "questionText": "Across which two countries does the Gobi Desert (Asia's largest cold winter desert) extend?",
    "options": {
      "A": "Russia and Kazakhstan",
      "B": "Mongolia and China",
      "C": "China and India",
      "D": "Iran and Afghanistan"
    },
    "correctAnswer": "B",
    "explanation": "The Gobi Desert spans northern/northwestern China and southern Mongolia.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_5",
    "topicNo": 5,
    "topicTitle": "Major Deserts of the World",
    "subCategory": "GENERAL KNOWLEDGE: 5. Major Deserts of the World",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_5_q3",
    "questionText": "Where is the Rub' al Khali ('The Empty Quarter'), the world's largest contiguous sand desert (erg), located?",
    "options": {
      "A": "North Africa",
      "B": "Southern Arabian Peninsula (Saudi Arabia, Oman, UAE, and Yemen)",
      "C": "Central Australia",
      "D": "Western Iran"
    },
    "correctAnswer": "B",
    "explanation": "The Rub' al Khali covers ~650,000 sq. km across the southern Arabian Peninsula.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_5",
    "topicNo": 5,
    "topicTitle": "Major Deserts of the World",
    "subCategory": "GENERAL KNOWLEDGE: 5. Major Deserts of the World",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_5_q4",
    "questionText": "In which countries are the Taklamakan Desert, the Karakum Desert, and the Great Victoria Desert located?",
    "options": {
      "A": "Mongolia, Iran, and South Africa",
      "B": "Taklamakan in China (Xinjiang), Karakum in Turkmenistan, and Great Victoria in Australia",
      "C": "Kazakhstan, Uzbekistan, and Argentina",
      "D": "Russia, Iraq, and Chile"
    },
    "correctAnswer": "B",
    "explanation": "Taklamakan is in northwest China, Karakum covers ~70% of Turkmenistan, and Great Victoria is Australia's largest desert.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_5",
    "topicNo": 5,
    "topicTitle": "Major Deserts of the World",
    "subCategory": "GENERAL KNOWLEDGE: 5. Major Deserts of the World",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_6_q1",
    "questionText": "Which is the longest river in the world, and which is the largest river in the world by water discharge volume?",
    "options": {
      "A": "Amazon (longest) and Mississippi (largest volume)",
      "B": "Nile River (longest, ~6,650 km) and Amazon River (largest by water volume and drainage basin)",
      "C": "Yangtze and Congo",
      "D": "Nile and Yangtze"
    },
    "correctAnswer": "B",
    "explanation": "The Nile is the longest river (~6,650 km), while the Amazon carries by far the greatest volume of water (more than the next seven largest rivers combined).",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_6",
    "topicNo": 6,
    "topicTitle": "Famous Rivers, Lakes & Seas",
    "subCategory": "GENERAL KNOWLEDGE: 6. Famous Rivers, Lakes & Seas",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_6_q2",
    "questionText": "Which is the deepest and largest-volume freshwater lake on Earth, and which is the largest freshwater lake by surface area?",
    "options": {
      "A": "Lake Victoria and Lake Tanganyika",
      "B": "Lake Baikal in Russia (deepest & largest volume) and Lake Superior in North America (largest surface area)",
      "C": "Caspian Sea and Aral Sea",
      "D": "Lake Titicaca and Lake Michigan"
    },
    "correctAnswer": "B",
    "explanation": "Lake Baikal (1,642 m deep) holds ~22% of global surface freshwater by volume, while Lake Superior is the largest freshwater lake by surface area.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_6",
    "topicNo": 6,
    "topicTitle": "Famous Rivers, Lakes & Seas",
    "subCategory": "GENERAL KNOWLEDGE: 6. Famous Rivers, Lakes & Seas",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_6_q3",
    "questionText": "Which African river is the only major river in the world that crosses the Equator twice, and which European river flows through the highest number of countries (10)?",
    "options": {
      "A": "Niger River and Rhine River",
      "B": "Congo (Zaire) River (crosses Equator twice) and Danube River (flows through 10 countries)",
      "C": "Zambezi River and Volga River",
      "D": "Nile River and Thames River"
    },
    "correctAnswer": "B",
    "explanation": "The Congo River crosses the Equator twice, and the Danube flows through or borders 10 European countries.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_6",
    "topicNo": 6,
    "topicTitle": "Famous Rivers, Lakes & Seas",
    "subCategory": "GENERAL KNOWLEDGE: 6. Famous Rivers, Lakes & Seas",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_6_q4",
    "questionText": "Which is the only sea in the world that has no land boundaries (defined entirely by four Atlantic ocean currents)?",
    "options": {
      "A": "Bering Sea",
      "B": "Sargasso Sea",
      "C": "Tasman Sea",
      "D": "Celebes Sea"
    },
    "correctAnswer": "B",
    "explanation": "The Sargasso Sea in the North Atlantic Gyre is the only sea bounded entirely by ocean currents rather than land.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_6",
    "topicNo": 6,
    "topicTitle": "Famous Rivers, Lakes & Seas",
    "subCategory": "GENERAL KNOWLEDGE: 6. Famous Rivers, Lakes & Seas",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_7_q1",
    "questionText": "Earth rotates 360° in 24 hours. How many degrees of longitude correspond to 1 hour of time difference, and how many minutes correspond to 1° of longitude?",
    "options": {
      "A": "10° = 1 hour; 1° = 6 minutes",
      "B": "15° = 1 hour; 1° = 4 minutes",
      "C": "20° = 1 hour; 1° = 3 minutes",
      "D": "12° = 1 hour; 1° = 5 minutes"
    },
    "correctAnswer": "B",
    "explanation": "360° ÷ 24 hours = 15° per hour, and 60 minutes ÷ 15° = 4 minutes per 1° of longitude.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_7",
    "topicNo": 7,
    "topicTitle": "Greenwich Mean Time (GMT), Locations, Latitude & Longitude",
    "subCategory": "GENERAL KNOWLEDGE: 7. Greenwich Mean Time (GMT), Locations, Latitude & Longitude",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_7_q2",
    "questionText": "Pakistan Standard Time (PKT) is 5 hours ahead of Greenwich Mean Time (GMT + 5). Which standard meridian of East Longitude determines Pakistan Standard Time?",
    "options": {
      "A": "60° East",
      "B": "75° East (5 × 15° = 75° E)",
      "C": "90° East",
      "D": "68° East"
    },
    "correctAnswer": "B",
    "explanation": "Because 1 hour equals 15° of longitude, GMT + 5 corresponds to the 75° East meridian.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_7",
    "topicNo": 7,
    "topicTitle": "Greenwich Mean Time (GMT), Locations, Latitude & Longitude",
    "subCategory": "GENERAL KNOWLEDGE: 7. Greenwich Mean Time (GMT), Locations, Latitude & Longitude",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_7_q3",
    "questionText": "If it is 12:00 Noon at Greenwich (0° Longitude), what is the local solar time at a city located at 45° East Longitude?",
    "options": {
      "A": "9:00 AM",
      "B": "3:00 PM (15:00)",
      "C": "2:00 PM",
      "D": "4:00 PM"
    },
    "correctAnswer": "B",
    "explanation": "45° East ÷ 15°/hour = +3 hours ahead of Greenwich, so 12:00 Noon + 3 hours = 3:00 PM.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_7",
    "topicNo": 7,
    "topicTitle": "Greenwich Mean Time (GMT), Locations, Latitude & Longitude",
    "subCategory": "GENERAL KNOWLEDGE: 7. Greenwich Mean Time (GMT), Locations, Latitude & Longitude",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_7_q4",
    "questionText": "Which imaginary line at roughly 180° longitude in the Pacific Ocean marks the boundary where the calendar date changes by one full day?",
    "options": {
      "A": "Tropic of Cancer",
      "B": "International Date Line (IDL)",
      "C": "Prime Meridian",
      "D": "Arctic Circle"
    },
    "correctAnswer": "B",
    "explanation": "The International Date Line follows roughly the 180° meridian opposite the Prime Meridian.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_7",
    "topicNo": 7,
    "topicTitle": "Greenwich Mean Time (GMT), Locations, Latitude & Longitude",
    "subCategory": "GENERAL KNOWLEDGE: 7. Greenwich Mean Time (GMT), Locations, Latitude & Longitude",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_8_q1",
    "questionText": "Which is the longest and strongest bone in the human body, and which is the smallest bone?",
    "options": {
      "A": "Tibia and Malleus",
      "B": "Femur (thigh bone — longest) and Stapes (middle ear — smallest)",
      "C": "Humerus and Incus",
      "D": "Fibula and Patella"
    },
    "correctAnswer": "B",
    "explanation": "The femur is the longest and strongest bone, while the stapes in the middle ear is the smallest bone in the human body.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_8",
    "topicNo": 8,
    "topicTitle": "Human Anatomy & Physiology",
    "subCategory": "GENERAL KNOWLEDGE: 8. Human Anatomy & Physiology",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_8_q2",
    "questionText": "What is the average lifespan of human Red Blood Cells (RBCs), and which organ is known as the 'graveyard of RBCs'?",
    "options": {
      "A": "60 days; Liver",
      "B": "120 days; Spleen",
      "C": "90 days; Kidney",
      "D": "14 days; Pancreas"
    },
    "correctAnswer": "B",
    "explanation": "Human erythrocytes (RBCs) live approximately 120 days and are recycled in the spleen.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_8",
    "topicNo": 8,
    "topicTitle": "Human Anatomy & Physiology",
    "subCategory": "GENERAL KNOWLEDGE: 8. Human Anatomy & Physiology",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_8_q3",
    "questionText": "Which part of the human brain maintains body balance, posture, and muscular coordination, and what is the basic functional filtration unit of the kidney?",
    "options": {
      "A": "Cerebrum; Neuron",
      "B": "Cerebellum (balance/posture) and Nephron (functional unit of kidney)",
      "C": "Hypothalamus; Alveoli",
      "D": "Medulla; Axon"
    },
    "correctAnswer": "B",
    "explanation": "The cerebellum regulates balance and coordination, while the nephron is the microscopic filtering unit of the kidney.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_8",
    "topicNo": 8,
    "topicTitle": "Human Anatomy & Physiology",
    "subCategory": "GENERAL KNOWLEDGE: 8. Human Anatomy & Physiology",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_8_q4",
    "questionText": "Which blood group is the Universal Red-Cell Donor, and which is the Universal Recipient?",
    "options": {
      "A": "AB+ donor and O- recipient",
      "B": "O Negative (Universal Donor) and AB Positive (Universal Recipient)",
      "C": "A+ donor and B- recipient",
      "D": "O Positive donor and AB Negative recipient"
    },
    "correctAnswer": "B",
    "explanation": "O Negative (lacking A, B, and Rh antigens) is the universal red-cell donor, while AB Positive is the universal recipient.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_8",
    "topicNo": 8,
    "topicTitle": "Human Anatomy & Physiology",
    "subCategory": "GENERAL KNOWLEDGE: 8. Human Anatomy & Physiology",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_9_q1",
    "questionText": "Who discovered the subatomic particles Electron (1897), Proton (1917), and Neutron (1932) respectively?",
    "options": {
      "A": "Bohr, Einstein, and Fermi",
      "B": "J.J. Thomson (Electron), Ernest Rutherford (Proton), and James Chadwick (Neutron)",
      "C": "Chadwick, Thomson, and Rutherford",
      "D": "Dalton, Faraday, and Planck"
    },
    "correctAnswer": "B",
    "explanation": "J.J. Thomson discovered the electron, Ernest Rutherford identified the proton/atomic nucleus, and James Chadwick discovered the neutron.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_9",
    "topicNo": 9,
    "topicTitle": "Scientific Discoveries & Inventions",
    "subCategory": "GENERAL KNOWLEDGE: 9. Scientific Discoveries & Inventions",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_9_q2",
    "questionText": "Who discovered Penicillin (the world's first antibiotic) in 1928, and who developed the world's first vaccine (against smallpox) in 1796?",
    "options": {
      "A": "Louis Pasteur and Robert Koch",
      "B": "Sir Alexander Fleming (Penicillin) and Edward Jenner (Smallpox vaccine)",
      "C": "Jonas Salk and Ronald Ross",
      "D": "Joseph Lister and Frederick Banting"
    },
    "correctAnswer": "B",
    "explanation": "Alexander Fleming discovered penicillin in 1928, and Edward Jenner pioneered the smallpox vaccine in 1796.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_9",
    "topicNo": 9,
    "topicTitle": "Scientific Discoveries & Inventions",
    "subCategory": "GENERAL KNOWLEDGE: 9. Scientific Discoveries & Inventions",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_9_q3",
    "questionText": "Who discovered X-rays in 1895 (receiving the first Nobel Prize in Physics in 1901), and who invented the World Wide Web (WWW) in 1989?",
    "options": {
      "A": "Henri Becquerel and Vint Cerf",
      "B": "Wilhelm Conrad Röntgen (X-rays) and Sir Tim Berners-Lee (World Wide Web)",
      "C": "Max Planck and Bill Gates",
      "D": "Michael Faraday and Charles Babbage"
    },
    "correctAnswer": "B",
    "explanation": "Wilhelm Röntgen discovered X-rays in 1895, and Tim Berners-Lee invented the World Wide Web at CERN in 1989.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_9",
    "topicNo": 9,
    "topicTitle": "Scientific Discoveries & Inventions",
    "subCategory": "GENERAL KNOWLEDGE: 9. Scientific Discoveries & Inventions",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_9_q4",
    "questionText": "Which scientist discovered the ABO human blood group system in 1901?",
    "options": {
      "A": "William Harvey",
      "B": "Karl Landsteiner",
      "C": "Gregor Mendel",
      "D": "Louis Pasteur"
    },
    "correctAnswer": "B",
    "explanation": "Austrian immunologist Karl Landsteiner discovered the ABO blood groups in 1901 (winning the 1930 Nobel Prize).",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_9",
    "topicNo": 9,
    "topicTitle": "Scientific Discoveries & Inventions",
    "subCategory": "GENERAL KNOWLEDGE: 9. Scientific Discoveries & Inventions",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_10_q1",
    "questionText": "Which is the only one of the six principal organs of the United Nations that is NOT headquartered in New York?",
    "options": {
      "A": "ECOSOC",
      "B": "International Court of Justice (ICJ — Peace Palace, The Hague, Netherlands)",
      "C": "Trusteeship Council",
      "D": "UN Secretariat"
    },
    "correctAnswer": "B",
    "explanation": "Five of the six principal UN organs are based in New York; only the International Court of Justice (ICJ) is located in The Hague, Netherlands.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_10",
    "topicNo": 10,
    "topicTitle": "International Organizations",
    "subCategory": "GENERAL KNOWLEDGE: 10. International Organizations",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_10_q2",
    "questionText": "Where are the headquarters of the IAEA (International Atomic Energy Agency) and OPEC located?",
    "options": {
      "A": "Geneva, Switzerland",
      "B": "Vienna, Austria",
      "C": "Brussels, Belgium",
      "D": "Paris, France"
    },
    "correctAnswer": "B",
    "explanation": "Both the IAEA, UNIDO, and OPEC are headquartered in Vienna, Austria.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_10",
    "topicNo": 10,
    "topicTitle": "International Organizations",
    "subCategory": "GENERAL KNOWLEDGE: 10. International Organizations",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_10_q3",
    "questionText": "After the accession of Finland (2023) and Sweden (March 2024), how many total member states does NATO have, and where is its headquarters?",
    "options": {
      "A": "30 members; London",
      "B": "32 member states; Brussels, Belgium",
      "C": "31 members; Paris",
      "D": "28 members; Berlin"
    },
    "correctAnswer": "B",
    "explanation": "Sweden became NATO's 32nd member on March 7, 2024; NATO headquarters is in Brussels, Belgium.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_10",
    "topicNo": 10,
    "topicTitle": "International Organizations",
    "subCategory": "GENERAL KNOWLEDGE: 10. International Organizations",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_10_q4",
    "questionText": "Pakistan was elected by the UN General Assembly as a non-permanent member of the UN Security Council (UNSC) for which two-year term (its 8th overall term on the Council)?",
    "options": {
      "A": "2023–2024",
      "B": "2025–2026",
      "C": "2027–2028",
      "D": "2024–2025"
    },
    "correctAnswer": "B",
    "explanation": "Pakistan serves on the UN Security Council for the 2025–2026 term.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_10",
    "topicNo": 10,
    "topicTitle": "International Organizations",
    "subCategory": "GENERAL KNOWLEDGE: 10. International Organizations",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_11_q1",
    "questionText": "Which bilateral Strategic Nuclear Arms Reduction Treaty between the United States and Russia (signed in 2010 and extended in 2021) officially expired in February 2026?",
    "options": {
      "A": "INF Treaty",
      "B": "New START Treaty",
      "C": "ABM Treaty",
      "D": "SALT II"
    },
    "correctAnswer": "B",
    "explanation": "The New START treaty between the US and Russia expired on February 5, 2026.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_11",
    "topicNo": 11,
    "topicTitle": "International Treaties",
    "subCategory": "GENERAL KNOWLEDGE: 11. International Treaties",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_11_q2",
    "questionText": "Which international environmental treaty signed in 1987 successfully phased out chlorofluorocarbons (CFCs) to protect the stratospheric ozone layer?",
    "options": {
      "A": "Kyoto Protocol",
      "B": "Montreal Protocol",
      "C": "Cartagena Protocol",
      "D": "Ramsar Convention"
    },
    "correctAnswer": "B",
    "explanation": "The 1987 Montreal Protocol regulates substances that deplete the ozone layer.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_11",
    "topicNo": 11,
    "topicTitle": "International Treaties",
    "subCategory": "GENERAL KNOWLEDGE: 11. International Treaties",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_11_q3",
    "questionText": "The 1648 treaty that ended the Thirty Years' War in Europe and established the modern principle of state sovereignty is known as:",
    "options": {
      "A": "Treaty of Utrecht",
      "B": "Peace of Westphalia",
      "C": "Congress of Vienna",
      "D": "Treaty of Tordesillas"
    },
    "correctAnswer": "B",
    "explanation": "The Peace of Westphalia (1648) established the Westphalian system of sovereign nation-states.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_11",
    "topicNo": 11,
    "topicTitle": "International Treaties",
    "subCategory": "GENERAL KNOWLEDGE: 11. International Treaties",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_11_q4",
    "questionText": "Which two countries co-hosted the UN Climate Change Conference (COP31) in November 2026?",
    "options": {
      "A": "Brazil and Colombia",
      "B": "Australia and Türkiye",
      "C": "UAE and Azerbaijan",
      "D": "France and Germany"
    },
    "correctAnswer": "B",
    "explanation": "COP31 (November 2026) was co-hosted by Türkiye (host city Antalya) and Australia.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_11",
    "topicNo": 11,
    "topicTitle": "International Treaties",
    "subCategory": "GENERAL KNOWLEDGE: 11. International Treaties",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_12_q1",
    "questionText": "When and where was INTERPOL originally founded (as ICPC), and where is its permanent General Secretariat located today?",
    "options": {
      "A": "1945 in New York; HQ in Geneva",
      "B": "September 7, 1923 in Vienna, Austria; General Secretariat in Lyon, France",
      "C": "1956 in Paris; HQ in Brussels",
      "D": "1919 in London; HQ in The Hague"
    },
    "correctAnswer": "B",
    "explanation": "INTERPOL was founded on September 7, 1923 in Vienna, and its General Secretariat is located in Lyon, France.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_12",
    "topicNo": 12,
    "topicTitle": "INTERPOL (International Criminal Police Organization)",
    "subCategory": "GENERAL KNOWLEDGE: 12. INTERPOL (International Criminal Police Organization)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_12_q2",
    "questionText": "In Pakistan, which agency functions as the official National Central Bureau (NCB — INTERPOL Islamabad) interfacing with INTERPOL's I-24/7 global network?",
    "options": {
      "A": "Intelligence Bureau (IB)",
      "B": "Federal Investigation Agency (FIA)",
      "C": "National Accountability Bureau (NAB)",
      "D": "Anti-Narcotics Force (ANF)"
    },
    "correctAnswer": "B",
    "explanation": "The Director-General FIA heads NCB-INTERPOL Islamabad at FIA Headquarters.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_12",
    "topicNo": 12,
    "topicTitle": "INTERPOL (International Criminal Police Organization)",
    "subCategory": "GENERAL KNOWLEDGE: 12. INTERPOL (International Criminal Police Organization)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_12_q3",
    "questionText": "Which INTERPOL color-coded notice requests the location and provisional arrest of a wanted fugitive with a view to extradition, and which notice is issued to locate missing persons?",
    "options": {
      "A": "Blue Notice and Black Notice",
      "B": "Red Notice (wanted for arrest/extradition) and Yellow Notice (missing persons)",
      "C": "Orange Notice and Green Notice",
      "D": "Purple Notice and Blue Notice"
    },
    "correctAnswer": "B",
    "explanation": "A Red Notice seeks the location/arrest of a wanted fugitive for extradition, while a Yellow Notice helps locate missing persons.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_12",
    "topicNo": 12,
    "topicTitle": "INTERPOL (International Criminal Police Organization)",
    "subCategory": "GENERAL KNOWLEDGE: 12. INTERPOL (International Criminal Police Organization)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_12_q4",
    "questionText": "Which INTERPOL notice is issued to seek information on unidentified dead bodies, and which notice shares criminals' modus operandi (methods and concealment devices)?",
    "options": {
      "A": "Yellow Notice and Orange Notice",
      "B": "Black Notice (unidentified bodies) and Purple Notice (modus operandi)",
      "C": "Green Notice and Blue Notice",
      "D": "Red Notice and Special Notice"
    },
    "correctAnswer": "B",
    "explanation": "A Black Notice seeks identification of unidentified bodies, and a Purple Notice details criminal modus operandi.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_12",
    "topicNo": 12,
    "topicTitle": "INTERPOL (International Criminal Police Organization)",
    "subCategory": "GENERAL KNOWLEDGE: 12. INTERPOL (International Criminal Police Organization)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_13_q1",
    "questionText": "What are the official names of the parliaments of Japan, Russia (Lower House), Israel, and Germany (Lower House)?",
    "options": {
      "A": "Knesset, Diet, Duma, and Cortes",
      "B": "Diet (Japan), State Duma (Russia), Knesset (Israel), and Bundestag (Germany)",
      "C": "Storting, Majles, Folketing, and Sejm",
      "D": "Congress, Senate, Bundestag, and Diet"
    },
    "correctAnswer": "B",
    "explanation": "Japan's parliament is the National Diet, Russia's lower house is the State Duma, Israel's is the Knesset, and Germany's federal parliament is the Bundestag.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_13",
    "topicNo": 13,
    "topicTitle": "Heads of States & Governments",
    "subCategory": "GENERAL KNOWLEDGE: 13. Heads of States & Governments",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_13_q2",
    "questionText": "What is the official residence and office of the President of the French Republic in Paris, and what is the official residence of the British Prime Minister?",
    "options": {
      "A": "Buckingham Palace and Versailles",
      "B": "Élysée Palace (French President) and 10 Downing Street (UK Prime Minister)",
      "C": "Quirinal Palace and Whitehall",
      "D": "Bellevue Palace and Westminster"
    },
    "correctAnswer": "B",
    "explanation": "The French President resides at the Élysée Palace, and the British Prime Minister's office/residence is at 10 Downing Street.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_13",
    "topicNo": 13,
    "topicTitle": "Heads of States & Governments",
    "subCategory": "GENERAL KNOWLEDGE: 13. Heads of States & Governments",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_13_q3",
    "questionText": "Who was sworn in as the 47th President of the United States on January 20, 2025 (becoming only the second US President after Grover Cleveland to serve non-consecutive terms)?",
    "options": {
      "A": "Joe Biden",
      "B": "Donald J. Trump",
      "C": "JD Vance",
      "D": "Barack Obama"
    },
    "correctAnswer": "B",
    "explanation": "Donald J. Trump was inaugurated as the 47th US President in January 2025 (having previously served as the 45th President).",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_13",
    "topicNo": 13,
    "topicTitle": "Heads of States & Governments",
    "subCategory": "GENERAL KNOWLEDGE: 13. Heads of States & Governments",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_13_q4",
    "questionText": "What is the official constitutional name of the Parliament of Pakistan under Article 50 of the 1973 Constitution?",
    "options": {
      "A": "National Council",
      "B": "Majlis-e-Shoora (Parliament)",
      "C": "Federal Assembly",
      "D": "Diwan-e-Aam"
    },
    "correctAnswer": "B",
    "explanation": "Under Article 50, the Parliament of Pakistan is titled Majlis-e-Shoora (Parliament), consisting of the President, the National Assembly, and the Senate.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_13",
    "topicNo": 13,
    "topicTitle": "Heads of States & Governments",
    "subCategory": "GENERAL KNOWLEDGE: 13. Heads of States & Governments",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_14_q1",
    "questionText": "What immediate event on June 28, 1914 triggered World War I, and on what date did the Armistice end the fighting?",
    "options": {
      "A": "Invasion of Belgium; June 28, 1919",
      "B": "Assassination of Archduke Franz Ferdinand of Austria in Sarajevo (June 28, 1914); Armistice on November 11, 1918",
      "C": "Sinking of the Lusitania; May 8, 1918",
      "D": "Russian Revolution; October 24, 1918"
    },
    "correctAnswer": "B",
    "explanation": "The assassination of Archduke Franz Ferdinand in Sarajevo sparked WWI, and fighting ended with the Armistice of November 11, 1918.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_14",
    "topicNo": 14,
    "topicTitle": "World Wars and International Conflicts",
    "subCategory": "GENERAL KNOWLEDGE: 14. World Wars and International Conflicts",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_14_q2",
    "questionText": "What were the code names and dates of the two atomic bombs dropped on Hiroshima and Nagasaki in August 1945?",
    "options": {
      "A": "'Fat Man' on Aug 6 and 'Little Boy' on Aug 9",
      "B": "'Little Boy' on Hiroshima (August 6, 1945) and 'Fat Man' on Nagasaki (August 9, 1945)",
      "C": "'Trinity' on Aug 6 and 'Enola Gay' on Aug 9",
      "D": "'Manhattan' on Aug 5 and 'Overlord' on Aug 10"
    },
    "correctAnswer": "B",
    "explanation": "'Little Boy' (uranium-235) was dropped on Hiroshima on August 6, 1945, and 'Fat Man' (plutonium-239) on Nagasaki on August 9, 1945.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_14",
    "topicNo": 14,
    "topicTitle": "World Wars and International Conflicts",
    "subCategory": "GENERAL KNOWLEDGE: 14. World Wars and International Conflicts",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_14_q3",
    "questionText": "Which parallel of latitude divides North Korea and South Korea, and which parallel divides the United States and Canada?",
    "options": {
      "A": "17th Parallel and 45th Parallel",
      "B": "38th Parallel (North & South Korea) and 49th Parallel (USA & Canada)",
      "C": "24th Parallel and 38th Parallel",
      "D": "49th Parallel and 17th Parallel"
    },
    "correctAnswer": "B",
    "explanation": "The 38th Parallel North divides the Korean Peninsula, and the 49th Parallel North forms the main US–Canada border.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_14",
    "topicNo": 14,
    "topicTitle": "World Wars and International Conflicts",
    "subCategory": "GENERAL KNOWLEDGE: 14. World Wars and International Conflicts",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_14_q4",
    "questionText": "In which year did the Berlin Wall fall, and on what date was the Soviet Union (USSR) formally dissolved?",
    "options": {
      "A": "1985 and 1989",
      "B": "November 9, 1989 (Fall of Berlin Wall) and December 26, 1991 (Dissolution of USSR)",
      "C": "1990 and 1993",
      "D": "1988 and 1991"
    },
    "correctAnswer": "B",
    "explanation": "The Berlin Wall fell on November 9, 1989, and the USSR formally dissolved on December 26, 1991.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_14",
    "topicNo": 14,
    "topicTitle": "World Wars and International Conflicts",
    "subCategory": "GENERAL KNOWLEDGE: 14. World Wars and International Conflicts",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_15_q1",
    "questionText": "Which three countries are jointly hosting the 2026 FIFA World Cup (the first edition expanded to 48 teams), and which country will host the 2034 FIFA World Cup?",
    "options": {
      "A": "Spain, Portugal, Morocco (2026) and Qatar (2034)",
      "B": "United States, Canada, and Mexico (2026) and Saudi Arabia (2034)",
      "C": "Brazil, Argentina, Uruguay (2026) and Australia (2034)",
      "D": "Germany, France, Italy (2026) and China (2034)"
    },
    "correctAnswer": "B",
    "explanation": "USA, Canada, and Mexico co-host the 48-team 2026 FIFA World Cup, while Saudi Arabia hosts the 2034 edition.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_15",
    "topicNo": 15,
    "topicTitle": "International Sports Events",
    "subCategory": "GENERAL KNOWLEDGE: 15. International Sports Events",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_15_q2",
    "questionText": "Where were the first modern Olympic Games held in 1896, where is the International Olympic Committee (IOC) headquartered, and which city will host the 2028 Summer Olympics?",
    "options": {
      "A": "Paris 1896; Geneva; Brisbane 2028",
      "B": "Athens (1896); Lausanne, Switzerland (IOC HQ); and Los Angeles (2028 Summer Olympics)",
      "C": "London 1896; Zurich; Tokyo 2028",
      "D": "Rome 1896; Brussels; Madrid 2028"
    },
    "correctAnswer": "B",
    "explanation": "The first modern Olympics took place in Athens in 1896; the IOC is based in Lausanne, Switzerland; and Los Angeles hosts the 2028 Summer Games.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_15",
    "topicNo": 15,
    "topicTitle": "International Sports Events",
    "subCategory": "GENERAL KNOWLEDGE: 15. International Sports Events",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_15_q3",
    "questionText": "Which city hosted the 2026 Commonwealth Games in July–August 2026, and which Italian cities hosted the 2026 Winter Olympics?",
    "options": {
      "A": "Melbourne and Rome",
      "B": "Glasgow, Scotland (UK — 2026 Commonwealth Games) and Milan–Cortina d'Ampezzo (2026 Winter Olympics)",
      "C": "Birmingham and Turin",
      "D": "Toronto and Venice"
    },
    "correctAnswer": "B",
    "explanation": "Glasgow (Scotland) hosted the 2026 Commonwealth Games, and Milan–Cortina d'Ampezzo hosted the 2026 Winter Olympics.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_15",
    "topicNo": 15,
    "topicTitle": "International Sports Events",
    "subCategory": "GENERAL KNOWLEDGE: 15. International Sports Events",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_15_q4",
    "questionText": "In November 2026, who became the youngest Formula One World Drivers' Champion in history at age 20?",
    "options": {
      "A": "Max Verstappen",
      "B": "Oscar Piastri",
      "C": "Kimi Antonelli",
      "D": "Lando Norris"
    },
    "correctAnswer": "C",
    "explanation": "Italian driver Andrea Kimi Antonelli won the 2026 Formula One World Drivers' Championship in November 2026 at age 20.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_15",
    "topicNo": 15,
    "topicTitle": "International Sports Events",
    "subCategory": "GENERAL KNOWLEDGE: 15. International Sports Events",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_16_q1",
    "questionText": "Who assumed office as Secretary-General of NATO in October 2024 (succeeding Jens Stoltenberg), and who is the first female and first African Director-General of the World Trade Organization (WTO)?",
    "options": {
      "A": "Emmanuel Macron and Kristalina Georgieva",
      "B": "Mark Rutte (NATO Secretary-General) and Dr. Ngozi Okonjo-Iweala (WTO Director-General)",
      "C": "Olaf Scholz and Amina Mohammed",
      "D": "Alexander Stubb and Ajay Banga"
    },
    "correctAnswer": "B",
    "explanation": "Former Dutch PM Mark Rutte became NATO Secretary-General in October 2024, and Nigeria's Dr. Ngozi Okonjo-Iweala leads the WTO.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_16",
    "topicNo": 16,
    "topicTitle": "Famous International Living Personalities",
    "subCategory": "GENERAL KNOWLEDGE: 16. Famous International Living Personalities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_16_q2",
    "questionText": "Who is the co-founder and CEO of Nvidia (which released the GeForce 256 in 1999 as the world's first GPU and became the world's leading AI chipmaker)?",
    "options": {
      "A": "Lisa Su",
      "B": "Jensen Huang",
      "C": "Pat Gelsinger",
      "D": "Satya Nadella"
    },
    "correctAnswer": "B",
    "explanation": "Jensen Huang co-founded Nvidia in 1993 and serves as its President and CEO.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_16",
    "topicNo": 16,
    "topicTitle": "Famous International Living Personalities",
    "subCategory": "GENERAL KNOWLEDGE: 16. Famous International Living Personalities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_16_q3",
    "questionText": "Who is the current Managing Director of the International Monetary Fund (IMF) and who is the President of the World Bank Group?",
    "options": {
      "A": "Christine Lagarde and David Malpass",
      "B": "Kristalina Georgieva (IMF Managing Director) and Ajay Banga (World Bank President)",
      "C": "Janet Yellen and Gita Gopinath",
      "D": "Mario Draghi and Raghuram Rajan"
    },
    "correctAnswer": "B",
    "explanation": "Kristalina Georgieva leads the IMF and Ajay Banga serves as President of the World Bank.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_16",
    "topicNo": 16,
    "topicTitle": "Famous International Living Personalities",
    "subCategory": "GENERAL KNOWLEDGE: 16. Famous International Living Personalities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_16_q4",
    "questionText": "Which South African jurist and former UN High Commissioner for Human Rights was awarded the 2026 Nobel Peace Prize?",
    "options": {
      "A": "Naledi Pandor",
      "B": "Navi Pillay (Navanethem Pillay)",
      "C": "Volker Türk",
      "D": "Francesca Albanese"
    },
    "correctAnswer": "B",
    "explanation": "Navi Pillay was awarded the 2026 Nobel Peace Prize for her decades of leadership in international law and human rights.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_16",
    "topicNo": 16,
    "topicTitle": "Famous International Living Personalities",
    "subCategory": "GENERAL KNOWLEDGE: 16. Famous International Living Personalities",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_17_q1",
    "questionText": "In how many total categories are Nobel Prizes currently awarded, and which is the ONLY Nobel Prize presented in Oslo, Norway rather than Stockholm, Sweden?",
    "options": {
      "A": "5 categories; Literature",
      "B": "6 categories (5 original 1901 + Economics 1968/69); the Nobel Peace Prize is awarded in Oslo, Norway",
      "C": "7 categories; Mathematics in Oslo",
      "D": "6 categories; Medicine in Oslo"
    },
    "correctAnswer": "B",
    "explanation": "There are 6 Nobel categories (Mathematics is not one of them), and the Nobel Peace Prize is awarded in Oslo, Norway.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_17",
    "topicNo": 17,
    "topicTitle": "Nobel Prize Winners (Noble Winners)",
    "subCategory": "GENERAL KNOWLEDGE: 17. Nobel Prize Winners (Noble Winners)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_17_q2",
    "questionText": "Who was the first woman to win a Nobel Prize and remains the only person in history to win Nobel Prizes in two different sciences (Physics 1903 and Chemistry 1911)?",
    "options": {
      "A": "Dorothy Hodgkin",
      "B": "Marie Skłodowska Curie",
      "C": "Irène Joliot-Curie",
      "D": "Rosalind Franklin"
    },
    "correctAnswer": "B",
    "explanation": "Marie Curie won the 1903 Nobel Prize in Physics and the 1911 Nobel Prize in Chemistry.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_17",
    "topicNo": 17,
    "topicTitle": "Nobel Prize Winners (Noble Winners)",
    "subCategory": "GENERAL KNOWLEDGE: 17. Nobel Prize Winners (Noble Winners)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_17_q3",
    "questionText": "Who won the 2026 Nobel Peace Prize and the 2026 Nobel Prize in Chemistry respectively?",
    "options": {
      "A": "António Guterres and Omar Yaghi",
      "B": "Navi Pillay (2026 Peace) and Henri B. Kagan & Kenso Soai (2026 Chemistry)",
      "C": "Volker Türk and Carolyn Bertozzi",
      "D": "Narges Mohammadi and Moungi Bawendi"
    },
    "correctAnswer": "B",
    "explanation": "Navi Pillay received the 2026 Nobel Peace Prize, while Henri B. Kagan and Kenso Soai won the 2026 Nobel Prize in Chemistry.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_17",
    "topicNo": 17,
    "topicTitle": "Nobel Prize Winners (Noble Winners)",
    "subCategory": "GENERAL KNOWLEDGE: 17. Nobel Prize Winners (Noble Winners)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_17_q4",
    "questionText": "Who are the two Nobel Laureates from Pakistan and in which years and categories did they win?",
    "options": {
      "A": "Dr. A.Q. Khan (1998) and Abdul Sattar Edhi (2011)",
      "B": "Dr. Abdus Salam (Physics, 1979) and Malala Yousafzai (Peace, 2014)",
      "C": "Dr. Salimuzzaman Siddiqui (Chemistry, 1965) and Dr. Abdus Salam (1979)",
      "D": "Faiz Ahmad Faiz (Literature, 1981) and Malala Yousafzai (2014)"
    },
    "correctAnswer": "B",
    "explanation": "Dr. Abdus Salam won the 1979 Nobel Prize in Physics and Malala Yousafzai won the 2014 Nobel Peace Prize.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_17",
    "topicNo": 17,
    "topicTitle": "Nobel Prize Winners (Noble Winners)",
    "subCategory": "GENERAL KNOWLEDGE: 17. Nobel Prize Winners (Noble Winners)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_18_q1",
    "questionText": "What do the acronyms 'PECA' (2016) and 'FATF' stand for in law enforcement and financial regulation?",
    "options": {
      "A": "Pakistan Electronic Code Act; Federal Anti-Terrorism Force",
      "B": "Prevention of Electronic Crimes Act; Financial Action Task Force",
      "C": "Public Electronic Communications Authority; Financial Audit Task Force",
      "D": "Pakistani Cyber Crime Act; Foreign Assets Tracking Forum"
    },
    "correctAnswer": "B",
    "explanation": "PECA stands for Prevention of Electronic Crimes Act (2016), and FATF stands for Financial Action Task Force.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_18",
    "topicNo": 18,
    "topicTitle": "Abbreviations (National, Legal, Financial & International)",
    "subCategory": "GENERAL KNOWLEDGE: 18. Abbreviations (National, Legal, Financial & International)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_18_q2",
    "questionText": "What does the global banking messaging acronym 'SWIFT' stand for?",
    "options": {
      "A": "System for World International Funds Transfer",
      "B": "Society for Worldwide Interbank Financial Telecommunication",
      "C": "Standard Worldwide Integrated Finance Terminal",
      "D": "Secure Wire International Financial Transaction"
    },
    "correctAnswer": "B",
    "explanation": "SWIFT stands for Society for Worldwide Interbank Financial Telecommunication (headquartered in Belgium).",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_18",
    "topicNo": 18,
    "topicTitle": "Abbreviations (National, Legal, Financial & International)",
    "subCategory": "GENERAL KNOWLEDGE: 18. Abbreviations (National, Legal, Financial & International)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_18_q3",
    "questionText": "In physics and defense technology, what do 'LASER' and 'RADAR' stand for?",
    "options": {
      "A": "Light Absorption by Solar Emission; Radio Direction and Ranging",
      "B": "Light Amplification by Stimulated Emission of Radiation; Radio Detection and Ranging",
      "C": "Long Aperture Stimulated Emission Ray; Rapid Detection and Ranging",
      "D": "Linear Amplification of Sound and Electromagnetic Radiation; Radar Detection Array"
    },
    "correctAnswer": "B",
    "explanation": "LASER = Light Amplification by Stimulated Emission of Radiation; RADAR = Radio Detection and Ranging.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_18",
    "topicNo": 18,
    "topicTitle": "Abbreviations (National, Legal, Financial & International)",
    "subCategory": "GENERAL KNOWLEDGE: 18. Abbreviations (National, Legal, Financial & International)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_18_q4",
    "questionText": "What does 'SIFC' (established in Pakistan to fast-track foreign investment across key sectors) stand for?",
    "options": {
      "A": "State Industrial Finance Corporation",
      "B": "Special Investment Facilitation Council",
      "C": "Strategic Infrastructure Funding Committee",
      "D": "Sindh Investment and Finance Commission"
    },
    "correctAnswer": "B",
    "explanation": "SIFC stands for Special Investment Facilitation Council.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_18",
    "topicNo": 18,
    "topicTitle": "Abbreviations (National, Legal, Financial & International)",
    "subCategory": "GENERAL KNOWLEDGE: 18. Abbreviations (National, Legal, Financial & International)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_19_q1",
    "questionText": "The 'BCG' (Bacillus Calmette–Guérin) vaccine is administered to newborns to provide immunity against which bacterial disease?",
    "options": {
      "A": "Polio",
      "B": "Tuberculosis (TB)",
      "C": "Diphtheria",
      "D": "Measles"
    },
    "correctAnswer": "B",
    "explanation": "BCG vaccine protects against Tuberculosis (TB), caused by Mycobacterium tuberculosis.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_19",
    "topicNo": 19,
    "topicTitle": "Vaccines, Medicines & Vitamin Deficiencies",
    "subCategory": "GENERAL KNOWLEDGE: 19. Vaccines, Medicines & Vitamin Deficiencies",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_19_q2",
    "questionText": "Who developed the first injectable Inactivated Polio Vaccine (IPV) in 1955, and who developed the Oral Polio Vaccine (OPV) drops in 1961?",
    "options": {
      "A": "Edward Jenner and Louis Pasteur",
      "B": "Dr. Jonas Salk (Injectable IPV) and Dr. Albert Sabin (Oral OPV)",
      "C": "Alexander Fleming and Robert Koch",
      "D": "Ronald Ross and Walter Reed"
    },
    "correctAnswer": "B",
    "explanation": "Jonas Salk developed the injectable killed-virus polio vaccine (IPV), and Albert Sabin developed the oral attenuated polio vaccine (OPV).",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_19",
    "topicNo": 19,
    "topicTitle": "Vaccines, Medicines & Vitamin Deficiencies",
    "subCategory": "GENERAL KNOWLEDGE: 19. Vaccines, Medicines & Vitamin Deficiencies",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_19_q3",
    "questionText": "Match the vitamin deficiency diseases correctly: Vitamin A, Vitamin B1, Vitamin C, Vitamin D, and Vitamin K:",
    "options": {
      "A": "Vit A: Scurvy; Vit B1: Rickets; Vit C: Beriberi; Vit D: Night blindness",
      "B": "Vit A: Night Blindness; Vit B1: Beriberi; Vit C: Scurvy; Vit D: Rickets; Vit K: Impaired Blood Clotting",
      "C": "Vit A: Pellagra; Vit B1: Anemia; Vit C: Goiter; Vit D: Scurvy",
      "D": "Vit A: Rickets; Vit B1: Scurvy; Vit C: Night Blindness; Vit D: Beriberi"
    },
    "correctAnswer": "B",
    "explanation": "Vitamin A deficiency causes Night Blindness, B1 causes Beriberi, C causes Scurvy, D causes Rickets, and K causes defective blood coagulation.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_19",
    "topicNo": 19,
    "topicTitle": "Vaccines, Medicines & Vitamin Deficiencies",
    "subCategory": "GENERAL KNOWLEDGE: 19. Vaccines, Medicines & Vitamin Deficiencies",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_19_q4",
    "questionText": "Which species of mosquito transmits the Malaria parasite (Plasmodium), and which species transmits the Dengue virus?",
    "options": {
      "A": "Culex for both",
      "B": "Female Anopheles mosquito (Malaria) and Aedes aegypti mosquito (Dengue)",
      "C": "Aedes aegypti (Malaria) and Anopheles (Dengue)",
      "D": "Tsetse fly and Sandfly"
    },
    "correctAnswer": "B",
    "explanation": "Female Anopheles mosquitoes transmit Malaria, whereas Aedes aegypti mosquitoes transmit Dengue fever, Zika, and Yellow fever.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_19",
    "topicNo": 19,
    "topicTitle": "Vaccines, Medicines & Vitamin Deficiencies",
    "subCategory": "GENERAL KNOWLEDGE: 19. Vaccines, Medicines & Vitamin Deficiencies",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_20_q1",
    "questionText": "What is the bit-length of an IPv4 address versus an IPv6 address, and what is the bit-length of a physical MAC address?",
    "options": {
      "A": "16-bit IPv4, 64-bit IPv6, 32-bit MAC",
      "B": "32-bit (IPv4), 128-bit (IPv6), and 48-bit (MAC Address)",
      "C": "64-bit IPv4, 256-bit IPv6, 64-bit MAC",
      "D": "32-bit IPv4, 64-bit IPv6, 128-bit MAC"
    },
    "correctAnswer": "B",
    "explanation": "IPv4 addresses are 32 bits (4 bytes), IPv6 addresses are 128 bits (16 bytes), and MAC addresses are 48 bits (6 bytes).",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_20",
    "topicNo": 20,
    "topicTitle": "Internet Related Information",
    "subCategory": "GENERAL KNOWLEDGE: 20. Internet Related Information",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_20_q2",
    "questionText": "Which internet protocol translates human-readable domain names (such as www.fpsc.gov.pk) into numerical IP addresses?",
    "options": {
      "A": "DHCP",
      "B": "DNS (Domain Name System)",
      "C": "SMTP",
      "D": "SNMP"
    },
    "correctAnswer": "B",
    "explanation": "The Domain Name System (DNS, Port 53) resolves domain names to IP addresses.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_20",
    "topicNo": 20,
    "topicTitle": "Internet Related Information",
    "subCategory": "GENERAL KNOWLEDGE: 20. Internet Related Information",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_20_q3",
    "questionText": "Which protocol is used for sending outgoing emails across the internet, and which protocols are used for retrieving incoming emails?",
    "options": {
      "A": "POP3 for sending; SMTP for receiving",
      "B": "SMTP (for sending outgoing email) and IMAP / POP3 (for retrieving incoming email)",
      "C": "FTP for sending; HTTP for receiving",
      "D": "ARP for sending; ICMP for receiving"
    },
    "correctAnswer": "B",
    "explanation": "Simple Mail Transfer Protocol (SMTP) sends outgoing email, while IMAP and POP3 retrieve incoming email from a mail server.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_20",
    "topicNo": 20,
    "topicTitle": "Internet Related Information",
    "subCategory": "GENERAL KNOWLEDGE: 20. Internet Related Information",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_gk_20_q4",
    "questionText": "Who are recognized as the 'Fathers of the Internet' for co-designing the TCP/IP protocol suite, and who sent the first email using the '@' symbol in 1971?",
    "options": {
      "A": "Bill Gates and Steve Jobs",
      "B": "Vint Cerf & Bob Kahn (TCP/IP) and Ray Tomlinson (First '@' Email, 1971)",
      "C": "Tim Berners-Lee and Marc Andreessen",
      "D": "Larry Page and Sergey Brin"
    },
    "correctAnswer": "B",
    "explanation": "Vint Cerf and Bob Kahn created TCP/IP, while Ray Tomlinson implemented the first networked email system using '@' in 1971.",
    "sectionId": "general_knowledge",
    "sectionTitle": "GENERAL KNOWLEDGE",
    "topicId": "gk_20",
    "topicNo": 20,
    "topicTitle": "Internet Related Information",
    "subCategory": "GENERAL KNOWLEDGE: 20. Internet Related Information",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_1_q1",
    "questionText": "Which internal sub-unit of the CPU actually performs mathematical calculations and logical comparisons?",
    "options": {
      "A": "Control Unit (CU)",
      "B": "Arithmetic Logic Unit (ALU)",
      "C": "Memory Address Register",
      "D": "Cache Controller"
    },
    "correctAnswer": "B",
    "explanation": "The Arithmetic Logic Unit (ALU) executes all arithmetic and logical operations inside the CPU.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_1",
    "topicNo": 1,
    "topicTitle": "Basic Hardware Components",
    "subCategory": "COMPUTER: 1. Basic Hardware Components",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_1_q2",
    "questionText": "Which hardware component converts alternating current (AC) from a wall outlet into regulated direct current (DC) for a desktop computer, and which port transmits both HD video and digital audio over one cable?",
    "options": {
      "A": "UPS and VGA",
      "B": "PSU (Power Supply Unit) and HDMI (High-Definition Multimedia Interface)",
      "C": "CMOS and PS/2",
      "D": "BIOS and DVI"
    },
    "correctAnswer": "B",
    "explanation": "The PSU converts AC to DC for internal PC components, and HDMI carries both high-definition video and audio.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_1",
    "topicNo": 1,
    "topicTitle": "Basic Hardware Components",
    "subCategory": "COMPUTER: 1. Basic Hardware Components",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_1_q3",
    "questionText": "Which input device is specifically used by banks to read the magnetic ink characters printed at the bottom of cheques, and which output device is used to print large engineering/architectural vector blueprints?",
    "options": {
      "A": "OCR and Laser Printer",
      "B": "MICR (Magnetic Ink Character Recognition) and Plotter",
      "C": "OMR and Dot-Matrix Printer",
      "D": "Barcode Reader and Thermal Printer"
    },
    "correctAnswer": "B",
    "explanation": "Banks use MICR readers to process cheques, and engineers use Plotters for large vector blueprints.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_1",
    "topicNo": 1,
    "topicTitle": "Basic Hardware Components",
    "subCategory": "COMPUTER: 1. Basic Hardware Components",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_1_q4",
    "questionText": "What is the fastest memory location situated directly inside the CPU core itself (faster even than L1 Cache and RAM)?",
    "options": {
      "A": "Virtual Memory",
      "B": "CPU Registers",
      "C": "ROM",
      "D": "SSD"
    },
    "correctAnswer": "B",
    "explanation": "CPU Registers sit at the top of the memory hierarchy (Registers -> L1/L2/L3 Cache -> RAM -> SSD -> HDD).",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_1",
    "topicNo": 1,
    "topicTitle": "Basic Hardware Components",
    "subCategory": "COMPUTER: 1. Basic Hardware Components",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_2_q1",
    "questionText": "What is the fundamental difference between RAM and ROM regarding power and data retention?",
    "options": {
      "A": "RAM is non-volatile and read-only; ROM is volatile and read-write",
      "B": "RAM is volatile (loses data when power turns off) and read-write; ROM is non-volatile (retains data without power) and stores boot firmware (BIOS/UEFI)",
      "C": "Both RAM and ROM are volatile",
      "D": "RAM stores the BIOS permanently; ROM stores temporary clipboard data"
    },
    "correctAnswer": "B",
    "explanation": "RAM is volatile read/write working memory, whereas ROM is non-volatile memory storing permanent boot firmware.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_2",
    "topicNo": 2,
    "topicTitle": "RAM and ROM Difference",
    "subCategory": "COMPUTER: 2. RAM and ROM Difference",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_2_q2",
    "questionText": "Which type of RAM uses flip-flop transistors, does NOT require periodic electrical refreshing, and is used to build ultra-fast CPU Cache memory?",
    "options": {
      "A": "DRAM (Dynamic RAM)",
      "B": "SRAM (Static RAM)",
      "C": "SDRAM",
      "D": "EEPROM"
    },
    "correctAnswer": "B",
    "explanation": "Static RAM (SRAM) uses flip-flop latches, requires no refresh cycle, and serves as CPU cache memory.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_2",
    "topicNo": 2,
    "topicTitle": "RAM and ROM Difference",
    "subCategory": "COMPUTER: 2. RAM and ROM Difference",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_2_q3",
    "questionText": "Which type of ROM is erased by exposing its quartz window to Ultraviolet (UV) light, and which type is erased electrically (forming the basis of modern Flash memory and BIOS chips)?",
    "options": {
      "A": "PROM and DRAM",
      "B": "EPROM (erased by UV light) and EEPROM (erased electrically)",
      "C": "SRAM and CD-ROM",
      "D": "Mask ROM and Virtual Memory"
    },
    "correctAnswer": "B",
    "explanation": "EPROM is erased with ultraviolet light, while EEPROM is erased and reprogrammed electrically.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_2",
    "topicNo": 2,
    "topicTitle": "RAM and ROM Difference",
    "subCategory": "COMPUTER: 2. RAM and ROM Difference",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_2_q4",
    "questionText": "Which small battery on the motherboard powers the CMOS chip to keep the system clock and BIOS configuration settings alive when the PC is unplugged?",
    "options": {
      "A": "Lithium-ion laptop battery",
      "B": "CR2032 CMOS Coin-Cell Battery",
      "C": "PSU Capacitor",
      "D": "UPS Lead-Acid Battery"
    },
    "correctAnswer": "B",
    "explanation": "A CR2032 coin-cell battery on the motherboard maintains CMOS settings and the real-time clock.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_2",
    "topicNo": 2,
    "topicTitle": "RAM and ROM Difference",
    "subCategory": "COMPUTER: 2. RAM and ROM Difference",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_3_q1",
    "questionText": "In Artificial Intelligence, what does 'AI' stand for, who coined the term in 1956, and what does 'GPT' stand for?",
    "options": {
      "A": "Automated Information; Alan Turing; General Processing Terminal",
      "B": "Artificial Intelligence (coined by John McCarthy in 1956) and Generative Pre-trained Transformer (GPT)",
      "C": "Algorithmic Integration; Marvin Minsky; Global Parallel Transformer",
      "D": "Advanced Informatics; Claude Shannon; Guided Prompt Technology"
    },
    "correctAnswer": "B",
    "explanation": "John McCarthy coined the term 'Artificial Intelligence' in 1956, and GPT stands for Generative Pre-trained Transformer.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_3",
    "topicNo": 3,
    "topicTitle": "Basic Abbreviations Used in Computer (CPU, AI & IT Acronyms)",
    "subCategory": "COMPUTER: 3. Basic Abbreviations Used in Computer (CPU, AI & IT Acronyms)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_3_q2",
    "questionText": "What do the core computer abbreviations 'BIOS', 'ASCII', and 'USB' stand for?",
    "options": {
      "A": "Binary Input System; American Standard Code for Internet; Universal System Bus",
      "B": "Basic Input/Output System; American Standard Code for Information Interchange; Universal Serial Bus",
      "C": "Base Internal Operating System; Advanced System Code for Information; Unified Serial Bus",
      "D": "Built-in Operating Software; Automated Standard Character Index; Universal Storage Bus"
    },
    "correctAnswer": "B",
    "explanation": "BIOS = Basic Input/Output System; ASCII = American Standard Code for Information Interchange; USB = Universal Serial Bus.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_3",
    "topicNo": 3,
    "topicTitle": "Basic Abbreviations Used in Computer (CPU, AI & IT Acronyms)",
    "subCategory": "COMPUTER: 3. Basic Abbreviations Used in Computer (CPU, AI & IT Acronyms)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_3_q3",
    "questionText": "What do the web and database abbreviations 'URL', 'VPN', and 'SQL' stand for?",
    "options": {
      "A": "Universal Routing Link; Virtual Public Node; System Query Logic",
      "B": "Uniform Resource Locator; Virtual Private Network; Structured Query Language",
      "C": "Unified Resource Language; Visual Private Network; Standard Question Language",
      "D": "Uniform Reference Line; Virtual Protocol Number; Sequential Query Language"
    },
    "correctAnswer": "B",
    "explanation": "URL = Uniform Resource Locator; VPN = Virtual Private Network; SQL = Structured Query Language.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_3",
    "topicNo": 3,
    "topicTitle": "Basic Abbreviations Used in Computer (CPU, AI & IT Acronyms)",
    "subCategory": "COMPUTER: 3. Basic Abbreviations Used in Computer (CPU, AI & IT Acronyms)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_3_q4",
    "questionText": "What does 'CAPTCHA' stand for in cybersecurity and web verification?",
    "options": {
      "A": "Computer Aided Protection Against Trojan and Cyber Hacking Attempts",
      "B": "Completely Automated Public Turing test to tell Computers and Humans Apart",
      "C": "Centralized Authentication Protocol for Testing Client Host Access",
      "D": "Coded Alphanumeric Password Test for Controlling Human Access"
    },
    "correctAnswer": "B",
    "explanation": "CAPTCHA stands for Completely Automated Public Turing test to tell Computers and Humans Apart.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_3",
    "topicNo": 3,
    "topicTitle": "Basic Abbreviations Used in Computer (CPU, AI & IT Acronyms)",
    "subCategory": "COMPUTER: 3. Basic Abbreviations Used in Computer (CPU, AI & IT Acronyms)",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_4_q1",
    "questionText": "In Microsoft Word, which shortcut key applies 'Double Underline' to selected text, and which shortcut key inserts a Hyperlink?",
    "options": {
      "A": "Ctrl + U and Ctrl + L",
      "B": "Ctrl + Shift + D (Double Underline) and Ctrl + K (Insert Hyperlink)",
      "C": "Ctrl + D and Ctrl + H",
      "D": "Ctrl + Alt + U and Ctrl + J"
    },
    "correctAnswer": "B",
    "explanation": "Ctrl + Shift + D applies Double Underline (Ctrl + D opens the Font dialog), and Ctrl + K inserts a hyperlink.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_4",
    "topicNo": 4,
    "topicTitle": "MS Word, MS Excel & MS PowerPoint",
    "subCategory": "COMPUTER: 4. MS Word, MS Excel & MS PowerPoint",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_4_q2",
    "questionText": "In Microsoft Excel, which function key immediately creates a chart from selected data on a separate Chart Sheet, and which key edits the active cell?",
    "options": {
      "A": "F5 and F7",
      "B": "F11 (instant Chart Sheet) and F2 (Edit active cell)",
      "C": "F4 and F9",
      "D": "Alt + F4 and F12"
    },
    "correctAnswer": "B",
    "explanation": "Pressing F11 in Excel creates a chart on a new Chart Sheet, while F2 puts the active cell into edit mode.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_4",
    "topicNo": 4,
    "topicTitle": "MS Word, MS Excel & MS PowerPoint",
    "subCategory": "COMPUTER: 4. MS Word, MS Excel & MS PowerPoint",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_4_q3",
    "questionText": "In Microsoft PowerPoint, which shortcut key inserts a NEW SLIDE into the active presentation, and which key starts the Slide Show from the CURRENT slide?",
    "options": {
      "A": "Ctrl + N and F5",
      "B": "Ctrl + M (New Slide) and Shift + F5 (Start Slide Show from Current Slide)",
      "C": "Ctrl + S and Alt + F5",
      "D": "Ctrl + Shift + M and F7"
    },
    "correctAnswer": "B",
    "explanation": "In PowerPoint, Ctrl + M inserts a new slide (Ctrl + N opens a new presentation file), F5 starts from Slide 1, and Shift + F5 starts from the current slide.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_4",
    "topicNo": 4,
    "topicTitle": "MS Word, MS Excel & MS PowerPoint",
    "subCategory": "COMPUTER: 4. MS Word, MS Excel & MS PowerPoint",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_4_q4",
    "questionText": "In MS Excel, what symbol locks both the column and row in an Absolute Cell Reference (toggled with F4), and what shortcut inserts the current date?",
    "options": {
      "A": "#A#1; Ctrl + D",
      "B": "$A$1 (dollar signs); Ctrl + ; (semicolon) inserts the current date",
      "C": "@A@1; Ctrl + T",
      "D": "&A&1; Alt + ="
    },
    "correctAnswer": "B",
    "explanation": "$A$1 denotes an absolute cell reference, and Ctrl + ; inserts the current date (Ctrl + Shift + : inserts current time).",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_4",
    "topicNo": 4,
    "topicTitle": "MS Word, MS Excel & MS PowerPoint",
    "subCategory": "COMPUTER: 4. MS Word, MS Excel & MS PowerPoint",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_5_q1",
    "questionText": "What is the smallest unit of digital information in computing, and how many bits make up 1 Nibble and 1 Byte respectively?",
    "options": {
      "A": "Byte; 2 bits and 4 bits",
      "B": "Bit (Binary Digit); 4 bits = 1 Nibble and 8 bits = 1 Byte",
      "C": "Nibble; 8 bits and 16 bits",
      "D": "Word; 4 bits and 32 bits"
    },
    "correctAnswer": "B",
    "explanation": "A bit (0 or 1) is the smallest unit of data; 4 bits form a nibble, and 8 bits form a byte.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_5",
    "topicNo": 5,
    "topicTitle": "Basic Computer Terminology",
    "subCategory": "COMPUTER: 5. Basic Computer Terminology",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_5_q2",
    "questionText": "What is the difference between a 'Compiler' and an 'Interpreter' in programming languages?",
    "options": {
      "A": "A compiler runs only in browsers; an interpreter runs in hardware",
      "B": "A Compiler translates the entire high-level source program into machine code at once, whereas an Interpreter translates and executes it line-by-line",
      "C": "An interpreter is faster than a compiler and produces an .exe file",
      "D": "A compiler translates assembly language only"
    },
    "correctAnswer": "B",
    "explanation": "A compiler translates the whole program before execution, whereas an interpreter translates and executes statement by statement.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_5",
    "topicNo": 5,
    "topicTitle": "Basic Computer Terminology",
    "subCategory": "COMPUTER: 5. Basic Computer Terminology",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_5_q3",
    "questionText": "Which type of malware self-replicates and spreads automatically across computer networks WITHOUT needing to attach itself to a host file or human action?",
    "options": {
      "A": "Trojan Horse",
      "B": "Computer Worm",
      "C": "Adware",
      "D": "Rootkit"
    },
    "correctAnswer": "B",
    "explanation": "Unlike a virus (which attaches to a host file) or a Trojan (which does not self-replicate), a Worm propagates autonomously over networks.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_5",
    "topicNo": 5,
    "topicTitle": "Basic Computer Terminology",
    "subCategory": "COMPUTER: 5. Basic Computer Terminology",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_5_q4",
    "questionText": "What is the core component of an Operating System that remains resident in memory and directly manages CPU scheduling, memory, and hardware devices?",
    "options": {
      "A": "Shell",
      "B": "Kernel",
      "C": "Registry",
      "D": "Clipboard"
    },
    "correctAnswer": "B",
    "explanation": "The Kernel is the central core of an operating system bridging applications and physical hardware.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_5",
    "topicNo": 5,
    "topicTitle": "Basic Computer Terminology",
    "subCategory": "COMPUTER: 5. Basic Computer Terminology",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_6_q1",
    "questionText": "In an email message, what do 'CC' and 'BCC' stand for, and what is the difference between them?",
    "options": {
      "A": "Current Copy and Backup Copy",
      "B": "Carbon Copy (visible to all recipients) and Blind Carbon Copy (hidden from other recipients)",
      "C": "Common Copy and Blank Carbon Copy",
      "D": "Client Copy and Broadcast Copy"
    },
    "correctAnswer": "B",
    "explanation": "CC (Carbon Copy) shows recipient addresses to everyone, while BCC (Blind Carbon Copy) hides the BCC recipient list from other recipients.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_6",
    "topicNo": 6,
    "topicTitle": "Internet and Social Media",
    "subCategory": "COMPUTER: 6. Internet and Social Media",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_6_q2",
    "questionText": "Who founded Google in September 1998, and who were the three co-founders of YouTube in February 2005?",
    "options": {
      "A": "Bill Gates & Paul Allen; Mark Zuckerberg",
      "B": "Larry Page & Sergey Brin (Google, 1998) and Jawed Karim, Chad Hurley & Steve Chen (YouTube, 2005)",
      "C": "Jeff Bezos; Jack Dorsey & Biz Stone",
      "D": "Tim Berners-Lee; Jan Koum & Brian Acton"
    },
    "correctAnswer": "B",
    "explanation": "Larry Page and Sergey Brin founded Google in 1998; Jawed Karim, Chad Hurley, and Steve Chen founded YouTube in 2005.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_6",
    "topicNo": 6,
    "topicTitle": "Internet and Social Media",
    "subCategory": "COMPUTER: 6. Internet and Social Media",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_6_q3",
    "questionText": "Who co-founded WhatsApp in 2009 and Instagram in 2010 (both later acquired by Meta Platforms)?",
    "options": {
      "A": "Reid Hoffman and Zhang Yiming",
      "B": "Jan Koum & Brian Acton (WhatsApp, 2009) and Kevin Systrom & Mike Krieger (Instagram, 2010)",
      "C": "Jack Dorsey and Evan Williams",
      "D": "Pavel Durov and Elon Musk"
    },
    "correctAnswer": "B",
    "explanation": "Jan Koum and Brian Acton founded WhatsApp in 2009, while Kevin Systrom and Mike Krieger launched Instagram in 2010.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_6",
    "topicNo": 6,
    "topicTitle": "Internet and Social Media",
    "subCategory": "COMPUTER: 6. Internet and Social Media",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  },
  {
    "_id": "fia84_comp_6_q4",
    "questionText": "Which of the following is a Web Browser rather than a Search Engine?",
    "options": {
      "A": "Google, Bing, and DuckDuckGo",
      "B": "Mozilla Firefox (and Google Chrome, Safari, Microsoft Edge)",
      "C": "Yahoo! Search and Baidu",
      "D": "Yandex Search"
    },
    "correctAnswer": "B",
    "explanation": "Mozilla Firefox, Chrome, Safari, and Edge are Web Browsers (client software used to view websites), whereas Google, Bing, Baidu, and DuckDuckGo are Search Engines.",
    "sectionId": "computer",
    "sectionTitle": "COMPUTER",
    "topicId": "comp_6",
    "topicNo": 6,
    "topicTitle": "Internet and Social Media",
    "subCategory": "COMPUTER: 6. Internet and Social Media",
    "category": {
      "_id": "cat_fia_84_topics",
      "name": "AD FIA & Inspector 84-Topic Syllabus"
    },
    "difficulty": "Medium"
  }
];

  global.FIA_AD_INSPECTOR_SECTIONS = FIA_SYLLABUS_SECTIONS;
  global.FIA_AD_INSPECTOR_84_MCQS = FIA_84_TOPICS_MCQS;
})(typeof window !== 'undefined' ? window : globalThis);
