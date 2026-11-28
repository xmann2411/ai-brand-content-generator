"""Phase 2: extracts colours and fonts from the brand's official website.

Downloads the home page (address from brief.json → website), all linked CSS files and SVG logos,
counts HEX colours and fonts and records in which CSS rules each colour appears.
Output: crawl/style.json and the downloaded files in crawl/assets/.
Run from the project root: python scripts/extract_style.py
"""
import json
import re
import sys
import urllib.parse
import urllib.request
from collections import Counter
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent
base = json.loads((ROOT / "brief.json").read_text(encoding="utf-8"))["website"]
out_dir = ROOT / "crawl" / "assets"
out_dir.mkdir(parents=True, exist_ok=True)

# Colours that come from Bootstrap and the browser, not from the brand.
GENERIC = {"#ffffff", "#000000", "#333333", "#777777", "#dddddd", "#cccccc", "#eeeeee", "#f5f5f5", "#999999", "#555555",
           "#337ab7", "#23527c", "#286090", "#204d74", "#a94442", "#8a6d3b", "#3c763d", "#31708f", "#fcf8e3", "#f2dede",
           "#dff0d8", "#d9edf7", "#5cb85c", "#5bc0de", "#f0ad4e", "#d9534f", "#e7e7e7", "#e5e5e5", "#080808", "#9d9d9d"}


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (brand style check)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def expand(h):
    h = h.lower()
    return "#" + "".join(c * 2 for c in h[1:]) if len(h) == 4 else h


html = fetch(base)
css_urls = [urllib.parse.urljoin(base, u) for u in re.findall(r'<link[^>]+href=["\']([^"\']+\.css[^"\']*)', html)]
svg_urls = sorted({urllib.parse.urljoin(base, u) for u in re.findall(r'src=["\']([^"\']+\.svg)', html) if "logo" in u.lower()})

colors, fonts, where = Counter(), Counter(), {}
for i, url in enumerate(css_urls):
    css = fetch(url)
    (out_dir / f"site_{i}.css").write_text(css, encoding="utf-8")
    for rule in re.findall(r"([^{}]+)\{([^}]*)\}", css):
        selector, body = rule
        for h in re.findall(r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b", body):
            c = expand(h)
            colors[c] += 1
            where.setdefault(c, set()).add(selector.strip()[:60])
        for f in re.findall(r"font-family:\s*([^;]+)", body):
            fonts[f.split(",")[0].strip().strip("'\"")] += 1

logo_colors = {}
for i, url in enumerate(svg_urls):
    svg = fetch(url)
    (out_dir / f"logo_{i}.svg").write_text(svg, encoding="utf-8")
    logo_colors[url] = sorted({expand(h) for h in re.findall(r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b", svg)})

brand = [{"hex": c, "count": n, "used_in": sorted(where[c])[:5]} for c, n in colors.most_common() if c not in GENERIC]
style = {"website": base, "css": css_urls, "logos": logo_colors, "brand_colors": brand[:25], "fonts": fonts.most_common(10)}
(ROOT / "crawl" / "style.json").write_text(json.dumps(style, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"{len(css_urls)} CSS, {len(svg_urls)} logo SVG → crawl/style.json")
for b in brand[:12]:
    print(f"  {b['hex']} ×{b['count']}  {', '.join(b['used_in'][:2])}")
print("  fonts:", ", ".join(f"{f} ×{n}" for f, n in fonts.most_common(5)))
