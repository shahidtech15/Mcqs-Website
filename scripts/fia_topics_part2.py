#!/usr/bin/env python3
"""
Part 2 of FIA AD & Inspector 84-Topic Master Dataset:
- Section 4: ISLAMIC STUDIES (20 Sub-Topics)
- Section 5: GENERAL KNOWLEDGE (20 Sub-Topics)
- Section 6: COMPUTER (6 Sub-Topics)
"""

def m(q, a, b, c, d, ans, exp):
    return {"q": q, "a": a, "b": b, "c": c, "d": d, "ans": ans, "exp": exp}

SECTIONS_PART2 = [
    {
        "id": "islamic_studies",
        "num": "IV",
        "title": "ISLAMIC STUDIES",
        "icon": "fa-kaaba",
        "color": "#059669",
        "description": "Complete 20 Islamic Studies sub-topics from the FIA AD & Inspector syllabus: Holy Quran, Hadith & Sunnah, Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat), Personalities, Seerat-un-Nabi (PBUH), Khilafat-e-Rashida, Early Battles/Ghazwat, Islamic Books, Countries/Cities, OIC, Hajj, Roza/Ramzan, Angels & Revealed Books, Sihah-e-Sitta, Conquest of Spain, Earlier Prophets, Landmarks, Learning Centers, Umayyads/Abbasids, and Spread of Islam in Indo-Pak.",
        "topics": [
            {
                "id": "isl_1", "no": 1, "title": "Basic Information about Holy Quran",
                "summary": "Core statistics, revelation history, compilation, Surahs, Makki vs. Madani classification, and titles of Surahs.",
                "facts": [
                    "Structure: 30 Paras (Juz), 114 Surahs (86 Makki + 28 Madani), 7 Manzils, 558 Rukus, 6,236 (commonly 6,666) Ayats, and 14 Sajdah Tilawat.",
                    "Revelation & Compilation: Revealed over 22 years, 5 months, 14 days (~23 years); 1st revelation: first 5 verses of Surah Al-Alaq (Cave Hira); Chief compiler under Hazrat Abu Bakr (RA): Hazrat Zaid bin Thabit (RA); Standardized Mushaf distributed by Hazrat Usman (RA) ('Jami-ul-Quran').",
                    "Special Surahs: Longest: Al-Baqarah (286 verses, also called 'Fustat-ul-Quran'); Shortest: Al-Kawthar (3 verses); Heart of Quran: Surah Yaseen; Bride of Quran: Surah Ar-Rahman; Mother of Quran: Surah Al-Fatiha; Without Bismillah: Surah At-Taubah; Twice Bismillah: Surah An-Naml (Verse 30)."
                ],
                "mcqs": [
                    m("How many Makki and Madani Surahs are there in the Holy Quran (out of 114 total Surahs)?", "80 Makki and 34 Madani", "86 Makki and 28 Madani", "90 Makki and 24 Madani", "84 Makki and 30 Madani", "B", "Of the 114 Surahs in the Holy Quran, 86 are Makki and 28 are Madani."),
                    m("Which Surah of the Holy Quran does NOT begin with Bismillah, and which Surah contains Bismillah twice?", "Al-Baqarah and Al-Kahf", "Surah At-Taubah (no Bismillah) and Surah An-Naml (twice)", "Surah Al-Anfal and Surah Yaseen", "Surah Al-Maidah and Surah Maryam", "B", "Surah At-Taubah (9) has no Bismillah at its start; Surah An-Naml (27:30) includes a second Bismillah in Prophet Sulaiman's letter."),
                    m("Which Surah is uniquely titled 'Fustat-ul-Quran' (The Tent/Pinnacle of the Quran) and contains Ayat-ul-Kursi (Verse 255)?", "Surah Al-Imran", "Surah Al-Baqarah", "Surah An-Nisa", "Surah Al-An'am", "B", "Surah Al-Baqarah (286 verses) is known as 'Fustat-ul-Quran' and contains Ayat-ul-Kursi (2:255)."),
                    m("Who was appointed by Caliph Hazrat Abu Bakr (RA) to head the committee for compiling the Holy Quran into a single volume (Mushaf)?", "Hazrat Abdullah ibn Masud (RA)", "Hazrat Zaid bin Thabit (RA)", "Hazrat Ubayy ibn Ka'b (RA)", "Hazrat Muadh ibn Jabal (RA)", "B", "Hazrat Zaid bin Thabit (RA), the chief scribe of revelation, led the compilation committee.")
                ]
            },
            {
                "id": "isl_2", "no": 2, "title": "Basic Information about Hadith & Sunnah",
                "summary": "Terminology of Hadith sciences (Sanad, Matn, Sahih, Hasan, Da'if, Marfu, Mawquf, Maqtu, Mutawatir, Qudsi).",
                "facts": [
                    "Two Parts of a Hadith: Sanad / Isnad (chain of narrators) and Matn (actual text/wording of the report). Asma-ur-Rijal: biographical evaluation of narrators.",
                    "By End of Chain: Hadith Qudsi (meaning from Allah, wording of Prophet PBUH); Hadith Marfu (attributed to Prophet PBUH); Hadith Mawquf (stops at a Companion/Sahabi); Hadith Maqtu (stops at a Tabi'i/Successor).",
                    "By Authenticity: Sahih (sound/authentic), Hasan (good), Da'if (weak), Mawdu (fabricated); First compiled legal Hadith book: Al-Muwatta by Imam Malik (RA). Most Hadiths narrated by: Hazrat Abu Hurairah (RA) (5,374 Hadiths) and among women: Hazrat Aisha (RA) (2,210 Hadiths)."
                ],
                "mcqs": [
                    m("In the science of Hadith, what is the technical term for a Hadith whose chain of narration (Isnad) stops at a Companion (Sahabi)?", "Hadith Marfu", "Hadith Mawquf", "Hadith Maqtu", "Hadith Qudsi", "B", "Hadith Mawquf ('stopped') terminates at a Sahabi; 'Marfu' reaches the Holy Prophet (PBUH); 'Maqtu' stops at a Tabi'i."),
                    m("Which Companion (Sahabi) narrated the highest number of Hadiths (5,374 Hadiths)?", "Hazrat Anas bin Malik (RA)", "Hazrat Abu Hurairah (RA)", "Hazrat Abdullah ibn Umar (RA)", "Hazrat Abdullah ibn Abbas (RA)", "B", "Hazrat Abu Hurairah (RA) narrated 5,374 Hadiths, the highest among all Companions."),
                    m("What are the two fundamental structural components of any Hadith report?", "Fiqh and Tafsir", "Sanad (Chain of Narrators) and Matn (Text)", "Qiyas and Ijma", "Sahih and Hasan", "B", "Every Hadith consists of the Sanad/Isnad (chain of transmitters) and the Matn (the actual statement)."),
                    m("Which biographical discipline in Hadith sciences evaluates the reliability, memory, and character of narrators?", "Ilm-ul-Kalam", "Asma-ur-Rijal", "Ilm-ul-Faraid", "Ilm-ul-Balagha", "B", "'Asma-ur-Rijal' (and Jarh wa Ta'dil) examines the biographies and trustworthiness of Hadith narrators.")
                ]
            },
            {
                "id": "isl_3", "no": 3, "title": "Basic Information about Sharia Law (Inheritance, Qisas & Diyat, Tazir, Zakat System)",
                "summary": "Covers the 4 sub-branches explicitly listed in the FIA syllabus: Inheritance (Faraid), Qisas & Diyat, Tazir, and Zakat.",
                "facts": [
                    "1. Inheritance (Ilm-ul-Faraid — Surah An-Nisa 4:11–12 & 4:176): Husband's share is 1/2 (if deceased wife has no child) or 1/4 (if she leaves children); Wife's share is 1/4 (if husband has no child) or 1/8 (if he leaves children); Male receives double the share of a female of the same class (2:1). Bequest (Wasiyyah) cannot exceed 1/3 (one-third) of the net estate and cannot be made in favor of a legal heir without other heirs' consent.",
                    "2. Qisas & Diyat (Islamic Criminal Law & PPC Sections 299–338): Qisas means 'equal retaliation in kind' (life for life, eye for eye — Surah Al-Baqarah 2:178–179) which may be waived/compounded (Afw/Badl-e-Sulh) by the victim's legal heirs (Wali); Diyat is statutory blood-money compensation payable for homicide/hurt, fixed in Sharia at 100 camels or 1,000 dinars of gold or 10,000 dirhams of silver (under PPC Section 323, minimum value equivalent to 30,630 grams of silver).",
                    "3. Tazir vs. Hadd: Hudood (plural of Hadd) are punishments fixed strictly by the Quran or Sunnah (e.g., Sariqah/Theft, Zina, Qazf, Hirabah, Shurb al-Khamr); Tazir refers to discretionary punishments (fine, imprisonment, reprimand) determined by the judge (Qadi) or state statute for offences where no fixed Hadd applies or where strict evidentiary criteria of Hadd are not met.",
                    "4. Zakat System: Made obligatory in 2 AH; standard rate 2.5% (1/40th) on savings held for one lunar year (Hawl) above Nisab: Gold = 7.5 Tolas (87.48 grams / 20 Mithqal); Silver = 52.5 Tolas (612.36 grams / 200 Dirhams); Camels Nisab = 5 camels; Goats/Sheep Nisab = 40; Cows/Buffaloes Nisab = 30; Mines/Buried Treasure (Rikaz) = 20% (Khums). 8 heads of Zakat recipients (Masarif-e-Zakat) are specified in Surah At-Taubah (9:60)."
                ],
                "mcqs": [
                    m("In Islamic inheritance law (Ilm-ul-Faraid, Surah An-Nisa 4:12), what is the fixed share of a husband when his deceased wife leaves behind children, and what is a wife's share when her deceased husband leaves behind children?", "Husband 1/2; Wife 1/4", "Husband 1/4 (one-fourth); Wife 1/8 (one-eighth)", "Husband 1/3; Wife 1/6", "Husband 1/8; Wife 1/4", "B", "When the deceased spouse leaves children, the surviving husband receives 1/4 and the surviving wife receives 1/8."),
                    m("Under Islamic criminal law (and PPC Section 323), what is the minimum statutory value of Diyat (blood money) expressed in silver, and what differentiates 'Tazir' from 'Hadd'?", "10,000 grams of silver; Tazir is fixed by Quran", "30,630 grams of silver (100 camels); Tazir is discretionary punishment determined by the court/state whereas Hadd is fixed by Quran/Sunnah", "612.36 grams of silver; Tazir is blood money", "50,000 grams of silver; Tazir applies only to civil debt", "B", "Diyat equals at least 30,630 grams of silver (or 100 camels), and Tazir is discretionary judicial/statutory punishment as distinct from fixed Hadd penalties."),
                    m("What is the exact Nisab of Gold and Silver for Zakat, and in which Surah/Verse are the 8 eligible categories of Zakat recipients (Masarif-e-Zakat) enumerated?", "5 Tolas Gold & 40 Tolas Silver; Surah Al-Baqarah 2:183", "7.5 Tolas (87.48g) Gold & 52.5 Tolas (612.36g) Silver; Surah At-Taubah (9:60)", "10 Tolas Gold & 50 Tolas Silver; Surah An-Nisa 4:11", "7.5 Tolas Gold & 60 Tolas Silver; Surah Al-Maidah 5:38", "B", "Nisab is 7.5 Tolas (87.48g) gold or 52.5 Tolas (612.36g) silver, and the 8 Masarif-e-Zakat are stated in Surah At-Taubah (9:60)."),
                    m("In Islamic law, what is the maximum fraction of one's estate that a Muslim can bequeath through a will (Wasiyyah) to a non-heir?", "One-half (1/2)", "One-third (1/3)", "One-fourth (1/4)", "The entire estate", "B", "By the Hadith of Hazrat Sa'd ibn Abi Waqqas (RA), a bequest (Wasiyyah) is limited to a maximum of one-third (1/3) of the net estate.")
                ]
            },
            {
                "id": "isl_4", "no": 4, "title": "Famous Personalities (Warriors, Sahaba, Scientists, Kings, Scholars)",
                "summary": "Key titles, conquests, and scientific/jurisprudential treatises of renowned Muslim figures.",
                "facts": [
                    "Warriors & Sahaba: Hazrat Khalid ibn al-Walid (RA) ('Saifullah' at Mu'tah; victor of Yarmouk); Hazrat Abu Ubaidah ibn al-Jarrah (RA) ('Amin-ul-Ummah'); Hazrat Saad ibn Abi Waqqas (RA) (Conqueror of Persia at Qadisiyyah 636 CE); Hazrat Amr ibn al-As (RA) (Conqueror of Egypt); Salahuddin Ayyubi (recaptured Jerusalem at Battle of Hattin 1187 CE); Tariq ibn Ziyad (Conqueror of Spain 711 CE); Muhammad bin Qasim (Conqueror of Sindh 712 CE).",
                    "Four Imams of Fiqh: Imam Abu Hanifa (699–767 CE, Kufa), Imam Malik ibn Anas (711–795 CE, Madinah, Al-Muwatta), Imam Muhammad ibn Idris al-Shafi'i (767–820 CE, Al-Risalah), Imam Ahmad ibn Hanbal (780–855 CE, Al-Musnad).",
                    "Scientists & Polymaths: Jabir ibn Hayyan (Father of Chemistry); Al-Khwarizmi (Father of Algebra, Hisab al-Jabr wal-Muqabala); Ibn Sina / Avicenna (Al-Qanun fi al-Tibb); Al-Zahrawi (Father of Surgery, Kitab al-Tasrif); Ibn al-Haytham (Father of Optics, Kitab al-Manazir); Al-Biruni (Kitab al-Hind); Ibn Khaldun (Founder of Sociology/Historiography, Al-Muqaddimah)."
                ],
                "mcqs": [
                    m("Which Companion (Sahabi) was titled 'Amin-ul-Ummah' (Trustworthy of the Ummah) by the Holy Prophet (PBUH)?", "Hazrat Khalid ibn al-Walid (RA)", "Hazrat Abu Ubaidah ibn al-Jarrah (RA)", "Hazrat Salman al-Farsi (RA)", "Hazrat Bilal (RA)", "B", "Hazrat Abu Ubaidah ibn al-Jarrah (RA) was given the title 'Amin-ul-Ummah' by the Holy Prophet (PBUH)."),
                    m("Who was the renowned Andalusian surgeon (d. 1013 CE) who authored 'Kitab al-Tasrif' and invented over 200 surgical instruments?", "Ibn Sina", "Al-Zahrawi (Albucasis)", "Ibn al-Nafis", "Al-Razi", "B", "Abu al-Qasim al-Zahrawi of Cordoba wrote the 30-volume 'Kitab al-Tasrif' and pioneered modern surgical instruments."),
                    m("In which decisive battle of 1187 CE did Sultan Salahuddin Ayyubi defeat the Crusaders and liberate Jerusalem?", "Battle of Manzikert", "Battle of Hattin", "Battle of Ain Jalut", "Battle of Yarmouk", "B", "Salahuddin Ayyubi defeated the Crusader kingdom at the Battle of Hattin on July 4, 1187."),
                    m("Which Muslim polymath authored 'Kitab al-Manazir' (Book of Optics) and is regarded as the Father of Modern Optics?", "Al-Khwarizmi", "Ibn al-Haytham (Alhazen)", "Jabir ibn Hayyan", "Al-Kindi", "B", "Ibn al-Haytham (965–1040 CE) authored 'Kitab al-Manazir', revolutionizing experimental optics.")
                ]
            },
            {
                "id": "isl_5", "no": 5, "title": "Life of Holy Prophet (P.B.U.H)",
                "summary": "Chronology of Seerat-un-Nabi (PBUH) from 571 CE (Year of the Elephant) to 11 AH (632 CE).",
                "facts": [
                    "Early Life: Born 12 Rabi-ul-Awwal (Year of the Elephant, 571 CE) in Makkah; Foster mothers: Hazrat Thuwaybah & Hazrat Halima Sa'dia (RA); Mother Hazrat Amina passed away at Abwa (age 6); Grandfather Abdul Muttalib passed away (age 8); raised by uncle Abu Talib; participated in Hilf al-Fudul (League of the Virtuous) & fixed Hajr-e-Aswad (age 35); married Hazrat Khadija (RA) at age 25.",
                    "Prophethood & Makkan Era (610–622 CE): First revelation at age 40 in Cave Hira; 3 years secret preaching; Boycott of Banu Hashim in Shi'b Abi Talib (7th–10th year of Prophethood); Am-ul-Huzn (Year of Grief, 10th year: death of Hazrat Khadija RA & Abu Talib); Journey to Ta'if (10th year); Mi'raj (Night Journey, 27 Rajab); Pledges of Aqabah (1st in 12th year with 12 people; 2nd in 13th year with 75 people).",
                    "Madani Era (1 AH / 622 CE – 11 AH / 632 CE): Hijrah with Hazrat Abu Bakr (RA) (stayed 3 days in Cave Thawr; arrived at Quba on 8 Rabi-ul-Awwal, built Masjid-e-Quba); Mawakhat-e-Madinah (Brotherhood) & Charter of Madinah (Mithaq-e-Madinah, 1 AH, 47 clauses); Change of Qiblah (2 AH); Treaty of Hudaybiyyah (6 AH); Conquest of Makkah (Ramadan 8 AH); Farewell Sermon (Khutbah Hajjat-ul-Wida, 9 Dhul-Hijjah 10 AH); Demise: 12 Rabi-ul-Awwal 11 AH (June 632 CE) at age 63."
                ],
                "mcqs": [
                    m("In which cave did the Holy Prophet (PBUH) and Hazrat Abu Bakr (RA) take refuge for three nights during the Hijrah (migration) from Makkah to Madinah?", "Cave Hira", "Cave Thawr (Saur)", "Cave Kahf", "Mount Uhud", "B", "During the Hijrah in 622 CE, they stayed for three days inside Cave Thawr (Jabal Thawr) south of Makkah."),
                    m("Which was the first mosque built by the Holy Prophet (PBUH) upon reaching the outskirts of Madinah during the Hijrah?", "Masjid-e-Nabawi", "Masjid-e-Quba", "Masjid-e-Qiblatain", "Masjid-e-Haram", "B", "Masjid-e-Quba, laid on the arrival at Quba before entering Madinah, is the first mosque in Islamic history."),
                    m("Why is the 10th year of Prophethood known as 'Aam-ul-Huzn' (The Year of Grief)?", "Because of the Battle of Uhud", "Because both Hazrat Khadija (RA) and uncle Abu Talib passed away in that year", "Because of the migration to Abyssinia", "Because of the siege of Khandaq", "B", "The 10th year of Prophethood is called Aam-ul-Huzn due to the passing of Umm-ul-Momineen Hazrat Khadija (RA) and Abu Talib."),
                    m("In which Hijri year was the Treaty of Hudaybiyyah signed, which the Holy Quran termed 'Fath-e-Mubeen' (A Clear Victory) in Surah Al-Fath?", "4 AH", "5 AH", "6 AH", "8 AH", "C", "The 10-year truce of Hudaybiyyah was signed in Dhul-Qa'dah 6 AH (628 CE).")
                ]
            },
            {
                "id": "isl_6", "no": 6, "title": "Khilafat-e-Rashida (Rightly Guided Caliphate, 11–40 AH / 632–661 CE)",
                "summary": "Tenures, reforms, and major campaigns of the four Rightly Guided Caliphs (total 30 years).",
                "facts": [
                    "1. Hazrat Abu Bakr Siddiq (RA) (11–13 AH / 632–634 CE, ~2 yrs 3 mos): Suppressed Riddah (Apostasy) wars & false prophets (Musaylimah defeated at Battle of Yamama 11 AH); dispatched Usama bin Zaid's army; compiled the Holy Quran into a single Mushaf.",
                    "2. Hazrat Umar Farooq (RA) (13–23 AH / 634–644 CE, ~10 yrs 6 mos): Established Hijri Calendar (starting from 622 CE), Diwan (payroll/treasury register), regular police (Shurta), prisons, postal system, judicial separation (Qadis), canals, and conquered Levant (Yarmouk 636), Jerusalem (637), Persia (Qadisiyyah 636, Nahawand 642), and Egypt.",
                    "3. Hazrat Usman Ghani (RA) (23–35 AH / 644–656 CE, 12 years — longest tenure): Established the first Muslim Navy (under Muawiyah RA & Abdullah bin Sa'd RA, Battle of the Masts 655 CE), expanded Masjid-e-Nabawi, and standardized the canonical Quranic Mushaf.",
                    "4. Hazrat Ali al-Murtaza (RA) (35–40 AH / 656–661 CE, ~4 yrs 9 mos): Shifted capital from Madinah to Kufa (Iraq); reorganized police and market inspection."
                ],
                "mcqs": [
                    m("Which Rightly Guided Caliph introduced the Islamic Hijri Calendar, the Diwan (state register), and an organized police and judicial department?", "Hazrat Abu Bakr (RA)", "Hazrat Umar ibn Al-Khattab (RA)", "Hazrat Usman (RA)", "Hazrat Ali (RA)", "B", "Hazrat Umar Farooq (RA) instituted the Hijri calendar (in 16/17 AH), the Diwan, prisons, police, and independent Qadis."),
                    m("During the caliphate of which Rightly Guided Caliph was the first Islamic naval fleet established?", "Hazrat Abu Bakr (RA)", "Hazrat Umar (RA)", "Hazrat Usman ibn Affan (RA)", "Hazrat Ali (RA)", "C", "The first Muslim naval fleet was built during the Caliphate of Hazrat Usman (RA), winning the Battle of the Masts (655 CE)."),
                    m("Which Rightly Guided Caliph shifted the capital of the Islamic Caliphate from Madinah to Kufa?", "Hazrat Umar (RA)", "Hazrat Usman (RA)", "Hazrat Ali ibn Abi Talib (RA)", "Hazrat Muawiyah (RA)", "C", "Hazrat Ali (RA) moved the administrative capital from Madinah to Kufa in 36 AH (656 CE)."),
                    m("Who had the longest tenure among the four Rightly Guided Caliphs (12 years, from 23 AH to 35 AH)?", "Hazrat Abu Bakr (RA)", "Hazrat Umar (RA)", "Hazrat Usman Ghani (RA)", "Hazrat Ali (RA)", "C", "Hazrat Usman (RA) served as Caliph for 12 years (23–35 AH / 644–656 CE), the longest among the Khulafa-e-Rashideen.")
                ]
            },
            {
                "id": "isl_7", "no": 7, "title": "Early Battles of Islam Including Ghazwat",
                "summary": "Dates, troop strengths, and outcomes of major Ghazwat (27 total) and Saraya.",
                "facts": [
                    "Total Ghazwat (campaigns personally led by Prophet PBUH): 27 (fighting occurred in 9); First Ghazwah: Abwa (Waddan, 2 AH); Last Ghazwah: Tabuk (9 AH).",
                    "Battle of Badr (17 Ramadan 2 AH — 'Yawm al-Furqan'): 313 Muslims vs 1,000 Quraysh; 14 Muslims martyred, 70 Quraysh killed (including Abu Jahl) and 70 captured.",
                    "Battle of Uhud (Shawwal 3 AH): 700 Muslims vs 3,000 Quraysh; 70 Muslims martyred (including Hazrat Hamza RA, 'Sayyid-ush-Shuhada'). Battle of Khandaq / Ahzab (5 AH): Trench dug on Northern Flank of Madinah on advice of Hazrat Salman al-Farsi (RA).",
                    "Ghazwah Banu Mustaliq (5/6 AH, Incident of Ifk); Conquest of Khaybar (7 AH, Qamus Fort conquered by Hazrat Ali RA); Battle of Mu'tah (8 AH, 3,000 Muslims vs Byzantines, Khalid bin Walid RA earned title 'Saifullah'); Battle of Hunayn (Shawwal 8 AH, mentioned by name in Surah At-Taubah 9:25); Expedition of Tabuk (Rajab 9 AH, 'Jaish-ul-Usrah')."
                ],
                "mcqs": [
                    m("How many total Ghazwat did the Holy Prophet (PBUH) personally lead, and which were the first and last Ghazwat?", "19 Ghazwat; Badr and Hunayn", "27 Ghazwat; First: Ghazwah Abwa (Waddan) and Last: Ghazwah Tabuk (9 AH)", "12 Ghazwat; Uhud and Khaybar", "31 Ghazwat; Badr and Tabuk", "B", "Historians record 27 Ghazwat in total, beginning with Abwa (Waddan, 2 AH) and concluding with Tabuk (9 AH)."),
                    m("During Ghazwah Ahzab (Battle of the Trench, 5 AH), on which flank of Madinah was the defensive trench dug on the advice of Hazrat Salman al-Farsi (RA)?", "Southern Flank", "Eastern Flank", "Northern Flank", "Western Flank", "C", "The trench was excavated across the exposed Northern Flank of Madinah."),
                    m("Which two battles are explicitly mentioned by their names ('Badr' and 'Hunayn') in the Holy Quran?", "Badr and Uhud", "Badr (Surah Al-Imran 3:123) and Hunayn (Surah At-Taubah 9:25)", "Khandaq and Khaybar", "Uhud and Tabuk", "B", "Badr (3:123) and Hunayn (9:25) are mentioned explicitly by name in the Quran (while Khandaq is referred to as Al-Ahzab)."),
                    m("During which Ghazwah did the incident of 'Ifk' (false slander against Hazrat Aisha RA, refuted in Surah An-Nur) take place?", "Ghazwah Khaybar", "Ghazwah Banu Mustaliq (Al-Muraysi)", "Ghazwah Zat-ur-Riqa", "Ghazwah Badr", "B", "The incident of Ifk occurred on the return from Ghazwah Banu Mustaliq.")
                ]
            },
            {
                "id": "isl_8", "no": 8, "title": "Famous Islamic Books",
                "summary": "Foundational classical works in Tafsir, Hadith, Fiqh, Philosophy, History, and Sufism.",
                "facts": [
                    "Jurisprudence & Hadith: Al-Muwatta (Imam Malik), Kitab al-Kharaj (Imam Abu Yusuf, taxation/public finance), Al-Risalah & Kitab al-Umm (Imam al-Shafi'i), Al-Musnad (Imam Ahmad ibn Hanbal), Al-Hidayah (Burhan al-Din al-Marghinani).",
                    "Theology, Philosophy & Sufism: Ihya Ulum al-Din & Tahafut al-Falasifah (Imam Al-Ghazali), Tahafut al-Tahafut (Ibn Rushd / Averroes), Kashf al-Mahjub (Data Ganj Bakhsh Ali Hujwiri — oldest Persian treatise on Sufism), Futuh al-Ghaib (Sheikh Abdul Qadir Jilani), Hujjatullah al-Baligha & Al-Fawz al-Kabir (Shah Waliullah Dehlawi).",
                    "History & Biography: Sirat Rasul Allah (Ibn Ishaq / Ibn Hisham), Tarikh al-Rusul wal-Muluk (Al-Tabari), Al-Kamil fi al-Tarikh (Ibn al-Athir), Al-Muqaddimah (Ibn Khaldun), Al-Faruq & Sirat-un-Nabi (Allama Shibli Nomani & Syed Sulaiman Nadvi)."
                ],
                "mcqs": [
                    m("Who authored 'Hujjatullah al-Baligha' and translated the Holy Quran into Persian under the title 'Fath-ur-Rahman'?", "Imam Al-Ghazali", "Shah Waliullah Muhaddith Dehlawi", "Mujaddid Alf Sani", "Allama Shibli Nomani", "B", "Shah Waliullah Dehlawi (1703–1762) authored 'Hujjatullah al-Baligha' and 'Al-Fawz al-Kabir' and translated the Quran into Persian."),
                    m("Which classic treatise is the oldest surviving Persian work on Sufism, authored by Hazrat Data Ganj Bakhsh Ali Hujwiri (RA) in Lahore?", "Ihya Ulum al-Din", "Kashf al-Mahjub", "Awarif al-Ma'arif", "Maktubat", "B", "Hazrat Data Ganj Bakhsh Ali Hujwiri authored 'Kashf al-Mahjub' (Unveiling of the Veiled) in the 11th century."),
                    m("Who wrote 'Ihya Ulum al-Din' (Revival of the Religious Sciences) and 'Tahafut al-Falasifah' (Incoherence of the Philosophers)?", "Ibn Rushd", "Imam Abu Hamid Al-Ghazali", "Fakhr al-Din al-Razi", "Ibn Taymiyyah", "B", "Hujjat-ul-Islam Imam Al-Ghazali (1058–1111 CE) authored both 'Ihya Ulum al-Din' and 'Tahafut al-Falasifah'."),
                    m("Who authored 'Kitab al-Kharaj', the classic Islamic treatise on public finance, land revenue, and taxation commissioned by Caliph Harun al-Rashid?", "Imam Muhammad al-Shaybani", "Qadi Abu Yusuf", "Ibn Khaldun", "Al-Mawardi", "B", "Chief Justice (Qadi al-Qudat) Imam Abu Yusuf, senior disciple of Imam Abu Hanifa, authored 'Kitab al-Kharaj'.")
                ]
            },
            {
                "id": "isl_9", "no": 9, "title": "Islamic Countries & Cities",
                "summary": "Demographics, geography, historical titles, and capitals of Muslim-majority nations and holy cities.",
                "facts": [
                    "Largest Muslim Countries: By Population: 1st Indonesia (~242M), 2nd Pakistan (~241M); By Area: 1st Kazakhstan (2,724,900 sq. km — also largest landlocked country in the world), 2nd Algeria (largest in Africa/Arab world: 2,381,741 sq. km), 3rd Saudi Arabia.",
                    "Sacred Cities & Titles: Makkah al-Mukarramah ('Umm al-Qura' — Mother of Cities, Bakkah, Al-Balad al-Amin); Madinah al-Munawwarah (formerly Yathrib, 'Taybah / Taba'); Jerusalem / Al-Quds (Bait-ul-Maqdis — 1st Qiblah & 3rd holiest mosque Masjid al-Aqsa); Cairo ('Al-Qahirah', City of a Thousand Minarets); Baghdad ('Madinat-us-Salam' — City of Peace).",
                    "Geographic Facts: Only Muslim country spanning two continents (Asia & Europe): Türkiye; Only nuclear-armed Muslim nation: Pakistan; Smallest OIC/Arab state by area: Maldives (in Asia/OIC) and Bahrain (in Arab League)."
                ],
                "mcqs": [
                    m("Which is the largest Muslim-majority country in the world by land area, and which is the largest by population?", "Saudi Arabia (area) and Pakistan (population)", "Kazakhstan (largest by area) and Indonesia (largest by population)", "Algeria (area) and Bangladesh (population)", "Sudan (area) and Egypt (population)", "B", "Kazakhstan (2.72M sq. km) is the largest Muslim country by area (followed by Algeria), while Indonesia has the largest Muslim population."),
                    m("Which city is called 'Umm al-Qura' (Mother of Cities) in the Holy Quran, and what was the pre-Islamic name of Madinah?", "Jerusalem and Ta'if", "Makkah ('Umm al-Qura') and Yathrib (Madinah)", "Damascus and Kufa", "Baghdad and Basra", "B", "Makkah is titled 'Umm al-Qura' in the Quran (6:92, 42:7), and Madinah was previously known as Yathrib."),
                    m("Which historic Abbasid capital city on the Tigris River was officially named 'Madinat-us-Salam' (The City of Peace) at its founding in 762 CE?", "Damascus", "Baghdad", "Cairo", "Samarra", "B", "Caliph Abu Jafar al-Mansur founded Baghdad in 762 CE under the official name 'Madinat-us-Salam'."),
                    m("Which is the largest Muslim and Arab country on the African continent by land area?", "Egypt", "Algeria", "Sudan", "Morocco", "B", "Algeria (2.38 million sq. km) is the largest country in Africa and the Arab world by area.")
                ]
            },
            {
                "id": "isl_10", "no": 10, "title": "OIC — Organization of Islamic Cooperation (IOC)",
                "summary": "Founding, membership, organs, headquarters, summits, and official languages of the OIC.",
                "facts": [
                    "Founding: Established on September 25, 1969 at the 1st Islamic Summit in Rabat, Morocco (convened in response to the August 21, 1969 arson attack on Masjid al-Aqsa in Jerusalem).",
                    "Name Change: Originally named 'Organization of the Islamic Conference'; renamed 'Organization of Islamic Cooperation' (OIC) on June 28, 2011 at the 38th Council of Foreign Ministers (CFM) in Astana, Kazakhstan.",
                    "Headquarters & Membership: Permanent General Secretariat: Jeddah, Saudi Arabia; Total Members: 57 member states across 4 continents (2nd largest intergovernmental organization after the UN); 3 Official Languages: Arabic, English, and French.",
                    "Pakistan & OIC: Hosted the historic 2nd Islamic Summit Conference in Lahore (Feb 22–24, 1974 under PM Zulfikar Ali Bhutto); 1st Secretary-General: Tunku Abdul Rahman (Malaysia); Current Secretary-General: Hissein Brahim Taha (Chad); Financial arm: Islamic Development Bank (IsDB, founded 1973/1975, HQ: Jeddah)."
                ],
                "mcqs": [
                    m("When and where was the Organization of Islamic Cooperation (OIC) founded, and where is its permanent General Secretariat located?", "1974 in Lahore; HQ in Riyadh", "September 25, 1969 in Rabat, Morocco; General Secretariat in Jeddah, Saudi Arabia", "1971 in Cairo; HQ in Cairo", "1967 in Makkah; HQ in Makkah", "B", "The OIC was founded at the Rabat Summit on September 25, 1969, with its permanent Secretariat in Jeddah."),
                    m("How many member states and official languages does the Organization of Islamic Cooperation (OIC) have?", "55 members and 2 languages", "57 member states and 3 official languages (Arabic, English, French)", "58 members and 4 languages", "54 members and 3 languages", "B", "The OIC comprises 57 member states and uses Arabic, English, and French as its three official languages."),
                    m("In which city and year did Pakistan host the Second Islamic Summit Conference of the OIC?", "Islamabad, 1980", "Lahore, February 1974", "Karachi, 1972", "Islamabad, 1997", "B", "Pakistan hosted the historic 2nd OIC Islamic Summit in Lahore from February 22 to 24, 1974."),
                    m("At which meeting in June 2011 was the OIC renamed from 'Organization of the Islamic Conference' to 'Organization of Islamic Cooperation'?", "Makkah Summit", "38th Council of Foreign Ministers in Astana, Kazakhstan", "Istanbul Summit", "Cairo Summit", "B", "The OIC adopted its current name and emblem at the 38th CFM in Astana on June 28, 2011.")
                ]
            },
            {
                "id": "isl_11", "no": 11, "title": "Questions about Hajj",
                "summary": "Obligation year, 3 types of Hajj, 3 Faraiz (Rukn), Wajibat, Miqat, Arafat, Muzdalifah, and Rami.",
                "facts": [
                    "Obligation: Made obligatory in 9 AH (Holy Prophet PBUH performed his only Hajj — Hajjat-ul-Wida — in 10 AH); performed from 8th to 12th/13th Dhul-Hijjah.",
                    "Three Faraiz (Mandatory Pillars) of Hajj: 1. Ihram (with Niyyah from Miqat), 2. Wuquf-e-Arafat (standing at Arafat on 9th Dhul-Hijjah — the supreme Rukn: 'Al-Hajju Arafah'), 3. Tawaf-e-Ziyarah (Tawaf-e-Ifadah, performed on 10th–12th Dhul-Hijjah).",
                    "Three Types of Hajj: 1. Hajj-e-Ifrad (Hajj alone without Umrah, no obligatory animal sacrifice), 2. Hajj-e-Qiran (Umrah and Hajj combined in a single consecutive Ihram), 3. Hajj-e-Tamattu (Umrah in Hajj months, exit Ihram, then re-enter Ihram on 8th Dhul-Hijjah for Hajj).",
                    "Key Rites: Sa'i (7 walks between Safa & Marwah); Night at Muzdalifah (between Arafat & Mina on night of 9th/10th Dhul-Hijjah, combining Maghrib & Isha and collecting 49 or 70 pebbles); Rami al-Jamarat (stoning 3 pillars in Mina); Istilam (kissing or gesturing toward Hajr-e-Aswad); Tawaf-e-Wida (Farewell Tawaf)."
                ],
                "mcqs": [
                    m("Which rite of Hajj performed on the 9th of Dhul-Hijjah is declared by the Holy Prophet (PBUH) as the supreme pillar without which Hajj is invalid?", "Rami at Mina", "Wuquf-e-Arafat (Stay in the Plain of Arafat)", "Tawaf-e-Qudum", "Halq or Qasr", "B", "The Holy Prophet (PBUH) declared 'Al-Hajju Arafah' (Hajj is Wuquf-e-Arafat on the 9th of Dhul-Hijjah)."),
                    m("In which Hijri year did Hajj become obligatory, and where do pilgrims spend the night between the 9th and 10th of Dhul-Hijjah after leaving Arafat?", "6 AH; Mina", "9 AH; Muzdalifah (combining Maghrib and Isha prayers)", "8 AH; Safa", "10 AH; Tan'im", "B", "Hajj was made obligatory in 9 AH; on the night following 9th Dhul-Hijjah, pilgrims stay at Muzdalifah between Arafat and Mina."),
                    m("What is the type of Hajj in which a pilgrim performs both Umrah and Hajj within a single continuous state of Ihram?", "Hajj-e-Ifrad", "Hajj-e-Qiran", "Hajj-e-Tamattu", "Hajj-e-Badal", "B", "Hajj-e-Qiran combines Umrah and Hajj in one unbroken Ihram."),
                    m("What is the technical term for kissing or gesturing toward the Black Stone (Hajr-e-Aswad) at the start of each circuit of Tawaf?", "Raml", "Istilam", "Idtiba", "Talbiyah", "B", "'Istilam' is kissing, touching, or pointing toward Hajr-e-Aswad during Tawaf.")
                ]
            },
            {
                "id": "isl_12", "no": 12, "title": "Questions about Roza / Ramzan",
                "summary": "Obligation verse, hijri year, Rayyan gate, Laylat-ul-Qadr, I'tikaf, Fidyah, and Kaffarah of fasting.",
                "facts": [
                    "Obligation: Made obligatory in Sha'ban 2 AH via Surah Al-Baqarah (2:183): 'O you who believe! Fasting is prescribed for you as it was prescribed for those before you, so that you may attain Taqwa (piety).'",
                    "Literal Meaning: Sawm literally means 'to abstain' or 'to stop'; Gate of Paradise reserved exclusively for fasting believers: Bab ar-Rayyan.",
                    "Laylat-ul-Qadr (Night of Decree/Power — Surah Al-Qadr 97:3): 'Better than a thousand months' (83 years and 4 months), sought in the odd nights of the last Ashra (21, 23, 25, 27, 29 Ramadan); Sunnah I'tikaf is observed during the last 10 days of Ramadan.",
                    "Kaffarah & Sadqa-e-Fitr: Deliberately breaking a Ramadan fast without valid Sharia excuse requires Qada (1 day) + Kaffarah (freeing a slave, or fasting 60 consecutive days, or feeding 60 poor people); Sadqa-e-Fitr (Zakat-ul-Fitr) is Wajib on every Muslim possessing Nisab before Eid-ul-Fitr prayer."
                ],
                "mcqs": [
                    m("In which Hijri year and by which verse of the Holy Quran was fasting (Sawm) in Ramadan made obligatory?", "1 AH; Surah Al-Imran 3:97", "2 AH; Surah Al-Baqarah (2:183)", "3 AH; Surah Al-Maidah 5:6", "4 AH; Surah An-Nisa 4:103", "B", "Fasting in Ramadan was enjoined in 2 AH in Surah Al-Baqarah, verse 183."),
                    m("Which special gate of Paradise (Jannah) is reserved exclusively for those who observe fasting (Sawm)?", "Bab al-Jihad", "Bab ar-Rayyan", "Bab as-Salah", "Bab as-Sadaqah", "B", "Bab ar-Rayyan is the gate of Paradise through which only the fasting believers will enter."),
                    m("In Surah Al-Qadr (97:3), Laylat-ul-Qadr (The Night of Decree) is declared to be better than how many months (and equivalent years)?", "100 months (8 years 4 months)", "1,000 months (83 years and 4 months)", "500 months (41 years 8 months)", "10,000 months", "B", "1,000 lunar months equals 83 years and 4 months."),
                    m("What is the expiation (Kaffarah) for intentionally breaking an obligatory Ramadan fast without a valid Sharia excuse?", "Fasting 3 days", "Fasting 60 consecutive days (or feeding 60 needy persons) in addition to 1 Qada fast", "Fasting 10 days", "Paying Rs. 500 only", "B", "Kaffarah requires 60 consecutive days of fasting (or feeding 60 poor persons if physically unable) plus 1 day of Qada.")
                ]
            },
            {
                "id": "isl_13", "no": 13, "title": "Questions about Angels & Revealed Books",
                "summary": "The four Archangels (Mala'ikah), other named angels, and the four divine books (Kutub-e-Samawiyyah) and Suhuf.",
                "facts": [
                    "Four Archangels: 1. Hazrat Jibrail (AS) ('Ruh-ul-Qudus' / 'Ruh-ul-Amin' — brings divine revelation/Wahi to Prophets), 2. Hazrat Mikail (AS) (in charge of rain, winds, and sustenance/Rizq), 3. Hazrat Israfil (AS) (will blow the Trumpet/Sur on Day of Judgment), 4. Hazrat Izrail (AS) ('Malak-ul-Mawt' — Angel of Death).",
                    "Other Angels: Kiraman Katibin (two recording angels on right and left shoulders); Munkar and Nakir (questioning angels in the grave); Malik (guardian of Hell/Jahannam); Ridwan (guardian of Paradise/Jannah).",
                    "Four Major Revealed Books (Kutub): 1. Taurat (Torah) -> Hazrat Musa (AS) (Hebrew), 2. Zabur (Psalms) -> Hazrat Dawood (AS) (Syriac/Hebrew), 3. Injeel (Gospel) -> Hazrat Isa (AS) (Aramaic/Syriac), 4. Holy Quran -> Holy Prophet Muhammad (PBUH) (Arabic). Scrolls (Suhuf): revealed to Hazrat Ibrahim (AS), Hazrat Adam (AS), Hazrat Shees (AS), and Hazrat Idris (AS)."
                ],
                "mcqs": [
                    m("Which Archangel is referred to in the Holy Quran as 'Ruh-ul-Qudus' and 'Ruh-ul-Amin', and which Archangel is entrusted with blowing the Trumpet (Sur)?", "Hazrat Mikail (AS) and Hazrat Izrail (AS)", "Hazrat Jibrail (AS) (Ruh-ul-Amin) and Hazrat Israfil (AS) (Trumpet/Sur)", "Hazrat Israfil (AS) and Hazrat Malik (AS)", "Hazrat Ridwan (AS) and Hazrat Mikail (AS)", "B", "Hazrat Jibrail (AS) is titled Ruh-ul-Amin / Ruh-ul-Qudus, while Hazrat Israfil (AS) will blow the Trumpet (Sur)."),
                    m("Which angel is the Chief Guardian of Hell (Jahannam) mentioned in Surah Az-Zukhruf (43:77), and who is the Guardian of Paradise (Jannah)?", "Munkar and Nakir", "Malik (Guardian of Hell) and Ridwan (Guardian of Paradise)", "Harut and Marut", "Kiraman and Katibin", "B", "Malik is the keeper of Hell (43:77), and Ridwan is the custodian of Paradise."),
                    m("Match the Revealed Books correctly with the Prophets to whom they were revealed:", "Taurat: Isa (AS); Zabur: Musa (AS); Injeel: Dawood (AS)", "Taurat: Hazrat Musa (AS); Zabur: Hazrat Dawood (AS); Injeel: Hazrat Isa (AS); Holy Quran: Prophet Muhammad (PBUH)", "Taurat: Ibrahim (AS); Zabur: Sulaiman (AS); Injeel: Yahya (AS)", "Taurat: Dawood (AS); Zabur: Isa (AS); Injeel: Musa (AS)", "B", "Taurat was revealed to Musa (AS), Zabur to Dawood (AS), Injeel to Isa (AS), and the Holy Quran to Prophet Muhammad (PBUH)."),
                    m("What is the Quranic name for the two angels appointed to record every person's good and bad deeds (Surah Al-Infitar 82:11)?", "Munkar and Nakir", "Kiraman Katibin (Honorable Recorders)", "Ashab-ul-A'raf", "Mu'aqqibat", "B", "Surah Al-Infitar (82:10–11) names the recording angels 'Kiraman Katibin'.")
                ]
            },
            {
                "id": "isl_14", "no": 14, "title": "Questions about Sihah-e-Sitta (The Six Authentic Hadith Books)",
                "summary": "Compilers, origins, and rankings of the six canonical Sunni Hadith collections (Al-Kutub al-Sittah).",
                "facts": [
                    "1. Sahih al-Bukhari: Compiled by Imam Muhammad bin Ismail al-Bukhari (194–256 AH, born in Bukhara); most authentic book after the Holy Quran ('Asahh al-Kutub ba'd Kitab Allah'); ~7,275 Hadiths with repetitions (~2,602 unique).",
                    "2. Sahih Muslim: Compiled by Imam Muslim bin al-Hajjaj al-Qushayri (204–261 AH, born in Nishapur). Together, Bukhari and Muslim are called 'Sahihayn' (and a Hadith in both is 'Muttafaqun Alayh').",
                    "3. Sunan Abu Dawood: Imam Abu Dawood Sulaiman bin Ash'ath al-Sijistani (202–275 AH); 4. Jami al-Tirmidhi: Imam Abu Isa Muhammad al-Tirmidhi (209–279 AH); 5. Sunan al-Nasa'i: Imam Ahmad bin Shu'ayb al-Nasa'i (215–303 AH); 6. Sunan Ibn Majah: Imam Muhammad bin Yazid Ibn Majah (209–273 AH). (The last four are collectively called 'Sunan Arba'ah')."
                ],
                "mcqs": [
                    m("Which two canonical Hadith collections are jointly referred to as 'Al-Sahihayn', and what is a Hadith agreed upon by both called?", "Sunan Abu Dawood and Jami al-Tirmidhi; Hadith Hasan", "Sahih al-Bukhari and Sahih Muslim; 'Muttafaqun Alayh'", "Al-Muwatta and Al-Musnad; Hadith Qudsi", "Sunan al-Nasa'i and Sunan Ibn Majah; Hadith Aziz", "B", "Sahih al-Bukhari and Sahih Muslim are the 'Sahihayn', and a Hadith recorded by both is termed 'Muttafaqun Alayh'."),
                    m("What was the full name and birthplace of Imam Bukhari (194–256 AH), compiler of Sahih al-Bukhari?", "Muslim bin al-Hajjaj of Nishapur", "Abu Abdullah Muhammad bin Ismail al-Bukhari, born in Bukhara (modern Uzbekistan)", "Muhammad bin Isa of Termez", "Ahmad bin Shu'ayb of Nasa", "B", "Imam Bukhari's full name was Abu Abdullah Muhammad bin Ismail al-Bukhari, born in Bukhara in 194 AH."),
                    m("Which of the following books is NOT one of the Sihah-e-Sitta (Six Canonical Sunni Hadith Collections)?", "Jami al-Tirmidhi", "Sunan al-Nasa'i", "Al-Kafi (by Al-Kulayni)", "Sunan Abu Dawood", "C", "'Al-Kafi' is one of the Shia Kutub-e-Arba'ah, whereas Bukhari, Muslim, Abu Dawood, Tirmidhi, Nasa'i, and Ibn Majah form the Sunni Sihah-e-Sitta."),
                    m("Where was Imam Muslim bin al-Hajjaj (204–261 AH), compiler of Sahih Muslim, born?", "Baghdad", "Nishapur (Khorasan, Iran)", "Damascus", "Cairo", "B", "Imam Muslim was born in Nishapur in 204 AH (817/818 CE).")
                ]
            },
            {
                "id": "isl_15", "no": 15, "title": "Questions about Islamic Conquest of Spain (Al-Andalus)",
                "summary": "Tariq ibn Ziyad, Musa ibn Nusayr, Battle of Guadalete (711 CE), Emirate/Caliphate of Cordoba, and Fall of Granada (1492).",
                "facts": [
                    "Conquest (92 AH / 711 CE): During the reign of Umayyad Caliph Al-Walid I (Walid bin Abdul Malik) and North African Governor Musa ibn Nusayr, General Tariq ibn Ziyad crossed the Strait of Gibraltar ('Jabal al-Tariq' — Mount of Tariq) with ~7,000–12,000 troops and defeated Visigothic King Roderic at the Battle of Guadalete (July 711 CE).",
                    "Umayyad Emirate & Caliphate of Cordoba (756–1031 CE): Founded in 756 CE by Umayyad prince Abd al-Rahman I ('Al-Dakhil' — The Falcon of Quraysh) after escaping the 750 CE Abbasid revolution; elevated to the Caliphate of Cordoba in 929 CE by Abd al-Rahman III ('Al-Nasir'), who built the royal city of Madinat al-Zahra.",
                    "Battle of Tours / Poitiers (732 CE / 114 AH — 'Balat al-Shuhada'): Muslim advance into France under Abdul Rahman al-Ghafiqi was halted by Charles Martel; End of Muslim Rule in Spain: Fall of the Nasrid Emirate of Granada (Sultan Abu Abdullah / Boabdil) to Ferdinand and Isabella on January 2, 1492."
                ],
                "mcqs": [
                    m("In 711 CE (92 AH), which Muslim commander crossed the Strait of Gibraltar ('Jabal al-Tariq') and defeated Visigothic King Roderic at the Battle of Guadalete?", "Musa ibn Nusayr", "Tariq ibn Ziyad", "Uqba ibn Nafi", "Abd al-Rahman al-Ghafiqi", "B", "General Tariq ibn Ziyad led the 711 CE conquest of Visigothic Spain; 'Gibraltar' is derived from 'Jabal al-Tariq'."),
                    m("During the reign of which Umayyad Caliph in Damascus did the Islamic conquest of Spain (711 CE), Sindh (712 CE), and Transoxiana take place?", "Abdul Malik bin Marwan", "Al-Walid I (Al-Walid ibn Abd al-Malik)", "Umar bin Abdul Aziz", "Hisham bin Abdul Malik", "B", "All three major expansions (Tariq bin Ziyad in Spain, Muhammad bin Qasim in Sindh, and Qutayba bin Muslim in Central Asia) occurred under Caliph Al-Walid I (705–715 CE)."),
                    m("Which Umayyad prince escaped the Abbasid takeover of 750 CE and established the independent Umayyad Emirate of Cordoba in Spain in 756 CE?", "Abd al-Rahman III", "Abd al-Rahman I (Al-Dakhil)", "Al-Hakam II", "Tariq ibn Ziyad", "B", "Abd al-Rahman I ('Al-Dakhil') founded the Umayyad Emirate of Cordoba in 756 CE."),
                    m("Which was the last Muslim stronghold in Spain (Al-Andalus) that fell to King Ferdinand and Queen Isabella on January 2, 1492?", "Cordoba", "Seville", "Granada (Nasrid Kingdom, Alhambra Palace)", "Toledo", "C", "The Nasrid Emirate of Granada (famed for the Alhambra Palace) was the last Muslim kingdom in Spain, falling in January 1492.")
                ]
            },
            {
                "id": "isl_16", "no": 16, "title": "Events about Earlier Prophets (Qisas al-Anbiya)",
                "summary": "25 Prophets mentioned in the Quran, Ulul-Azm Prophets, titles (Laqab), miracles, and destroyed nations.",
                "facts": [
                    "Number of Prophets: 25 Prophets are mentioned by name in the Holy Quran (traditionally ~124,000 total); Surah Al-An'am mentions 18 Prophets in one place; Prophet mentioned most frequently by name in the Quran: Hazrat Musa (AS) (136 times).",
                    "Five Ulul-Azm (Arch-Resolute) Prophets (Surah Al-Ahzab 33:7 & Ash-Shura 42:13): 1. Hazrat Nuh (AS), 2. Hazrat Ibrahim (AS), 3. Hazrat Musa (AS), 4. Hazrat Isa (AS), 5. Holy Prophet Muhammad (PBUH).",
                    "Titles of Prophets: Hazrat Adam (AS): 'Abu al-Bashar' & 'Safiullah'; Hazrat Nuh (AS): 'Adam-e-Sani' & 'Shaikh-ul-Anbiya' (preached 950 years; Ark rested on Mount Judi); Hazrat Ibrahim (AS): 'Khalilullah' & 'Abu al-Anbiya'; Hazrat Ismail (AS): 'Zabihullah'; Hazrat Ishaq (AS) -> Hazrat Yaqub (AS) ('Israel') -> Hazrat Yusuf (AS) ('Ahsan-ul-Qasas' in Surah Yusuf); Hazrat Musa (AS): 'Kalimullah'; Hazrat Dawood (AS): 'Nabiullah / Khalifatullah' (softened iron); Hazrat Sulaiman (AS) (ruled winds, jinn, birds); Hazrat Ayyub (AS) (exemplar of Sabr/patience); Hazrat Yunus (AS) ('Zun-Nun / Sahib-ul-Hut' — swallowed by whale); Hazrat Isa (AS): 'Ruhullah & Kalimatullah'."
                ],
                "mcqs": [
                    m("How many Prophets are mentioned by name in the Holy Quran, and which Prophet's name is mentioned the most times (136 times)?", "20 Prophets; Hazrat Ibrahim (AS)", "25 Prophets; Hazrat Musa (AS) (mentioned 136 times)", "30 Prophets; Hazrat Isa (AS)", "28 Prophets; Hazrat Nuh (AS)", "B", "Exactly 25 Prophets are named in the Holy Quran, and Hazrat Musa (AS) is mentioned the most frequently (136 times)."),
                    m("Which Prophet is titled 'Adam-e-Sani' (The Second Adam) and 'Shaikh-ul-Anbiya', and on which mountain did his Ark come to rest (Surah Hud 11:44)?", "Hazrat Idris (AS); Mount Sinai", "Hazrat Nuh (AS); Mount Judi", "Hazrat Hud (AS); Mount Safa", "Hazrat Salih (AS); Mount Uhud", "B", "Hazrat Nuh (AS) is called Adam-e-Sani, and his Ark rested on Mount Judi (Surah Hud 11:44)."),
                    m("Match the prophetic titles correctly: Khalilullah, Kalimullah, Ruhullah, and Zabihullah:", "Khalilullah: Musa; Kalimullah: Ibrahim; Ruhullah: Ismail; Zabihullah: Isa", "Khalilullah: Hazrat Ibrahim (AS); Kalimullah: Hazrat Musa (AS); Ruhullah: Hazrat Isa (AS); Zabihullah: Hazrat Ismail (AS)", "Khalilullah: Adam; Kalimullah: Dawood; Ruhullah: Yahya; Zabihullah: Ishaq", "Khalilullah: Nuh; Kalimullah: Musa; Ruhullah: Idris; Zabihullah: Ismail", "B", "Ibrahim (AS) is Khalilullah, Musa (AS) is Kalimullah, Isa (AS) is Ruhullah, and Ismail (AS) is Zabihullah."),
                    m("Which Prophet is called 'Zun-Nun' and 'Sahib-ul-Hut' (Companion of the Fish/Whale) in the Holy Quran?", "Hazrat Ayyub (AS)", "Hazrat Yunus (AS)", "Hazrat Ilyas (AS)", "Hazrat Shoaib (AS)", "B", "Hazrat Yunus (AS) is referred to as 'Zun-Nun' (Surah Al-Anbiya 21:87) and 'Sahib-ul-Hut' (Surah Al-Qalam 68:48).")
                ]
            },
            {
                "id": "isl_17", "no": 17, "title": "Famous Islamic Landmarks",
                "summary": "Three Holiest Mosques, Dome of the Rock, Umayyad Mosque, Alhambra, Taj Mahal, and Badshahi/Faisal Mosques.",
                "facts": [
                    "Three Holiest Sanctuaries in Islam: 1. Masjid al-Haram (Makkah — houses the Holy Kaaba, Maqam-e-Ibrahim, Hijr Ismail/Hateem, and Zamzam Well; 1 prayer = 100,000 rewards), 2. Masjid-e-Nabawi (Madinah — built 1 AH, houses Rawdah/Riyad-ul-Jannah and Green Dome/Gumbad-e-Khizra), 3. Masjid al-Aqsa / Al-Haram al-Sharif (Jerusalem — 1st Qiblah of Islam & site of Isra/Mi'raj).",
                    "Dome of the Rock (Qubbat al-Sakhrah, Jerusalem): Completed in 691–692 CE by Umayyad Caliph Abdul Malik bin Marwan.",
                    "Masterpieces of Islamic Architecture: Great Mosque of Cordoba (Mezquita, Spain, begun 785 CE by Abd al-Rahman I); Alhambra Palace (Granada, Spain, built by Nasrid rulers); Umayyad Mosque (Damascus, completed 715 CE by Al-Walid I); Blue Mosque (Sultan Ahmed Mosque, Istanbul, 1616); Badshahi Mosque (Lahore, built 1673 by Mughal Emperor Aurangzeb); Shah Faisal Mosque (Islamabad, designed by Turkish architect Vedat Dalokay, funded by King Faisal)."
                ],
                "mcqs": [
                    m("Which Umayyad Caliph commissioned and completed the iconic Dome of the Rock (Qubbat al-Sakhrah) in Jerusalem in 691–692 CE?", "Muawiyah ibn Abi Sufyan", "Abd al-Malik ibn Marwan", "Umar ibn Abd al-Aziz", "Marwan II", "B", "Umayyad Caliph Abd al-Malik ibn Marwan built the Dome of the Rock in Jerusalem in 691–692 CE."),
                    m("Who was the Turkish architect who designed the Shah Faisal Mosque in Islamabad, and which Mughal Emperor built the Badshahi Mosque in Lahore (1673)?", "Mimar Sinan; Shah Jahan", "Vedat Dalokay (Faisal Mosque) and Emperor Aurangzeb Alamgir (Badshahi Mosque)", "Ustad Ahmad Lahori; Akbar", "Kamal-ud-Din Bihzad; Jahangir", "B", "Turkish architect Vedat Dalokay designed Faisal Mosque, and Mughal Emperor Aurangzeb built the Badshahi Mosque in 1673."),
                    m("Which historic palace-fortress complex in Granada, Spain, renowned for its Court of the Lions, was built by the Nasrid Dynasty?", "Topkapi Palace", "The Alhambra (Al-Hamra)", "Madinat al-Zahra", "Qasr Amra", "B", "The Alhambra ('The Red One') in Granada was built by the Nasrid Sultans in the 13th–14th centuries."),
                    m("What is the reward of offering one obligatory prayer in Masjid al-Haram (Makkah) according to authentic Hadith?", "1,000 prayers", "50,000 prayers", "100,000 prayers", "10,000 prayers", "C", "A prayer in Masjid al-Haram is equal to 100,000 prayers elsewhere (and 1,000 in Masjid-e-Nabawi).")
                ]
            },
            {
                "id": "isl_18", "no": 18, "title": "Famous Islamic Learning Centers",
                "summary": "Suffah, Al-Qarawiyyin, Al-Azhar, Bayt al-Hikmah, Nizamiyyah Baghdad, Cordoba, and Deoband/Aligarh/Nadwa.",
                "facts": [
                    "Ashab-us-Suffah (1 AH, Masjid-e-Nabawi, Madinah): Islam's first residential school/seminary established by the Holy Prophet (PBUH). University of Al-Qarawiyyin (Fez, Morocco): Founded in 859 CE by Fatima al-Fihri — recognized by UNESCO and Guinness World Records as the oldest continuously operating degree-granting university in the world.",
                    "Bayt al-Hikmah (House of Wisdom, Baghdad): Founded by Abbasid Caliph Harun al-Rashid and formalized as a grand academy/observatory by Caliph Al-Ma'mun (813–833 CE); destroyed during Hulagu Khan's Mongol sack of Baghdad in 1258 CE.",
                    "Al-Azhar University (Cairo, Egypt): Founded in 970–972 CE by the Fatimid Caliphate; Nizamiyyah Madrasa of Baghdad: Founded in 1065–1067 CE by Seljuk Vizier Nizam al-Mulk Tusi (where Imam Al-Ghazali served as chief professor).",
                    "South Asian Centers: Darul Uloom Deoband (founded May 30, 1866 by Maulana Muhammad Qasim Nanautavi & Rashid Ahmad Gangohi); MAO College Aligarh (founded 1875/1877 by Sir Syed Ahmad Khan, became Aligarh Muslim University in 1920); Nadwat-ul-Ulama Lucknow (1894, Maulana Muhammad Ali Monghyri & Shibli Nomani); Sindh Madressatul Islam Karachi (Sept 1, 1885 by Hassanally Effendi)."
                ],
                "mcqs": [
                    m("Which university in Fez, Morocco, founded in 859 CE by a Muslim woman named Fatima al-Fihri, is recognized by UNESCO as the world's oldest continuously operating university?", "Al-Azhar University", "University of Al-Qarawiyyin", "Nizamiyyah University", "Zaytuna University", "B", "Founded in 859 CE by Fatima al-Fihri in Fez, Morocco, Al-Qarawiyyin is the oldest continuously operating university in the world."),
                    m("Who founded the famous Nizamiyyah Madrasa/University in Baghdad in 1065–1067 CE, where Imam Al-Ghazali later taught as rector?", "Caliph Al-Mansur", "Seljuk Grand Vizier Nizam al-Mulk Tusi", "Salahuddin Ayyubi", "Sultan Mahmud Ghaznavi", "B", "Seljuk Vizier Nizam al-Mulk Tusi established the Nizamiyyah system of colleges across Baghdad, Nishapur, and Isfahan."),
                    m("Which dynasty founded Al-Azhar Mosque and University in Cairo in 970–972 CE?", "Umayyad Dynasty", "Fatimid Caliphate", "Ottoman Empire", "Mamluk Sultanate", "B", "The Fatimid Caliphate (under General Jawhar al-Siqilli and Caliph al-Mu'izz) founded Cairo and Al-Azhar in 969–972 CE."),
                    m("Who founded Sindh Madressatul Islam (Quaid-e-Azam's alma mater) in Karachi on September 1, 1885, and who founded Darul Uloom Deoband in 1866?", "Sir Syed Ahmad Khan and Shibli Nomani", "Hassanally Effendi (Sindh Madressatul Islam) and Maulana Qasim Nanautavi (Darul Uloom Deoband)", "Nawab Viqar-ul-Mulk and Maulana Maududi", "Syed Ameer Ali and Hakim Ajmal Khan", "B", "Khan Bahadur Hassanally Effendi founded Sindh Madressatul Islam in 1885, and Maulana Qasim Nanautavi co-founded Darul Uloom Deoband in 1866.")
                ]
            },
            {
                "id": "isl_19", "no": 19, "title": "Questions about Umayyads and Abbasid Empire",
                "summary": "Founders, capitals, durations, administrative reforms, and fall of the Umayyad (661–750 CE) and Abbasid (750–1258 CE) Caliphates.",
                "facts": [
                    "Umayyad Caliphate (41–132 AH / 661–750 CE, ~90 years, 14 Caliphs): Founded by Hazrat Muawiyah ibn Abi Sufyan (RA) in 661 CE; Capital: Damascus (Syria); First to introduce hereditary succession & postal system (Barid).",
                    "Key Umayyad Caliphs: Abd al-Malik ibn Marwan (685–705 CE: made Arabic the official state language, minted first purely Islamic gold Dinar & silver Dirham coins, built Dome of the Rock); Al-Walid I (705–715 CE: greatest territorial expansion — Spain, Sindh, Central Asia); Umar ibn Abd al-Aziz (717–720 CE: revered as the 'Fifth Rightly Guided Caliph' / 'Umar-e-Sani' for piety, justice, and commissioning official Hadith compilation); Last Umayyad Caliph: Marwan II (defeated at Battle of the Great Zab in 750 CE).",
                    "Abbasid Caliphate (132–656 AH / 750–1258 CE, 508 years, 37 Caliphs in Baghdad): Founded by Abu al-Abbas al-Saffah (descendant of Prophet's uncle Hazrat Abbas ibn Abd al-Muttalib RA); 2nd Caliph Abu Jafar al-Mansur (754–775 CE) founded Baghdad in 762 CE and consolidated the state; Golden Age under Harun al-Rashid (786–809 CE) and Al-Ma'mun (813–833 CE); Ended on February 10, 1258 when Mongol ruler Hulagu Khan sacked Baghdad and killed the last Baghdad Abbasid Caliph, Al-Musta'sim Billah."
                ],
                "mcqs": [
                    m("Who founded the Umayyad Caliphate in 661 CE with Damascus as its capital, and who is revered as the 'Fifth Rightly Guided Caliph' (Umar-e-Sani)?", "Marwan I and Al-Walid I", "Hazrat Muawiyah (RA) (founder) and Umar ibn Abd al-Aziz (5th Rightly Guided Caliph)", "Abd al-Malik and Hisham", "Yazid I and Sulaiman", "B", "Hazrat Muawiyah (RA) established the Umayyad Caliphate in 661 CE, and Umar ibn Abd al-Aziz (717–720 CE) is honored as the Fifth Rightly Guided Caliph."),
                    m("Which Umayyad Caliph declared Arabic the official administrative language of the Empire and minted the first purely Islamic gold Dinars and silver Dirhams?", "Muawiyah I", "Abd al-Malik ibn Marwan", "Al-Walid I", "Marwan II", "B", "Abd al-Malik ibn Marwan Arabized the imperial administration (Diwan) and introduced standard epigraphic Islamic coinage."),
                    m("Who was the first Caliph of the Abbasid Dynasty (750 CE), and who was the last Abbasid Caliph of Baghdad killed during Hulagu Khan's Mongol invasion in 1258 CE?", "Al-Mansur and Al-Mutawakkil", "Abu al-Abbas al-Saffah (first) and Al-Musta'sim Billah (last in Baghdad, 1258 CE)", "Harun al-Rashid and Al-Amin", "Al-Mahdi and Al-Qadir", "B", "Abu al-Abbas al-Saffah founded the Abbasid Caliphate in 750 CE, and Al-Musta'sim Billah was the 37th and last Abbasid Caliph of Baghdad (d. 1258 CE)."),
                    m("Which battle in January 750 CE decisively ended Umayyad rule in the Middle East and ushered in the Abbasid Caliphate?", "Battle of Siffin", "Battle of the Great Zab", "Battle of Nahrawan", "Battle of Ain Jalut", "B", "At the Battle of the Great Zab (750 CE), Abbasid forces defeated Umayyad Caliph Marwan II.")
                ]
            },
            {
                "id": "isl_20", "no": 20, "title": "Spread of Islam in India & Pakistan",
                "summary": "Arab traders, Muhammad bin Qasim (712 CE), Mahmud Ghaznavi, Muhammad Ghori, Sufi Orders (Chishtiyya, Suhrawardiyya, Naqshbandiyya, Qadiriyya), and Reformers.",
                "facts": [
                    "Arrival in Sindh (93 AH / 712 CE): Sent by Iraq Governor Hajjaj bin Yusuf under Umayyad Caliph Al-Walid I, 17-year-old Arab general Muhammad bin Qasim landed at Debal, defeated Raja Dahir at Aror (Rohri) in 712 CE, and advanced up to Multan ('Madinat-ul-Zahab' / City of Gold), making Sindh 'Bab-ul-Islam' (Gateway of Islam).",
                    "Ghaznavids, Ghorids & Delhi Sultanate: Sultan Mahmud of Ghazni (17 campaigns 1000–1027 CE, Somnath 1025–26, accompanied by Al-Biruni); Sultan Mu'izz ad-Din Muhammad Ghori (defeated Prithviraj Chauhan in 2nd Battle of Tarain 1192 CE); Qutb-ud-Din Aibak founded the Delhi Sultanate (Mamluk/Slave Dynasty) in 1206 CE (5 dynasties: Mamluk 1206–90, Khilji 1290–1320, Tughlaq 1320–1414, Sayyid 1414–51, Lodi 1451–1526), followed by the Mughal Empire (1526–1857, founded by Zahir-ud-Din Babur at 1st Battle of Panipat).",
                    "Four Major Sufi Silsilahs & Saints: 1. Chishtiyya: Khwaja Moinuddin Chishti Ajmeri (Gharib Nawaz), Khwaja Qutbuddin Bakhtiyar Kaki, Baba Fariduddin Ganjshakar (Pakpattan), Khwaja Nizamuddin Auliya (Delhi); 2. Suhrawardiyya: Bahauddin Zakariya Multani & Shah Rukn-e-Alam (Multan); 3. Qadiriyya: Mian Mir (Lahore), Sultan Bahu, Sachal Sarmast; 4. Naqshbandiyya: Khwaja Baqi Billah & Sheikh Ahmad Sirhindi (Mujaddid Alf Sani, 1564–1624, opposed Akbar's Din-e-Ilahi). Also Hazrat Data Ganj Bakhsh Ali Hujwiri (Lahore), Lal Shahbaz Qalandar (Sehwan), and Shah Abdul Latif Bhittai (Bhit Shah)."
                ],
                "mcqs": [
                    m("In which year did Muhammad bin Qasim conquer Debal and defeat Raja Dahir in Sindh, earning Sindh the title 'Bab-ul-Islam' (Gateway of Islam)?", "705 CE", "712 CE (93 AH)", "732 CE", "750 CE", "B", "Muhammad bin Qasim defeated Raja Dahir at Aror in 712 CE (93 AH)."),
                    m("Which battle in 1192 CE won by Sultan Muhammad Ghori against Prithviraj Chauhan laid the permanent foundation of Muslim rule in Northern India?", "First Battle of Panipat", "Second Battle of Tarain (1192 CE)", "Battle of Khanwa", "Battle of Plassey", "B", "Muhammad Ghori's victory in the Second Battle of Tarain (1192 CE) paved the way for the Delhi Sultanate in 1206."),
                    m("Which renowned 16th–17th century scholar and Naqshbandi Sufi saint is honored as 'Mujaddid Alf Sani' (Reviver of the Second Millennium) for countering Akbar's syncretic Din-e-Ilahi?", "Shah Waliullah Dehlawi", "Sheikh Ahmad Sirhindi", "Khwaja Moinuddin Chishti", "Bahauddin Zakariya Multani", "B", "Sheikh Ahmad Sirhindi (1564–1624) is titled Mujaddid Alf Sani."),
                    m("Which Sufi order (Silsilah) was introduced into the Indian Subcontinent by Khwaja Moinuddin Chishti (Gharib Nawaz) of Ajmer, and which order was led in Multan by Hazrat Bahauddin Zakariya?", "Qadiriyya and Naqshbandiyya", "Chishtiyya (Ajmer) and Suhrawardiyya (Multan)", "Naqshbandiyya and Chishtiyya", "Shattariyya and Qadiriyya", "B", "Khwaja Moinuddin Chishti established the Chishtiyya order in Ajmer, while Hazrat Bahauddin Zakariya established the Suhrawardiyya center in Multan.")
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
                "id": "gk_1", "no": 1, "title": "World Geography",
                "summary": "Continents, oceans, straits, canals, highest peaks, and geographical superlatives.",
                "facts": [
                    "7 Continents by Area & Population: 1. Asia (~44.6M sq. km, ~60% of world population), 2. Africa (most countries: 54), 3. North America, 4. South America, 5. Antarctica, 6. Europe, 7. Australia/Oceania (smallest continent).",
                    "5 Oceans by Size: 1. Pacific Ocean (largest & deepest — Mariana Trench / Challenger Deep: ~10,994 m), 2. Atlantic Ocean ('S'-shaped, busiest shipping), 3. Indian Ocean, 4. Southern (Antarctic) Ocean, 5. Arctic Ocean (smallest & shallowest).",
                    "Strategic Chokepoints & Canals: Strait of Hormuz (links Persian Gulf & Gulf of Oman); Bab el-Mandeb (links Red Sea & Gulf of Aden); Strait of Malacca (links Andaman/Indian Ocean & South China Sea); Suez Canal (Egypt, opened 1869, 193 km, links Mediterranean & Red Sea, nationalized by Nasser in July 1956); Panama Canal (opened 1914, links Atlantic & Pacific)."
                ],
                "mcqs": [
                    m("Which strait connects the Persian Gulf with the Gulf of Oman and the Arabian Sea, carrying roughly one-fifth of global petroleum trade?", "Strait of Malacca", "Strait of Hormuz", "Bab el-Mandeb", "Strait of Gibraltar", "B", "The Strait of Hormuz lies between Iran and Oman/UAE, connecting the Persian Gulf to the Gulf of Oman."),
                    m("Where is the deepest point on Earth (Challenger Deep in the Mariana Trench, ~10,994 meters) located?", "Atlantic Ocean", "Western Pacific Ocean", "Indian Ocean", "Arctic Ocean", "B", "The Mariana Trench (Challenger Deep) is located in the western Pacific Ocean east of the Mariana Islands."),
                    m("Which continent has the highest number of sovereign countries (54 UN member states)?", "Asia", "Africa", "Europe", "South America", "B", "Africa has 54 recognized sovereign states, the most of any continent."),
                    m("In which year was the Suez Canal (connecting the Mediterranean Sea and the Red Sea) opened, and in which year was it nationalized by Egyptian President Gamal Abdel Nasser?", "1850 and 1948", "1869 (opened) and July 1956 (nationalized)", "1914 and 1967", "1888 and 1973", "B", "The Suez Canal opened in November 1869 and was nationalized by President Nasser on July 26, 1956.")
                ]
            },
            {
                "id": "gk_2", "no": 2, "title": "World Demography",
                "summary": "Global population milestones (8+ billion), top populous nations, density, urbanization, and vital statistics.",
                "facts": [
                    "World Population (~8.1–8.2 billion; crossed 8 billion on Nov 15, 2022 per UN): World Population Day is observed annually on July 11.",
                    "Top 6 Most Populous Countries (2025–2026): 1. India (~1.45 billion — surpassed China in 2023), 2. China (~1.41 billion), 3. United States (~342M), 4. Indonesia (~281M), 5. Pakistan (~241.5M per 7th Census 2023; ~251M UN est.), 6. Nigeria (~232M — most populous in Africa).",
                    "Density & Aging Superlatives: Most densely populated sovereign micro-state: Monaco (among large countries: Bangladesh & Singapore); Least densely populated sovereign country: Mongolia (and Greenland territory); Country with highest median age / oldest population: Japan (~49.5 years) & Monaco; Highest fertility rate region: Sub-Saharan Africa (Niger/Chad)."
                ],
                "mcqs": [
                    m("According to United Nations demographic data, which country surpassed China in 2023 to become the world's most populous nation, and what is Pakistan's global population rank?", "United States; 4th", "India (1st) and Pakistan (5th most populous country globally)", "Indonesia; 6th", "India (1st) and Pakistan (7th)", "B", "India is the world's most populous nation (~1.45B), followed by China, USA, Indonesia, and Pakistan (5th)."),
                    m("Which is the most populous country on the African continent, and which sovereign country has the lowest population density in the world?", "Egypt and Australia", "Nigeria (most populous in Africa) and Mongolia (lowest population density globally)", "Ethiopia and Canada", "South Africa and Kazakhstan", "B", "Nigeria (~232M) is Africa's most populous nation, while Mongolia (~2.2 people/sq. km) is the least densely populated sovereign country."),
                    m("On which date is World Population Day observed annually by the United Nations?", "June 5", "July 11", "October 24", "December 10", "B", "World Population Day is observed every year on July 11 (commemorating the Day of Five Billion in 1987)."),
                    m("According to Pakistan's 7th Population and Housing Census (First Digital Census, 2023), Pakistan's officially recorded population was approximately:", "207.7 million", "241.49 million", "265.2 million", "195.4 million", "B", "Pakistan's 2023 Digital Census recorded a national population of 241.49 million.")
                ]
            },
            {
                "id": "gk_3", "no": 3, "title": "Major Forests of the World",
                "summary": "Amazon Rainforest, Congo Basin, Boreal Taiga, Sundarbans Mangroves, Daintree, and Black Forest.",
                "facts": [
                    "Amazon Rainforest (South America — 'Lungs of the Earth'): World's largest tropical rainforest (~5.5 million sq. km across 9 nations, ~60% in Brazil).",
                    "Taiga / Boreal Forest (Russia, Canada, Scandinavia): World's largest terrestrial biome/forest belt overall (coniferous evergreen trees spanning subarctic Eurasia & North America).",
                    "Congo Basin Rainforest (Central Africa, primarily DR Congo): World's 2nd largest tropical rainforest; Sundarbans (Ganges-Brahmaputra Delta, Bangladesh & India): World's largest contiguous mangrove forest.",
                    "Famous Named Forests: Daintree Rainforest (Queensland, Australia — oldest continuously surviving tropical rainforest, ~180 million years old); Black Forest (Schwarzwald, Baden-Württemberg, Germany — source of the Danube River)."
                ],
                "mcqs": [
                    m("Which is the largest tropical rainforest in the world (often called the 'Lungs of the Earth'), and in which country does ~60% of it lie?", "Congo Rainforest in DR Congo", "Amazon Rainforest, with ~60% in Brazil", "Sundarbans in Bangladesh", "Daintree Rainforest in Australia", "B", "The Amazon Rainforest covers ~5.5 million sq. km across South America, with ~60% located in Brazil."),
                    m("Which subarctic coniferous belt stretching across Russia, Canada, and Scandinavia is the largest forest biome on Earth?", "Tundra", "Taiga (Boreal Forest)", "Savanna", "Pampas", "B", "The Boreal Forest (Taiga) is the world's largest terrestrial biome and forest belt."),
                    m("Which is the largest contiguous mangrove forest in the world, located in the delta of the Ganges, Brahmaputra, and Meghna rivers?", "Indus Delta Mangroves", "The Sundarbans (Bangladesh and India)", "Everglades", "Valdivian Forest", "B", "The Sundarbans across Bangladesh and West Bengal (India) is the world's largest single block of tidal halophytic mangrove forest."),
                    m("In which European country is the famous 'Black Forest' (Schwarzwald, where the Danube River originates) located?", "France", "Germany", "Austria", "Switzerland", "B", "The Black Forest (Schwarzwald) is a forested mountain range in southwestern Germany.")
                ]
            },
            {
                "id": "gk_4", "no": 4, "title": "Major Historical Places and Archaeological Sites",
                "summary": "UNESCO World Heritage sites in Pakistan (Mohenjo-daro, Taxila, Harappa, Mehrgarh) and world wonders.",
                "facts": [
                    "Pakistan's 6 UNESCO World Heritage Sites: 1. Archaeological Ruins at Mohenjo-daro (Larkana, Sindh — discovered 1922 by R.D. Banerji, Indus Valley Civilization c. 2500 BCE), 2. Taxila (Rawalpindi/Haripur — Gandhara civilization, discovered by Sir Alexander Cunningham / Sir John Marshall), 3. Buddhist Ruins of Takht-i-Bahi & Sahr-i-Bahlol (Mardan, KPK), 4. Lahore Fort & Shalimar Gardens (Lahore), 5. Historical Monuments at Makli (Thatta, Sindh — one of world's largest necropolises), 6. Rohtas Fort (Jhelum, built 1541–43 by Sher Shah Suri).",
                    "Other Key Pakistani Sites: Harappa (Sahiwal, Punjab on River Ravi — discovered 1921 by Daya Ram Sahni); Mehrgarh (Kacchi Plain near Bolan Pass, Balochistan — oldest Neolithic site in South Asia c. 7000 BCE, discovered 1974 by Jean-François Jarrige); Kot Diji (Khairpur, Sindh).",
                    "World Wonders: Great Wall of China, Petra (Jordan — rose-red rock city carved by Nabataeans), Machu Picchu (Peru — Inca citadel), Angkor Wat (Cambodia — world's largest religious monument), Pyramids of Giza (Egypt), Colosseum (Rome), Göbekli Tepe (Türkiye — oldest megalithic temple c. 9600 BCE)."
                ],
                "mcqs": [
                    m("Which Neolithic archaeological site near the Bolan Pass in Balochistan (dating back to ~7000 BCE and discovered by French archaeologist Jean-François Jarrige in 1974) is the oldest known farming settlement in South Asia?", "Mohenjo-daro", "Mehrgarh", "Harappa", "Rehman Dheri", "B", "Mehrgarh (c. 7000–2500 BCE) in Balochistan predates the mature Indus Valley Civilization."),
                    m("In which year and by whom were the archaeological ruins of Mohenjo-daro (Larkana, Sindh) and Harappa (Sahiwal, Punjab) excavated?", "1901 by Lord Curzon", "Harappa in 1921 by Daya Ram Sahni; Mohenjo-daro in 1922 by R.D. Banerji (under Sir John Marshall)", "1935 by Mortimer Wheeler", "1947 by Ahmad Hasan Dani", "B", "Under ASI Director-General Sir John Marshall, Daya Ram Sahni excavated Harappa in 1921 and R.D. Banerji discovered Mohenjo-daro in 1922."),
                    m("In which countries are the ancient rock-cut city of Petra, the Inca citadel of Machu Picchu, and the temple complex of Angkor Wat located?", "Egypt, Mexico, and Thailand", "Petra in Jordan, Machu Picchu in Peru, and Angkor Wat in Cambodia", "Syria, Chile, and Vietnam", "Saudi Arabia, Brazil, and Indonesia", "B", "Petra is in Jordan, Machu Picchu is in Peru, and Angkor Wat is in Cambodia."),
                    m("Who constructed the historic Rohtas Fort near Jhelum (a UNESCO World Heritage Site) in the 1540s to check the Gakhars and Emperor Humayun?", "Emperor Akbar", "Sher Shah Suri (Farid Khan)", "Emperor Babur", "Ranjit Singh", "B", "Afghan ruler Sher Shah Suri built Rohtas Fort between 1541 and 1543.")
                ]
            },
            {
                "id": "gk_5", "no": 5, "title": "Major Deserts of the World",
                "summary": "Polar and non-polar deserts by size, continent, and climate (Sahara, Arabian, Gobi, Kalahari, Atacama).",
                "facts": [
                    "Largest Deserts Overall: 1. Antarctic Polar Desert (~14.2M sq. km), 2. Arctic Polar Desert (~13.9M sq. km), 3. Sahara Desert (North Africa, ~9.2M sq. km — world's largest hot/non-polar desert, spanning 11 countries), 4. Arabian Desert (~2.33M sq. km, includes Rub' al Khali — largest contiguous sand desert), 5. Gobi Desert (~1.3M sq. km, cold winter desert in Mongolia & China).",
                    "Regional Deserts: Kalahari & Namib Deserts (Southern Africa — Namib is the oldest desert); Atacama Desert (Chile/Peru, South America — driest non-polar desert on Earth, rich in copper & sodium nitrate); Patagonian Desert (Argentina — largest in Americas); Great Victoria & Gibson Deserts (Australia); Taklamakan Desert (Xinjiang, China); Dasht-e-Kavir & Dasht-e-Lut (Iran); Karakum (Turkmenistan) & Kyzylkum (Uzbekistan/Kazakhstan)."
                ],
                "mcqs": [
                    m("Which is the largest hot (non-polar) desert in the world, and which is the driest non-polar desert on Earth?", "Arabian Desert and Gobi Desert", "Sahara Desert (largest hot desert, North Africa) and Atacama Desert (driest non-polar desert, Chile)", "Kalahari Desert and Namib Desert", "Great Victoria Desert and Taklamakan Desert", "B", "The Sahara (~9.2M sq. km) is the largest hot desert, while the Atacama Desert in northern Chile is the driest non-polar desert."),
                    m("Across which two countries does the Gobi Desert (Asia's largest cold winter desert) extend?", "Russia and Kazakhstan", "Mongolia and China", "China and India", "Iran and Afghanistan", "B", "The Gobi Desert spans northern/northwestern China and southern Mongolia."),
                    m("Where is the Rub' al Khali ('The Empty Quarter'), the world's largest contiguous sand desert (erg), located?", "North Africa", "Southern Arabian Peninsula (Saudi Arabia, Oman, UAE, and Yemen)", "Central Australia", "Western Iran", "B", "The Rub' al Khali covers ~650,000 sq. km across the southern Arabian Peninsula."),
                    m("In which countries are the Taklamakan Desert, the Karakum Desert, and the Great Victoria Desert located?", "Mongolia, Iran, and South Africa", "Taklamakan in China (Xinjiang), Karakum in Turkmenistan, and Great Victoria in Australia", "Kazakhstan, Uzbekistan, and Argentina", "Russia, Iraq, and Chile", "B", "Taklamakan is in northwest China, Karakum covers ~70% of Turkmenistan, and Great Victoria is Australia's largest desert.")
                ]
            },
            {
                "id": "gk_6", "no": 6, "title": "Famous Rivers, Lakes & Seas",
                "summary": "Longest/largest rivers (Nile, Amazon, Yangtze), deepest/largest lakes (Caspian, Superior, Baikal), and notable seas.",
                "facts": [
                    "World's Major Rivers: Longest River: Nile River (Africa, ~6,650 km; White Nile from Lake Victoria + Blue Nile from Lake Tana meet at Khartoum and empty into the Mediterranean Sea); Largest River by Water Volume/Discharge & Basin Area: Amazon River (South America, ~6,400 km, empties into Atlantic); Longest in Asia: Yangtze River (China, ~6,300 km, Three Gorges Dam); Longest in Europe: Volga River (Russia, ~3,530 km, empties into Caspian Sea); River crossing Most Countries (10): Danube River; River crossing the Equator twice: Congo (Zaire) River.",
                    "World's Major Lakes: Largest Lake / Inland Body of Water by Area: Caspian Sea (~371,000 sq. km, salt water, bordered by 5 countries: Kazakhstan, Russia, Turkmenistan, Iran, Azerbaijan); Largest Freshwater Lake by Surface Area: Lake Superior (North America, ~82,100 sq. km); Deepest & Oldest Freshwater Lake (and largest by volume, holding ~22% of world's liquid surface fresh water): Lake Baikal (Siberia, Russia, depth 1,642 m); Highest Navigable Lake: Lake Titicaca (Peru/Bolivia, 3,812 m); Lowest Lake / Lowest Land Elevation: Dead Sea (Jordan/Israel/Palestine, ~430 m below sea level).",
                    "Famous Seas: Largest Sea: Philippine Sea / South China Sea (Mediterranean is largest intercontinental enclosed sea); Sea with no coastlines (bounded by ocean currents): Sargasso Sea (North Atlantic); Saltiest major open sea: Red Sea."
                ],
                "mcqs": [
                    m("Which is the longest river in the world, and which is the largest river in the world by water discharge volume?", "Amazon (longest) and Mississippi (largest volume)", "Nile River (longest, ~6,650 km) and Amazon River (largest by water volume and drainage basin)", "Yangtze and Congo", "Nile and Yangtze", "B", "The Nile is the longest river (~6,650 km), while the Amazon carries by far the greatest volume of water (more than the next seven largest rivers combined)."),
                    m("Which is the deepest and largest-volume freshwater lake on Earth, and which is the largest freshwater lake by surface area?", "Lake Victoria and Lake Tanganyika", "Lake Baikal in Russia (deepest & largest volume) and Lake Superior in North America (largest surface area)", "Caspian Sea and Aral Sea", "Lake Titicaca and Lake Michigan", "B", "Lake Baikal (1,642 m deep) holds ~22% of global surface freshwater by volume, while Lake Superior is the largest freshwater lake by surface area."),
                    m("Which African river is the only major river in the world that crosses the Equator twice, and which European river flows through the highest number of countries (10)?", "Niger River and Rhine River", "Congo (Zaire) River (crosses Equator twice) and Danube River (flows through 10 countries)", "Zambezi River and Volga River", "Nile River and Thames River", "B", "The Congo River crosses the Equator twice, and the Danube flows through or borders 10 European countries."),
                    m("Which is the only sea in the world that has no land boundaries (defined entirely by four Atlantic ocean currents)?", "Bering Sea", "Sargasso Sea", "Tasman Sea", "Celebes Sea", "B", "The Sargasso Sea in the North Atlantic Gyre is the only sea bounded entirely by ocean currents rather than land.")
                ]
            },
            {
                "id": "gk_7", "no": 7, "title": "Greenwich Mean Time (GMT), Locations, Latitude & Longitude",
                "summary": "Prime Meridian (0°), International Date Line (180°), time-zone math (15° = 1 hour), Equator, Tropics, and Pakistan Standard Time (UTC+5).",
                "facts": [
                    "Latitude (Parallels, 0° to 90° N/S): Run East–West, measure distance North or South of the Equator (0°); 1° of latitude ≈ 111 km (69 miles); Total parallels = 181 (including Equator & poles). Key parallels: Equator (0°), Tropic of Cancer (23.5° N), Tropic of Capricorn (23.5° S), Arctic Circle (66.5° N), Antarctic Circle (66.5° S).",
                    "Longitude (Meridians, 0° to 180° E/W): Run Pole-to-Pole (North–South), measure angular distance East or West of the Prime Meridian (0°, passing through the Royal Observatory at Greenwich, London, adopted in 1884). Total meridians = 360.",
                    "Time Calculation Rule: Earth rotates 360° in 24 hours -> 15° of longitude = 1 hour (60 minutes), and 1° of longitude = 4 minutes! Moving East of Greenwich ADDS time (+); moving West SUBTRACTS time (-).",
                    "Pakistan Standard Time (PKT) & International Date Line (IDL): Pakistan Standard Time (adopted 1951, pioneered by Prof. Mahmood Anwar) is GMT + 5 hours (based on the 75° East meridian passing near Shakargarh/Narowal, since 75° ÷ 15° = +5 hours). The International Date Line (180° meridian in the Pacific Ocean) causes a 1-day shift: crossing Westward advances the calendar by +1 day; crossing Eastward subtracts 1 day."
                ],
                "mcqs": [
                    m("Earth rotates 360° in 24 hours. How many degrees of longitude correspond to 1 hour of time difference, and how many minutes correspond to 1° of longitude?", "10° = 1 hour; 1° = 6 minutes", "15° = 1 hour; 1° = 4 minutes", "20° = 1 hour; 1° = 3 minutes", "12° = 1 hour; 1° = 5 minutes", "B", "360° ÷ 24 hours = 15° per hour, and 60 minutes ÷ 15° = 4 minutes per 1° of longitude."),
                    m("Pakistan Standard Time (PKT) is 5 hours ahead of Greenwich Mean Time (GMT + 5). Which standard meridian of East Longitude determines Pakistan Standard Time?", "60° East", "75° East (5 × 15° = 75° E)", "90° East", "68° East", "B", "Because 1 hour equals 15° of longitude, GMT + 5 corresponds to the 75° East meridian."),
                    m("If it is 12:00 Noon at Greenwich (0° Longitude), what is the local solar time at a city located at 45° East Longitude?", "9:00 AM", "3:00 PM (15:00)", "2:00 PM", "4:00 PM", "B", "45° East ÷ 15°/hour = +3 hours ahead of Greenwich, so 12:00 Noon + 3 hours = 3:00 PM."),
                    m("Which imaginary line at roughly 180° longitude in the Pacific Ocean marks the boundary where the calendar date changes by one full day?", "Tropic of Cancer", "International Date Line (IDL)", "Prime Meridian", "Arctic Circle", "B", "The International Date Line follows roughly the 180° meridian opposite the Prime Meridian.")
                ]
            },
            {
                "id": "gk_8", "no": 8, "title": "Human Anatomy & Physiology",
                "summary": "Skeletal, circulatory, nervous, excretory, endocrine, and sensory systems tested in FPSC Everyday Science/GK.",
                "facts": [
                    "Bones & Muscles: Adult human skeleton has 206 bones (newborn baby ~300); Longest & strongest bone: Femur (thigh bone); Smallest bone: Stapes (stirrup in middle ear, ~3 mm); Strongest muscle (by weight/force): Masseter (jaw); Largest external organ: Skin; Largest internal solid organ & gland: Liver (~1.5 kg).",
                    "Blood & Heart: Normal blood volume ~5 liters; normal pH ~7.35–7.45 (slightly alkaline); RBC (Erythrocytes) lifespan ~120 days (formed in red bone marrow, destroyed in spleen — 'graveyard of RBCs'); Universal Donor: O Negative (O−); Universal Recipient: AB Positive (AB+); Normal BP: 120/80 mmHg; Heart has 4 chambers (left ventricle has thickest wall).",
                    "Brain, Kidneys & Glands: Largest part of brain: Cerebrum (memory/intelligence); Cerebellum controls balance & posture; Medulla Oblongata controls involuntary actions (breathing, heartbeat); Functional unit of Kidney: Nephron (~1 million per kidney); Master Endocrine Gland: Pituitary Gland; Both Exocrine & Endocrine (Heterocrine) gland: Pancreas (Beta cells in Islets of Langerhans secrete Insulin)."
                ],
                "mcqs": [
                    m("Which is the longest and strongest bone in the human body, and which is the smallest bone?", "Tibia and Malleus", "Femur (thigh bone — longest) and Stapes (middle ear — smallest)", "Humerus and Incus", "Fibula and Patella", "B", "The femur is the longest and strongest bone, while the stapes in the middle ear is the smallest bone in the human body."),
                    m("What is the average lifespan of human Red Blood Cells (RBCs), and which organ is known as the 'graveyard of RBCs'?", "60 days; Liver", "120 days; Spleen", "90 days; Kidney", "14 days; Pancreas", "B", "Human erythrocytes (RBCs) live approximately 120 days and are recycled in the spleen."),
                    m("Which part of the human brain maintains body balance, posture, and muscular coordination, and what is the basic functional filtration unit of the kidney?", "Cerebrum; Neuron", "Cerebellum (balance/posture) and Nephron (functional unit of kidney)", "Hypothalamus; Alveoli", "Medulla; Axon", "B", "The cerebellum regulates balance and coordination, while the nephron is the microscopic filtering unit of the kidney."),
                    m("Which blood group is the Universal Red-Cell Donor, and which is the Universal Recipient?", "AB+ donor and O- recipient", "O Negative (Universal Donor) and AB Positive (Universal Recipient)", "A+ donor and B- recipient", "O Positive donor and AB Negative recipient", "B", "O Negative (lacking A, B, and Rh antigens) is the universal red-cell donor, while AB Positive is the universal recipient.")
                ]
            },
            {
                "id": "gk_9", "no": 9, "title": "Scientific Discoveries & Inventions",
                "summary": "Landmark physics, chemistry, medical, and engineering inventions and their discoverers.",
                "facts": [
                    "Physics & Engineering: Telephone: Alexander Graham Bell (1876); Light Bulb & Phonograph: Thomas Alva Edison; Alternating Current (AC) & Induction Motor: Nikola Tesla; Radio: Guglielmo Marconi; Television: John Logie Baird; Airplane: Wright Brothers (1903); Dynamite: Alfred Nobel (1867); Steam Engine: James Watt; Printing Press: Johannes Gutenberg (~1440); World Wide Web (WWW): Sir Tim Berners-Lee (1989 at CERN).",
                    "Subatomic Particles & Radiation: Electron: J.J. Thomson (1897); Proton: Ernest Rutherford (1917/1919); Neutron: James Chadwick (1932); X-Rays: Wilhelm Conrad Röntgen (1895 — 1st Physics Nobel 1901); Radioactivity: Henri Becquerel (1896); Radium & Polonium: Marie & Pierre Curie; Theory of Relativity & Photoelectric Effect: Albert Einstein.",
                    "Medical & Biological: Penicillin (1st antibiotic): Sir Alexander Fleming (1928); Smallpox Vaccine (1st vaccine): Edward Jenner (1796); Rabies Vaccine & Pasteurization: Louis Pasteur; Tuberculosis & Cholera Bacilli: Robert Koch; Insulin: Frederick Banting & Charles Best (1921); Blood Groups (ABO): Karl Landsteiner (1901); Circulation of Blood: William Harvey (pulmonary circulation earlier by Ibn al-Nafis); DNA Double Helix: James Watson & Francis Crick (with Rosalind Franklin, 1953)."
                ],
                "mcqs": [
                    m("Who discovered the subatomic particles Electron (1897), Proton (1917), and Neutron (1932) respectively?", "Bohr, Einstein, and Fermi", "J.J. Thomson (Electron), Ernest Rutherford (Proton), and James Chadwick (Neutron)", "Chadwick, Thomson, and Rutherford", "Dalton, Faraday, and Planck", "B", "J.J. Thomson discovered the electron, Ernest Rutherford identified the proton/atomic nucleus, and James Chadwick discovered the neutron."),
                    m("Who discovered Penicillin (the world's first antibiotic) in 1928, and who developed the world's first vaccine (against smallpox) in 1796?", "Louis Pasteur and Robert Koch", "Sir Alexander Fleming (Penicillin) and Edward Jenner (Smallpox vaccine)", "Jonas Salk and Ronald Ross", "Joseph Lister and Frederick Banting", "B", "Alexander Fleming discovered penicillin in 1928, and Edward Jenner pioneered the smallpox vaccine in 1796."),
                    m("Who discovered X-rays in 1895 (receiving the first Nobel Prize in Physics in 1901), and who invented the World Wide Web (WWW) in 1989?", "Henri Becquerel and Vint Cerf", "Wilhelm Conrad Röntgen (X-rays) and Sir Tim Berners-Lee (World Wide Web)", "Max Planck and Bill Gates", "Michael Faraday and Charles Babbage", "B", "Wilhelm Röntgen discovered X-rays in 1895, and Tim Berners-Lee invented the World Wide Web at CERN in 1989."),
                    m("Which scientist discovered the ABO human blood group system in 1901?", "William Harvey", "Karl Landsteiner", "Gregor Mendel", "Louis Pasteur", "B", "Austrian immunologist Karl Landsteiner discovered the ABO blood groups in 1901 (winning the 1930 Nobel Prize).")
                ]
            },
            {
                "id": "gk_10", "no": 10, "title": "International Organizations",
                "summary": "Founding years, headquarters, membership counts, and heads of the UN, specialized agencies, and regional blocs.",
                "facts": [
                    "United Nations (UN): Founded October 24, 1945 (San Francisco Charter signed June 26, 1945); HQ: New York; 193 Member States (newest: South Sudan 2011) + 2 Observer States (Palestine, Holy See); 6 Official Languages (Arabic, Chinese, English, French, Russian, Spanish); 6 Principal Organs (UNGA, UNSC, ECOSOC, Trusteeship Council, Secretariat, ICJ in The Hague); 9th Secretary-General: António Guterres (Portugal). Pakistan joined UN on Sept 30, 1947 and serves as non-permanent UNSC member for 2025–2026 (8th term).",
                    "UN Agencies & Bretton Woods: IMF & World Bank (founded July 1944 at Bretton Woods; HQ: Washington, D.C.); WTO (Jan 1, 1995, HQ: Geneva); WHO, ILO, WIPO, UNHCR, ITU, WMO (HQ: Geneva); UNESCO & OECD & FATF (HQ: Paris); FAO & WFP (HQ: Rome); IAEA, UNIDO, OPEC (HQ: Vienna); UNICEF & UNFPA (HQ: New York); IMO & Commonwealth & Amnesty International (HQ: London); ICJ, ICC, OPCW (HQ: The Hague).",
                    "Major Blocs: NATO (April 4, 1949, HQ: Brussels, 32 members — Finland 31st in 2023, Sweden 32nd in March 2024); EU (27 members, HQ: Brussels; Eurozone expanded to 21 members with Bulgaria in Jan 2026); ASEAN (Aug 8, 1967, HQ: Jakarta, 10 members, 2026 Chair: Philippines); African Union (55 members, HQ: Addis Ababa); BRICS+ (expanded with Egypt, Ethiopia, Iran, UAE, Indonesia; 2026 Chair: India); G-24 (chaired by Pakistan in 2026)."
                ],
                "mcqs": [
                    m("Which is the only one of the six principal organs of the United Nations that is NOT headquartered in New York?", "ECOSOC", "International Court of Justice (ICJ — Peace Palace, The Hague, Netherlands)", "Trusteeship Council", "UN Secretariat", "B", "Five of the six principal UN organs are based in New York; only the International Court of Justice (ICJ) is located in The Hague, Netherlands."),
                    m("Where are the headquarters of the IAEA (International Atomic Energy Agency) and OPEC located?", "Geneva, Switzerland", "Vienna, Austria", "Brussels, Belgium", "Paris, France", "B", "Both the IAEA, UNIDO, and OPEC are headquartered in Vienna, Austria."),
                    m("After the accession of Finland (2023) and Sweden (March 2024), how many total member states does NATO have, and where is its headquarters?", "30 members; London", "32 member states; Brussels, Belgium", "31 members; Paris", "28 members; Berlin", "B", "Sweden became NATO's 32nd member on March 7, 2024; NATO headquarters is in Brussels, Belgium."),
                    m("Pakistan was elected by the UN General Assembly as a non-permanent member of the UN Security Council (UNSC) for which two-year term (its 8th overall term on the Council)?", "2023–2024", "2025–2026", "2027–2028", "2024–2025", "B", "Pakistan serves on the UN Security Council for the 2025–2026 term.")
                ]
            },
            {
                "id": "gk_11", "no": 11, "title": "International Treaties",
                "summary": "Landmark treaties in arms control, environment/climate, diplomacy, and human rights.",
                "facts": [
                    "Nuclear & Arms Control Treaties: NPT (Nuclear Non-Proliferation Treaty, opened 1968, entered into force 1970 — Pakistan, India, Israel, South Sudan are non-signatories); CTBT (Comprehensive Nuclear-Test-Ban Treaty, 1996); Chemical Weapons Convention (CWC, 1993/1997, enforced by OPCW); New START Treaty (US–Russia strategic nuclear arms treaty signed 2010, expired February 5, 2026).",
                    "Climate & Environment Treaties: Montreal Protocol (1987 — ozone-depleting substances/CFCs); UNFCCC (Rio Earth Summit 1992); Kyoto Protocol (adopted 1997, entered into force 2005); Paris Climate Agreement (COP21, Dec 12, 2015 — limit warming to well below 2 °C, preferably 1.5 °C); COP29 (Baku 2024), COP30 (Belém, Brazil 2025), COP31 (Nov 2026, co-hosted by Türkiye & Australia).",
                    "Historical & Regional Treaties: Peace of Westphalia (1648 — modern sovereign nation-state system); Treaty of Versailles (June 28, 1919 — ended WWI); Geneva Conventions (1949 — international humanitarian law of war); Indus Waters Treaty (Sept 19, 1960); Maastricht Treaty (1992 — created European Union); Schengen Agreement (1985 — border-free European travel)."
                ],
                "mcqs": [
                    m("Which bilateral Strategic Nuclear Arms Reduction Treaty between the United States and Russia (signed in 2010 and extended in 2021) officially expired in February 2026?", "INF Treaty", "New START Treaty", "ABM Treaty", "SALT II", "B", "The New START treaty between the US and Russia expired on February 5, 2026."),
                    m("Which international environmental treaty signed in 1987 successfully phased out chlorofluorocarbons (CFCs) to protect the stratospheric ozone layer?", "Kyoto Protocol", "Montreal Protocol", "Cartagena Protocol", "Ramsar Convention", "B", "The 1987 Montreal Protocol regulates substances that deplete the ozone layer."),
                    m("The 1648 treaty that ended the Thirty Years' War in Europe and established the modern principle of state sovereignty is known as:", "Treaty of Utrecht", "Peace of Westphalia", "Congress of Vienna", "Treaty of Tordesillas", "B", "The Peace of Westphalia (1648) established the Westphalian system of sovereign nation-states."),
                    m("Which two countries co-hosted the UN Climate Change Conference (COP31) in November 2026?", "Brazil and Colombia", "Australia and Türkiye", "UAE and Azerbaijan", "France and Germany", "B", "COP31 (November 2026) was co-hosted by Türkiye (host city Antalya) and Australia.")
                ]
            },
            {
                "id": "gk_12", "no": 12, "title": "INTERPOL (International Criminal Police Organization)",
                "summary": "Core FIA syllabus topic: INTERPOL founding, Lyon HQ, 196 members, Pakistan's NCB (FIA), and the 8 Color-Coded Notices.",
                "facts": [
                    "Founding & Headquarters: Founded on September 7, 1923 in Vienna, Austria as the International Criminal Police Commission (ICPC); adopted the name INTERPOL in 1956; Permanent General Secretariat since 1989: Lyon, France (Global Complex for Innovation is in Singapore); Total Member Countries: 196 (largest international police organization; Pakistan joined on Nov 10, 1952).",
                    "Pakistan's National Central Bureau (NCB — INTERPOL Islamabad): Under the FIA Act 1974, the Federal Investigation Agency (FIA) Headquarters in Islamabad serves as Pakistan's official National Central Bureau (NCB) connecting Pakistani law enforcement to INTERPOL's I-24/7 secure global police communications system. Official Languages (4): Arabic, English, French, and Spanish.",
                    "INTERPOL's 8 Color-Coded Notices (Critical for FIA AD/Inspector): 1. Red Notice: Seek the location and provisional arrest of a wanted person with a view to extradition; 2. Blue Notice: Collect additional information about a person's identity, location, or activities in relation to a criminal investigation; 3. Green Notice: Provide warnings and criminal intelligence about persons who have committed criminal offences and are likely to repeat them in other countries; 4. Yellow Notice: Help locate missing persons (especially minors) or identify persons unable to identify themselves; 5. Black Notice: Seek information on unidentified dead bodies; 6. Orange Notice: Warn of an event, a person, an object, or a process representing a serious and imminent threat to public safety; 7. Purple Notice: Seek or provide information on modus operandi, objects, devices, and concealment methods used by criminals; 8. INTERPOL–UN Security Council Special Notice: Issued for entities and individuals subject to UNSC sanctions (e.g., Al-Qaida, ISIL/Da'esh, Taliban)."
                ],
                "mcqs": [
                    m("When and where was INTERPOL originally founded (as ICPC), and where is its permanent General Secretariat located today?", "1945 in New York; HQ in Geneva", "September 7, 1923 in Vienna, Austria; General Secretariat in Lyon, France", "1956 in Paris; HQ in Brussels", "1919 in London; HQ in The Hague", "B", "INTERPOL was founded on September 7, 1923 in Vienna, and its General Secretariat is located in Lyon, France."),
                    m("In Pakistan, which agency functions as the official National Central Bureau (NCB — INTERPOL Islamabad) interfacing with INTERPOL's I-24/7 global network?", "Intelligence Bureau (IB)", "Federal Investigation Agency (FIA)", "National Accountability Bureau (NAB)", "Anti-Narcotics Force (ANF)", "B", "The Director-General FIA heads NCB-INTERPOL Islamabad at FIA Headquarters."),
                    m("Which INTERPOL color-coded notice requests the location and provisional arrest of a wanted fugitive with a view to extradition, and which notice is issued to locate missing persons?", "Blue Notice and Black Notice", "Red Notice (wanted for arrest/extradition) and Yellow Notice (missing persons)", "Orange Notice and Green Notice", "Purple Notice and Blue Notice", "B", "A Red Notice seeks the location/arrest of a wanted fugitive for extradition, while a Yellow Notice helps locate missing persons."),
                    m("Which INTERPOL notice is issued to seek information on unidentified dead bodies, and which notice shares criminals' modus operandi (methods and concealment devices)?", "Yellow Notice and Orange Notice", "Black Notice (unidentified bodies) and Purple Notice (modus operandi)", "Green Notice and Blue Notice", "Red Notice and Special Notice", "B", "A Black Notice seeks identification of unidentified bodies, and a Purple Notice details criminal modus operandi.")
                ]
            },
            {
                "id": "gk_13", "no": 13, "title": "Heads of States & Governments",
                "summary": "Official titles, residences, parliaments, and current (2025–2026) leaders of major global powers.",
                "facts": [
                    "Current Global Leaders (2025–2026): USA: President Donald J. Trump (47th President, inaugurated Jan 20, 2025); UK: King Charles III & PM Sir Keir Starmer (Labour); China: President Xi Jinping & Premier Li Qiang; Russia: President Vladimir Putin & PM Mikhail Mishustin; France: President Emmanuel Macron; Germany: Federal President Frank-Walter Steinmeier & Chancellor Friedrich Merz; Türkiye: President Recep Tayyip Erdoğan; Saudi Arabia: King Salman bin Abdulaziz & Crown Prince/PM Mohammed bin Salman (MBS); Iran: President Masoud Pezeshkian; India: President Droupadi Murmu & PM Narendra Modi; Bangladesh: Interim Chief Adviser Dr. Muhammad Yunus / post-transition leadership; Japan: Emperor Naruhito.",
                    "Famous Parliaments: USA: Congress (Senate + House of Representatives); UK: Parliament (House of Lords + House of Commons); Russia: Federal Assembly (Federation Council + State Duma); Japan: The National Diet; Iran: Majles; Afghanistan: Shura; Israel: Knesset; Germany: Bundestag & Bundesrat; Spain: Cortes Generales; Norway: Storting; Malaysia: Dewan Rakyat / Dewan Negara; Pakistan: Majlis-e-Shoora (Senate + National Assembly).",
                    "Official Residences: White House (US President), 10 Downing Street (UK PM), Élysée Palace (French President), Kremlin (Russian President), Blue House / Yongsan (South Korea), Aiwan-e-Sadr (President of Pakistan)."
                ],
                "mcqs": [
                    m("What are the official names of the parliaments of Japan, Russia (Lower House), Israel, and Germany (Lower House)?", "Knesset, Diet, Duma, and Cortes", "Diet (Japan), State Duma (Russia), Knesset (Israel), and Bundestag (Germany)", "Storting, Majles, Folketing, and Sejm", "Congress, Senate, Bundestag, and Diet", "B", "Japan's parliament is the National Diet, Russia's lower house is the State Duma, Israel's is the Knesset, and Germany's federal parliament is the Bundestag."),
                    m("What is the official residence and office of the President of the French Republic in Paris, and what is the official residence of the British Prime Minister?", "Buckingham Palace and Versailles", "Élysée Palace (French President) and 10 Downing Street (UK Prime Minister)", "Quirinal Palace and Whitehall", "Bellevue Palace and Westminster", "B", "The French President resides at the Élysée Palace, and the British Prime Minister's office/residence is at 10 Downing Street."),
                    m("Who was sworn in as the 47th President of the United States on January 20, 2025 (becoming only the second US President after Grover Cleveland to serve non-consecutive terms)?", "Joe Biden", "Donald J. Trump", "JD Vance", "Barack Obama", "B", "Donald J. Trump was inaugurated as the 47th US President in January 2025 (having previously served as the 45th President)."),
                    m("What is the official constitutional name of the Parliament of Pakistan under Article 50 of the 1973 Constitution?", "National Council", "Majlis-e-Shoora (Parliament)", "Federal Assembly", "Diwan-e-Aam", "B", "Under Article 50, the Parliament of Pakistan is titled Majlis-e-Shoora (Parliament), consisting of the President, the National Assembly, and the Senate.")
                ]
            },
            {
                "id": "gk_14", "no": 14, "title": "World Wars and International Conflicts",
                "summary": "World War I (1914–1918), World War II (1939–1945), Cold War, Russia–Ukraine War, and Middle East conflicts.",
                "facts": [
                    "World War I (July 28, 1914 – Nov 11, 1918): Triggered by the June 28, 1914 assassination of Austro-Hungarian Archduke Franz Ferdinand in Sarajevo; Allied Powers (Britain, France, Russia, Italy 1915, USA April 1917) vs. Central Powers (Germany, Austria-Hungary, Ottoman Empire, Bulgaria); ended with the Armistice of Nov 11, 1918 and Treaty of Versailles (June 28, 1919), which established the League of Nations (1920).",
                    "World War II (Sept 1, 1939 – Sept 2, 1945): Began with Germany's invasion of Poland on Sept 1, 1939; Axis Powers (Germany, Italy, Japan) vs. Allies (UK, USSR, USA, France, China); Pearl Harbor attack (Dec 7, 1941); Battle of Stalingrad (1942–43 turning point); D-Day Normandy landing (Operation Overlord, June 6, 1944); Atomic bombings of Hiroshima (Aug 6, 1945, 'Little Boy') and Nagasaki (Aug 9, 1945, 'Fat Man'); formal Japanese surrender aboard USS Missouri on Sept 2, 1945.",
                    "Cold War & Modern Conflicts: Korean War (1950–53, 38th Parallel DMZ); Cuban Missile Crisis (Oct 1962); Vietnam War (ended 1975); Soviet-Afghan War (1979–89, Geneva Accords April 14, 1988); Fall of Berlin Wall (Nov 9, 1989) & Dissolution of USSR (Dec 26, 1991); Russia–Ukraine War (Crimea 2014; full-scale invasion Feb 24, 2022)."
                ],
                "mcqs": [
                    m("What immediate event on June 28, 1914 triggered World War I, and on what date did the Armistice end the fighting?", "Invasion of Belgium; June 28, 1919", "Assassination of Archduke Franz Ferdinand of Austria in Sarajevo (June 28, 1914); Armistice on November 11, 1918", "Sinking of the Lusitania; May 8, 1918", "Russian Revolution; October 24, 1918", "B", "The assassination of Archduke Franz Ferdinand in Sarajevo sparked WWI, and fighting ended with the Armistice of November 11, 1918."),
                    m("What were the code names and dates of the two atomic bombs dropped on Hiroshima and Nagasaki in August 1945?", "'Fat Man' on Aug 6 and 'Little Boy' on Aug 9", "'Little Boy' on Hiroshima (August 6, 1945) and 'Fat Man' on Nagasaki (August 9, 1945)", "'Trinity' on Aug 6 and 'Enola Gay' on Aug 9", "'Manhattan' on Aug 5 and 'Overlord' on Aug 10", "B", "'Little Boy' (uranium-235) was dropped on Hiroshima on August 6, 1945, and 'Fat Man' (plutonium-239) on Nagasaki on August 9, 1945."),
                    m("Which parallel of latitude divides North Korea and South Korea, and which parallel divides the United States and Canada?", "17th Parallel and 45th Parallel", "38th Parallel (North & South Korea) and 49th Parallel (USA & Canada)", "24th Parallel and 38th Parallel", "49th Parallel and 17th Parallel", "B", "The 38th Parallel North divides the Korean Peninsula, and the 49th Parallel North forms the main US–Canada border."),
                    m("In which year did the Berlin Wall fall, and on what date was the Soviet Union (USSR) formally dissolved?", "1985 and 1989", "November 9, 1989 (Fall of Berlin Wall) and December 26, 1991 (Dissolution of USSR)", "1990 and 1993", "1988 and 1991", "B", "The Berlin Wall fell on November 9, 1989, and the USSR formally dissolved on December 26, 1991.")
                ]
            },
            {
                "id": "gk_15", "no": 15, "title": "International Sports Events",
                "summary": "Summer/Winter Olympics, FIFA World Cup 2026/2030/2034, ICC Cricket tournaments, Commonwealth & Asian Games.",
                "facts": [
                    "Olympic Games (IOC founded June 23, 1894 by Baron Pierre de Coubertin; HQ: Lausanne, Switzerland; 1st Modern Olympics: 1896 Athens): 2024 Summer Olympics: Paris; 2026 Winter Olympics: Milan–Cortina d'Ampezzo (Italy); 2028 Summer Olympics: Los Angeles (USA); 2032 Summer Olympics: Brisbane (Australia).",
                    "FIFA Men's World Cup (FIFA founded 1904; HQ: Zurich; 1st World Cup: 1930 Uruguay; Most titles: Brazil 5; 2022 Winner: Argentina in Qatar): 2026 FIFA World Cup (first with 48 teams): Co-hosted by USA, Canada, and Mexico; 2030 FIFA World Cup: Morocco, Portugal, and Spain (with centenary matches in Uruguay, Argentina, Paraguay); 2034 FIFA World Cup: Saudi Arabia.",
                    "Commonwealth Games, Asian Games & Cricket: 2026 Commonwealth Games: Glasgow, Scotland (UK, July–Aug 2026); 2026 Asian Games: Aichi–Nagoya, Japan; 2026 ICC Men's T20 World Cup: India & Sri Lanka; 2026 Formula 1 World Champion: Kimi Antonelli (youngest F1 world champion in history at age 20 in Nov 2026)."
                ],
                "mcqs": [
                    m("Which three countries are jointly hosting the 2026 FIFA World Cup (the first edition expanded to 48 teams), and which country will host the 2034 FIFA World Cup?", "Spain, Portugal, Morocco (2026) and Qatar (2034)", "United States, Canada, and Mexico (2026) and Saudi Arabia (2034)", "Brazil, Argentina, Uruguay (2026) and Australia (2034)", "Germany, France, Italy (2026) and China (2034)", "B", "USA, Canada, and Mexico co-host the 48-team 2026 FIFA World Cup, while Saudi Arabia hosts the 2034 edition."),
                    m("Where were the first modern Olympic Games held in 1896, where is the International Olympic Committee (IOC) headquartered, and which city will host the 2028 Summer Olympics?", "Paris 1896; Geneva; Brisbane 2028", "Athens (1896); Lausanne, Switzerland (IOC HQ); and Los Angeles (2028 Summer Olympics)", "London 1896; Zurich; Tokyo 2028", "Rome 1896; Brussels; Madrid 2028", "B", "The first modern Olympics took place in Athens in 1896; the IOC is based in Lausanne, Switzerland; and Los Angeles hosts the 2028 Summer Games."),
                    m("Which city hosted the 2026 Commonwealth Games in July–August 2026, and which Italian cities hosted the 2026 Winter Olympics?", "Melbourne and Rome", "Glasgow, Scotland (UK — 2026 Commonwealth Games) and Milan–Cortina d'Ampezzo (2026 Winter Olympics)", "Birmingham and Turin", "Toronto and Venice", "B", "Glasgow (Scotland) hosted the 2026 Commonwealth Games, and Milan–Cortina d'Ampezzo hosted the 2026 Winter Olympics."),
                    m("In November 2026, who became the youngest Formula One World Drivers' Champion in history at age 20?", "Max Verstappen", "Oscar Piastri", "Kimi Antonelli", "Lando Norris", "C", "Italian driver Andrea Kimi Antonelli won the 2026 Formula One World Drivers' Championship in November 2026 at age 20.")
                ]
            },
            {
                "id": "gk_16", "no": 16, "title": "Famous International Living Personalities",
                "summary": "Global heads of international bodies, tech pioneers, human rights figures, and statespersons (2025–2026).",
                "facts": [
                    "International Organization Heads (2026): António Guterres (UN Secretary-General, Portugal); Kristalina Georgieva (Managing Director IMF, Bulgaria); Ajay Banga (President World Bank); Dr. Tedros Adhanom Ghebreyesus (Director-General WHO, Ethiopia); Ngozi Okonjo-Iweala (Director-General WTO, Nigeria — 1st woman & 1st African); Mark Rutte (Secretary-General NATO, Netherlands, succeeded Jens Stoltenberg in Oct 2024); Ursula von der Leyen (President European Commission); Karin Kneissl / Karim Khan (ICC); Rafael Grossi (Director-General IAEA).",
                    "Science, Tech & AI Pioneers: Jensen Huang (Co-founder & CEO of Nvidia — marketed GeForce 256 in 1999 as the world's first GPU); Sam Altman (CEO OpenAI); Sir Demis Hassabis (CEO Google DeepMind, 2024 Chemistry Nobel Laureate for AlphaFold); Elon Musk (SpaceX, Tesla, xAI); Tim Berners-Lee (Inventor of WWW).",
                    "Human Rights & Peace Figures: Navi Pillay (South African jurist & former UN High Commissioner for Human Rights — 2026 Nobel Peace Prize laureate); Malala Yousafzai (UN Messenger of Peace, 2014 Nobel Peace Prize)."
                ],
                "mcqs": [
                    m("Who assumed office as Secretary-General of NATO in October 2024 (succeeding Jens Stoltenberg), and who is the first female and first African Director-General of the World Trade Organization (WTO)?", "Emmanuel Macron and Kristalina Georgieva", "Mark Rutte (NATO Secretary-General) and Dr. Ngozi Okonjo-Iweala (WTO Director-General)", "Olaf Scholz and Amina Mohammed", "Alexander Stubb and Ajay Banga", "B", "Former Dutch PM Mark Rutte became NATO Secretary-General in October 2024, and Nigeria's Dr. Ngozi Okonjo-Iweala leads the WTO."),
                    m("Who is the co-founder and CEO of Nvidia (which released the GeForce 256 in 1999 as the world's first GPU and became the world's leading AI chipmaker)?", "Lisa Su", "Jensen Huang", "Pat Gelsinger", "Satya Nadella", "B", "Jensen Huang co-founded Nvidia in 1993 and serves as its President and CEO."),
                    m("Who is the current Managing Director of the International Monetary Fund (IMF) and who is the President of the World Bank Group?", "Christine Lagarde and David Malpass", "Kristalina Georgieva (IMF Managing Director) and Ajay Banga (World Bank President)", "Janet Yellen and Gita Gopinath", "Mario Draghi and Raghuram Rajan", "B", "Kristalina Georgieva leads the IMF and Ajay Banga serves as President of the World Bank."),
                    m("Which South African jurist and former UN High Commissioner for Human Rights was awarded the 2026 Nobel Peace Prize?", "Naledi Pandor", "Navi Pillay (Navanethem Pillay)", "Volker Türk", "Francesca Albanese", "B", "Navi Pillay was awarded the 2026 Nobel Peace Prize for her decades of leadership in international law and human rights.")
                ]
            },
            {
                "id": "gk_17", "no": 17, "title": "Nobel Prize Winners (Noble Winners)",
                "summary": "History of the Nobel Prizes (1901–2026), categories, awarding institutions, double laureates, and 2024–2026 winners.",
                "facts": [
                    "Founding & Categories: Established by the 1895 will of Swedish chemist Alfred Nobel (inventor of dynamite) and first awarded on December 10, 1901 across 5 original categories (Physics, Chemistry, Physiology or Medicine, Literature, Peace); 6th category (Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel) was added in 1968 (first awarded 1969). All prizes are presented in Stockholm, Sweden EXCEPT the Nobel Peace Prize, which is awarded in Oslo, Norway!",
                    "Famous Firsts & Multiple Laureates: 1st Woman to win a Nobel Prize & ONLY person to win in two different scientific fields: Marie Curie (Physics 1903, Chemistry 1911); Other 2-time winners: Linus Pauling (Chemistry 1954, Peace 1962), John Bardeen (Physics 1956 & 1972), Frederick Sanger (Chemistry 1958 & 1980), Barry Sharpless (Chemistry 2001 & 2022); ICRC won Peace Prize 3 times (1917, 1944, 1963); Youngest Laureate: Malala Yousafzai (age 17, Peace 2014); Pakistani Laureates: Dr. Abdus Salam (Physics 1979) & Malala Yousafzai (Peace 2014); 1st Asian Literature Laureate: Rabindranath Tagore (1913, Gitanjali).",
                    "Recent Laureates (2024–2026): 2024 Physics: John Hopfield & Geoffrey Hinton (Artificial Neural Networks); 2024 Chemistry: David Baker, Demis Hassabis & John Jumper (Protein Design & AlphaFold); 2026 Peace Prize: Navi Pillay; 2026 Chemistry Prize: Henri B. Kagan & Kenso Soai."
                ],
                "mcqs": [
                    m("In how many total categories are Nobel Prizes currently awarded, and which is the ONLY Nobel Prize presented in Oslo, Norway rather than Stockholm, Sweden?", "5 categories; Literature", "6 categories (5 original 1901 + Economics 1968/69); the Nobel Peace Prize is awarded in Oslo, Norway", "7 categories; Mathematics in Oslo", "6 categories; Medicine in Oslo", "B", "There are 6 Nobel categories (Mathematics is not one of them), and the Nobel Peace Prize is awarded in Oslo, Norway."),
                    m("Who was the first woman to win a Nobel Prize and remains the only person in history to win Nobel Prizes in two different sciences (Physics 1903 and Chemistry 1911)?", "Dorothy Hodgkin", "Marie Skłodowska Curie", "Irène Joliot-Curie", "Rosalind Franklin", "B", "Marie Curie won the 1903 Nobel Prize in Physics and the 1911 Nobel Prize in Chemistry."),
                    m("Who won the 2026 Nobel Peace Prize and the 2026 Nobel Prize in Chemistry respectively?", "António Guterres and Omar Yaghi", "Navi Pillay (2026 Peace) and Henri B. Kagan & Kenso Soai (2026 Chemistry)", "Volker Türk and Carolyn Bertozzi", "Narges Mohammadi and Moungi Bawendi", "B", "Navi Pillay received the 2026 Nobel Peace Prize, while Henri B. Kagan and Kenso Soai won the 2026 Nobel Prize in Chemistry."),
                    m("Who are the two Nobel Laureates from Pakistan and in which years and categories did they win?", "Dr. A.Q. Khan (1998) and Abdul Sattar Edhi (2011)", "Dr. Abdus Salam (Physics, 1979) and Malala Yousafzai (Peace, 2014)", "Dr. Salimuzzaman Siddiqui (Chemistry, 1965) and Dr. Abdus Salam (1979)", "Faiz Ahmad Faiz (Literature, 1981) and Malala Yousafzai (2014)", "B", "Dr. Abdus Salam won the 1979 Nobel Prize in Physics and Malala Yousafzai won the 2014 Nobel Peace Prize.")
                ]
            },
            {
                "id": "gk_18", "no": 18, "title": "Abbreviations (National, Legal, Financial & International)",
                "summary": "High-frequency acronyms tested in FIA AD, Inspector, FPSC, and CSS MPT papers.",
                "facts": [
                    "FIA, Law & Security Acronyms: FIA = Federal Investigation Agency; PECA = Prevention of Electronic Crimes Act (2016); AMLA = Anti-Money Laundering Act (2010); FATF = Financial Action Task Force; NACTA = National Counter Terrorism Authority; NADRA = National Database and Registration Authority; INTERPOL = International Criminal Police Organization; CrPC = Code of Criminal Procedure (1898); PPC = Pakistan Penal Code (1860); QSO = Qanun-e-Shahadat Order (1984).",
                    "Economic & Diplomatic Acronyms: CPEC = China-Pakistan Economic Corridor; BRI = Belt and Road Initiative; SIFC = Special Investment Facilitation Council; NFC = National Finance Commission; SWIFT = Society for Worldwide Interbank Financial Telecommunication; SDR = Special Drawing Rights (IMF); OPEC = Organization of the Petroleum Exporting Countries; ASEAN = Association of Southeast Asian Nations; SAARC = South Asian Association for Regional Cooperation.",
                    "Science & Tech Acronyms: LASER = Light Amplification by Stimulated Emission of Radiation; RADAR = Radio Detection and Ranging; SONAR = Sound Navigation and Ranging; GPS = Global Positioning System; SUPARCO = Space and Upper Atmosphere Research Commission; DNA = Deoxyribonucleic Acid; ELISA = Enzyme-Linked Immunosorbent Assay."
                ],
                "mcqs": [
                    m("What do the acronyms 'PECA' (2016) and 'FATF' stand for in law enforcement and financial regulation?", "Pakistan Electronic Code Act; Federal Anti-Terrorism Force", "Prevention of Electronic Crimes Act; Financial Action Task Force", "Public Electronic Communications Authority; Financial Audit Task Force", "Pakistani Cyber Crime Act; Foreign Assets Tracking Forum", "B", "PECA stands for Prevention of Electronic Crimes Act (2016), and FATF stands for Financial Action Task Force."),
                    m("What does the global banking messaging acronym 'SWIFT' stand for?", "System for World International Funds Transfer", "Society for Worldwide Interbank Financial Telecommunication", "Standard Worldwide Integrated Finance Terminal", "Secure Wire International Financial Transaction", "B", "SWIFT stands for Society for Worldwide Interbank Financial Telecommunication (headquartered in Belgium)."),
                    m("In physics and defense technology, what do 'LASER' and 'RADAR' stand for?", "Light Absorption by Solar Emission; Radio Direction and Ranging", "Light Amplification by Stimulated Emission of Radiation; Radio Detection and Ranging", "Long Aperture Stimulated Emission Ray; Rapid Detection and Ranging", "Linear Amplification of Sound and Electromagnetic Radiation; Radar Detection Array", "B", "LASER = Light Amplification by Stimulated Emission of Radiation; RADAR = Radio Detection and Ranging."),
                    m("What does 'SIFC' (established in Pakistan to fast-track foreign investment across key sectors) stand for?", "State Industrial Finance Corporation", "Special Investment Facilitation Council", "Strategic Infrastructure Funding Committee", "Sindh Investment and Finance Commission", "B", "SIFC stands for Special Investment Facilitation Council.")
                ]
            },
            {
                "id": "gk_19", "no": 19, "title": "Vaccines, Medicines & Vitamin Deficiencies",
                "summary": "Key vaccines (BCG, Polio, MMR), diseases by pathogen (virus vs. bacteria), and vitamin deficiencies.",
                "facts": [
                    "Landmark Vaccines: Smallpox: Edward Jenner (1796 — 1st disease globally eradicated by WHO in 1980); Rabies & Anthrax: Louis Pasteur (1885); Polio (IPV Injectable / killed virus): Jonas Salk (1955); Polio (OPV Oral drops / live attenuated): Albert Sabin (1961); BCG (Bacillus Calmette–Guérin): Vaccine against Tuberculosis (TB); DPT: Diphtheria, Pertussis (Whooping Cough), and Tetanus; MMR: Measles, Mumps, and Rubella.",
                    "Pathogen Classification: Viral Diseases: Polio, Rabies, Measles, Dengue (Aedes aegypti mosquito), Influenza, Hepatitis (A, B, C), HIV/AIDS, COVID-19, Smallpox; Bacterial Diseases: Tuberculosis (Mycobacterium tuberculosis), Cholera (Vibrio cholerae), Typhoid (Salmonella typhi), Tetanus, Diphtheria, Plague; Protozoan Disease: Malaria (Plasmodium, transmitted by Female Anopheles mosquito, treated with Quinine/Artemisinin).",
                    "Vitamins & Deficiencies: Fat-Soluble Vitamins: A, D, E, K; Water-Soluble Vitamins: B-Complex & Vitamin C. Deficiencies: Vitamin A (Retinol) -> Night Blindness (Nyctalopia); Vitamin B1 (Thiamine) -> Beriberi; Vitamin B3 (Niacin) -> Pellagra; Vitamin B12 (Cyanocobalamin, contains Cobalt) -> Pernicious Anemia; Vitamin C (Ascorbic Acid) -> Scurvy (bleeding gums); Vitamin D (Calciferol, Sunlight vitamin) -> Rickets / Osteomalacia; Vitamin E (Tocopherol) -> Sterility/Fragile RBCs; Vitamin K -> Failure of Blood Clotting."
                ],
                "mcqs": [
                    m("The 'BCG' (Bacillus Calmette–Guérin) vaccine is administered to newborns to provide immunity against which bacterial disease?", "Polio", "Tuberculosis (TB)", "Diphtheria", "Measles", "B", "BCG vaccine protects against Tuberculosis (TB), caused by Mycobacterium tuberculosis."),
                    m("Who developed the first injectable Inactivated Polio Vaccine (IPV) in 1955, and who developed the Oral Polio Vaccine (OPV) drops in 1961?", "Edward Jenner and Louis Pasteur", "Dr. Jonas Salk (Injectable IPV) and Dr. Albert Sabin (Oral OPV)", "Alexander Fleming and Robert Koch", "Ronald Ross and Walter Reed", "B", "Jonas Salk developed the injectable killed-virus polio vaccine (IPV), and Albert Sabin developed the oral attenuated polio vaccine (OPV)."),
                    m("Match the vitamin deficiency diseases correctly: Vitamin A, Vitamin B1, Vitamin C, Vitamin D, and Vitamin K:", "Vit A: Scurvy; Vit B1: Rickets; Vit C: Beriberi; Vit D: Night blindness", "Vit A: Night Blindness; Vit B1: Beriberi; Vit C: Scurvy; Vit D: Rickets; Vit K: Impaired Blood Clotting", "Vit A: Pellagra; Vit B1: Anemia; Vit C: Goiter; Vit D: Scurvy", "Vit A: Rickets; Vit B1: Scurvy; Vit C: Night Blindness; Vit D: Beriberi", "B", "Vitamin A deficiency causes Night Blindness, B1 causes Beriberi, C causes Scurvy, D causes Rickets, and K causes defective blood coagulation."),
                    m("Which species of mosquito transmits the Malaria parasite (Plasmodium), and which species transmits the Dengue virus?", "Culex for both", "Female Anopheles mosquito (Malaria) and Aedes aegypti mosquito (Dengue)", "Aedes aegypti (Malaria) and Anopheles (Dengue)", "Tsetse fly and Sandfly", "B", "Female Anopheles mosquitoes transmit Malaria, whereas Aedes aegypti mosquitoes transmit Dengue fever, Zika, and Yellow fever.")
                ]
            },
            {
                "id": "gk_20", "no": 20, "title": "Internet Related Information",
                "summary": "ARPANET, TCP/IP, HTTP/HTTPS, DNS, IPv4 vs. IPv6, Cloud, and Web milestones.",
                "facts": [
                    "Origins: ARPANET (1969, US Dept. of Defense) was the precursor to the Internet; Vint Cerf & Bob Kahn invented TCP/IP (adopted Jan 1, 1983 — 'Fathers of the Internet'); Ray Tomlinson sent the first networked email (and introduced the '@' symbol) in 1971; Tim Berners-Lee invented the World Wide Web (HTML, HTTP, URL, 1st browser) at CERN in 1989–1991.",
                    "Core Protocols & Ports: HTTP (Hypertext Transfer Protocol — Port 80); HTTPS (HTTP Secure via TLS/SSL — Port 443); FTP (File Transfer Protocol — Ports 20/21); SSH (Port 22); SMTP (Simple Mail Transfer Protocol for sending email — Port 25); DNS (Domain Name System, translates domain names like google.com to IP addresses — Port 53); POP3 (Port 110) & IMAP (Port 143) for retrieving email.",
                    "IPv4 vs. IPv6: IPv4 uses 32-bit addresses written in 4 decimal octets (e.g., 192.168.1.1, ~4.3 billion addresses); IPv6 uses 128-bit hexadecimal addresses (8 groups of 4 hex digits). MAC Address (Media Access Control) is a 48-bit (6-byte) physical hardware address burned into the NIC."
                ],
                "mcqs": [
                    m("What is the bit-length of an IPv4 address versus an IPv6 address, and what is the bit-length of a physical MAC address?", "16-bit IPv4, 64-bit IPv6, 32-bit MAC", "32-bit (IPv4), 128-bit (IPv6), and 48-bit (MAC Address)", "64-bit IPv4, 256-bit IPv6, 64-bit MAC", "32-bit IPv4, 64-bit IPv6, 128-bit MAC", "B", "IPv4 addresses are 32 bits (4 bytes), IPv6 addresses are 128 bits (16 bytes), and MAC addresses are 48 bits (6 bytes)."),
                    m("Which internet protocol translates human-readable domain names (such as www.fpsc.gov.pk) into numerical IP addresses?", "DHCP", "DNS (Domain Name System)", "SMTP", "SNMP", "B", "The Domain Name System (DNS, Port 53) resolves domain names to IP addresses."),
                    m("Which protocol is used for sending outgoing emails across the internet, and which protocols are used for retrieving incoming emails?", "POP3 for sending; SMTP for receiving", "SMTP (for sending outgoing email) and IMAP / POP3 (for retrieving incoming email)", "FTP for sending; HTTP for receiving", "ARP for sending; ICMP for receiving", "B", "Simple Mail Transfer Protocol (SMTP) sends outgoing email, while IMAP and POP3 retrieve incoming email from a mail server."),
                    m("Who are recognized as the 'Fathers of the Internet' for co-designing the TCP/IP protocol suite, and who sent the first email using the '@' symbol in 1971?", "Bill Gates and Steve Jobs", "Vint Cerf & Bob Kahn (TCP/IP) and Ray Tomlinson (First '@' Email, 1971)", "Tim Berners-Lee and Marc Andreessen", "Larry Page and Sergey Brin", "B", "Vint Cerf and Bob Kahn created TCP/IP, while Ray Tomlinson implemented the first networked email system using '@' in 1971.")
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
                "id": "comp_1", "no": 1, "title": "Basic Hardware Components",
                "summary": "CPU (ALU, CU, Registers), Motherboard, PSU, GPU, Buses, Input/Output Devices, and Secondary Storage.",
                "facts": [
                    "Central Processing Unit (CPU — 'Brain of the Computer'): Comprises 1. Arithmetic Logic Unit (ALU — performs arithmetic +, -, ×, ÷ and logical AND, OR, NOT comparisons), 2. Control Unit (CU — fetches, decodes, and directs instruction execution), and 3. Registers (ultra-fast on-chip temporary storage like PC, IR, MAR, MDR, Accumulator). Clock speed is measured in Gigahertz (GHz).",
                    "Motherboard, PSU & Buses: Motherboard is the main printed circuit board (PCB) connecting all components via system buses (Data Bus: bidirectional; Address Bus: unidirectional, determines max addressable memory; Control Bus). PSU (Power Supply Unit / SMPS) converts wall-outlet AC into regulated DC voltages (+12V, +5V, +3.3V).",
                    "Input, Output & Storage Devices: Input: Keyboard, Mouse, Scanner, MICR (Magnetic Ink Character Recognition — bank cheques), OMR (Optical Mark Reader — MCQ sheets), Barcode Reader, Microphone; Output: Monitor, Printer (Impact: Dot-Matrix/Daisy Wheel; Non-Impact: Laser, Inkjet, Thermal), Plotter (vector architectural drawings), Speaker; Secondary Storage: SSD (Solid State Drive — NAND flash, no moving parts) vs. HDD (magnetic platters)."
                ],
                "mcqs": [
                    m("Which internal sub-unit of the CPU actually performs mathematical calculations and logical comparisons?", "Control Unit (CU)", "Arithmetic Logic Unit (ALU)", "Memory Address Register", "Cache Controller", "B", "The Arithmetic Logic Unit (ALU) executes all arithmetic and logical operations inside the CPU."),
                    m("Which hardware component converts alternating current (AC) from a wall outlet into regulated direct current (DC) for a desktop computer, and which port transmits both HD video and digital audio over one cable?", "UPS and VGA", "PSU (Power Supply Unit) and HDMI (High-Definition Multimedia Interface)", "CMOS and PS/2", "BIOS and DVI", "B", "The PSU converts AC to DC for internal PC components, and HDMI carries both high-definition video and audio."),
                    m("Which input device is specifically used by banks to read the magnetic ink characters printed at the bottom of cheques, and which output device is used to print large engineering/architectural vector blueprints?", "OCR and Laser Printer", "MICR (Magnetic Ink Character Recognition) and Plotter", "OMR and Dot-Matrix Printer", "Barcode Reader and Thermal Printer", "B", "Banks use MICR readers to process cheques, and engineers use Plotters for large vector blueprints."),
                    m("What is the fastest memory location situated directly inside the CPU core itself (faster even than L1 Cache and RAM)?", "Virtual Memory", "CPU Registers", "ROM", "SSD", "B", "CPU Registers sit at the top of the memory hierarchy (Registers -> L1/L2/L3 Cache -> RAM -> SSD -> HDD).")
                ]
            },
            {
                "id": "comp_2", "no": 2, "title": "RAM and ROM Difference",
                "summary": "Volatility, read/write behavior, SRAM vs. DRAM, and PROM/EPROM/EEPROM firmware.",
                "facts": [
                    "RAM (Random Access Memory): Volatile primary working memory (loses all data when power is turned off); Read-and-Write memory storing the currently running OS and active applications.",
                    "Two Types of RAM: 1. SRAM (Static RAM): Uses 6-transistor flip-flops; very fast, expensive, does NOT need periodic refreshing; used for CPU Cache Memory (L1/L2/L3); 2. DRAM (Dynamic RAM): Uses 1 transistor + 1 capacitor per bit; slower, cheaper, must be refreshed thousands of times per second; used for main system RAM (DDR4 / DDR5).",
                    "ROM (Read-Only Memory): Non-volatile permanent memory (retains data without power); stores boot firmware (BIOS / UEFI) and POST (Power-On Self-Test). Types of ROM: PROM (Programmable ROM — written once), EPROM (Erasable PROM — erased using Ultraviolet/UV light), EEPROM (Electrically Erasable PROM / Flash Memory — erased electrically byte-by-byte or block-by-block)."
                ],
                "mcqs": [
                    m("What is the fundamental difference between RAM and ROM regarding power and data retention?", "RAM is non-volatile and read-only; ROM is volatile and read-write", "RAM is volatile (loses data when power turns off) and read-write; ROM is non-volatile (retains data without power) and stores boot firmware (BIOS/UEFI)", "Both RAM and ROM are volatile", "RAM stores the BIOS permanently; ROM stores temporary clipboard data", "B", "RAM is volatile read/write working memory, whereas ROM is non-volatile memory storing permanent boot firmware."),
                    m("Which type of RAM uses flip-flop transistors, does NOT require periodic electrical refreshing, and is used to build ultra-fast CPU Cache memory?", "DRAM (Dynamic RAM)", "SRAM (Static RAM)", "SDRAM", "EEPROM", "B", "Static RAM (SRAM) uses flip-flop latches, requires no refresh cycle, and serves as CPU cache memory."),
                    m("Which type of ROM is erased by exposing its quartz window to Ultraviolet (UV) light, and which type is erased electrically (forming the basis of modern Flash memory and BIOS chips)?", "PROM and DRAM", "EPROM (erased by UV light) and EEPROM (erased electrically)", "SRAM and CD-ROM", "Mask ROM and Virtual Memory", "B", "EPROM is erased with ultraviolet light, while EEPROM is erased and reprogrammed electrically."),
                    m("Which small battery on the motherboard powers the CMOS chip to keep the system clock and BIOS configuration settings alive when the PC is unplugged?", "Lithium-ion laptop battery", "CR2032 CMOS Coin-Cell Battery", "PSU Capacitor", "UPS Lead-Acid Battery", "B", "A CR2032 coin-cell battery on the motherboard maintains CMOS settings and the real-time clock.")
                ]
            },
            {
                "id": "comp_3", "no": 3, "title": "Basic Abbreviations Used in Computer (CPU, AI & IT Acronyms)",
                "summary": "Essential hardware, networking, AI, storage, and software abbreviations tested in FPSC/FIA exams.",
                "facts": [
                    "Processor, Memory & Hardware: CPU = Central Processing Unit; ALU = Arithmetic Logic Unit; GPU = Graphics Processing Unit; BIOS = Basic Input/Output System; UEFI = Unified Extensible Firmware Interface; CMOS = Complementary Metal-Oxide-Semiconductor; RAM = Random Access Memory; ROM = Read-Only Memory; USB = Universal Serial Bus; HDMI = High-Definition Multimedia Interface; ASCII = American Standard Code for Information Interchange (7-bit / 8-bit).",
                    "Artificial Intelligence (AI) & Modern Computing: AI = Artificial Intelligence (term coined by John McCarthy at the 1956 Dartmouth Conference); ML = Machine Learning; DL = Deep Learning; NLP = Natural Language Processing; LLM = Large Language Model; GPT = Generative Pre-trained Transformer; NPU = Neural Processing Unit; TPU = Tensor Processing Unit.",
                    "Networking, Web & Security: HTTP = Hypertext Transfer Protocol; HTTPS = Hypertext Transfer Protocol Secure; HTML = Hypertext Markup Language; URL = Uniform Resource Locator; VPN = Virtual Private Network; LAN / WAN / MAN = Local / Wide / Metropolitan Area Network; SQL = Structured Query Language; DBMS = Database Management System; CAPTCHA = Completely Automated Public Turing test to tell Computers and Humans Apart; PDF = Portable Document Format."
                ],
                "mcqs": [
                    m("In Artificial Intelligence, what does 'AI' stand for, who coined the term in 1956, and what does 'GPT' stand for?", "Automated Information; Alan Turing; General Processing Terminal", "Artificial Intelligence (coined by John McCarthy in 1956) and Generative Pre-trained Transformer (GPT)", "Algorithmic Integration; Marvin Minsky; Global Parallel Transformer", "Advanced Informatics; Claude Shannon; Guided Prompt Technology", "B", "John McCarthy coined the term 'Artificial Intelligence' in 1956, and GPT stands for Generative Pre-trained Transformer."),
                    m("What do the core computer abbreviations 'BIOS', 'ASCII', and 'USB' stand for?", "Binary Input System; American Standard Code for Internet; Universal System Bus", "Basic Input/Output System; American Standard Code for Information Interchange; Universal Serial Bus", "Base Internal Operating System; Advanced System Code for Information; Unified Serial Bus", "Built-in Operating Software; Automated Standard Character Index; Universal Storage Bus", "B", "BIOS = Basic Input/Output System; ASCII = American Standard Code for Information Interchange; USB = Universal Serial Bus."),
                    m("What do the web and database abbreviations 'URL', 'VPN', and 'SQL' stand for?", "Universal Routing Link; Virtual Public Node; System Query Logic", "Uniform Resource Locator; Virtual Private Network; Structured Query Language", "Unified Resource Language; Visual Private Network; Standard Question Language", "Uniform Reference Line; Virtual Protocol Number; Sequential Query Language", "B", "URL = Uniform Resource Locator; VPN = Virtual Private Network; SQL = Structured Query Language."),
                    m("What does 'CAPTCHA' stand for in cybersecurity and web verification?", "Computer Aided Protection Against Trojan and Cyber Hacking Attempts", "Completely Automated Public Turing test to tell Computers and Humans Apart", "Centralized Authentication Protocol for Testing Client Host Access", "Coded Alphanumeric Password Test for Controlling Human Access", "B", "CAPTCHA stands for Completely Automated Public Turing test to tell Computers and Humans Apart.")
                ]
            },
            {
                "id": "comp_4", "no": 4, "title": "MS Word, MS Excel & MS PowerPoint",
                "summary": "File extensions, keyboard shortcuts, formulas, and features across Microsoft Office.",
                "facts": [
                    "File Extensions (Office 2007–2026): MS Word: .docx (template .dotx, macro .docm); MS Excel: .xlsx (macro .xlsm); MS PowerPoint: .pptx (slide show .ppsx).",
                    "MS Word High-Yield Shortcuts: Ctrl + N (New), Ctrl + O (Open), Ctrl + S (Save), F12 (Save As), Ctrl + P (Print), Ctrl + Z (Undo), Ctrl + Y (Redo), Ctrl + F (Find), Ctrl + H (Replace), Ctrl + K (Insert Hyperlink), Ctrl + D (Font Dialog), Ctrl + Shift + D (Double Underline), Ctrl + L / E / R / J (Left / Center / Right / Justify alignment), Ctrl + Enter (Page Break), Shift + F7 (Thesaurus), F7 (Spell Check), Ctrl + ] / [ (Increase / Decrease font size by 1 pt). Default zoom range: 10% to 500%.",
                    "MS Excel High-Yield Shortcuts & Formulas: Every formula MUST begin with '=' (e.g., =SUM(A1:A10), =AVERAGE(B1:B5), =COUNT(), =IF(), =VLOOKUP()); F2 (Edit active cell), F4 (Toggle Absolute Reference $A$1), F11 (Create instant chart on a separate Chart Sheet; Alt + F1 creates embedded chart), Alt + = (AutoSum), Ctrl + ; (Insert current Date), Ctrl + Shift + : (Insert current Time), Shift + F11 (Insert new worksheet), Ctrl + Space (Select entire column), Shift + Space (Select entire row). Max zoom: 10% to 400%.",
                    "MS PowerPoint High-Yield Shortcuts: F5 (Start Slide Show from beginning), Shift + F5 (Start Slide Show from current slide), Ctrl + M (Insert a new slide in current presentation; note Ctrl + N creates a new presentation!), Esc (End Slide Show), B / W during slide show (Black / White screen)."
                ],
                "mcqs": [
                    m("In Microsoft Word, which shortcut key applies 'Double Underline' to selected text, and which shortcut key inserts a Hyperlink?", "Ctrl + U and Ctrl + L", "Ctrl + Shift + D (Double Underline) and Ctrl + K (Insert Hyperlink)", "Ctrl + D and Ctrl + H", "Ctrl + Alt + U and Ctrl + J", "B", "Ctrl + Shift + D applies Double Underline (Ctrl + D opens the Font dialog), and Ctrl + K inserts a hyperlink."),
                    m("In Microsoft Excel, which function key immediately creates a chart from selected data on a separate Chart Sheet, and which key edits the active cell?", "F5 and F7", "F11 (instant Chart Sheet) and F2 (Edit active cell)", "F4 and F9", "Alt + F4 and F12", "B", "Pressing F11 in Excel creates a chart on a new Chart Sheet, while F2 puts the active cell into edit mode."),
                    m("In Microsoft PowerPoint, which shortcut key inserts a NEW SLIDE into the active presentation, and which key starts the Slide Show from the CURRENT slide?", "Ctrl + N and F5", "Ctrl + M (New Slide) and Shift + F5 (Start Slide Show from Current Slide)", "Ctrl + S and Alt + F5", "Ctrl + Shift + M and F7", "B", "In PowerPoint, Ctrl + M inserts a new slide (Ctrl + N opens a new presentation file), F5 starts from Slide 1, and Shift + F5 starts from the current slide."),
                    m("In MS Excel, what symbol locks both the column and row in an Absolute Cell Reference (toggled with F4), and what shortcut inserts the current date?", "#A#1; Ctrl + D", "$A$1 (dollar signs); Ctrl + ; (semicolon) inserts the current date", "@A@1; Ctrl + T", "&A&1; Alt + =", "B", "$A$1 denotes an absolute cell reference, and Ctrl + ; inserts the current date (Ctrl + Shift + : inserts current time).")
                ]
            },
            {
                "id": "comp_5", "no": 5, "title": "Basic Computer Terminology",
                "summary": "Data hierarchy (Bit to Petabyte), Operating Systems, Compilers vs. Interpreters, Malware, and Number Systems.",
                "facts": [
                    "Digital Data Hierarchy: 1 Bit (Binary Digit: 0 or 1 — smallest unit of data); 4 Bits = 1 Nibble; 8 Bits = 1 Byte (1 character); 1,024 Bytes (2¹⁰) = 1 Kilobyte (KB); 1,024 KB = 1 Megabyte (MB); 1,024 MB = 1 Gigabyte (GB); 1,024 GB = 1 Terabyte (TB); 1,024 TB = 1 Petabyte (PB).",
                    "System Software & Translators: Operating System (OS — Windows, Linux, macOS, Android, iOS) manages hardware, memory, processes, and file systems; Kernel is the core of the OS; Virtual Memory (Swap/Paging) uses disk space as an extension of RAM; Compiler translates an entire high-level program into machine code at once, whereas an Interpreter translates and executes line-by-line; Assembler translates Assembly language.",
                    "Cybersecurity & Malware Terms: Phishing (fraudulent emails/links impersonating legitimate entities to steal credentials); Ransomware (encrypts victim's files and demands ransom); Trojan Horse (malware disguised as legitimate software; does not self-replicate); Worm (standalone malware that self-replicates across networks without needing a host file); Spyware / Keylogger (secretly records user keystrokes/activity); Firewall (filters incoming/outgoing network traffic based on security rules)."
                ],
                "mcqs": [
                    m("What is the smallest unit of digital information in computing, and how many bits make up 1 Nibble and 1 Byte respectively?", "Byte; 2 bits and 4 bits", "Bit (Binary Digit); 4 bits = 1 Nibble and 8 bits = 1 Byte", "Nibble; 8 bits and 16 bits", "Word; 4 bits and 32 bits", "B", "A bit (0 or 1) is the smallest unit of data; 4 bits form a nibble, and 8 bits form a byte."),
                    m("What is the difference between a 'Compiler' and an 'Interpreter' in programming languages?", "A compiler runs only in browsers; an interpreter runs in hardware", "A Compiler translates the entire high-level source program into machine code at once, whereas an Interpreter translates and executes it line-by-line", "An interpreter is faster than a compiler and produces an .exe file", "A compiler translates assembly language only", "B", "A compiler translates the whole program before execution, whereas an interpreter translates and executes statement by statement."),
                    m("Which type of malware self-replicates and spreads automatically across computer networks WITHOUT needing to attach itself to a host file or human action?", "Trojan Horse", "Computer Worm", "Adware", "Rootkit", "B", "Unlike a virus (which attaches to a host file) or a Trojan (which does not self-replicate), a Worm propagates autonomously over networks."),
                    m("What is the core component of an Operating System that remains resident in memory and directly manages CPU scheduling, memory, and hardware devices?", "Shell", "Kernel", "Registry", "Clipboard", "B", "The Kernel is the central core of an operating system bridging applications and physical hardware.")
                ]
            },
            {
                "id": "comp_6", "no": 6, "title": "Internet and Social Media",
                "summary": "Founding years, founders, parent companies, and features of major internet, search, and social media platforms.",
                "facts": [
                    "Search Engines & Web Browsers: Search Engines: Google (founded Sept 4, 1998 by Larry Page & Sergey Brin; parent company: Alphabet Inc.; CEO: Sundar Pichai), Bing (Microsoft), DuckDuckGo, Baidu, Yahoo!; Web Browsers: Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, Opera. (First graphical web browser: Mosaic / WorldWideWeb).",
                    "Major Social Media Platforms (Founders & Years): Facebook: Feb 2004 by Mark Zuckerberg (parent: Meta Platforms); YouTube: Feb 2005 by Jawed Karim, Chad Hurley & Steve Chen (acquired by Google in 2006; first video: 'Me at the zoo' by Jawed Karim on April 23, 2005); Twitter / X: March 2006 by Jack Dorsey, Noah Glass, Biz Stone & Evan Williams (acquired by Elon Musk in Oct 2022 and rebranded to X); WhatsApp: 2009 by Jan Koum & Brian Acton (acquired by Meta in 2014); Instagram: Oct 2010 by Kevin Systrom & Mike Krieger (acquired by Meta in 2012); LinkedIn: 2002/2003 by Reid Hoffman (acquired by Microsoft in 2016); TikTok (Douyin): 2016 by Zhang Yiming (parent: ByteDance).",
                    "Email & Cloud Concepts: CC = Carbon Copy (visible to all recipients); BCC = Blind Carbon Copy (hidden from other recipients); Cookies = small text files stored by websites in the user's browser to remember session state/preferences; Incognito / Private Mode = prevents browser from saving local history/cookies after closing the window (does not hide traffic from ISP)."
                ],
                "mcqs": [
                    m("In an email message, what do 'CC' and 'BCC' stand for, and what is the difference between them?", "Current Copy and Backup Copy", "Carbon Copy (visible to all recipients) and Blind Carbon Copy (hidden from other recipients)", "Common Copy and Blank Carbon Copy", "Client Copy and Broadcast Copy", "B", "CC (Carbon Copy) shows recipient addresses to everyone, while BCC (Blind Carbon Copy) hides the BCC recipient list from other recipients."),
                    m("Who founded Google in September 1998, and who were the three co-founders of YouTube in February 2005?", "Bill Gates & Paul Allen; Mark Zuckerberg", "Larry Page & Sergey Brin (Google, 1998) and Jawed Karim, Chad Hurley & Steve Chen (YouTube, 2005)", "Jeff Bezos; Jack Dorsey & Biz Stone", "Tim Berners-Lee; Jan Koum & Brian Acton", "B", "Larry Page and Sergey Brin founded Google in 1998; Jawed Karim, Chad Hurley, and Steve Chen founded YouTube in 2005."),
                    m("Who co-founded WhatsApp in 2009 and Instagram in 2010 (both later acquired by Meta Platforms)?", "Reid Hoffman and Zhang Yiming", "Jan Koum & Brian Acton (WhatsApp, 2009) and Kevin Systrom & Mike Krieger (Instagram, 2010)", "Jack Dorsey and Evan Williams", "Pavel Durov and Elon Musk", "B", "Jan Koum and Brian Acton founded WhatsApp in 2009, while Kevin Systrom and Mike Krieger launched Instagram in 2010."),
                    m("Which of the following is a Web Browser rather than a Search Engine?", "Google, Bing, and DuckDuckGo", "Mozilla Firefox (and Google Chrome, Safari, Microsoft Edge)", "Yahoo! Search and Baidu", "Yandex Search", "B", "Mozilla Firefox, Chrome, Safari, and Edge are Web Browsers (client software used to view websites), whereas Google, Bing, Baidu, and DuckDuckGo are Search Engines.")
                ]
            }
        ]
    }
]
