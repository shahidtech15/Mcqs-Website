#!/usr/bin/env python3
"""
Compiles SECTIONS_PART1 (38 topics) and SECTIONS_PART2 (46 topics) into
frontend/js/data_fia_ad_inspector_topics.js:
- 6 Major Subject Sections (English, Pakistan Studies, I.Q., Islamic Studies, General Knowledge, Computer)
- 84 Sub-Topics with Important Information & Key Exam Facts
- 336 Solved Topic-Wise MCQs (also exposed as a flat array for the main Quiz Engine)
"""

import json
from pathlib import Path
from fia_topics_part1 import SECTIONS_PART1
from fia_topics_part2 import SECTIONS_PART2
from isl_subcats_1_4 import SUBCATS_1_4
from isl_subcats_5_8 import SUBCATS_5_8
from isl_subcats_9_12 import SUBCATS_9_12
from isl_subcats_13_16 import SUBCATS_13_16
from isl_subcats_17_20 import SUBCATS_17_20

ROOT = Path(__file__).resolve().parent.parent
OUT_JS = ROOT / "frontend" / "js" / "data_fia_ad_inspector_topics.js"


def main():
    all_sections = SECTIONS_PART1 + SECTIONS_PART2
    assert len(all_sections) == 6, f"Expected 6 sections, got {len(all_sections)}"

    isl_subcats = {}
    for d in (SUBCATS_1_4, SUBCATS_5_8, SUBCATS_9_12, SUBCATS_13_16, SUBCATS_17_20):
        isl_subcats.update(d)
    isl_by_no = {idx: tuples[:50] for idx, (_, tuples) in enumerate(isl_subcats.items(), start=1)}

    total_topics = 0
    flat_mcqs = []
    letters = ["A", "B", "C", "D"]

    for sec in all_sections:
        for topic in sec["topics"]:
            total_topics += 1
            if sec["id"] == "islamic_studies" and topic["no"] in isl_by_no:
                extra_mcqs = []
                for q_idx, tup in enumerate(isl_by_no[topic["no"]], start=1):
                    q_text, optA, optB, optC, optD, corr_letter, exp = tup
                    raw_opts = {"A": optA, "B": optB, "C": optC, "D": optD}
                    corr_val = raw_opts[corr_letter]
                    distractors = [raw_opts[k] for k in letters if k != corr_letter]
                    target_pos = (topic["no"] * 7 + q_idx * 3) % 4
                    target_letter = letters[target_pos]
                    ordered = []
                    d_i = 0
                    for pos in range(4):
                        if pos == target_pos:
                            ordered.append(corr_val)
                        else:
                            ordered.append(distractors[d_i])
                            d_i += 1
                    extra_mcqs.append({
                        "q": q_text,
                        "a": ordered[0],
                        "b": ordered[1],
                        "c": ordered[2],
                        "d": ordered[3],
                        "ans": target_letter,
                        "exp": exp,
                    })
                topic["mcqs"] = topic["mcqs"][:4] + extra_mcqs

            sub_label = f"{sec['title']}: {topic['no']}. {topic['title']}"
            for idx, item in enumerate(topic["mcqs"], start=1):
                qid = f"fia84_{topic['id']}_q{idx}"
                item["_id"] = qid
                flat_mcqs.append({
                    "_id": qid,
                    "questionText": item["q"],
                    "options": {
                        "A": item["a"],
                        "B": item["b"],
                        "C": item["c"],
                        "D": item["d"]
                    },
                    "correctAnswer": item["ans"],
                    "explanation": item["exp"],
                    "sectionId": sec["id"],
                    "sectionTitle": sec["title"],
                    "topicId": topic["id"],
                    "topicNo": topic["no"],
                    "topicTitle": topic["title"],
                    "subCategory": sub_label,
                    "category": {
                        "_id": "cat_fia_84_topics",
                        "name": "AD FIA & Inspector 84-Topic Syllabus"
                    },
                    "difficulty": "Medium"
                })

    assert total_topics == 84, f"Expected 84 topics, got {total_topics}"
    assert len(flat_mcqs) == 1336, f"Expected 1336 MCQs, got {len(flat_mcqs)}"

    js_content = (
        "/**\n"
        " * Official AD FIA (BS-17) & Inspector FIA (BS-16) 84-Topic Master Syllabus Dataset\n"
        " * Covers all 6 Major Sections and 84 Sub-Topics with Important Information, Key Exam Facts,\n"
        " * and 336 Topic-Wise Solved MCQs.\n"
        " */\n"
        "(function (global) {\n"
        "  'use strict';\n\n"
        f"  const FIA_SYLLABUS_SECTIONS = {json.dumps(all_sections, ensure_ascii=False, indent=2)};\n\n"
        f"  const FIA_84_TOPICS_MCQS = {json.dumps(flat_mcqs, ensure_ascii=False, indent=2)};\n\n"
        "  global.FIA_AD_INSPECTOR_SECTIONS = FIA_SYLLABUS_SECTIONS;\n"
        "  global.FIA_AD_INSPECTOR_84_MCQS = FIA_84_TOPICS_MCQS;\n"
        "})(typeof window !== 'undefined' ? window : globalThis);\n"
    )

    OUT_JS.write_text(js_content, encoding="utf-8")
    print(f"Wrote {OUT_JS} ({len(js_content):,} bytes, {len(all_sections)} sections, {total_topics} topics, {len(flat_mcqs)} MCQs)")


if __name__ == "__main__":
    main()
