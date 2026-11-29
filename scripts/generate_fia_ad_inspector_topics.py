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

ROOT = Path(__file__).resolve().parent.parent
OUT_JS = ROOT / "frontend" / "js" / "data_fia_ad_inspector_topics.js"


def main():
    all_sections = SECTIONS_PART1 + SECTIONS_PART2
    assert len(all_sections) == 6, f"Expected 6 sections, got {len(all_sections)}"

    total_topics = 0
    flat_mcqs = []

    for sec in all_sections:
        for topic in sec["topics"]:
            total_topics += 1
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
    assert len(flat_mcqs) == 336, f"Expected 336 MCQs, got {len(flat_mcqs)}"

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
