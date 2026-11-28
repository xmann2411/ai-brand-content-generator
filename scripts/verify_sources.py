"""Phase 2: checks every verified website fact against the stored copy of its source.

For each fact in sources.json with `excerpts`, the script finds the crawled page for the fact's URL
(crawl/pages.json → crawl/txt/<slug>.txt, or crawl/assets/*.css for CSS facts) and checks that every
excerpt occurs in it (case and whitespace are ignored). It records the result and the SHA-256 of the
stored source in the fact's `verification` field.

Facts from label photos, Instagram or the user cannot be checked offline; they get `method: manual`
with the reason, so a human check is visible instead of silently passing.

Usage (from the project root, after crawling):  python scripts/verify_sources.py
Exit code 0 = all excerpts found, 1 = some excerpt missing, 2 = crawl data not available.
"""
import hashlib
import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def normalise(text: str) -> str:
    """Lower case, unify quotes and collapse whitespace, so formatting does not decide the match."""
    text = text.replace(" ", " ").replace("„", '"').replace("”", '"').replace("“", '"').replace("’", "'")
    return re.sub(r"\s+", " ", text).strip().lower()


def contains(haystack: str, needle: str) -> bool:
    return normalise(needle) in normalise(haystack)


def url_key(url: str) -> str:
    return re.sub(r"^https?://(www\.)?", "", url).rstrip("/")


def manual_reason(fact: dict) -> str | None:
    url = fact.get("url") or ""
    if fact.get("status") != "verified":
        return "assumption, not a verified fact"
    if "instagram.com" in url:
        return "Instagram post (not stored offline); checked by hand in the browser"
    if re.search(r"\.(png|jpe?g|webp)$", url, re.I):
        return "label or product photo; read by hand from the image"
    if not fact.get("excerpts"):
        return "no excerpt recorded"
    return None


def find_source(fact: dict, pages: dict) -> Path | None:
    url = fact["url"]
    if url.endswith(".css"):
        # extract_style.py saves the linked stylesheets as site_0.css, site_1.css …; use the one that has the first excerpt.
        for css in sorted((ROOT / "crawl" / "assets").glob("site_*.css")):
            if contains(css.read_text(encoding="utf-8", errors="replace"), fact["excerpts"][0]):
                return css
        return None
    wanted = url_key(url)
    for page_url, info in pages.items():
        if url_key(page_url) == wanted and "slug" in info:
            return ROOT / "crawl" / "txt" / f"{info['slug']}.txt"
    return None


def verify(sources: dict, pages: dict, today: str) -> list[str]:
    """Updates each fact's `verification` in place and returns a list of problems."""
    problems = []
    for fact in sources["facts"]:
        reason = manual_reason(fact)
        if reason:
            fact["verification"] = {"method": "manual", "reason": reason}
            continue
        src = find_source(fact, pages)
        if not src or not src.exists():
            fact["verification"] = {"method": "excerpt", "found": False, "reason": "stored source not found", "checked_at": today}
            problems.append(f"{fact['id']}: stored source for {fact['url']} not found")
            continue
        raw = src.read_bytes()
        text = raw.decode("utf-8", "replace")
        missing = [e for e in fact["excerpts"] if not contains(text, e)]
        fact["verification"] = {
            "method": "excerpt",
            "found": not missing,
            "source_file": src.relative_to(ROOT).as_posix(),
            "source_sha256": hashlib.sha256(raw).hexdigest(),
            "checked_at": today,
        }
        if missing:
            fact["verification"]["missing"] = missing
            problems += [f"{fact['id']}: excerpt not found in {src.name}: \"{e}\"" for e in missing]
    return problems


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    pages_file = ROOT / "crawl" / "pages.json"
    if not (ROOT / "crawl" / "txt").exists():
        print("crawl/txt/ is missing (it is not in the public repo). Run the crawl scripts first; see prompts/02_analysis.md.")
        return 2
    sources_file = ROOT / "sources.json"
    sources = json.loads(sources_file.read_text(encoding="utf-8"))
    pages = json.loads(pages_file.read_text(encoding="utf-8"))
    problems = verify(sources, pages, date.today().isoformat())
    sources_file.write_text(json.dumps(sources, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    checked = [f for f in sources["facts"] if f["verification"]["method"] == "excerpt"]
    manual = [f for f in sources["facts"] if f["verification"]["method"] == "manual"]
    for p in problems:
        print("✗", p)
    print(f"{len(checked) - len({p.split(':')[0] for p in problems})}/{len(checked)} website facts verified against the stored source; "
          f"{len(manual)} facts need a manual check (label photos, Instagram, assumptions).")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
