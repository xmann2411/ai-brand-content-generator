"""Downloads the brand's logo and product photos listed in plan.json → assets_required.

These files belong to the brand and are not included in the public repository.
Usage (from the project root):  python scripts/download_assets.py
Existing files are skipped; use --force to download them again.
"""
import json
import sys
import urllib.request
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent
plan = json.loads((ROOT / "plan.json").read_text(encoding="utf-8"))
force = "--force" in sys.argv

for item in plan.get("assets_required", []):
    url, target = item.get("url", ""), ROOT / item["save_as"]
    if not url.startswith("http"):
        print(f"skip  {item['save_as']}: no download URL ({url or 'empty'})")
        continue
    if target.exists() and not force:
        print(f"ok    {item['save_as']} (already exists)")
        continue
    target.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (asset download)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read()
    target.write_bytes(data)
    print(f"saved {item['save_as']} ({len(data) // 1024} KB) from {url}")
