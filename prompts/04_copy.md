# Phase 4: Copy

**Input:** the approved `plan.json`, `sources.json` · **Output:** `copy.json`, `copy.md`

If `copy.json` exists and `npm run check` passes, go to phase 5.

The post copy is written **in Croatian** (text on the images, captions, hashtags, alt text). Notes and `revisions` are in English.

Write `copy.json` exactly as described in `prompts/schemas.md`: the templates show only the fields listed there
(e.g. a recipe has `label`, `headline`, 3 `steps` and an optional `tip`; the Paint slides have no label).
For each post, write a caption (a short first line, 2–3 short paragraphs, lines with emojis for practical information)
and hashtags (`#didaboza` + 2–4 topical ones). Every slide also gets an `alt_text`.

Rules:
- Informal address ("ti"), a warm, family tone. **Headline at most 36 characters.**
- For every slide and caption, list `sources` (ids from `sources.json`). If a claim has no source, remove it
  or add a source to `sources.json` (with a link).
- Product name as on the label. Next to "bez dodanog šećera" (no added sugar), add "Sadrži prirodno prisutne šećere." (contains naturally occurring sugars).
- **A real person who has passed away** (Dida): do not attribute invented words or actions to him ("Dida said", "Dida opened").
  Sayings the brand publishes (from `sources.json`) are allowed, and so are playful slogans about his character that
  rely on verified facts (e.g. "Dida ne zna što je AI. Dida zna Paint." with the fact that every fig is opened by hand).
  In the caption for such a joke, use the conditional ("Da je Dida radio…" / "If Dida had made…").
- Paint headlines use a pixel font (Pixelify Sans): in it a capital **C** reads like O and **Z** like 2.
  Avoid those capitals or rephrase the sentence.
- Record every revision in `revisions`: original suggestion → final → why.

Run `npm run check` and fix everything it reports. Write `copy.md` for reading.
