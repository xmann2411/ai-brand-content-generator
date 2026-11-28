"""Phase 6: automatic QA check of the finished posts.

Usage (after `npm run render`):  python scripts/qa.py
Result: printed in the terminal and saved to output/qa_report.json. Exit code 1 if any check fails.
Manual checks (looking at the images) and human approval are recorded in qa.md.
"""
import hashlib
import importlib.util
import json
import re
import subprocess
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
copy = json.loads((ROOT / "copy.json").read_text(encoding="utf-8"))
plan = json.loads((ROOT / "plan.json").read_text(encoding="utf-8"))

results = []


def check(name, ok, detail=""):
    results.append({"check": name, "ok": bool(ok), "detail": detail})


# 1. Files and dimensions
expected = []
for post in copy["posts"]:
    units = post.get("slides") or [None]
    for u in units:
        name = f"{post['id']}_slide{u['n']}" if u else f"{post['id']}_image"
        expected.append((post["id"], name))
bad_dims = []
for pid, name in expected:
    f = ROOT / "output" / pid / f"{name}.png"
    if not f.exists():
        bad_dims.append(f"{name}: file missing")
        continue
    size = Image.open(f).size
    if size != (1080, 1350):
        bad_dims.append(f"{name}: {size}")
check("All images exist and are 1080x1350", not bad_dims, "; ".join(bad_dims) or f"{len(expected)} images")

# 2. Post captions
cap_issues = []
for post in copy["posts"]:
    f = ROOT / "output" / post["id"] / "caption.txt"
    if not f.exists():
        cap_issues.append(f"{post['id']}: caption.txt missing")
        continue
    text = f.read_text(encoding="utf-8")
    if post["caption"] not in text:
        cap_issues.append(f"{post['id']}: caption.txt does not match copy.json")
    if len(text) > 2200:
        cap_issues.append(f"{post['id']}: {len(text)} characters (Instagram allows 2200)")
    tags = re.findall(r"#\w+", text)
    if len(tags) > 30:
        cap_issues.append(f"{post['id']}: {len(tags)} hashtags")
check("Captions: exist, match copy.json, ≤2200 characters, ≤30 hashtags", not cap_issues, "; ".join(cap_issues))

# 3. Claims and sources (scripts/check_copy.py)
cc = subprocess.run([sys.executable, str(ROOT / "scripts" / "check_copy.py")], capture_output=True, text=True, encoding="utf-8")
check("Claims: each has a source, no forbidden wording", cc.returncode == 0, cc.stdout.strip().splitlines()[-1] if cc.stdout else cc.stderr)

# 4. Logo and jars: only original files from didaboza.hr, never from the image generator
assets = {a["save_as"].split("/")[-1]: a["url"] for a in plan["assets_required"]}
asset_info, missing = {}, []
for fname, url in assets.items():
    f = ROOT / "assets" / fname
    if not f.exists():
        missing.append(fname)
        continue
    asset_info[fname] = {"url": url, "sha256": hashlib.sha256(f.read_bytes()).hexdigest()[:16]}
srcs = set()
for html in (ROOT / "build").glob("*/*.html"):
    srcs |= set(re.findall(r'<img[^>]+src="([^"]+)"', html.read_text(encoding="utf-8")))
jar_logo_srcs = {s for s in srcs if re.search(r"jar_|logo", s)}
outside = [s for s in jar_logo_srcs if not s.startswith("../../assets/")]
check("Logo and jars come only from assets/ (downloaded from didaboza.hr)", not missing and not outside,
      "; ".join(missing + outside) or ", ".join(sorted({s.split('/')[-1] for s in jar_logo_srcs})))
bg_srcs = sorted(s.split("/")[-1] for s in srcs if "/backgrounds/" in s)
check("AI backgrounds are used only as backgrounds (backgrounds/), not from the test folder",
      all("_test" not in s for s in srcs) and len(bg_srcs) == 5, ", ".join(bg_srcs))

# 5. Backgrounds recorded (tool, date)
manual = ROOT / "backgrounds" / "manual.json"
meta = ROOT / "backgrounds" / "meta.json"
rec = json.loads(manual.read_text(encoding="utf-8")) if manual.exists() else {}
if rec.get("tool"):
    origin_ok, origin = True, f"manual: {rec['tool']} {rec.get('date', '')}".strip()
elif meta.exists():
    origin_ok, origin = True, "automatic: backgrounds/meta.json"
else:
    origin_ok, origin = False, "fill in the tool and date in backgrounds/manual.json (or generate with npm run backgrounds)"
check("Origin of the AI backgrounds recorded", origin_ok, origin)

# 6. Colours and fonts from the brand analysis
# The palette is defined once, in src/lib/common.js (C); each of its colours must be recorded in the plan.
common = (ROOT / "src" / "lib" / "common.js").read_text(encoding="utf-8")
c_block = re.search(r"export const C = \{(.*?)\};", common, re.S).group(1)
BRAND = {h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}\b", c_block)}
plan_palette = {h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}\b", json.dumps(plan["global_rules"]["palette"]))}
not_in_plan = BRAND - plan_palette
check("Palette in code (common.js) is recorded in the plan (plan.json → palette)", not not_in_plan,
      ", ".join(sorted(not_in_plan)) or f"{len(BRAND)} colours")
