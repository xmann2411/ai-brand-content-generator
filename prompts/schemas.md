# Shape of the files the code reads

The code (`src/render.js`, `src/templates/*.js`, `scripts/check_copy.py`, `scripts/qa.py`) expects exactly these fields.
The examples are shortened; the full example from the demo is `sources.json`, `plan.json` and `copy.json` in the original project.
Field values that end up on the images or in captions are Croatian; all other values are English.

## sources.json (phase 2)

```json
{
  "checked_at": "2026-11-26",
  "facts": [
    { "id": "plum-label", "status": "verified", "claim": "Label: PEKMEZ Šljiva, BEZ DODANOG ŠEĆERA …",
      "url": "https://…/packshot.png", "use_in": ["post2"] },
    { "id": "plum-ingredients", "status": "verified", "claim": "Ingredients: plum …", "url": "https://…/pekmez-sljiva-240/",
      "excerpts": ["Sastojci: šljiva. Sadrži prirodno prisutne šećere"], "use_in": ["post2"] }
  ],
  "do_not_use": [ { "claim": "pogodna za dijabetičare (suitable for diabetics)", "reason": "health claim", "url": "https://…" } ],
  "unavailable": [ "Instagram: only 12 posts visible without logging in" ]
}
```
`status`: `verified` or `assumption`. For a claim from a label, `url` is the product photo or the product page.
`excerpts` (website facts only) are verbatim phrases from the page; `scripts/verify_sources.py` adds `verification`.
In `plan.json`, `approval` (with `plan_sha256`) is written by `scripts/approve_plan.py`, never by hand.

## plan.json (phase 3)

```json
{
  "status": "approved 2026-11-28 (name)",
  "approval": { "date": "2026-11-28", "by": "name", "plan_sha256": "…", "decisions": ["…"] },
  "global_rules": {
    "palette": { "cream_bg": "#fbf4e4", "olive": "#56652c", "…": "every colour from src/lib/common.js must be here" },
    "type": { "headline": "Lora Bold", "…": "…" },
    "claims_forbidden": ["…"]
  },
  "assets_required": [
    { "id": "logo", "url": "https://…/logo.png", "save_as": "assets/logo.png" },
    { "id": "jar_fig_240", "url": "https://…", "save_as": "assets/jar_fig_240.png" },
    { "id": "jar_plum_240", "url": "https://…", "save_as": "assets/jar_plum_240.png" }
  ],
  "posts": [ { "id": "post1", "title": "…", "goal": "…", "format": "…", "concept": "…", "rationale": ["…"], "slides": [ … ] },
             { "id": "post2", "…": "…" }, { "id": "post3", "…": "…" } ]
}
```

## copy.json (phase 4): fields the templates show

Every post has `id`, `caption`, `hashtags` (the first one `#didaboza`), `caption_sources`; every slide has `sources` and `alt_text`.

**post1** (6-slide carousel; `n` = 1–6, backgrounds `post1_slide2`–`post1_slide5`):

| `type` | fields |
|---|---|
| `cover` (n=1) | `label`, `headline` (line break after the first ". "), `sub`, `hint` |
| `recipe` (n=2–5) | `label`, `headline`, `steps` (exactly 3), `tip` (optional, small text) |
| `cta` (n=6) | `headline`, `sub`, `accent`, `footer` |

**post2** (single image, background `post2_image`): `image: { label, headline, fact_line, fine_print, footer }`

**post3** (Paint, 3 slides, no AI backgrounds):
`window_ui: { title_bar, menu: [6 items], status_bar }` and `slides`:
- n=1: `headline` (the drawing of the sun and fig tree is in the template)
- n=2: `headline`, `canvas_text` (next to the pasted fig jar)
- n=3: `headline`, `sub` (the word POPUST being erased and the logo are in the template)

Other fields (e.g. `revisions`, `notes`) are not read by the code but should stay for the PDF and review.
