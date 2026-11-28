"""Extracts the main content (without menu and footer) from the crawled pages (crawl/txt/).

Output: crawl/main/<slug>.txt (first line is the URL) and crawl/all_main.txt (everything together).
Run from the project root: python crawl/scripts/main.py
For another brand, adjust FOOTER_MARK (the first footer line repeated on every page).
"""
import json
import os
import re

FOOTER_MARK = "\nPonuda\n- Poklon paketi 2026"

pages = json.load(open("crawl/pages.json", encoding="utf-8"))
os.makedirs("crawl/main", exist_ok=True)
out = []
for url, v in pages.items():
    if "slug" not in v:
        continue
    t = open(f"crawl/txt/{v['slug']}.txt", encoding="utf-8").read()
    # main content: from the first H1 heading to the footer
    m = re.search(r"\n# ", t)
    body = t[m.start() + 1:] if m else t
    f = body.find(FOOTER_MARK)
    if f > 0:
        body = body[:f]
    # remove the repeated menu some pages have right below the heading
    body = re.sub(r"^(# [^\n]+\n)\n- Ponuda\n.*?- Kontakt\n(- \n)*", r"\1", body, flags=re.S)
    path = re.sub(r"^https?://[^/]+", "", url)
    open(f"crawl/main/{v['slug']}.txt", "w", encoding="utf-8").write(f"{path}\n{body.strip()}")
    out.append(f"\n\n========== [{v['slug']}] {path}\n{body.strip()}")
open("crawl/all_main.txt", "w", encoding="utf-8").write("".join(out))
print(f"{len(out)} pages → crawl/main/ and crawl/all_main.txt")
