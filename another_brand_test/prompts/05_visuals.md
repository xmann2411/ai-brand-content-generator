# Phase 5: Visuals

**Input:** `copy.json`, `plan.json`, `assets/` · **Output:** `backgrounds/`, `output/post1/`, `post2/`, `post3/`

Skip the phase only if all backgrounds exist **and** all PNGs in `output/post1–3/` exist. If the backgrounds exist
but `output/` does not, skip only step 1.

1. **AI backgrounds:** adapt the scenes in `src/prompts/backgrounds.js` to the plan (the ids stay `post1_slide2`–`post1_slide5`
   and `post2_image`), then run `npm run backgrounds`. The prompts are written to `backgrounds/PROMPTS.md`.
   - With `OPENAI_API_KEY` in `.env`: generates them through the OpenAI Images API and records them in `backgrounds/meta.json`.
   - Without a key (manual mode): the script creates `backgrounds/manual.json`. The user generates the images in ChatGPT or Gemini
     (each image in a new chat), saves them as `backgrounds/<id>.png` and writes the tool and date in `manual.json`.
   - `--provider=pollinations`: free, no key, but low resolution and the service's logo in the corner (rejected in the demo).
   - Existing backgrounds are skipped (`--force` to regenerate).
2. **Review every background before rendering:** it must have no text, jars, bottles, packaging or people.
   If it does, generate it again.
3. **Render:** `npm run render` turns the HTML templates (`src/templates/`) into 1080×1350 PNGs.
4. **Review the images:** `python scripts/contact_sheet.py`. If the jar or text collides with something in the photo,
   adjust the layout in the template (jar position, the background's `object-position`) and render again. Record every
   template change in `qa.md`.