FONTS_OK = {"Lora", "Open Sans", "Patrick Hand", "Pixelify Sans", "VT323", "Times New Roman"}
off_colors, off_fonts = set(), set()
for html in (ROOT / "build").glob("*/*.html"):
    t = html.read_text(encoding="utf-8")
    style = "\n".join(re.findall(r"<style>(.*?)</style>", t, re.S)) + "\n".join(re.findall(r'style="([^"]+)"', t))
    if "post3" not in html.parent.name:  # Paint intentionally uses the Win95 palette
        off_colors |= {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", style)} - BRAND
    for fam in re.findall(r"font(?:-family)?:[^;}]*?'([^']+)'", style):
        if fam not in FONTS_OK:
            off_fonts.add(fam)
check("Colours in posts 1 and 2 come from the brand palette", not off_colors, ", ".join(sorted(off_colors)))
check("Fonts come from the analysis (Lora, Open Sans, Patrick Hand) + pixel fonts for Paint", not off_fonts, ", ".join(sorted(off_fonts)))


# 7. Text contrast (WCAG): ≥4.5 for normal text, ≥3 for large headlines
def lum(hexc):
    r, g, b = (int(hexc[i:i + 2], 16) / 255 for i in (1, 3, 5))
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


PAIRS = [
    ("headlines and steps: brown on cream", "#48301e", "#fbf4e4", 4.5),
    ("labels and tip: olive on cream", "#56652c", "#fbf4e4", 4.5),
    ("CTA: cream on olive", "#fbf4e4", "#56652c", 4.5),
    ("plum: cream on dark overlay (~#1c1c38)", "#fbf4e4", "#1c1c38", 4.5),
    ("plum: gold label on dark overlay", "#e6c77a", "#1c1c38", 4.5),
    ("Paint: black on white", "#000000", "#ffffff", 4.5),
    ("Paint: blue on white", "#0000ff", "#ffffff", 4.5),
]
low = [f"{n}: {ratio(a, b):.1f}" for n, a, b, need in PAIRS if ratio(a, b) < need]
check("Text contrast ≥ WCAG AA", not low,
      "; ".join(low) or ", ".join(f"{n.split(':')[0]} {ratio(a, b):.1f}" for n, a, b, _ in PAIRS))

# 8. Smallest visible text, measured in the browser (on a ~390 px wide phone → factor 0.36)
ts = subprocess.run(["node", str(ROOT / "scripts" / "text_sizes.mjs")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT)
texts = json.loads(ts.stdout) if ts.returncode == 0 else []
if texts:
    s = texts[0]
    check("Smallest visible text ≥ 24 px (≈ 8.6 pt on a phone)", s["px"] >= 24,
          f"smallest {s['px']:.0f} px ≈ {s['px'] * 0.36:.1f} pt on a 390 px screen ({s['file']}: \"{s['text']}\")")
else:
    check("Smallest visible text ≥ 24 px (≈ 8.6 pt on a phone)", False, ts.stderr.strip()[:200])

# 9. Website facts checked against the stored source (scripts/verify_sources.py writes `verification`)
sources = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))
facts = [f for f in sources["facts"] if f.get("status") == "verified"]
unrecorded = [f["id"] for f in facts if "verification" not in f]
failed_ex = [f["id"] for f in facts if f.get("verification", {}).get("method") == "excerpt" and not f["verification"].get("found")]
n_ex = sum(1 for f in facts if f.get("verification", {}).get("method") == "excerpt")
n_manual = sum(1 for f in facts if f.get("verification", {}).get("method") == "manual")
check("Website facts verified against the stored source (verify_sources.py)", not unrecorded and not failed_ex and n_ex > 0,
      "; ".join([f"not checked: {', '.join(unrecorded)}"] * bool(unrecorded) + [f"excerpt missing: {', '.join(failed_ex)}"] * bool(failed_ex))
      or f"{n_ex} by excerpt + SHA-256, {n_manual} manual (labels, Instagram)")

# 10. The approval belongs to the current plan (scripts/approve_plan.py)
spec = importlib.util.spec_from_file_location("approve_plan", ROOT / "scripts" / "approve_plan.py")
approve_plan = importlib.util.module_from_spec(spec)
spec.loader.exec_module(approve_plan)
problem = approve_plan.approval_problem(plan)
check("Plan approval matches the current plan (SHA-256)", problem is None, problem or f"sha256 {approve_plan.plan_hash(plan)[:16]}…")

report = {"results": results, "assets": asset_info}
(ROOT / "output" / "qa_report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
for r in results:
    print(("✓ " if r["ok"] else "✗ ") + r["check"] + (f"  [{r['detail']}]" if r["detail"] else ""))
failed = [r for r in results if not r["ok"]]
print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
sys.exit(1 if failed else 0)
