#!/usr/bin/env python3
"""
Part 1 of FIA AD & Inspector 84-Topic Master Dataset:
- Section 1: ENGLISH (10 Sub-Topics)
- Section 2: PAKISTAN STUDIES (23 Sub-Topics)
- Section 3: I.Q. (5 Sub-Topics)
"""

def m(q, a, b, c, d, ans, exp):
    return {"q": q, "a": a, "b": b, "c": c, "d": d, "ans": ans, "exp": exp}

SECTIONS_PART1 = [
    {
        "id": "english",
        "num": "I",
        "title": "ENGLISH",
        "icon": "fa-spell-check",
        "color": "#2563eb",
        "description": "Official 10 English sub-topics for FIA Assistant Director (BS-17) & Inspector (BS-16): Sentence Completion, Vocabulary, Antonyms, Synonyms, Comprehension, Sentence Correction, Précis Writing, Report Writing, Idioms, and Pair of Words.",
        "topics": [
            {
                "id": "eng_1", "no": 1, "title": "Completion of Sentence",
                "summary": "Tests contextual grammar, fixed prepositions, conjunctions, conditionals, and logical coherence in official sentences.",
                "facts": [
                    "Type-3 Conditional: 'If + Past Perfect (had + V3)' pairs with 'would have + V3'.",
                    "Correlative conjunctions: 'No sooner... than', 'Hardly/Scarcely... when', 'Neither... nor', 'Not only... but also'.",
                    "Fixed prepositions: acquitted of, comply with, abide by, conducive to, impervious to, commensurate with, inveigh against.",
                    "Subjunctive mood after 'as if / as though / wish': use 'were' for all persons (e.g., 'He acts as if he were the director')."
                ],
                "mcqs": [
                    m("He was acquitted _____ all charges of corruption by the special court.", "from", "of", "by", "with", "B", "'Acquitted' always takes the fixed preposition 'of'."),
                    m("No sooner had the FIA team reached the premises _____ the suspects attempted to flee.", "when", "then", "than", "before", "C", "'No sooner' is always followed by the conjunction 'than'."),
                    m("If the witness _____ earlier, the investigation would have concluded on time.", "testified", "had testified", "has testified", "would testify", "B", "Third conditional requires 'If + had + past participle' in the if-clause."),
                    m("His extravagant lifestyle is hardly commensurate _____ his declared monthly salary.", "to", "with", "for", "upon", "B", "'Commensurate' takes the fixed preposition 'with'.")
                ]
            },
            {
                "id": "eng_2", "no": 2, "title": "Vocabulary",
                "summary": "Covers high-frequency academic, legal, investigative, and Latin/Greek root vocabulary tested in FPSC one-paper exams.",
                "facts": [
                    "Legal/FIA terms: Subpoena (writ commanding appearance), Embezzlement (misappropriation of entrusted funds), Extradition (surrender of fugitive), Perjury (lying under oath).",
                    "One-word roots: 'Mal-' (bad: malfeasance), 'Bene-' (good: benevolent), 'Ver-' (truth: veracity), 'Loqu-' (speak: loquacious).",
                    "Philistine: hostile/indifferent to arts; Mountebank: swindler/charlatan; Panegyric: formal public praise.",
                    "Abstemious: moderate in eating/drinking; Fastidious: meticulous about details; Garrulous: excessively talkative."
                ],
                "mcqs": [
                    m("A formal writ ordering a person to attend a court or investigation inquiry is called:", "Affidavit", "Subpoena", "Caveat", "Indictment", "B", "A subpoena commands a witness to appear or produce evidence before an authority."),
                    m("A person who is indifferent or hostile to culture and the arts is known as a:", "Connoisseur", "Philistine", "Dilettante", "Aesthete", "B", "'Philistine' denotes a person indifferent or hostile to artistic and cultural values."),
                    m("Misconduct or wrongdoing committed especially by a public official is termed:", "Benevolence", "Malfeasance", "Jurisprudence", "Probity", "B", "'Malfeasance' is unlawful or dishonest conduct by a public officeholder."),
                    m("A formal public speech or written tribute delivered in high praise of a person is a:", "Polemic", "Panegyric", "Parody", "Diatribe", "C" if False else "B", "'Panegyric' means a formal eulogy or public tribute of high praise.")
                ]
            },
            {
                "id": "eng_3", "no": 3, "title": "Antonyms",
                "summary": "Tests words of opposite meaning using tone-polarity, prefixes, and contextual contrast.",
                "facts": [
                    "Capricious (fickle) ↔ Steadfast; Alacrity (eager readiness) ↔ Apathy (indifference).",
                    "Mitigate (lessen severity) ↔ Exacerbate / Aggravate (worsen).",
                    "Parsimonious / Penurious (stingy) ↔ Extravagant / Munificent (generous).",
                    "Audacious (bold) ↔ Timid / Diffident; Laconic (brief) ↔ Verbose / Loquacious; Frugal ↔ Prodigal."
                ],
                "mcqs": [
                    m("Choose the word most nearly OPPOSITE in meaning to 'MITIGATE':", "Alleviate", "Assuage", "Exacerbate", "Mollify", "C", "'Mitigate' means to make less severe; 'exacerbate' means to make worse."),
                    m("What is the antonym of 'ALACRITY'?", "Eagerness", "Briskness", "Apathy", "Zeal", "C", "'Alacrity' is cheerful readiness; 'apathy' is lack of interest or concern."),
                    m("What is the antonym of 'PARSIMONIOUS'?", "Frugal", "Stingy", "Extravagant", "Penurious", "C", "'Parsimonious' means extremely frugal/stingy; 'extravagant' is its antonym."),
                    m("Choose the antonym of 'CAPRICIOUS':", "Whimsical", "Fickle", "Steadfast", "Volatile", "C", "'Capricious' means unpredictable; 'steadfast' means resolute and unwavering.")
                ]
            },
            {
                "id": "eng_4", "no": 4, "title": "Synonyms",
                "summary": "Tests words of closest similarity in meaning across FPSC CSS MPT, FIA AD, and Inspector past papers.",
                "facts": [
                    "Loquacious = Garrulous (talkative); Recalcitrant = Defiant / Obstinate (uncooperative).",
                    "Arcane = Esoteric / Obscure (known by few); Succinct = Concise / Terse / Laconic (brief and clear).",
                    "Lucid = Limpid / Pellucid / Clear; Pugnacious = Belligerent / Truculent (eager to fight).",
                    "Ephemeral = Transient / Fleeting (short-lived); Ubiquitous = Omnipresent; Pragmatic = Practical."
                ],
                "mcqs": [
                    m("Which of the following is most nearly synonymous with 'RECALCITRANT'?", "Defiant", "Compliant", "Ephemeral", "Docile", "A", "'Recalcitrant' means obstinately defiant of authority or restraint."),
                    m("Which word is closest in meaning to 'ARCANE'?", "Genuine", "Obscure", "Permanent", "Public", "B", "'Arcane' means mysterious, esoteric, or obscure."),
                    m("Select the synonym of 'SUCCINCT':", "Verbose", "Concise", "Ambiguous", "Circuitous", "B", "'Succinct' means expressed briefly and clearly (concise)."),
                    m("Select the synonym of 'PUGNACIOUS':", "Placid", "Docile", "Belligerent", "Diffident", "C", "'Pugnacious' means quick to argue or fight (belligerent).")
                ]
            },
            {
                "id": "eng_5", "no": 5, "title": "Comprehension on the Base of Given Para",
                "summary": "Evaluates reading accuracy, central thesis identification, inference, author's tone, and vocabulary-in-context.",
                "facts": [
                    "Central Idea / Title: Always reflects the overarching thesis of the whole passage, never a minor single-sentence detail.",
                    "Inference Rule: Must be logically deducible from stated premises without importing outside assumptions.",
                    "Tone markers: Objective/Analytical (neutral facts), Didactic (instructional), Satirical/Ironical (mocking), Laudatory (praising).",
                    "Transition cues: 'However/Nevertheless' signals contrast; 'Consequently/Thus' signals cause-and-effect conclusion."
                ],
                "mcqs": [
                    m("In reading comprehension, a valid 'inference' from a passage is a statement that:", "Repeats the first sentence word-for-word", "Is logically implied by the facts stated in the passage", "Contradicts the author's main thesis", "Introduces external opinions unrelated to the text", "B", "An inference is an unstated conclusion that follows logically from evidence in the text."),
                    m("If an author presents both merits and demerits of a policy using verifiable data without emotional bias, the tone of the passage is:", "Sarcastic", "Objective and Analytical", "Dogmatic", "Belligerent", "B", "Presenting balanced facts without prejudice indicates an objective, analytical tone."),
                    m("Which transition word in a paragraph signals a contrast or counter-argument to the preceding point?", "Furthermore", "Consequently", "Nevertheless", "Similarly", "C", "'Nevertheless' (like 'however' and 'nonetheless') introduces a contrasting point."),
                    m("The best title for a comprehension passage is one that:", "Is the longest sentence in the paragraph", "Captures the central theme without being too broad or too narrow", "Focuses only on an example in the last line", "Uses figurative slang", "B", "A good title encapsulates the scope and thesis of the entire passage.")
                ]
            },
            {
                "id": "eng_6", "no": 6, "title": "Sentence Correction",
                "summary": "Identifies grammatical errors in subject-verb agreement, dangling modifiers, parallelism, pronouns, and tense sequence.",
                "facts": [
                    "Proximity Rule ('Neither... nor' / 'Either... or'): Verb agrees with the closer subject.",
                    "Additive phrases ('along with', 'as well as', 'together with', 'accompanied by'): Verb agrees with the first (main) subject.",
                    "'One of the + Plural Noun + who/that': takes a plural verb, unless preceded by 'the only one of'.",
                    "Verbs of perception/thinking (know, believe, resemble, own, understand) do not normally take continuous (-ing) form."
                ],
                "mcqs": [
                    m("Choose the grammatically correct sentence:", "Neither the Director nor his assistants was present at the briefing.", "Neither the Director nor his assistants were present at the briefing.", "Neither the Director or his assistants were present at the briefing.", "Neither the Director nor his assistants is present at the briefing.", "B", "With 'neither... nor', the verb agrees with the nearer subject ('assistants' = plural -> 'were')."),
                    m("Identify the correct sentence:", "The Inspector, along with two constables, have arrested the culprit.", "The Inspector, along with two constables, has arrested the culprit.", "The Inspector, along with two constables, were arresting the culprit.", "The Inspector, along with two constables, are arresting the culprit.", "B", "Parenthetical phrases like 'along with' do not alter the singular subject 'The Inspector' ('has')."),
                    m("Choose the correct sentence:", "Each of the shortlisted candidates have submitted their original certificates.", "Each of the shortlisted candidates has submitted his or her original certificates.", "Each of the shortlisted candidate has submitted original certificates.", "Each shortlisted candidates have submitted certificates.", "B", "'Each of + plural noun' is grammatically singular and requires singular verb 'has'."),
                    m("Choose the correct sentence:", "Walking down the corridor, the confidential file was found on the floor.", "While I was walking down the corridor, I found the confidential file on the floor.", "Walking down the corridor, the floor had the confidential file.", "Having walked down the corridor, the file was found.", "B", "Option A has a dangling participle ('file' wasn't walking); Option B supplies the true subject 'I'.")
                ]
            },
            {
                "id": "eng_7", "no": 7, "title": "Précis Writing (Precise Writing)",
                "summary": "Condenses a passage into exactly one-third (1/3) of its original length in indirect speech, third person, and own words.",
                "facts": [
                    "Length Rule: Exactly 1/3 of the original word count (±5 words), written as a single continuous paragraph.",
                    "Voice & Person: Always written in Third Person ('he/she/they/the author') and Indirect (Reported) Speech.",
                    "Exclusions: Omit quotations, examples, proverbs, rhetorical questions, repetitions, and personal opinions.",
                    "Title Requirement: Every précis must carry a short, apt title (4–7 words) reflecting the core thesis."
                ],
                "mcqs": [
                    m("What is the standard target length of an official précis in competitive examinations?", "One-half (1/2) of the original passage", "One-third (1/3) of the original passage", "Two-thirds (2/3) of the original passage", "One-fifth (1/5) of the original passage", "B", "A standard précis compresses a passage to approximately one-third (1/3) of its original word count."),
                    m("In which grammatical person and speech should a standard précis be written?", "First person and direct speech", "Second person and active imperative", "Third person and indirect (reported) speech", "First person plural with direct quotations", "C", "A précis is always written in the third person and indirect speech using the candidate's own words."),
                    m("Which of the following must be EXCLUDED when writing a précis?", "The central argument of the passage", "Ornamental examples, proverbs, direct quotes, and personal commentary", "A suitable title", "Logical connection between main ideas", "B", "Illustrations, anecdotes, direct quotations, and personal opinions are excluded from a précis."),
                    m("How many paragraphs should a standard examination précis contain?", "As many paragraphs as the original passage", "A single, well-knit continuous paragraph", "At least three paragraphs with bullet points", "A numbered list of sentences", "B", "A standard précis is written as a single continuous paragraph.")
                ]
            },
            {
                "id": "eng_8", "no": 8, "title": "Report Writing",
                "summary": "Covers formal investigative reports, FIR/inquiry formats, official memoranda, and police/agency situation reports.",
                "facts": [
                    "Core Structure of an Official FIA/Inquiry Report: Title/Heading -> Terms of Reference (Background) -> Methodology/Inquiry Findings -> Conclusions -> Actionable Recommendations -> Signature & Date.",
                    "Tone & Style: Impersonal, factual, chronological, unambiguous, and supported by documentary/forensic evidence.",
                    "5Ws & 1H of Investigative Reporting: Who, What, When, Where, Why, and How.",
                    "Types of Reports: First Information / Preliminary Inquiry Report, Progress/Interim Report, Final Investigation Report (Challan/Closure)."
                ],
                "mcqs": [
                    m("Which section of an official investigation report outlines the mandate, scope, and authority under which the inquiry was initiated?", "Executive Recommendations", "Terms of Reference (ToR)", "Appendices and Annexures", "Bibliography", "B", "The Terms of Reference (ToR) define the authority, scope, and objectives of an official inquiry report."),
                    m("What is the appropriate tone and style of an official FIA inquiry report?", "Emotional, persuasive, and colloquial", "Objective, factual, concise, and evidence-based", "Poetic and figurative", "Speculative and anonymous", "B", "Official investigative reports must be impartial, factual, clear, and supported by evidence."),
                    m("In investigative report writing, the 'Findings' section should present:", "Unverified rumors", "Facts and evidence established during the inquiry in logical/chronological order", "Only the personal biography of the investigator", "Blanket policy wishes without evidence", "B", "Findings strictly record verified facts and evidence uncovered during the investigation."),
                    m("Which section immediately follows the 'Conclusions' in an actionable administrative or inquiry report?", "Table of Contents", "Recommendations / Proposed Action", "Title Page", "Glossary", "B", "Actionable recommendations follow logically from the conclusions of the inquiry.")
                ]
            },
            {
                "id": "eng_9", "no": 9, "title": "Idioms",
                "summary": "High-yield English idioms and phrasal expressions frequently tested in FPSC AD FIA and Inspector papers.",
                "facts": [
                    "To wash dirty linen in public: discuss private/embarrassing matters openly.",
                    "To cross the Rubicon: make an irrevocable decision; A Hobson's choice: take-it-or-leave-it (no real alternative).",
                    "By the skin of one's teeth: narrowly escape disaster; A fly in the ointment: minor flaw spoiling a good thing.",
                    "To gild the lily: unnecessarily ornament something already complete; To smell a rat: suspect trickery or deception."
                ],
                "mcqs": [
                    m("What does the idiom 'To cross the Rubicon' mean?", "To embark on a sea voyage", "To make an irrevocable decision committing one to a course of action", "To betray a colleague", "To postpone an investigation", "B", "'To cross the Rubicon' means to pass a point of no return."),
                    m("What does 'A Hobson's choice' signify?", "A choice between two equally lucrative offers", "An apparent free choice where only one option is actually offered (take it or leave it)", "A hasty decision", "A unanimous vote", "B", "A Hobson's choice offers no real alternative—one must accept what is offered or nothing."),
                    m("The idiom 'By the skin of one's teeth' means:", "With great physical strength", "Narrowly or barely escaping a failure or disaster", "With thorough preparation", "At great financial cost", "B", "'By the skin of one's teeth' means by an extremely narrow margin."),
                    m("What does 'To wash dirty linen in public' mean?", "To expose municipal corruption", "To discuss private or embarrassing personal matters in front of strangers", "To launder illicit money", "To apologize publicly", "B", "It means airing private quarrels or embarrassing domestic matters in public.")
                ]
            },
            {
                "id": "eng_10", "no": 10, "title": "Pair of Words (Pire of Words)",
                "summary": "Distinguishes homophones and paronyms (confusable word pairs) tested in FPSC/CSS composition and one-paper MCQs.",
                "facts": [
                    "Affect (verb: influence) vs. Effect (noun: result; verb: bring about, e.g., 'effect a change').",
                    "Illicit (unlawful) vs. Elicit (draw out information/response during interrogation).",
                    "Statute (written law passed by legislature) vs. Statue (sculpted figure); Stationary (not moving) vs. Stationery (writing materials).",
                    "Principal (head/chief; main sum of money) vs. Principle (fundamental rule/doctrine); Persecute (oppress) vs. Prosecute (institute legal proceedings)."
                ],
                "mcqs": [
                    m("Choose the correct pair to fill in the blanks: 'The investigator managed to _____ a confession regarding the _____ trade.'", "illicit, elicit", "elicit, illicit", "elicit, elisit", "illicit, illisit", "B", "'Elicit' (verb) means to draw out a response; 'illicit' (adjective) means unlawful."),
                    m("Under Section 3 of the _____, the agency is empowered to _____ offenders in a court of law.", "Statue, persecute", "Statute, prosecute", "Statute, persecute", "Statue, prosecute", "B", "A 'statute' is an Act of Parliament; to 'prosecute' is to bring legal proceedings against an offender."),
                    m("The police van remained _____ outside the _____ shop.", "stationery, stationary", "stationary, stationery", "stationary, stationary", "stationery, stationery", "B", "'Stationary' (with 'a') means standing still; 'stationery' (with 'e') means writing materials/paper."),
                    m("The _____ of the college is a man of strict moral _____.", "Principle, principal", "Principal, principles", "Principals, principle", "Principle, principles", "B", "'Principal' means head of an institution; 'principles' are moral rules or truths.")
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
                "id": "pak_1", "no": 1, "title": "Geography of Pakistan",
                "summary": "Covers Pakistan's coordinates, total area, international borders, coastline, and physical divisions.",
                "facts": [
                    "Location: 23°35' to 37°05' North Latitude and 60°50' to 77°50' East Longitude; Total Area: 796,096 sq. km (881,913 sq. km with AJK & GB).",
                    "Borders: Afghanistan (Durand Line, 1893 — 2,611 km / 2,670 km), India (Radcliffe Line, 1947 — ~2,100 km + LoC/Working Boundary = ~3,190 km), Iran (Goldsmid Line — 909 km), China (599 km, Sino-Pak Agreement March 2, 1963).",
                    "Coastline: ~1,046 km along the Arabian Sea (Makran Coast in Balochistan ~770 km + Sindh Coast ~276 km).",
                    "Wakhan Corridor: Narrow 16–64 km strip of Afghanistan separating Pakistan (Chitral/GB) from Tajikistan (crossed via Broghil/Dorah Pass)."
                ],
                "mcqs": [
                    m("What is the approximate total length of Pakistan's coastline along the Arabian Sea?", "750 km", "1,046 km", "1,450 km", "620 km", "B", "Pakistan's coastline along the Arabian Sea is approximately 1,046 km (~770 km in Balochistan and ~276 km in Sindh)."),
                    m("Which narrow strip of Afghan territory separates Pakistan from Tajikistan?", "Khyber Corridor", "Wakhan Corridor", "Bolan Corridor", "Chaman Strip", "B", "The Wakhan Corridor of Afghanistan separates northern Pakistan from Tajikistan."),
                    m("The Sino-Pakistan Frontier Agreement demarcating the Pakistan-China border was signed on:", "March 2, 1963", "September 19, 1960", "January 10, 1966", "July 2, 1972", "A", "Pakistan and China signed their boundary agreement on March 2, 1963."),
                    m("Which pass connects Upper Chitral in Pakistan with the Wakhan Corridor of Afghanistan?", "Babusar Pass", "Broghil Pass", "Khojak Pass", "Bolan Pass", "B", "Broghil Pass (~3,798 m) connects Chitral directly with the Wakhan Corridor.")
                ]
            },
            {
                "id": "pak_2", "no": 2, "title": "Dams in Pakistan",
                "summary": "Major reservoirs, hydroelectric capacities, rivers, and under-construction megaprojects across Pakistan.",
                "facts": [
                    "Tarbela Dam: On Indus River (Haripur/Swabi, KPK), completed 1976; world's largest earth-filled dam by structural volume; installed capacity ~4,888 MW (expanding to ~6,298 MW with T5).",
                    "Mangla Dam: On Jhelum River (Mirpur, AJK), completed 1967 under Indus Basin Project; capacity ~1,150 MW (raised 30 ft in 2009).",
                    "Warsak Dam: On Kabul River near Peshawar (completed 1960 with Canadian aid, 243 MW); Mirani Dam: On Dasht River (Kech, Balochistan).",
                    "Diamer-Bhasha Dam (under construction on Indus River, 4,500 MW, 272 m high RCC dam, 6.4 MAF live storage) & Mohmand Dam (on Swat River, 800 MW)."
                ],
                "mcqs": [
                    m("Tarbela Dam, the largest earth-filled dam in Pakistan, is constructed on which river?", "Jhelum River", "Chenab River", "Indus River", "Kabul River", "C", "Tarbela Dam is built on the Indus River in Haripur/Swabi, Khyber Pakhtunkhwa."),
                    m("Warsak Dam is located on which river near the Peshawar Valley?", "Swat River", "Kabul River", "Kurram River", "Gomal River", "B", "Warsak Dam (completed in 1960) is built on the Kabul River."),
                    m("Mirani Dam in Kech District, Balochistan is built across which river?", "Hub River", "Dasht River", "Hingol River", "Zhob River", "B", "Mirani Dam impounds the Dasht River (at the confluence of Kech and Nihing rivers) in Balochistan."),
                    m("What is the planned power generation capacity of the under-construction Diamer-Bhasha Dam on the Indus River?", "2,400 MW", "3,200 MW", "4,500 MW", "6,000 MW", "C", "Diamer-Bhasha Dam is a 272-meter RCC dam with a designed power generation capacity of 4,500 MW.")
                ]
            },
            {
                "id": "pak_3", "no": 3, "title": "Deserts in Pakistan",
                "summary": "Location, provinces, and characteristics of Pakistan's five major desert regions.",
                "facts": [
                    "Thar Desert (Sindh): Largest desert in Pakistan (Tharparkar, Umerkot, Sanghar, Khairpur/Nara); only fertile subtropical desert in the world.",
                    "Cholistan Desert (Rohi): Located in southern Punjab (Bahawalpur, Bahawalnagar, Rahim Yar Khan); famous for Derawar Fort.",
                    "Thal Desert: Situated in Punjab inside the Sindh Sagar Doab (between the Indus and Jhelum/Chenab rivers: Bhakkar, Layyah, Khushab, Mianwali, Muzaffargarh).",
                    "Kharan Desert: Sandy/hamada desert in western Balochistan (Chagai/Kharan — site of May 30, 1998 underground nuclear test); Katpana & Sarfaranga (Skardu, GB): Coldest high-altitude alpine deserts."
                ],
                "mcqs": [
                    m("Which desert of Pakistan lies in the Sindh Sagar Doab between the Indus and Jhelum rivers?", "Cholistan Desert", "Thal Desert", "Thar Desert", "Kharan Desert", "B", "The Thal Desert in Punjab is located between the Indus and Jhelum rivers (Sindh Sagar Doab)."),
                    m("The Cholistan Desert in southern Punjab is locally known as:", "Nara", "Rohi", "Registan", "Katpana", "B", "Cholistan (spanning Bahawalpur, Bahawalnagar, and Rahim Yar Khan) is locally called 'Rohi'."),
                    m("Where is the Katpana Cold Desert (one of the world's highest cold deserts) located?", "Chitral", "Skardu (Gilgit-Baltistan)", "Ziarat", "Quetta", "B", "Katpana Cold Desert is situated near Skardu in Gilgit-Baltistan at an elevation of ~2,226 meters."),
                    m("In which desert did Pakistan conduct its sixth nuclear test on May 30, 1998?", "Thal Desert", "Cholistan Desert", "Kharan Desert", "Nara Desert", "C", "After five tests at Ras Koh (Chagai) on May 28, 1998, Pakistan conducted its sixth test in the Kharan Desert on May 30, 1998.")
                ]
            },
            {
                "id": "pak_4", "no": 4, "title": "Mountains in Pakistan",
                "summary": "Karakoram, Himalayas, Hindu Kush, Sulaiman, Kirthar, and Salt Range peaks and passes.",
                "facts": [
                    "K2 (Godwin-Austen / Chhogori): 8,611 m — Highest peak in Pakistan & 2nd highest in the world, located in the Karakoram Range.",
                    "Nanga Parbat ('Killer Mountain'): 8,126 m — Highest peak of the Western Himalayas in Pakistan (Diamer, GB); 9th highest globally.",
                    "Tirich Mir: 7,708 m — Highest peak of the Hindu Kush Range (Chitral, KPK).",
                    "Takht-e-Sulaiman (3,487 m, highest peak of Sulaiman Range); Sakesar (1,522 m, highest peak of Salt Range); Gorakh Hill (1,734 m, Kirthar Range, Dadu, Sindh); Zarghoon Ghar (3,578 m, highest near Quetta)."
                ],
                "mcqs": [
                    m("Tirich Mir (7,708 m), located in Chitral, is the highest peak of which mountain range?", "Karakoram Range", "Himalayan Range", "Hindu Kush Range", "Sulaiman Range", "C", "Tirich Mir (7,708 meters) is the highest peak of the Hindu Kush mountain range."),
                    m("What is the official height of K2 (Godwin-Austen), the highest peak in Pakistan?", "8,126 meters", "8,611 meters", "8,848 meters", "7,788 meters", "B", "K2 in the Karakoram Range stands at 8,611 meters (28,251 feet), second only to Mount Everest."),
                    m("Sakesar (1,522 m) is the highest peak of which mountain range in Punjab?", "Kirthar Range", "Salt Range", "Margalla Hills", "Pab Range", "B", "Sakesar is the highest peak of the Salt Range in Punjab."),
                    m("Nanga Parbat (8,126 m), the ninth-highest mountain in the world, belongs to which mountain system?", "Hindu Kush", "Western Himalayas", "Karakoram", "Pamir Knot", "B", "Nanga Parbat forms the western anchor of the Himalayan mountain range in Diamer, Gilgit-Baltistan.")
                ]
            },
            {
                "id": "pak_5", "no": 5, "title": "Ports in Pakistan",
                "summary": "Strategic maritime ports, dry ports, and naval bases of Pakistan along the Arabian Sea.",
                "facts": [
                    "Karachi Port (KPT, established 1887): Pakistan's largest and busiest deep-water seaport, handling ~60% of national maritime cargo (East & West Wharves).",
                    "Port Muhammad Bin Qasim (Port Qasim, established 1980 along Phitti Creek, Karachi): 2nd busiest port (~35% cargo), industrial & LNG hub.",
                    "Gwadar Port (Balochistan): Warm-water deep-sea port at the mouth of the Persian Gulf/Strait of Hormuz; purchased from Oman on Sept 8, 1958 for $3M; centerpiece of CPEC.",
                    "Smaller coastal ports/harbors: Ormara (Jinnah Naval Base), Pasni, Jiwani (Balochistan), and Keti Bandar (Sindh). First Dry Port: Lahore Dry Port (Moghalpura, 1973)."
                ],
                "mcqs": [
                    m("From which country did Pakistan purchase Gwadar enclave on September 8, 1958?", "Iran", "Oman (Sultanate of Muscat and Oman)", "United Arab Emirates", "United Kingdom", "B", "Under PM Feroz Khan Noon, Pakistan purchased Gwadar from the Sultanate of Muscat and Oman in September 1958."),
                    m("Port Muhammad Bin Qasim (Port Qasim) is situated along which natural creek near Karachi?", "Korangi Creek", "Phitti Creek (Indus Delta)", "Gizri Creek", "Sonmiani Bay", "B", "Port Qasim was developed in the 1970s–1980s along Phitti Creek on the northwestern edge of the Indus Delta."),
                    m("Jinnah Naval Base, a major strategic facility of the Pakistan Navy, is located at which coastal town?", "Pasni", "Ormara", "Jiwani", "Gadani", "B", "Jinnah Naval Base is located at Ormara on the Makran coast of Balochistan."),
                    m("Where and when was Pakistan's first Dry Port established?", "Sialkot (1985)", "Lahore (Moghalpura, 1973)", "Faisalabad (1990)", "Rawalpindi (1978)", "B", "Pakistan Railways established the country's first dry port at Moghalpura, Lahore in 1973.")
                ]
            },
            {
                "id": "pak_6", "no": 6, "title": "Forests in Pakistan",
                "summary": "Forest area statistics (Economic Survey 2025–26) and major forest ecosystems of Pakistan.",
                "facts": [
                    "Total Forest Area (Economic Survey 2025–26): ~4.11 million hectares (~4.7% of total land area); KPK has the highest provincial share of forest cover.",
                    "Changa Manga (Kasur, Punjab — planted 1866): One of the oldest and largest man-made irrigated plantation forests in the world (~12,510 acres).",
                    "Ziarat Juniper Forest (Balochistan): World's 2nd largest ancient juniper forest (trees 2,500–5,000 years old; UNESCO Biosphere Reserve).",
                    "Indus Delta Mangroves (Sindh — Thatta/Sujawal/Korangi): Arid-climate mangrove ecosystem; Chilghoza Pine Forest: Sulaiman Range (Sherani/Zhob, Balochistan)."
                ],
                "mcqs": [
                    m("As per the Pakistan Economic Survey 2025–26, Pakistan's total forest area is approximately:", "5.23 million hectares", "4.11 million hectares", "3.22 million hectares", "6.50 million hectares", "B", "Pakistan's total forest area stands at approximately 4.11 million hectares (~4.7% of total land area)."),
                    m("Which town in Balochistan is famous for housing one of the world's oldest and largest ancient Juniper forests?", "Chaman", "Ziarat", "Turbat", "Lasbela", "B", "The Ziarat Juniper Forest in Balochistan is the second-largest juniper forest in the world."),
                    m("Changa Manga, a historic man-made irrigated forest planted in 1866, is located in which district of Punjab?", "Chakwal", "Kasur", "Jhelum", "Bahawalpur", "B", "Changa Manga forest lies primarily in Kasur District (near Chunian), Punjab."),
                    m("Which province of Pakistan has the highest percentage of its land area under forest cover?", "Punjab", "Khyber Pakhtunkhwa", "Sindh", "Balochistan", "B", "Khyber Pakhtunkhwa accounts for the largest share of natural coniferous and alpine forest cover in Pakistan.")
                ]
            },
            {
                "id": "pak_7", "no": 7, "title": "Wars Fought by Pakistan",
                "summary": "Key dates, military operations, ceasefires, and post-war accords of 1947–48, 1965, 1971, 1999 Kargil, and War on Terror.",
                "facts": [
                    "1947–48 First Kashmir War: Ended with UN-brokered ceasefire effective January 1, 1949 (Karachi Agreement July 1949 established the Ceasefire Line).",
                    "1965 Indo-Pak War (17 days, Sept 6–23, 1965): Preceded by Rann of Kutch clash (April 1965) & Op Gibraltar; major tank battle at Chawinda (Sialkot); ended via Tashkent Declaration (Jan 10, 1966, Ayub Khan & Lal Bahadur Shastri, brokered by USSR PM Alexei Kosygin).",
                    "1971 War (Dec 3–16, 1971): Followed by Simla Agreement (July 2, 1972, Zulfikar Ali Bhutto & Indira Gandhi), which converted the 1949 Ceasefire Line into the Line of Control (LoC).",
                    "1999 Kargil Conflict (May–July 1999); Counter-Terrorism Operations: Rah-e-Rast (Swat 2009), Rah-e-Nijat (2009), Zarb-e-Azb (June 15, 2014), Radd-ul-Fasaad (Feb 22, 2017), Azm-e-Istehkam (June 2024)."
                ],
                "mcqs": [
                    m("Which agreement signed on January 10, 1966 formally ended the 1965 Indo-Pak War?", "Simla Agreement", "Tashkent Declaration", "Karachi Agreement", "Lahore Declaration", "B", "The Tashkent Declaration was signed on January 10, 1966 by President Ayub Khan and Indian PM Lal Bahadur Shastri."),
                    m("Which 1972 accord renamed the 1949 Kashmir Ceasefire Line as the 'Line of Control' (LoC)?", "Tashkent Declaration", "Simla Agreement", "Delhi Pact", "Indus Pact", "B", "The Simla Agreement (July 2, 1972) converted the Ceasefire Line into the Line of Control (LoC)."),
                    m("Where was one of the largest tank battles since World War II fought during the September 1965 War?", "Wagah Sector", "Chawinda (Sialkot Sector)", "Sulemanki Sector", "Hussainiwala", "B", "The Battle of Chawinda in the Sialkot sector (September 1965) saw one of the largest armored engagements since WWII."),
                    m("On what date did the Pakistan Armed Forces launch Operation Zarb-e-Azb in North Waziristan?", "June 15, 2014", "February 22, 2017", "December 16, 2014", "May 10, 2009", "A", "Operation Zarb-e-Azb was launched on June 15, 2014.")
                ]
            },
            {
                "id": "pak_8", "no": 8, "title": "Presidents, Prime Ministers, Chief Ministers & Governors in Pakistan",
                "summary": "Historical firsts and current (2026) constitutional officeholders at the federal and provincial levels.",
                "facts": [
                    "Firsts: 1st Governor-General: Quaid-e-Azam (1947–48); 1st President: Iskander Mirza (March 23, 1956); 1st PM: Liaquat Ali Khan (1947–51); 1st Female PM of Muslim World: Benazir Bhutto (Dec 2, 1988); Longest-serving President: Ayub Khan; Shortest-serving Elected PM: Nurul Amin (13 days, Dec 1971).",
                    "Current Federal Leadership (2026): President: Asif Ali Zardari (14th President); Prime Minister: Mian Muhammad Shehbaz Sharif (24th PM); Deputy PM & Foreign Minister: Senator Ishaq Dar.",
                    "Current Chief Ministers (2026): Punjab: Maryam Nawaz Sharif (Pakistan's 1st female CM); Sindh: Syed Murad Ali Shah; Khyber Pakhtunkhwa: Ali Amin Gandapur; Balochistan: Mir Sarfraz Bugti.",
                    "Current Provincial Governors (2026): Punjab: Sardar Saleem Haider Khan; Sindh: Kamran Khan Tessori; KPK: Faisal Karim Kundi; Balochistan: Jaffar Khan Mandokhail; Gilgit-Baltistan: Syed Mehdi Shah."
                ],
                "mcqs": [
                    m("Who became the first President of the Islamic Republic of Pakistan on March 23, 1956?", "Khawaja Nazimuddin", "Ghulam Muhammad", "Major General Iskander Mirza", "Field Marshal Ayub Khan", "C", "Under the 1956 Constitution, last Governor-General Iskander Mirza became the first President of Pakistan on March 23, 1956."),
                    m("Who is the first woman in Pakistan's history to serve as Chief Minister of a province?", "Benazir Bhutto", "Fehmida Mirza", "Maryam Nawaz Sharif", "Hina Rabbani Khar", "C", "Maryam Nawaz Sharif took oath in February 2024 as Chief Minister of Punjab, becoming Pakistan's first female Chief Minister."),
                    m("Who had the shortest tenure as Prime Minister of Pakistan (only 13 days in December 1971)?", "I.I. Chundrigar", "Nurul Amin", "Malik Feroz Khan Noon", "Chaudhry Muhammad Ali", "B", "Nurul Amin served as Prime Minister for 13 days (Dec 7–20, 1971); I.I. Chundrigar served ~59 days in 1957."),
                    m("Who is the current (14th) President of the Islamic Republic of Pakistan?", "Dr. Arif Alvi", "Mamnoon Hussain", "Asif Ali Zardari", "Raza Rabbani", "C", "Asif Ali Zardari was elected the 14th President of Pakistan in March 2024.")
                ]
            },
            {
                "id": "pak_9", "no": 9, "title": "Heads of Institutions (SCP, Senate, NA, State Bank, Army, Air Force, Navy, FIA)",
                "summary": "Historical firsts and current (2026) heads of Pakistan's supreme judicial, parliamentary, financial, defense, and law-enforcement bodies.",
                "facts": [
                    "Judiciary: 1st Chief Justice: Justice Sir Mian Abdur Rashid; Current (30th) Chief Justice of Pakistan (SCP): Justice Yahya Afridi (sworn in Oct 26, 2024 under 26th Amendment).",
                    "Parliament: Chairman Senate: Syed Yousaf Raza Gilani (1st Chairman Senate: Habibullah Khan, 1973); Speaker National Assembly: Sardar Ayaz Sadiq (1st Speaker: Quaid-e-Azam / Tamizuddin Khan; 1st Female Speaker: Dr. Fehmida Mirza).",
                    "State Bank & Regulators: Governor State Bank of Pakistan (SBP): Jameel Ahmad (1st SBP Governor: Zahid Husain, July 1, 1948); Chairman FPSC: Lt. Gen. (R) Akhtar Nawaz Satti; Chief Election Commissioner: Sikandar Sultan Raja.",
                    "Armed Forces & FIA: Chairman JCSC: Gen. Sahir Shamshad Mirza; Chief of Army Staff (COAS): Gen. Syed Asim Munir; Chief of Air Staff (CAS): Air Chief Marshal Zaheer Ahmad Babar Sidhu; Chief of Naval Staff (CNS): Admiral Naveed Ashraf; FIA established under FIA Act 1974 (enacted Jan 13, 1975) headed by Director-General FIA."
                ],
                "mcqs": [
                    m("Who was appointed the 30th Chief Justice of Pakistan in October 2024 following the 26th Constitutional Amendment?", "Justice Qazi Faez Isa", "Justice Mansoor Ali Shah", "Justice Yahya Afridi", "Justice Munib Akhtar", "C", "Justice Yahya Afridi took oath as the 30th Chief Justice of Pakistan on October 26, 2024."),
                    m("Who was the first Governor of the State Bank of Pakistan when it was inaugurated by Quaid-e-Azam on July 1, 1948?", "Abdul Qadir", "Zahid Husain", "Ghulam Ishaq Khan", "Mahbub ul Haq", "B", "Zahid Husain served as the first Governor of the State Bank of Pakistan (1948–1953)."),
                    m("Who was the first Chairman of the Senate of Pakistan in 1973?", "Ghulam Ishaq Khan", "Habibullah Khan", "Wasim Sajjad", "Farooq Naek", "B", "Justice (R) Habibullah Khan served as the first Chairman of the Senate of Pakistan from 1973 to 1977."),
                    m("Under Section 3(2) of the Federal Investigation Agency (FIA) Act, 1974, who is the executive head of the FIA?", "Inspector General of Police", "Director-General appointed by the Federal Government", "Attorney General for Pakistan", "Secretary Interior", "B", "Section 3(2) of the FIA Act 1974 provides that the Agency is headed by a Director-General appointed by the Federal Government.")
                ]
            },
            {
                "id": "pak_10", "no": 10, "title": "Constitutional Amendments (Basics) and History",
                "summary": "From the Objectives Resolution (1949) and 1956/1962/1973 Constitutions to the 1st through 26th Amendments.",
                "facts": [
                    "Constitutional Milestones: Objectives Resolution (March 12, 1949); 1st Constitution (March 23, 1956 — Parliamentary, unicameral, 234 Articles); 2nd Constitution (June 8, 1962 — Presidential, unicameral, 250 Articles); 3rd Constitution (passed April 10, 1973, enforced Aug 14, 1973 — Parliamentary, bicameral, 280 Articles, 12 Parts, 5 Schedules).",
                    "1st Amendment (1974): Redefined Pakistan's boundaries after recognition of Bangladesh; 2nd Amendment (Sept 7, 1974): Declared Ahmadis/Qadianis non-Muslims; 7th Amendment (1977): PM Referendum.",
                    "8th Amendment (1985): Added Art. 58(2)(b) presidential dissolution power; 13th Amendment (1997): Repealed 58(2)(b); 17th Amendment (2003): Restored 58(2)(b) with SC reference.",
                    "18th Amendment (April 2010): Abolished 58(2)(b), abolished Concurrent List, renamed NWFP to Khyber Pakhtunkhwa, added Art. 10A (Fair Trial), 19A (Right to Information), 25A (Free Education 5–16 yrs); 25th Amendment (2018): Merged FATA into KPK; 26th Amendment (Oct 2024): Created Constitutional Benches, fixed CJP tenure at 3 years (capped at age 65), and targeted elimination of Riba by Jan 1, 2028."
                ],
                "mcqs": [
                    m("Which Constitutional Amendment abolished the Concurrent Legislative List, merged NWFP's new name as Khyber Pakhtunkhwa, and inserted Article 25A (Right to Education)?", "17th Amendment", "18th Amendment (2010)", "21st Amendment", "25th Amendment", "B", "The landmark 18th Constitutional Amendment (2010) devolved ministries by abolishing the Concurrent List, renamed KPK, and added Articles 10A, 19A, and 25A."),
                    m("Which Constitutional Amendment merged the Federally Administered Tribal Areas (FATA) with Khyber Pakhtunkhwa in May 2018?", "22nd Amendment", "24th Amendment", "25th Amendment", "26th Amendment", "C", "The 25th Constitutional Amendment (May 2018) integrated FATA into Khyber Pakhtunkhwa."),
                    m("Under the 26th Constitutional Amendment (October 2024), the tenure of the Chief Justice of Pakistan was fixed at:", "5 years", "3 years (or until age 65, whichever is earlier)", "Until age 68 regardless of years", "2 years", "B", "The 26th Amendment fixed the CJP's term at a maximum of 3 years (retiring at age 65)."),
                    m("When was the Objectives Resolution passed by the First Constituent Assembly of Pakistan?", "August 14, 1947", "March 12, 1949", "March 23, 1956", "October 27, 1958", "B", "Moved by PM Liaquat Ali Khan, the Objectives Resolution was adopted on March 12, 1949 (now substantive Article 2A of the Constitution).")
                ]
            },
            {
                "id": "pak_11", "no": 11, "title": "Islamic Provisions in Pakistan's Constitution and Laws (Zakat Ordinance)",
                "summary": "Covers Articles 1, 2, 2A, 31, 41, 203A–203J (Federal Shariat Court), 227–231 (Council of Islamic Ideology), and Zakat & Ushr Ordinance 1980.",
                "facts": [
                    "Article 1: Named 'Islamic Republic of Pakistan'; Article 2: Islam shall be the State religion of Pakistan; Article 2A: Objectives Resolution (Sovereignty belongs to Allah Almighty alone).",
                    "Article 31: Islamic way of life; Article 38(f) (amended by 26th Amendment): Complete elimination of Riba as early as possible, and not later than January 1, 2028; Article 41(2): President must be a Muslim of not less than 45 years of age (and Article 91(3) requires the Prime Minister to be a Muslim).",
                    "Council of Islamic Ideology (CII — Articles 228–230): Constitutional advisory body of 8 to 20 members (including at least one woman) appointed by the President; Federal Shariat Court (FSC — Article 203C, established 1980): 8 Muslim judges including Chief Justice (max 3 Ulema judges).",
                    "Zakat and Ushr Ordinance, 1980: Promulgated on June 20, 1980 (1st Ramadan 1400 AH); compulsory 2.5% Zakat deduction at source on 11 specified assets (First Schedule) on 1st Ramadan; Ushr levied at 5% on artificially irrigated land and 10% on rain-fed (Barani) agricultural produce."
                ],
                "mcqs": [
                    m("On what date was the Zakat and Ushr Ordinance promulgated in Pakistan?", "August 14, 1979", "June 20, 1980", "March 23, 1981", "July 1, 1982", "B", "The Zakat and Ushr Ordinance (XVIII of 1980) was promulgated on June 20, 1980."),
                    m("Under the Zakat and Ushr Ordinance 1980, what is the rate of Ushr on agricultural land irrigated by natural rain (Barani) versus artificial/canal irrigation?", "5% rain-fed, 10% canal-irrigated", "10% rain-fed (Barani), 5% artificially irrigated", "2.5% on both", "20% on both", "B", "Following Islamic jurisprudence, Ushr is 10% (one-tenth) on rain-fed land and 5% (one-twentieth, Nisf-Ushr) on artificially irrigated land."),
                    m("Under Article 228 of the 1973 Constitution, the Council of Islamic Ideology (CII) consists of how many members?", "5 to 10 members", "8 to 20 members", "12 to 25 members", "Exactly 15 members", "B", "Article 228(2) stipulates that the Council of Islamic Ideology shall consist of not less than 8 and not more than 20 members."),
                    m("Which Article of the 1973 Constitution declares that 'Islam shall be the State religion of Pakistan'?", "Article 1", "Article 2", "Article 25", "Article 227", "B", "Article 2 of the 1973 Constitution declares Islam to be the State religion of Pakistan.")
                ]
            },
            {
                "id": "pak_12", "no": 12, "title": "Economy of Pakistan (CPEC, Motorways, Highways, Energy, Water, Circular Debt, GDP)",
                "summary": "Key macroeconomic figures (Economic Survey 2025–26), CPEC corridors, Motorways, Highways, and energy infrastructure.",
                "facts": [
                    "Economic Survey 2025–26 Key Indicators: FY26 Budget Outlay: Rs 17.573 trillion; Real GDP Growth Target: 4.2%; Per Capita Income: US$ 1,901; Remittances (July–April FY26): US$ 33.9B; Liquid FX Reserves (May 15, 2026): US$ 22.6B; 5G Spectrum Auction (March 2026): US$ 509.6M; 7th NFC Award Provincial Share: 57.5%.",
                    "CPEC (China-Pakistan Economic Corridor): Launched April 2015 ($62B+ investment under BRI) linking Kashgar (Xinjiang) to Gwadar Port; Phase-II focuses on SEZs (Rashakai, Dhabeji, Allama Iqbal Faisalabad, Bostan), ML-1 railway upgrade, and agriculture.",
                    "Motorways & Highways: N-5 (Karachi–Torkham, longest national highway: 1,819 km); N-35 Karakoram Highway (KKH — Hasan Abdal to Khunjerab Pass 4,693 m: 1,300 km in Pakistan/China, 806 km in Pakistan); M-1 (Peshawar–Islamabad, 155 km); M-2 (Islamabad–Lahore, 375 km, 1st motorway 1997); M-5 (Multan–Sukkur, 392 km, longest operational motorway); M-8 (Ratodero–Gwadar, 892 km designed).",
                    "Energy & Circular Debt: Total Installed Generation Capacity (March 2026): 49,651 MW; Power & Gas Circular Debt exceeds Rs 5.0–5.7 trillion (driven by T&D losses ~17%, capacity payments to IPPs, and unrecovered bills)."
                ],
                "mcqs": [
                    m("Which is the longest National Highway in Pakistan, stretching 1,819 km from Karachi to Torkham?", "N-55 (Indus Highway)", "N-5 (Grand Trunk / National Highway)", "N-35 (Karakoram Highway)", "N-10 (Makran Coastal Highway)", "B", "National Highway N-5 is Pakistan's longest highway (1,819 km), connecting Karachi to Torkham via Lahore, Rawalpindi, and Peshawar."),
                    m("As per the Pakistan Economic Survey 2025–26, what was Pakistan's per capita income in FY 2025–26 and total installed electricity generation capacity (March 2026)?", "US$ 1,751 and 44,398 MW", "US$ 1,901 and 49,651 MW", "US$ 1,823 and 55,462 MW", "US$ 2,100 and 57,785 MW", "B", "Per the Economic Survey 2025–26, per capita income rose to US$ 1,901 and installed power capacity stood at 49,651 MW as of March 2026."),
                    m("The China-Pakistan Economic Corridor (CPEC) connects Gwadar Port in Balochistan with which city in China's Xinjiang region?", "Urumqi", "Kashgar", "Shenzhen", "Chengdu", "B", "CPEC runs from Gwadar Port on the Arabian Sea to Kashgar in China's Xinjiang Uygur Autonomous Region."),
                    m("Which motorway was the first motorway constructed in South Asia, inaugurated in November 1997?", "M-1 (Peshawar–Islamabad)", "M-2 (Lahore–Islamabad)", "M-3 (Lahore–Abdul Hakeem)", "M-9 (Karachi–Hyderabad)", "B", "The 375-km M-2 Motorway between Lahore and Islamabad (inaugurated in 1997) was South Asia's first motorway.")
                ]
            },
            {
                "id": "pak_13", "no": 13, "title": "Life of Quaid-e-Azam Muhammad Ali Jinnah",
                "summary": "Chronological biography of the Founder of Pakistan (1876–1948) and his constitutional milestones.",
                "facts": [
                    "Birth & Education: Born December 25, 1876 at Wazir Mansion, Karachi; attended Sindh Madressatul Islam & Christian Missionary Society High School; called to the Bar at Lincoln's Inn, London (1895–96, youngest Indian barrister).",
                    "Political Rise: Joined Indian National Congress (1906); elected to Imperial Legislative Council (1909/1910); joined All-India Muslim League (October 10, 1913); architect of the Lucknow Pact (Dec 1916), earning Sarojini Naidu's title 'Ambassador of Hindu-Muslim Unity'.",
                    "Turning Points: Resigned from Imperial Legislative Council in protest against the Rowlatt Act (1919); left Congress after the Nagpur Session (Dec 1920); presented Famous Fourteen Points (March 28, 1929) in reply to the Nehru Report (1928); presided over historic Lahore Session (March 22–24, 1940).",
                    "Governor-General: Sworn in as 1st Governor-General of Pakistan on August 15, 1947; inaugurated State Bank of Pakistan on July 1, 1948 (last public appearance); passed away on September 11, 1948 in Karachi."
                ],
                "mcqs": [
                    m("In which year did Quaid-e-Azam Muhammad Ali Jinnah formally join the All-India Muslim League?", "1906", "1909", "1913", "1916", "C", "Quaid-e-Azam joined the All-India Muslim League in October 1913 while retaining Congress membership until 1920."),
                    m("Who conferred the title 'Ambassador of Hindu-Muslim Unity' upon Quaid-e-Azam after the 1916 Lucknow Pact?", "Mahatma Gandhi", "Sarojini Naidu", "Motilal Nehru", "Gopal Krishna Gokhale", "B", "Sarojini Naidu (and Gokhale) hailed Jinnah as the 'Ambassador of Hindu-Muslim Unity'."),
                    m("Why did Quaid-e-Azam resign from the Imperial Legislative Council in 1919?", "In protest against the Partition of Bengal", "In protest against the draconian Rowlatt Act (Black Act)", "Due to the Simon Commission", "Over the Cripps Proposals", "B", "Jinnah resigned from the Imperial Legislative Council in March 1919 in protest against the Rowlatt Act."),
                    m("When did Quaid-e-Azam present his famous Fourteen Points in Delhi?", "August 1928", "March 28, 1929", "March 23, 1940", "December 1930", "B", "Quaid-e-Azam presented his Fourteen Points on March 28, 1929 in response to the Nehru Report.")
                ]
            },
            {
                "id": "pak_14", "no": 14, "title": "Life of Allama Muhammad Iqbal",
                "summary": "Biography, philosophy, European education, political career, and Urdu/Persian works of Hakeem-ul-Ummat Allama Iqbal.",
                "facts": [
                    "Birth & Education: Born November 9, 1877 in Sialkot; studied under Mir Hassan & Sir Thomas Arnold (Government College Lahore); BA/LLB from Trinity College, Cambridge (Lincoln's Inn barrister) & PhD from Ludwig Maximilian University of Munich (1907, thesis: 'The Development of Metaphysics in Persia').",
                    "Political Milestones: Knighted by King George V in January 1923; elected to Punjab Legislative Council (1926); delivered historic Allahabad Presidential Address (December 29, 1930) proposing a consolidated North-Western Muslim State; attended 2nd (1931) & 3rd (1932) Round Table Conferences in London.",
                    "Persian Works: Asrar-e-Khudi (1915, first philosophical poetry book), Rumuz-e-Bekhudi (1918), Payam-e-Mashriq (1923, reply to Goethe's West-Eastern Divan), Zabur-e-Ajam (1927), Javid Nama (1932), Pas Cheh Bayad Kard (1936).",
                    "Urdu & English Works: Bang-e-Dra (1924, first Urdu collection), Bal-e-Jibril (1935), Zarb-e-Kalim (1936), Armaghan-e-Hijaz (1938, posthumous — both Urdu & Persian); English prose: 'The Reconstruction of Religious Thought in Islam' (1930/1934). Passed away April 21, 1938 in Lahore."
                ],
                "mcqs": [
                    m("From which German university did Allama Muhammad Iqbal earn his PhD in 1907 for his thesis 'The Development of Metaphysics in Persia'?", "Heidelberg University", "Munich University (LMU Munich)", "Berlin University", "Bonn University", "B", "Allama Iqbal received his doctorate from Ludwig Maximilian University of Munich in 1907 (having studied at Heidelberg and Cambridge)."),
                    m("Which was Allama Iqbal's first published collection of Urdu poetry (1924), and which was his posthumous collection containing both Urdu and Persian verses (1938)?", "Bal-e-Jibril and Zarb-e-Kalim", "Bang-e-Dra (1924) and Armaghan-e-Hijaz (1938)", "Asrar-e-Khudi and Javid Nama", "Payam-e-Mashriq and Bang-e-Dra", "B", "'Bang-e-Dra' (1924) was his first Urdu collection, while 'Armaghan-e-Hijaz' (1938) was published posthumously in both Urdu and Persian."),
                    m("On what date did Allama Iqbal deliver his landmark Allahabad Presidential Address proposing a consolidated Muslim state in North-West India?", "March 23, 1940", "December 29, 1930", "November 9, 1927", "April 21, 1938", "B", "Allama Iqbal delivered the 21st Annual Session presidential address of the AIML at Allahabad on December 29, 1930."),
                    m("Which Round Table Conferences in London were attended by Allama Muhammad Iqbal?", "First and Second only", "Second (1931) and Third (1932) Round Table Conferences", "First (1930) only", "All three Round Table Conferences", "B", "Allama Iqbal attended the Second (1931) and Third (1932) Round Table Conferences in London.")
                ]
            },
            {
                "id": "pak_15", "no": 15, "title": "Pakistan's International Treaties & Blocs (CENTO, SCO, SAARC, ECO, SEATO, OIC)",
                "summary": "Pakistan's membership in defense pacts and regional organizations from 1947 to 2026.",
                "facts": [
                    "SEATO (Southeast Asia Treaty Organization / Manila Pact): Signed Sept 8, 1954; Pakistan withdrew in Nov 1972 (effective 1973).",
                    "CENTO (Baghdad Pact, Feb 1955; joined by Pakistan Sept 23, 1955 alongside Turkey, Iraq, Iran, UK; renamed CENTO in 1959 after Iraq left): Pakistan withdrew in March 1979 (dissolved 1979).",
                    "RCD -> ECO: Regional Cooperation for Development (RCD) founded July 21, 1964 in Istanbul by Pakistan, Iran, and Turkey; revived as Economic Cooperation Organization (ECO) in 1985 (expanded to 10 members in 1992; HQ: Tehran).",
                    "SAARC (founded Dec 8, 1985 in Dhaka; HQ: Kathmandu; 8 members including Afghanistan 2007); SCO (Shanghai Cooperation Organisation, founded June 15, 2001; HQ: Beijing; Pakistan & India admitted as full members on June 9, 2017 at Astana Summit; 10 full members including Iran 2023 & Belarus 2024)."
                ],
                "mcqs": [
                    m("At which summit and on what date did Pakistan become a full member of the Shanghai Cooperation Organisation (SCO)?", "Tashkent Summit, June 2016", "Astana Summit, June 9, 2017", "Qingdao Summit, June 2018", "Samarkand Summit, September 2022", "B", "Pakistan and India were admitted as full members of the SCO at the Astana Summit in Kazakhstan on June 9, 2017."),
                    m("Regional Cooperation for Development (RCD) was established in July 1964 by Pakistan, Iran, and Turkey and was renamed in 1985 as:", "CENTO", "Economic Cooperation Organization (ECO)", "D-8 Organization", "SAARC", "B", "RCD (1964) was restructured and renamed the Economic Cooperation Organization (ECO) in 1985, with headquarters in Tehran."),
                    m("In which year did Pakistan withdraw from the Baghdad Pact / CENTO?", "1971", "1973", "1979", "1985", "C", "Pakistan withdrew from SEATO in 1972/73 and from CENTO in March 1979 following the Iranian Revolution."),
                    m("Where was SAARC founded on December 8, 1985, and where is its permanent Secretariat located?", "Founded in Kathmandu; Secretariat in Dhaka", "Founded in Dhaka; Secretariat in Kathmandu", "Founded in Islamabad; Secretariat in Colombo", "Founded in New Delhi; Secretariat in Kathmandu", "B", "The SAARC Charter was signed in Dhaka on December 8, 1985, and the SAARC Secretariat was established in Kathmandu, Nepal in 1987.")
                ]
            },
            {
                "id": "pak_16", "no": 16, "title": "Main Events of Pakistan Movement (1905–1932)",
                "summary": "Partition of Bengal, Simla Deputation, Creation of AIML, Lucknow Pact, Khilafat Movement, Nehru Report, 14 Points, and Round Table Conferences.",
                "facts": [
                    "Partition of Bengal (Oct 16, 1905 by Lord Curzon; annulled Dec 12, 1911 by King George V at Delhi Durbar under Lord Hardinge).",
                    "Simla Deputation (Oct 1, 1906, 35 leaders led by Sir Aga Khan III met Viceroy Lord Minto -> secured separate electorates in Minto-Morley Reforms 1909).",
                    "Creation of All-India Muslim League (Dec 30, 1906 at Dhaka inside Ahsan Manzil during All-India Muhammadan Educational Conference; hosted by Nawab Salimullah Khan; resolution moved by Nawab Salimullah, seconded by Hakim Ajmal Khan; 1st Session President: Nawab Viqar-ul-Mulk; 1st Permanent President: Sir Aga Khan III).",
                    "Lucknow Pact (Dec 1916 — Congress accepted separate electorates & 1/3 Muslim representation in Central Legislature); Khilafat Movement (1919–1924, Ali Brothers: Maulana Muhammad Ali & Shaukat Ali); Simon Commission (appointed Nov 1927, arrived Feb 1928, 7 all-British members); Nehru Report (Aug 1928, Motilal Nehru — rejected separate electorates); Jinnah's 14 Points (March 28, 1929); Three Round Table Conferences in London (1st: Nov 1930–Jan 1931; 2nd: Sept–Dec 1931; 3rd: Nov–Dec 1932) -> Communal Award (Aug 16, 1932 by PM Ramsay MacDonald)."
                ],
                "mcqs": [
                    m("Who hosted the historic December 30, 1906 Dhaka session and moved the resolution for the founding of the All-India Muslim League?", "Sir Syed Ahmad Khan", "Nawab Salimullah Khan of Dhaka", "Nawab Mohsin-ul-Mulk", "Maulana Zafar Ali Khan", "B", "Nawab Salimullah Khan of Dhaka hosted the conference at Shahbagh/Ahsan Manzil and moved the resolution founding the AIML on December 30, 1906."),
                    m("The Partition of Bengal was enforced on October 16, 1905 by which Viceroy, and annulled on December 12, 1911 during the tenure of which Viceroy?", "Lord Minto and Lord Chelmsford", "Lord Curzon (1905) and Lord Hardinge (1911)", "Lord Ripon and Lord Curzon", "Lord Wavell and Lord Mountbatten", "B", "Lord Curzon partitioned Bengal in 1905, and King George V announced its annulment at the 1911 Delhi Durbar during Lord Hardinge's viceroyalty."),
                    m("In which historic agreement of December 1916 did the Indian National Congress officially accept the Muslim demand for separate electorates?", "Delhi Proposals", "Lucknow Pact", "Gandhi-Irwin Pact", "Poona Pact", "B", "In the December 1916 Lucknow Pact, Congress and the Muslim League agreed on separate electorates and constitutional weightage."),
                    m("Why did both the Indian National Congress and the Jinnah faction of the Muslim League boycott the Simon Commission (1927–1928)?", "Because it proposed immediate partition", "Because all seven of its members were British parliamentarians with zero Indian representation", "Because it abolished provincial assemblies", "Because it was led by Lord Mountbatten", "B", "Chaired by Sir John Simon, the seven-member statutory commission included no Indian member, prompting a nationwide boycott.")
                ]
            },
            {
                "id": "pak_17", "no": 17, "title": "1937 Elections, Lahore Resolution, 1945–46 Elections & Partition Plan (3rd June 1947)",
                "summary": "Covers the 1937 provincial elections (also 1970/1973 context), Lahore Resolution (1940), 1945–46 elections, and the 3rd June 1947 Plan.",
                "facts": [
                    "1937 Provincial Elections (held under Govt of India Act 1935 across 11 provinces): Congress formed ministries in 7 (later 8) provinces; Congress rule (1937–1939) alienated Muslims (Wardha Scheme, Bande Mataram, Pirpur Report 1938); when Congress ministries resigned on Oct 22, 1939, Quaid-e-Azam observed 'Day of Deliverance' on December 22, 1939.",
                    "Lahore Resolution (Pakistan Resolution — March 23, 1940 at Minto Park, Lahore, 27th Annual AIML Session): Moved by A.K. Fazlul Huq (Sher-e-Bangla, PM of Bengal), seconded by Chaudhry Khaliquzzaman, Maulana Zafar Ali Khan, Sardar Aurangzeb Khan, Sir Abdullah Haroon, Qazi Muhammad Isa, and Begum Muhammad Ali Johar; officially amended to state 'one independent state' at the Delhi Legislators' Convention in April 1946.",
                    "1945–46 General Elections: AIML won 100% (30 out of 30) Muslim seats in the Central Legislative Assembly and ~428 out of 492 (~87%) Muslim seats in the Provincial Assemblies, proving AIML as the sole representative of Indian Muslims.",
                    "Cabinet Mission Plan (May 1946: Pethick-Lawrence, Stafford Cripps, A.V. Alexander); 3rd June 1947 Partition Plan (Mountbatten Plan) -> Indian Independence Act passed by British Parliament on July 18, 1947 -> Radcliffe Award announced Aug 17, 1947. (Note: In post-1971 Pakistan, the 1970 general elections led to the 1973 Constitution and indirect Senate/Presidential elections of 1973)."
                ],
                "mcqs": [
                    m("Who moved the historic Lahore Resolution on March 23, 1940 at Minto Park, Lahore?", "Quaid-e-Azam Muhammad Ali Jinnah", "A.K. Fazlul Huq (Sher-e-Bangla)", "Liaquat Ali Khan", "Chaudhry Khaliquzzaman", "B", "Bengal Premier A.K. Fazlul Huq moved the Lahore Resolution on March 23, 1940."),
                    m("When did the All-India Muslim League observe the 'Day of Deliverance' (Youm-e-Nijat) following the resignation of Congress provincial ministries?", "October 22, 1939", "December 22, 1939", "March 23, 1940", "August 16, 1946", "B", "On Quaid-e-Azam's call, Muslims observed the Day of Deliverance on December 22, 1939."),
                    m("In the December 1945 Central Legislative Assembly elections, how many reserved Muslim seats did the All-India Muslim League win?", "25 out of 30", "28 out of 30", "30 out of 30", "29 out of 30", "C", "The All-India Muslim League swept all 30 out of 30 reserved Muslim seats in the Central Legislative Assembly."),
                    m("Who were the three British Cabinet Ministers comprising the 1946 Cabinet Mission to India?", "Lord Wavell, Lord Mountbatten, and Clement Attlee", "Lord Pethick-Lawrence, Sir Stafford Cripps, and A.V. Alexander", "Sir John Simon, Ramsay MacDonald, and Lord Irwin", "Sir Cyril Radcliffe, Stafford Cripps, and Lord Ismay", "B", "The 1946 Cabinet Mission consisted of Secretary of State Lord Pethick-Lawrence, Sir Stafford Cripps, and First Lord of the Admiralty A.V. Alexander.")
                ]
            },
            {
                "id": "pak_18", "no": 18, "title": "Sports in Pakistan",
                "summary": "Pakistan's Olympic gold medals, World Cups in hockey/cricket/squash/snooker, and recent 2024–2026 sports milestones.",
                "facts": [
                    "Olympic Games: Pakistan has won 11 Olympic medals (4 Gold, 3 Silver, 4 Bronze): Men's Field Hockey won 3 Olympic Golds (1960 Rome — 1st ever Olympic gold, 1968 Mexico City, 1984 Los Angeles); Arshad Nadeem won Pakistan's 1st individual Olympic Gold in Men's Javelin Throw at Paris 2024 with an Olympic Record throw of 92.97 meters!",
                    "Hockey World Cup (record 4 titles): 1971 (Barcelona — inaugural), 1978 (Buenos Aires), 1982 (Mumbai), 1994 (Sydney). Hockey World Cup trophy was designed/presented by Pakistan (Bashir Moojid, 1971).",
                    "Cricket World Titles: 1992 ODI World Cup (Melbourne, Capt. Imran Khan); 2009 ICC T20 World Cup (Lord's, Capt. Younis Khan); 2017 ICC Champions Trophy (The Oval, Capt. Sarfaraz Ahmed).",
                    "Squash & Snooker: Jahangir Khan (won British Open 10 consecutive times 1982–91, World Open 6 times, 555-match unbeaten streak) & Jansher Khan (won World Open a record 8 times, British Open 6 times); Muhammad Yousaf (1994 IBSF World Snooker Champion) & Muhammad Asif (3-time IBSF World Snooker Champion: 2012, 2019, 2024). In Nov 2026, Federal Govt approved the Rs. 1 billion Pakistan Sports Endowment Fund."
                ],
                "mcqs": [
                    m("At the 2024 Paris Olympics, Arshad Nadeem won Pakistan's first-ever individual Olympic Gold medal in Men's Javelin Throw with an Olympic record distance of:", "89.45 meters", "90.18 meters", "92.97 meters", "94.12 meters", "C", "Arshad Nadeem threw 92.97 meters on August 8, 2024 in Paris, setting a new Olympic record and winning gold."),
                    m("How many times has Pakistan won the Men's FIH Hockey World Cup (the most by any nation in history)?", "2 times", "3 times", "4 times (1971, 1978, 1982, 1994)", "5 times", "C", "Pakistan holds the record with 4 Hockey World Cup titles: 1971, 1978, 1982, and 1994."),
                    m("In which Olympic Games did Pakistan win its first-ever Olympic Gold medal (in Field Hockey)?", "1956 Melbourne", "1960 Rome", "1968 Mexico City", "1984 Los Angeles", "B", "Pakistan defeated India 1–0 at the 1960 Rome Olympics to win its first Olympic gold medal."),
                    m("Which Pakistani squash legend won the World Open Squash Championship a record 8 times?", "Hashim Khan", "Jahangir Khan", "Jansher Khan", "Qamar Zaman", "C", "Jansher Khan won the World Open 8 times (and British Open 6 times), whereas Jahangir Khan won the British Open 10 times (and World Open 6 times).")
                ]
            },
            {
                "id": "pak_19", "no": 19, "title": "National Symbols Including Military Awards",
                "summary": "Official national symbols of Pakistan and the Nishan-e-Haider gallantry roll of honor.",
                "facts": [
                    "National Flag: Designed by Amiruddin Kidwai (dark green 3/4 + white vertical strip 1/4 + crescent & 5-pointed star; adopted by Constituent Assembly on Aug 11, 1947). National Anthem (Qaumi Tarana): Lyrics by Hafeez Jalandhari (1952), music composed by Ahmed G. Chagla (1949), officially adopted August 1954 (duration: 80 seconds, 15 lines).",
                    "Flora & Fauna Symbols: National Animal: Markhor; State Bird: Shaheen Falcon (National Bird: Chakor Partridge); National Aquatic Animal: Indus Blind Dolphin; National Predator: Snow Leopard; National Tree: Deodar (Cedrus deodara); National Flower: Jasmine (Chambeli); National Fruit: Mango (Summer) & Guava (Winter); National Vegetable: Ladyfinger (Okra); National Juice: Sugarcane Juice; National Mosque: Faisal Mosque; National Monument: Shakarparian (Islamabad).",
                    "State Emblem (adopted 1954): Four crops inside the shield — Cotton, Wheat, Tea, and Jute — encircled by a jasmine wreath and Quaid's motto 'Iman, Ittihad, Nazm' (Faith, Unity, Discipline).",
                    "Nishan-e-Haider (highest military gallantry award, instituted March 16, 1957, retro-effective from Aug 14, 1947; 11 recipients): 1. Capt. Muhammad Sarwar (1948, 1st recipient), 2. Maj. Tufail Muhammad (1958, East Pakistan), 3. Maj. Raja Aziz Bhatti (1965, BRB Canal), 4. Pilot Officer Rashid Minhas (1971, youngest & only PAF recipient), 5. Maj. Muhammad Akram (1971), 6. Maj. Shabbir Sharif (1971), 7. Sowar Muhammad Hussain (1971, 1st jawan), 8. Lance Naik Muhammad Mahfuz (1971), 9. Capt. Karnal Sher Khan (1999 Kargil), 10. Havildar Lalak Jan (1999 Kargil), 11. Naik Saif Ali Janjua (1948, Hilal-e-Kashmir declared equivalent to Nishan-e-Haider in 1995)."
                ],
                "mcqs": [
                    m("Who designed the National Flag of Pakistan, and who composed the tune (music) of the National Anthem?", "Hafeez Jalandhari and Amiruddin Kidwai", "Amiruddin Kidwai (Flag) and Ahmed G. Chagla (Anthem Music)", "Chaudhry Rehmat Ali and Hafeez Jalandhari", "Abdur Rahman Chughtai and Sohail Rana", "B", "Amiruddin Kidwai designed the National Flag; Ahmed G. Chagla composed the anthem music in 1949, and Hafeez Jalandhari wrote the lyrics in 1952."),
                    m("Which four agricultural crops are depicted inside the four quarters of the shield on Pakistan's State Emblem?", "Wheat, Rice, Sugarcane, and Maize", "Cotton, Wheat, Tea, and Jute", "Cotton, Rice, Tobacco, and Wheat", "Wheat, Barley, Dates, and Cotton", "B", "Pakistan's State Emblem shield displays Cotton, Wheat, Tea, and Jute."),
                    m("Who was the first recipient of the Nishan-e-Haider (martyred in Kashmir in July 1948), and who is the youngest and only Pakistan Air Force recipient?", "Major Aziz Bhatti and Major Shabbir Sharif", "Captain Muhammad Sarwar (1st) and Pilot Officer Rashid Minhas (youngest / only PAF)", "Major Tufail Muhammad and Captain Karnal Sher Khan", "Sowar Muhammad Hussain and Havildar Lalak Jan", "B", "Captain Muhammad Sarwar Shaheed (1948) was the first recipient; Pilot Officer Rashid Minhas Shaheed (age 20, 1971) is the youngest and sole PAF recipient."),
                    m("What are the National Tree and the National Animal of Pakistan?", "Banyan Tree and Bengal Tiger", "Deodar (Cedrus deodara) and Markhor", "Neem Tree and Snow Leopard", "Chinar Tree and Chinkara", "B", "Deodar is the National Tree and the flare-horned Markhor is the National Animal of Pakistan.")
                ]
            },
            {
                "id": "pak_20", "no": 20, "title": "Kashmir Problem",
                "summary": "Historical treaties, UN Security Council resolutions, wars, Article 370 revocation (2019), and diplomatic status of Jammu & Kashmir.",
                "facts": [
                    "Treaty of Amritsar (March 16, 1846): British East India Company sold Kashmir Valley to Dogra Raja Gulab Singh for 7.5 million Nanakshahi rupees.",
                    "1947 Accession Crisis & UNSC Resolutions: Maharaja Hari Singh's disputed Instrument of Accession (Oct 26–27, 1947); India took issue to UNSC on Jan 1, 1948; UNSC Resolution 47 (April 21, 1948) and UNCIP Resolutions (Aug 13, 1948 & Jan 5, 1949) mandated a free and impartial plebiscite under UN supervision; UNMOGIP (United Nations Military Observer Group in India and Pakistan) deployed in Jan 1949.",
                    "Key Dates Observed in Pakistan: February 5 (Kashmir Solidarity Day — first observed in 1990); July 13 (Kashmir Martyrs' Day — 1931 Srinagar Central Jail firing of 22 Muslims); October 27 (Kashmir Black Day — 1947 Indian troop landing in Srinagar); August 5 (Youm-e-Istehsal — India's unilateral revocation of Articles 370 & 35A on August 5, 2019).",
                    "Chenab Formula & Bilateral Talks: 1953–54 Bogra–Nehru talks; 1962–63 Swaran Singh–Z.A. Bhutto 6 rounds; 2004–07 Composite Dialogue (4-Point Formula)."
                ],
                "mcqs": [
                    m("Under which treaty signed on March 16, 1846 did the British East India Company sell Jammu and Kashmir to Dogra ruler Gulab Singh for 7.5 million Nanakshahi rupees?", "Treaty of Lahore", "Treaty of Amritsar", "Treaty of Gandamak", "Treaty of Rawalpindi", "B", "The Treaty of Amritsar (March 16, 1846) transferred Kashmir to Maharaja Gulab Singh for 7.5 million Nanakshahi rupees."),
                    m("Which landmark United Nations Security Council Resolution adopted on April 21, 1948 called for a free and impartial plebiscite in Jammu and Kashmir?", "UNSC Resolution 39", "UNSC Resolution 47", "UNSC Resolution 242", "UNSC Resolution 1325", "B", "UNSC Resolution 47 (April 21, 1948), reinforced by the UNCIP resolutions of Aug 13, 1948 and Jan 5, 1949, mandated a UN-supervised plebiscite."),
                    m("On what date did India unilaterally revoke Articles 370 and 35A of the Indian Constitution, commemorated annually in Pakistan as 'Youm-e-Istehsal'?", "February 5, 2019", "August 5, 2019", "October 27, 2019", "July 13, 2020", "B", "India revoked Article 370 and 35A on August 5, 2019, which Pakistan observes as Youm-e-Istehsal (Day of Exploitation)."),
                    m("Why is October 27 observed every year as 'Kashmir Black Day'?", "Signing of the Treaty of Amritsar", "Landing of Indian military forces in Srinagar in 1947 against the will of the Kashmiri people", "Martyrdom of Burhan Wani", "Abrogation of Article 370", "B", "On October 27, 1947, Indian troops air-landed in Srinagar to occupy Jammu & Kashmir.")
                ]
            },
            {
                "id": "pak_21", "no": 21, "title": "Agriculture in Pakistan",
                "summary": "Rabi vs. Kharif cropping seasons, Indus Basin irrigation network (barrages & link canals), and major crops.",
                "facts": [
                    "Economic Share: Agriculture contributes ~23–24% to Pakistan's GDP and employs ~37.4% of the national labor force.",
                    "Cropping Seasons: Kharif Crops (sown April–June, harvested Oct–Dec): Cotton ('White Gold'), Rice, Sugarcane, Maize, Bajra, Jowar; Rabi Crops (sown Oct–Dec, harvested April–May): Wheat (staple food crop), Gram (Chickpea), Barley, Lentils (Masoor), Mustard/Oilseeds.",
                    "Indus Basin Irrigation System (world's largest contiguous irrigation network): 3 major reservoirs (Tarbela, Mangla, Chashma), 19 Barrages, 12 inter-river Link Canals, and 45 main canal commands.",
                    "Major Barrages on Indus: Jinnah Barrage (Kalabagh), Chashma, Taunsa, Guddu (1962), Sukkur (Lloyd Barrage, commissioned Jan 13, 1932 — largest single irrigation network with 7 canals including Nara Canal, Pakistan's longest canal), and Kotri (Ghulam Muhammad Barrage, 1955)."
                ],
                "mcqs": [
                    m("Which of the following is a 'Rabi' crop (sown in October–December and harvested in April–May) in Pakistan?", "Cotton", "Rice", "Wheat", "Sugarcane", "C", "Wheat (along with gram, barley, and mustard) is a winter Rabi crop; Cotton, Rice, Sugarcane, and Maize are summer Kharif crops."),
                    m("Which is the oldest and largest barrage network on the Indus River in Sindh, commissioned in January 1932 (originally named Lloyd Barrage)?", "Guddu Barrage", "Sukkur Barrage", "Kotri Barrage", "Taunsa Barrage", "B", "Sukkur Barrage (Lloyd Barrage, 1932) feeds 7 major canals including the Nara Canal, the longest canal in Pakistan."),
                    m("Under the Indus Waters Treaty (1960), which three Western Rivers were allocated to Pakistan for unrestricted use?", "Ravi, Beas, and Sutlej", "Indus, Jhelum, and Chenab", "Indus, Ravi, and Sutlej", "Kabul, Chenab, and Ravi", "B", "The three Western Rivers (Indus, Jhelum, Chenab) were allocated to Pakistan, while the three Eastern Rivers (Ravi, Beas, Sutlej) went to India."),
                    m("Which canal, originating from Sukkur Barrage, is the longest irrigation canal in Pakistan?", "Rohri Canal", "Nara Canal", "Upper Chenab Canal", "Thal Canal", "B", "The Nara Canal (~364 km / 226 miles), off-taking from the left bank of Sukkur Barrage, is the longest canal in Pakistan.")
                ]
            },
            {
                "id": "pak_22", "no": 22, "title": "Scientists in Pakistan Including Famous Personalities",
                "summary": "Nobel laureates, nuclear pioneers, aerospace scientists, philanthropists, and national icons of Pakistan.",
                "facts": [
                    "Dr. Abdus Salam (1926–1996): Pakistan's 1st Nobel Laureate; won the 1979 Nobel Prize in Physics (with Steven Weinberg & Sheldon Glashow) for the Electroweak Unification Theory; founded SUPARCO (1961) and ICTP (Trieste, Italy, 1964).",
                    "Dr. Abdul Qadeer Khan (1936–2021): 'Father of Pakistan's Atomic Bomb' & founder of Kahuta Research Laboratories (KRL, 1976) for uranium enrichment; only Pakistani awarded Nishan-e-Imtiaz twice (1996 & 1998) plus Hilal-e-Imtiaz.",
                    "Dr. Samar Mubarakmand: Headed PAEC's technical team that conducted the May 28 & 30, 1998 Chagai-I & Chagai-II nuclear tests and led the Shaheen missile program; Dr. Munir Ahmad Khan: Long-serving PAEC Chairman (1972–1991).",
                    "Dr. Salimuzzaman Siddiqui (organic chemist, isolated Ajmaline from Rauwolfia serpentina, founder of HEJ Research Institute); Dr. Atta-ur-Rahman (FRS, UNESCO Science Prize 1999); Dr. Ruth Pfau ('Mother Teresa of Pakistan', eradicated leprosy); Abdul Sattar Edhi (Edhi Foundation, Guinness Record for world's largest volunteer ambulance network); Malala Yousafzai (2014 Nobel Peace Prize, youngest Nobel laureate at age 17); PAF Pilot Muhammad Zeeshan Ali (1st Pakistani astronaut in orbital space aboard Shenzhou-24 in Nov 2026)."
                ],
                "mcqs": [
                    m("For which breakthrough in theoretical physics was Dr. Abdus Salam awarded the 1979 Nobel Prize in Physics?", "Discovery of the neutron", "Electroweak Unification Theory (unifying electromagnetic and weak nuclear forces)", "Photoelectric effect", "Quantum chromodynamics", "B", "Dr. Abdus Salam shared the 1979 Nobel Prize in Physics with Steven Weinberg and Sheldon Glashow for the electroweak unification theory."),
                    m("Which renowned Pakistani organic chemist isolated the anti-arrhythmic alkaloid 'Ajmaline' from Rauwolfia serpentina (Chota Chand) and founded the HEJ Research Institute?", "Dr. Atta-ur-Rahman", "Dr. Salimuzzaman Siddiqui", "Dr. Munir Ahmad Khan", "Dr. Raziuddin Siddiqui", "B", "Dr. Salimuzzaman Siddiqui isolated Ajmaline (named after Hakim Ajmal Khan) in 1931 and founded the HEJ Research Institute at Karachi University."),
                    m("Who led the Pakistan Atomic Energy Commission (PAEC) diagnostic and firing team at the Chagai nuclear tests on May 28, 1998?", "Dr. Ishfaq Ahmad and Dr. Samar Mubarakmand", "Dr. Abdus Salam", "Dr. Salimuzzaman Siddiqui", "Dr. Pervez Hoodbhoy", "A", "PAEC Chairman Dr. Ishfaq Ahmad and Member (Technical) Dr. Samar Mubarakmand supervised the Chagai nuclear tests alongside Dr. A.Q. Khan."),
                    m("Dr. Ruth Pfau, who dedicated over 55 years of her life in Pakistan and gained control over which disease in 1996, was originally from which country?", "Switzerland; Polio", "Germany; Leprosy", "Austria; Tuberculosis", "France; Malaria", "B", "German physician Dr. Ruth Pfau (Marie Adelaide Leprosy Centre, Karachi) spearheaded Pakistan's leprosy control program.")
                ]
            },
            {
                "id": "pak_23", "no": 23, "title": "Books About Pakistan",
                "summary": "Classic historical, constitutional, and political books authored on the Pakistan Movement and Pakistan's governance.",
                "facts": [
                    "Chaudhry Rehmat Ali: Pamphlet 'Now or Never: Are We to Live or Perish Forever?' (Jan 28, 1933 — coined 'PAKSTAN') and book 'Pakistan: The Fatherland of the Pak Nation'.",
                    "Quaid-e-Azam Biographies: Hector Bolitho ('Jinnah: Creator of Pakistan', 1954), Stanley Wolpert ('Jinnah of Pakistan', 1984), Ayesha Jalal ('The Sole Spokesman', 1985), Jaswant Singh ('Jinnah: India, Partition, Independence').",
                    "Pakistani Leaders' Books: Field Marshal Ayub Khan ('Friends Not Masters'); Zulfikar Ali Bhutto ('The Myth of Independence', 'If I Am Assassinated'); Benazir Bhutto ('Daughter of the East', 'Reconciliation: Islam, Democracy, and the West'); Pervez Musharraf ('In the Line of Fire'); Chaudhry Muhammad Ali ('The Emergence of Pakistan', 1967); Sharif al Mujahid ('Quaid-i-Azam Jinnah: Studies in Interpretation').",
                    "Classic Movement & Governance Works: I.H. Qureshi ('The Struggle for Pakistan'); Khalid bin Sayeed ('Pakistan: The Formative Phase 1857–1948'); K.K. Aziz ('The Making of Pakistan'); Sir Syed Ahmad Khan ('Asbab-e-Baghawat-e-Hind' & 'The Loyal Muhammadans of India'); Syed Ameer Ali ('The Spirit of Islam' & 'A Short History of the Saracens')."
                ],
                "mcqs": [
                    m("Who is the author of the famous biography 'Jinnah of Pakistan' (1984), which opens with the quote: 'Few individuals significantly alter the course of history...'?", "Hector Bolitho", "Stanley Wolpert", "Stephen P. Cohen", "Anatol Lieven", "B", "American historian Stanley Wolpert authored 'Jinnah of Pakistan' (1984)."),
                    m("Which former Prime Minister of Pakistan authored the landmark historical book 'The Emergence of Pakistan' (1967)?", "Liaquat Ali Khan", "Chaudhry Muhammad Ali", "Feroz Khan Noon", "Zulfikar Ali Bhutto", "B", "Former Prime Minister Chaudhry Muhammad Ali (architect of the 1956 Constitution) wrote 'The Emergence of Pakistan'."),
                    m("Who authored the political autobiography 'Friends Not Masters' and who wrote 'The Myth of Independence'?", "Z.A. Bhutto and Ayub Khan", "Field Marshal Ayub Khan ('Friends Not Masters') and Zulfikar Ali Bhutto ('The Myth of Independence')", "Iskander Mirza and Benazir Bhutto", "Pervez Musharraf and Imran Khan", "B", "Ayub Khan authored 'Friends Not Masters' (1967), and Zulfikar Ali Bhutto wrote 'The Myth of Independence' (1969)."),
                    m("Who wrote the famous scholarly works 'The Spirit of Islam' and 'A Short History of the Saracens'?", "Sir Syed Ahmad Khan", "Justice Syed Ameer Ali", "Allama Shibli Nomani", "Maulana Abul Kalam Azad", "B", "Justice Syed Ameer Ali authored both 'The Spirit of Islam' (1891) and 'A Short History of the Saracens' (1899).")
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
                "id": "iq_1", "no": 1, "title": "Word Problems",
                "summary": "Covers work & time, speed/distance/time, age problems, profit/loss, and mixtures tested in FIA screening papers.",
                "facts": [
                    "Work & Time Formula: If A takes x days and B takes y days, together they finish in (x × y) / (x + y) days.",
                    "Distance, Speed & Time: Distance = Speed × Time; To convert km/h to m/s, multiply by 5/18; to convert m/s to km/h, multiply by 18/5.",
                    "Age Problems: Translate 'n years ago' as (Age - n) and 'after n years' as (Age + n), then cross-multiply the given ratio.",
                    "Direction Sense: Use Pythagoras theorem Distance = √(ΔNorth² + ΔEast²) for right-angle turns."
                ],
                "mcqs": [
                    m("A can complete an investigation file in 12 days and B can complete the same work in 18 days. Working together, in how many days will they finish it?", "6.5 days", "7.2 days", "8.0 days", "9.0 days", "B", "Time together = (12 × 18) / (12 + 18) = 216 / 30 = 7.2 days."),
                    m("An officer walks 10 km North, then 6 km South, and finally 3 km East. How far and in which direction is he from his starting point?", "5 km North-East", "7 km North-East", "5 km South-West", "13 km East", "A", "Net North = 10 - 6 = 4 km; East = 3 km. Distance = √(4² + 3²) = 5 km North-East."),
                    m("A train 150 meters long is running at a speed of 54 km/h. How much time will it take to cross a stationary pole?", "8 seconds", "10 seconds", "12 seconds", "15 seconds", "B", "Speed in m/s = 54 × (5/18) = 15 m/s. Time = 150 m / 15 m/s = 10 seconds."),
                    m("In a batch of 45 trainees, Kashif ranks 15th from the top. What is his rank from the bottom?", "30th", "31st", "32nd", "29th", "B", "Rank from bottom = Total - Top Rank + 1 = 45 - 15 + 1 = 31st.")
                ]
            },
            {
                "id": "iq_2", "no": 2, "title": "Arithmetic Questions",
                "summary": "Covers averages, percentages, BODMAS decimals/fractions, arithmetic/geometric progressions, and number properties.",
                "facts": [
                    "Average Formula: Sum of Observations = Average × Number of Observations.",
                    "Arithmetic Progression (AP): n-th term a_n = a + (n - 1)d; Sum S_n = (n/2)[2a + (n - 1)d].",
                    "Geometric Progression (GP): n-th term a_n = a × r^(n - 1).",
                    "Percentage Change: Net change of +x% followed by +y% is (x + y + xy/100)%."
                ],
                "mcqs": [
                    m("The average age of 24 students is 15 years. When the instructor's age is included, the average increases by 1 year. What is the instructor's age?", "39 years", "40 years", "41 years", "45 years", "B", "24 × 15 = 360; 25 × 16 = 400. Instructor's age = 400 - 360 = 40 years."),
                    m("What is the 25th term of the arithmetic sequence: 7, 12, 17, 22, 27, ...?", "122", "127", "132", "137", "B", "a_25 = 7 + (25 - 1) × 5 = 7 + 120 = 127."),
                    m("Evaluate using BODMAS: (0.072 ÷ 0.009) × (0.25 – 0.65) + 5.4", "3.2", "–2.2", "2.2", "8.6", "C", "(0.072 ÷ 0.009) = 8; (0.25 - 0.65) = -0.4; 8 × (-0.4) + 5.4 = -3.2 + 5.4 = 2.2."),
                    m("If the price of an item is increased by 20% and then decreased by 20%, the net change in price is:", "No change (0%)", "4% decrease", "4% increase", "2% decrease", "B", "Net change = +20 - 20 + (20 × -20)/100 = -4% (a 4% decrease).")
                ]
            },
            {
                "id": "iq_3", "no": 3, "title": "Diagnostic Tests (Logical Deduction, Coding-Decoding, Series & Syllogisms)",
                "summary": "Tests pattern recognition, alphanumeric coding, syllogisms, blood relations, linear seating, and clock/mirror reasoning.",
                "facts": [
                    "Coding-Decoding: Check letter shift (+1, -1, +2), reverse alphabet pairing (A↔Z, B↔Y where positions sum to 27), or position reversal.",
                    "Clock Angle Formula: |30H - 5.5M|°; Mirror Time of a clock = 11:60 minus shown time.",
                    "Painted Cube Formula: When a cube is cut into n³ small cubes, cubes with 0 faces painted = (n - 2)³; 1 face = 6(n - 2)²; 2 faces = 12(n - 2); 3 faces = 8.",
                    "Syllogisms: 'All A are B' and 'Some B are C' does NOT guarantee any overlap between A and C."
                ],
                "mcqs": [
                    m("If 'LIGHT' is coded as 'MJHIU', how is 'FRAME' coded in that same code?", "GSBNF", "EQZLD", "GSBNE", "HTCOG", "A", "Each letter shifts +1 forward: F→G, R→S, A→B, M→N, E→F = GSBNF."),
                    m("What is the next number in the diagnostic number series: 3, 8, 18, 38, 78, ?", "148", "156", "158", "168", "C", "Rule: ×2 + 2 (or differences doubling +5, +10, +20, +40, +80): 78 × 2 + 2 = 158."),
                    m("At 3:30, what is the acute angle between the hour hand and the minute hand of a clock?", "60°", "75°", "80°", "90°", "B", "|30(3) - 5.5(30)| = |90 - 165| = 75°."),
                    m("A cube painted blue on all faces is cut into 64 equal small cubes. How many small cubes have NO face painted?", "4", "8", "16", "24", "B", "Since n³ = 64 => n = 4. Unpainted inner cubes = (n - 2)³ = (4 - 2)³ = 8.")
                ]
            },
            {
                "id": "iq_4", "no": 4, "title": "Graphs & Data Interpretation",
                "summary": "Covers coordinate geometry graphs, pie charts (360° conversion), bar/line chart growth rates, and statistical distributions.",
                "facts": [
                    "Pie Chart Angle Conversion: Central Angle = (Category Value / Total Value) × 360°; 1% of a Pie Chart = 3.6°.",
                    "Coordinate Graph Slope: m = (y₂ - y₁) / (x₂ - x₁); x-intercept occurs where y = 0; y-intercept occurs where x = 0.",
                    "Distance-Time Graph: The slope (gradient) equals Speed; Velocity-Time Graph: The slope equals Acceleration and the area under the curve equals Distance travelled.",
                    "Bar & Histogram Difference: A histogram has contiguous bars (no gaps) representing continuous frequency class intervals, while a bar chart compares discrete categories."
                ],
                "mcqs": [
                    m("In a pie chart representing an agency's annual budget of Rs. 720 million, if Cybercrime Operations receive 25% of the budget, what is the central angle of that sector?", "45°", "75°", "90°", "108°", "C", "25% of 360° = 0.25 × 360° = 90°."),
                    m("On a velocity-time (v–t) graph, what does the area enclosed under the line/curve represent?", "Acceleration", "Total distance (displacement) covered", "Rate of change of momentum", "Instantaneous speed", "B", "On a velocity-time graph, the gradient represents acceleration while the area under the curve represents displacement/distance."),
                    m("What is the slope (gradient) of a straight line passing through the points (2, 5) and (6, 17) on a Cartesian graph?", "2", "3", "4", "6", "B", "Slope m = (17 - 5) / (6 - 2) = 12 / 4 = 3."),
                    m("If 18% of candidates in a circular pie-chart qualified for the interview, what central angle in degrees represents the qualified candidates?", "54.0°", "64.8°", "72.0°", "68.4°", "B", "Since 1% = 3.6°, 18% = 18 × 3.6° = 64.8°.")
                ]
            },
            {
                "id": "iq_5", "no": 5, "title": "Ratio & Proportion",
                "summary": "Covers direct/inverse proportion, compound ratios, partnership profit sharing, and age/mixture ratios.",
                "facts": [
                    "Sharing a total T in ratio a : b : c -> First share = [a / (a + b + c)] × T.",
                    "Combining Ratios: If A : B = 2 : 3 and B : C = 4 : 5, then A : B : C = (2×4) : (3×4) : (3×5) = 8 : 12 : 15.",
                    "Mean Proportional between a and b is √(a × b); Third Proportional to a and b is b² / a; Fourth Proportional to a, b, c is (b × c) / a.",
                    "Inverse Proportion (Men & Days): M₁ × D₁ = M₂ × D₂."
                ],
                "mcqs": [
                    m("The ratio of the present ages of Ali and Bilal is 4 : 5. After 6 years, the ratio of their ages will become 5 : 6. What is Ali's present age?", "18 years", "20 years", "24 years", "30 years", "C", "(4x + 6)/(5x + 6) = 5/6 => 24x + 36 = 25x + 30 => x = 6. Ali's age = 4 × 6 = 24 years."),
                    m("If A : B = 3 : 4 and B : C = 8 : 9, what is the simplified ratio A : C?", "1 : 2", "2 : 3", "3 : 8", "4 : 9", "B", "A/C = (A/B) × (B/C) = (3/4) × (8/9) = 24/36 = 2/3 (2 : 3)."),
                    m("A reward of Rs. 63,000 is divided among three officers X, Y, and Z in the ratio 2 : 3 : 4. What is Z's share?", "Rs. 14,000", "Rs. 21,000", "Rs. 28,000", "Rs. 32,000", "C", "Total parts = 2 + 3 + 4 = 9. Z's share = (4 / 9) × 63,000 = Rs. 28,000."),
                    m("If 15 investigators can audit a bank record in 12 days, how many investigators are required to complete the same audit in 9 days?", "18", "20", "22", "24", "B", "By inverse proportion M₁D₁ = M₂D₂: 15 × 12 = M₂ × 9 => M₂ = 180 / 9 = 20 investigators.")
                ]
            }
        ]
    }
]
