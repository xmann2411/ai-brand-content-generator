"""Combines all PNGs from output/ into one overview image (output/contact_sheet.png)."""
import sys
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
files = sorted((root / "output").glob("post*/*.png"))
if len(sys.argv) > 1:
    files = [f for f in files if any(k in f.name for k in sys.argv[1:])]
tw, th, cols = 432, 540, 4
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * tw + (cols + 1) * 12, rows * th + (rows + 1) * 12), "#dddddd")
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB").resize((tw, th), Image.LANCZOS)
    sheet.paste(im, (12 + (i % cols) * (tw + 12), 12 + (i // cols) * (th + 12)))
out = root / "output" / "contact_sheet.png"
sheet.save(out)
print(out, len(files))
