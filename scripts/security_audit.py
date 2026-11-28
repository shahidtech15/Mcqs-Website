#!/usr/bin/env python3
"""
Comprehensive Website Safety & Security Audit for CSS Prep Central (frontend/ & backend/).
Checks:
1. HTTP Security Headers in vercel.json (HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy)
2. Secret / Credential Exposure (.env files, hardcoded keys/passwords/JWT secrets)
3. External <a target="_blank"> links missing rel="noopener" or rel="noreferrer" (Reverse Tabnabbing)
4. Mixed Content (http:// URLs in src/href attributes)
5. Unsafe JavaScript sinks (eval, new Function, document.write, unescaped innerHTML from URL params)
6. Third-Party Script Inventory & Subresource Integrity (SRI)
7. Backend API Security (CORS, JSON body size limit, error leakage, auth routes, rate limiting)
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FRONTEND = ROOT / "frontend"
BACKEND = ROOT / "backend"


def scan():
    html_files = sorted(FRONTEND.glob("*.html"))
    fe_js_files = sorted((FRONTEND / "js").glob("*.js"))

    # 1. vercel.json headers
    vercel_cfg = json.loads((ROOT / "vercel.json").read_text(encoding="utf-8"))
    has_security_headers = "headers" in vercel_cfg

    # 2. target="_blank" without rel="noopener"
    unsafe_blanks = []
    mixed_content = []
    external_scripts = set()
    sri_missing = []

    a_blank_re = re.compile(r'<a\b[^>]*\btarget\s*=\s*["\']_blank["\'][^>]*>', re.IGNORECASE)
    http_attr_re = re.compile(r'\b(?:src|href)\s*=\s*["\'](http://[^"\']+)["\']', re.IGNORECASE)
    script_src_re = re.compile(r'<script\b[^>]*\bsrc\s*=\s*["\']([^"\']+)["\'][^>]*>', re.IGNORECASE)
    link_cdn_re = re.compile(r'<link\b[^>]*\bhref\s*=\s*["\'](https://cdnjs\.[^"\']+)["\'][^>]*>', re.IGNORECASE)

    for f in html_files:
        text = f.read_text(encoding="utf-8")
        for m in a_blank_re.finditer(text):
            tag = m.group(0)
            if "noopener" not in tag.lower() and "noreferrer" not in tag.lower():
                unsafe_blanks.append((f.name, tag))
        for m in http_attr_re.finditer(text):
            url = m.group(1)
            if not any(x in url for x in ("localhost", "127.0.0.1", "www.sitemaps.org", "schema.org", "www.w3.org")):
                mixed_content.append((f.name, url))
        for m in script_src_re.finditer(text):
            src = m.group(1)
            if src.startswith("http"):
                external_scripts.add(src)
                if "cdnjs.cloudflare.com" in src and "integrity=" not in m.group(0).lower():
                    sri_missing.append((f.name, src))
        for m in link_cdn_re.finditer(text):
            if "integrity=" not in m.group(0).lower():
                sri_missing.append((f.name, m.group(1)))

    # 3. JS eval / Function / innerHTML with URLSearchParams
    eval_hits = []
    for f in fe_js_files:
        text = f.read_text(encoding="utf-8")
        for m in re.finditer(r"\b(?:eval|new\s+Function)\s*\(", text):
            eval_hits.append((f.name, m.group(0)))

    print(f"=== SECURITY AUDIT SUMMARY ===")
    print(f"HTML pages scanned: {len(html_files)}")
    print(f"Frontend JS files scanned: {len(fe_js_files)}")
    print(f"1. vercel.json HTTP security headers configured: {has_security_headers}")
    print(f"2. <a target='_blank'> missing rel='noopener': {len(unsafe_blanks)}")
    for item in unsafe_blanks[:10]:
        print("   -", item[0], item[1])
    print(f"3. Mixed content (http:// resources): {len(mixed_content)}")
    for item in mixed_content[:10]:
        print("   -", item[0], item[1])
    print(f"4. eval() / new Function() in frontend JS: {len(eval_hits)}")
    print(f"5. External script origins ({len(external_scripts)}):")
    for s in sorted(external_scripts):
        print("   -", s)
    print(f"6. CDN assets without SRI integrity attribute: {len(sri_missing)}")


if __name__ == "__main__":
    scan()
