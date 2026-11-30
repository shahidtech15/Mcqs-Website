# -*- coding: utf-8 -*-
"""
Compiles the 1,000 new Islamiat MCQs across the 20 uploaded FIA/FPSC subcategories
(50 MCQs per subcategory) and integrates them into:
1. frontend/js/data_islamiat_1000.js (expanding window.ISLAMIAT_1000_MCQS from 1,000 to 2,000 MCQs)
2. frontend/js/data_fia_ad_inspector_topics.js (enriching the 20 Islamic Studies topics with all 50 MCQs each)
"""
import json
import os
import re

from isl_subcats_1_4 import SUBCATS_1_4
from isl_subcats_5_8 import SUBCATS_5_8
from isl_subcats_9_12 import SUBCATS_9_12
from isl_subcats_13_16 import SUBCATS_13_16
from isl_subcats_17_20 import SUBCATS_17_20

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ISL_JS_PATH = os.path.join(ROOT, "frontend", "js", "data_islamiat_1000.js")
FIA_JS_PATH = os.path.join(ROOT, "frontend", "js", "data_fia_ad_inspector_topics.js")


def load_existing_1000():
    with open(ISL_JS_PATH, "r", encoding="utf-8") as f:
        text = f.read()
    start = text.find("return [")
    if start == -1:
        start = text.find("const data = [")
    if start == -1:
        raise RuntimeError("Could not find array start in data_islamiat_1000.js")
    arr_start = text.find("[", start)
    end_marker = text.rfind("];")
    if end_marker == -1:
        raise RuntimeError("Could not find closing '];' in data_islamiat_1000.js")
    json_str = text[arr_start:end_marker + 1]
    items = json.loads(json_str)
    # Keep only the original 1..1000 items for idempotency
    orig = [x for x in items if int(x.get("questionId", 0)) <= 1000]
    print(f"Loaded {len(orig)} original Islamiat MCQs (IDs 1..1000).")
    return orig


def main():
    all_subcats = {}
    for d in (SUBCATS_1_4, SUBCATS_5_8, SUBCATS_9_12, SUBCATS_13_16, SUBCATS_17_20):
        all_subcats.update(d)

    assert len(all_subcats) == 20, f"Expected 20 subcategories, got {len(all_subcats)}"

    orig_items = load_existing_1000()
    new_items = []
    fia_isl_mcqs_by_num = {}

    qid = 1001
    letters = ["A", "B", "C", "D"]
    difficulties = ["Easy", "Medium", "Hard", "Medium"]

    for subcat_idx, (subcat_name, tuples_list) in enumerate(all_subcats.items(), start=1):
        assert len(tuples_list) >= 50, f"Subcategory '{subcat_name}' has {len(tuples_list)} MCQs (expected >= 50)"
        tuples_list = tuples_list[:50]
        fia_topic_mcqs = []

        for q_local_idx, tup in enumerate(tuples_list):
            q_text, optA, optB, optC, optD, corr_letter, exp = tup
            raw_opts = {"A": optA, "B": optB, "C": optC, "D": optD}
            corr_val = raw_opts[corr_letter]
            distractors = [raw_opts[k] for k in letters if k != corr_letter]

            # Deterministically rotate the correct answer position across A, B, C, D
            target_pos = (qid + q_local_idx * 3 + subcat_idx) % 4
            target_letter = letters[target_pos]

            ordered_vals = []
            d_i = 0
            for pos in range(4):
                if pos == target_pos:
                    ordered_vals.append(corr_val)
                else:
                    ordered_vals.append(distractors[d_i])
                    d_i += 1

            final_opts = {
                "A": ordered_vals[0],
                "B": ordered_vals[1],
                "C": ordered_vals[2],
                "D": ordered_vals[3],
            }

            item = {
                "_id": f"isl_{qid}",
                "questionId": qid,
                "questionText": q_text,
                "options": final_opts,
                "correctAnswer": target_letter,
                "correctAnswerText": corr_val,
                "explanation": exp,
                "category": {"name": "Islamiat"},
                "subCategory": subcat_name,
                "difficulty": difficulties[qid % 4],
                "source": "FIA AD / Inspector & FPSC Islamic Studies Master Bank",
            }
            new_items.append(item)

            fia_topic_mcqs.append({
                "q": q_text,
                "options": ordered_vals,
                "ans": target_pos,
                "exp": exp,
            })

            qid += 1

        fia_isl_mcqs_by_num[subcat_idx] = fia_topic_mcqs

    assert len(new_items) == 1000, f"Expected 1000 new items, got {len(new_items)}"
    combined = orig_items + new_items
    assert len(combined) == 2000, f"Expected 2000 combined items, got {len(combined)}"

    # Write updated frontend/js/data_islamiat_1000.js
    js_header = """/**
 * Master Data Module: 2,000 High-Yield Islamiat (Islamic Studies) MCQs
 * Includes:
 * - 1,000 Core CSS/PMS/FPSC Solved Islamiat MCQs (10 Comprehensive Modules, IDs 1-1000)
 * - 1,000 FIA AD / Inspector & FPSC Subcategory Solved Islamiat MCQs (20 Uploaded Subcategories x 50 MCQs, IDs 1001-2000)
 */
(function (root, factory) {
  var data = factory();
  if (typeof window !== 'undefined') {
    window.ISLAMIAT_1000_MCQS = data;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = data;
  }
})(this, function () {
  return """
    js_footer = """;
});
"""
    with open(ISL_JS_PATH, "w", encoding="utf-8") as f:
        f.write(js_header + json.dumps(combined, ensure_ascii=False, indent=2) + js_footer)

    print(f"Successfully wrote {len(combined)} MCQs to {ISL_JS_PATH}")

    # Also update the 20 Islamic Studies topics in frontend/js/data_fia_ad_inspector_topics.js
    if os.path.exists(FIA_JS_PATH):
        with open(FIA_JS_PATH, "r", encoding="utf-8") as f:
            fia_text = f.read()
        prefix = "window.FIA_AD_INSPECTOR_SYLLABUS = "
        p_idx = fia_text.find(prefix)
        if p_idx != -1:
            json_start = p_idx + len(prefix)
            json_end = fia_text.rfind("};")
            if json_end != -1:
                fia_obj = json.loads(fia_text[json_start:json_end + 1])
                updated_topics = 0
                for sec in fia_obj.get("sections", []):
                    if sec.get("id") == "islamiat":
                        for t in sec.get("topics", []):
                            num = int(t.get("num", 0))
                            if num in fia_isl_mcqs_by_num:
                                t["mcqs"] = fia_isl_mcqs_by_num[num]
                                updated_topics += 1
                total_fia_mcqs = sum(
                    len(t.get("mcqs", []))
                    for s in fia_obj.get("sections", [])
                    for t in s.get("topics", [])
                )
                fia_obj["meta"]["totalMcqs"] = total_fia_mcqs
                fia_header = "// Auto-generated Complete AD FIA & Inspector 84-Topic Study & MCQ Bank\n"
                with open(FIA_JS_PATH, "w", encoding="utf-8") as f:
                    f.write(fia_header + prefix + json.dumps(fia_obj, ensure_ascii=False, indent=2) + ";\n")
                print(f"Updated {updated_topics} Islamic Studies topics in {FIA_JS_PATH} (new total FIA Hub MCQs: {total_fia_mcqs})")


if __name__ == "__main__":
    main()
