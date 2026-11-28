"""Checks copy.json against sources.json and the claim rules (phase 4, and QA in phase 6).

Usage:  python scripts/check_copy.py
Exit code 0 = no problems, 1 = problems found.
The forbidden patterns are Croatian on purpose: they are matched against the Croatian post copy.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

FORBIDDEN = [
    (r"bez\s+šećera", "'bez šećera' / 'sugar-free' (only 'bez dodanog šećera' / 'no added sugar' is allowed)"),
    (r"\beko\b|organsk", "eco/organic"),
    (r"dijabet", "diabetics"),
    (r"vitamin", "vitamins"),
    (r"krvn", "blood pressure"),
    (r"detox|detoks|imunit", "detox/immunity"),
    (r"\d+\s*%|€|\bkn\b", "percentage or price"),
    (r"najpoznat|najprodav|\bhit\b", "unverifiable superlative"),
    (r"zdrav", "health claim"),
]
SKIP_KEYS = {"alt_text", "sources", "canvas_details", "n", "type"}
MAX_HEADLINE = 36
BRAND_TAG = "#didaboza"


def units(post):
    return post.get("slides") or [post["image"]]


def texts(post):
    out = [("caption", post["caption"])]
    for sl in units(post):
        tag = f"slide {sl.get('n', 'image')}"
        for k, v in sl.items():
            if k in SKIP_KEYS:
                continue
            if isinstance(v, str):
                out.append((f"{tag}.{k}", v))
            elif isinstance(v, list):
                out += [(f"{tag}.{k}", x) for x in v if isinstance(x, str)]
    return out


def find_problems(copy: dict, sources: dict) -> list[str]:
    ids = {f["id"] for f in sources["facts"]}
    problems = []
    for post in copy["posts"]:
        pid = post["id"]
        used = set(post.get("caption_sources", []))
        for sl in units(post):
            used |= set(sl.get("sources", []))
        problems += [f"{pid}: source not found in sources.json: {m}" for m in sorted(used - ids)]

        for where, t in texts(post):
            low = t.lower()
            for rx, name in FORBIDDEN:
                for m in re.finditer(rx, low):
                    ctx = low[max(0, m.start() - 12): m.end()]
                    if rx.startswith(r"bez\s+") and "dodan" in ctx:
                        continue
                    problems.append(f"{pid} {where}: {name} -> {t[:70]}")
            if pid == "post2" and "ekološ" in low:
                problems.append(f"{pid} {where}: 'ekološki' (eco) for the plum spread -> {t[:70]}")

        for sl in units(post):
            h = sl.get("headline", "")
            if len(h) > MAX_HEADLINE:
                problems.append(f"{pid} slide {sl.get('n', 'image')}: headline longer than {MAX_HEADLINE} characters ({len(h)})")

        tags = post["hashtags"]
        if not tags or tags[0] != BRAND_TAG or not 3 <= len(tags) <= 5:
            problems.append(f"{pid}: hashtags must start with {BRAND_TAG} and be 3–5")
    return problems


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    sources = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))
    copy = json.loads((ROOT / "copy.json").read_text(encoding="utf-8"))
    problems = find_problems(copy, sources)
    for line in problems:
        print(line)
    print("no problems" if not problems else f"{len(problems)} problems")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
