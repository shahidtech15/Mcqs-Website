#!/usr/bin/env python3
"""
Removes the third-party malvertising ad blocks (bauval.org / abscloud.org)
from all HTML files in frontend/, keeping only official Google AdSense and
Google Analytics 4 (G-TEPBG0KLFR).
"""

import re
from pathlib import Path

FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"

EXISTING_BANNER_RE = re.compile(
    r"\s*<!-- Sponsored 160x300(?: & 160x600)? Banner Slot -->.*?</aside>\n?",
    flags=re.DOTALL,
)


def main():
    html_files = sorted(FRONTEND_DIR.glob("*.html"))
    cleaned_count = 0
    for f in html_files:
        original = f.read_text(encoding="utf-8")
        cleaned = EXISTING_BANNER_RE.sub("\n", original)
        if cleaned != original:
            f.write_text(cleaned, encoding="utf-8")
            cleaned_count += 1
    print(f"Removed third-party bauval.org / abscloud.org ad slots from {cleaned_count} HTML file(s).")


if __name__ == "__main__":
    main()
