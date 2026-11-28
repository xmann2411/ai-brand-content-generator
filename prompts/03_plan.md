# Phase 3: Plan for three posts

**Input:** `brief.json`, `analysis.md`, `sources.json` · **Output:** `plan.json`, `plan.md`

If `plan.json` exists and its `status` starts with "approved", go to phase 4.

**Important: the templates in `src/templates/` determine the formats.** Without changing the templates, the posts are:
- **post1**: a 6-slide carousel (cover, 4 recipes with AI backgrounds `post1_slide2`–`post1_slide5`, call to save),
  with the jar `assets/jar_fig_240.png`;
- **post2**: a single image with the AI background `post2_image` and the jar `assets/jar_plum_240.png`;
- **post3**: a 3-slide Paint carousel, drawn entirely in code (sun and fig tree, pasted fig jar,
  the word POPUST being erased, logo).
Products, copy, recipes and background scenes are free. Another format (e.g. story, reel, a different number of slides) means
changing a template in phase 5: list it in the plan as a separate task.

For each post, define: the goal (from `brief.json`), the concept, the slides (headline, label, AI background scene and where
empty space is left for the jar) and 2–4 reasons that refer to the analysis or `sources.json`.

Rules:
- **The image model only draws backgrounds and food scenes.** The logo, jar, label and all text are added by code.
- Headlines in the brand's Instagram style (e.g. short sentences ending with a full stop).
- Every recipe or claim must be backed by `sources.json`. If there is no backing, propose a replacement
  (example from the demo: "yogurt and nuts" was replaced with the Brie cake, the brand's official recipe).
- No prices, discounts or health claims. Do not invent quotes from real people.
- **Palette:** `global_rules.palette` must contain every colour from `src/lib/common.js → C` (QA checks this).
  If the analysis gives a different palette, change `C` and record the source of each colour (website, Instagram or "derived").
- List the risks for each post and the dates (has the date of the event or offer already passed?).

Write `plan.json` following `prompts/schemas.md` (including `assets_required` with `url` and `save_as` from `brief.json`).
Write `plan.md` for reading and **stop: ask the user for approval**. After approval, run
`python scripts/approve_plan.py --by "<name>" --decision "…"`: it records the approval together with the plan's SHA-256.
If the plan is changed later, the approval becomes stale and `npm run qa` fails until the plan is approved again.
