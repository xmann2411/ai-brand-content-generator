# AI brand content generator: three Instagram posts for Dida Boža

[![tests](https://github.com/xmann2411/ai-brand-content-generator/actions/workflows/tests.yml/badge.svg)](https://github.com/xmann2411/ai-brand-content-generator/actions/workflows/tests.yml)

A repeatable process from a brief to three finished Instagram posts for the Croatian brand **Dida Boža** ([@dida_boza](https://www.instagram.com/dida_boza/), [didaboza.hr](https://www.didaboza.hr/)).

An agent in Claude Code produces the analysis, plan and copy, following the prompts in `prompts/`. Code produces the visuals and runs the checks.

**Key principle:** the image model only draws food backgrounds. The logo, the real jar photo and all text are added by code (HTML/CSS → PNG), so the label and logo stay accurate.

> **Disclaimer:** this is an unofficial demo made for a practical task (an AI products job application). It is not affiliated with, endorsed by or published on behalf of Dida Boža / Hermes International d.o.o. or Croxet. The posts in `output/` were never published. Brand names, logos and product photos belong to their owners. The original Dida Boža logo and jar photos and the copied website text are **not included** in this repository; `npm run assets` and the crawl scripts download them from the brand's public website for local use.

**Language:** the posts are for a Croatian audience, so the text on the images and the captions are in **Croatian**. Everything else (code, prompts, analysis, plan, notes) is in English. Croatian quotes from the brand's website and labels are kept in the original, with an English translation.

## Finished posts

| | Format | Goal | Files |
|---|---|---|---|
| **Post 1** "Jedna smokva. Četiri recepta." (One fig. Four recipes.) | carousel, 6 slides | saves | `output/post1/` |
| **Post 2** "Didina šljiva. Za hladne dane." (Dida's plum. For cold days.) | single image | purchase interest | `output/post2/` |
| **Post 3** "Dida ne zna što je AI. Dida zna Paint." (Dida doesn't know what AI is. Dida knows Paint.) | carousel, 3 slides | reactions and shares | `output/post3/` |

Each folder contains the PNGs (1080×1350) and `caption.txt` (caption and hashtags). The reasoning is in `plan.md` and all copy is in `copy.md`. All slides at a glance: `output/contact_sheet.png`.

## Running it

Requirements: **Node 22+**, **Chrome or Edge** (rendering uses the installed browser), **Python 3** with **Pillow**.

```bash
npm install
pip install pillow
```

Download the brand's logo and jar photos (URLs in `plan.json → assets_required`) into `assets/`:
```bash
npm run assets
```

The AI backgrounds are generated in one of three ways:
- `OPENAI_API_KEY` in `.env` (example in `.env.example`)
- manually, following `backgrounds/PROMPTS.md`
- `--provider=pollinations` (no key)

```bash
npm run backgrounds
```

Render the HTML templates to PNG, into `output/`:
```bash
npm run render
```

Check the copy against `sources.json`:
```bash
npm run check
```

Full QA check (result in `output/qa_report.json`):
```bash
npm run qa
```

Unit tests (`pip install pytest`; they also run on every push in GitHub Actions):
```bash
npm test
```

Re-check the website facts against the crawled pages (needs the crawl data locally):
```bash
npm run verify
```

Record a plan approval bound to the plan's SHA-256 (any later change makes it stale):
```bash
python scripts/approve_plan.py --by "Name"
```

The PDF guide and review is rebuilt from `docs/overview.html` with `npm run pdf`.

Phases 1–4 are run in Claude Code with the start command from [`prompts/00_start.md`](prompts/00_start.md).

## Phases

Each phase saves a file. If all output files of a phase exist, the phase is skipped, so work resumes from the last saved phase (the rules are in `prompts/00_start.md`). The shape of the JSON files the code reads is described in `prompts/schemas.md`.

| Phase | Input | What it does | Output | Who |
|---|---|---|---|---|
| 1. Brief | user's answers, logo, jar photos | collects the brand, products, goals and constraints | `brief.json`, `assets/` | Claude Code + human |
| 2. Analysis | website, labels, Instagram | tone, colours, fonts, audience, topics; every claim marked as verified, assumption or risk | `analysis.md`, `sources.json`, `crawl/` | Claude Code + `crawl/scripts/` |
| 3. Plan | analysis, brief | goal, format, concept and reasoning for 3 posts; human approval | `plan.json`, `plan.md` | Claude Code + human |
| 4. Copy | plan, sources | headlines, recipes, captions, hashtags, alt text, list of revisions | `copy.json`, `copy.md` | Claude Code + `check_copy.py` |
| 5. Visuals | copy, plan, assets | AI backgrounds, then HTML templates → PNG | `backgrounds/`, `output/` | `npm run backgrounds`, `npm run render` |
| 6. Check | finished posts | automatic (13) and manual checks | `qa.md`, `output/qa_report.json` | `npm run qa` + human |

**Test run (2026-11-28):** a new agent with no context got a clean copy of the project (only the brief, logo, jars, prompts, code and the ChatGPT backgrounds) and the start command. It went through all phases in about 13 minutes. It produced its own analysis, plan and copy, all 10 images and a passing QA. It found 17 unclear points in the prompts: the shape of the JSON files was missing, the `crawl/main/` folder was named wrongly, it was not clear that the templates fix the formats, `manual.json` was missing and there was no date check. All were fixed in the prompts and code.

## What is automated and what is not

| Step | How it runs | Automated? | Where |
|---|---|---|---|
| Brief | answers written into `brief.json` | no, a human answers; the agent asks the questions | `prompts/01_brief.md` |
| Crawling the website | Python scripts | yes | `crawl/scripts/` |
| Brand colours and fonts from the CSS | Python script | yes | `scripts/extract_style.py` |
| Instagram review | the agent in a browser, without logging in | partly: the agent does it, nothing is scripted | `prompts/02_analysis.md` |
| Analysis, plan, copy | the agent in Claude Code following the prompts | partly: the agent writes them; **no code calls the Claude API** | `prompts/02–04` |
| Checking quoted facts against the stored website text | Python script, writes the result and source SHA-256 into `sources.json` | yes, for website facts; label photos and Instagram are checked by hand | `scripts/verify_sources.py` |
| Plan approval | a human approves; the script records the plan's SHA-256 | the approval is human, the hash check is automatic | `scripts/approve_plan.py` |
| Copy rules (sources, forbidden claims, headline length, hashtags) | Python script | yes | `scripts/check_copy.py` |
| AI backgrounds | OpenAI API, or manually in ChatGPT/Gemini | yes with a key; **in this demo manual (ChatGPT)** | `src/backgrounds.js` |
| Reviewing the backgrounds | a human (or the agent) looks at them | no | `prompts/05_visuals.md` |
| Rendering the posts | HTML templates → PNG | yes, deterministic | `src/render.js` |
| QA (13 checks) | Python + browser | yes | `scripts/qa.py` |
| Final visual review and approval | a human | no | `qa.md` |
| Unit tests | pytest, also on every push in GitHub Actions | yes | `tests/`, `.github/workflows/tests.yml` |

## Tools and models in this demo

- **Claude Code**, model Claude Opus 5.5: phases 1–4, code, image review
- **ChatGPT** (manual, model not shown in the interface): 5 AI backgrounds, recorded in `backgrounds/manual.json`
- **Pollinations** (no key), tried and rejected: low resolution, does not follow the prompt, service logo in the corner. The test image is in `backgrounds/_test_pollinations/`.
- **playwright-core** 1.65 with Chrome: HTML → PNG
- **Python 3.14** + Pillow: checks and image previews
- **Google Fonts**: Lora, Open Sans, Patrick Hand (brand fonts), Pixelify Sans and VT323 (Paint)

## Human steps

1. The brief, and permission to download the logo and jar photos from didaboza.hr.
2. Approving the plan after phase 3.
3. Generating the AI backgrounds in ChatGPT (in manual mode) and recording the tool and date in `backgrounds/manual.json`.
4. Reviewing `qa.md` and the images before delivery.

## What can vary between runs

- **AI backgrounds** are different every time. The layout is built so the jar and text do not depend on details of the photo, but the background still needs to be reviewed.
- **Wording** of the copy in phases 2–4 changes between runs, but the rules (sources, forbidden claims, headlines) and `check_copy.py` keep it within the same limits.
- **Facts on the website** can change (prices, sales, range). The analysis should be repeated before new posts.
- **What stays the same:** logo, jars, layout, colours, fonts and post 3, which is entirely code.

## Test on a second brand: Croxet (`another_brand_test/`)

The recipe was also tried on a brand that is completely different from Dida Boža: **Croxet** ([@croxetingprojects](https://www.instagram.com/croxetingprojects/)), handmade crochet bags, Instagram only, no website.

**How the test was set up:**
- The inputs were a brief, the logo and 9 cut-out bag photos (provided by the user).
- A new agent with no context went through phases 1–6 in about 17 minutes.
- The user generated the backgrounds in Gemini.

**Result:**
- a hero post "Prugasta. S resama. Jedina takva." (Striped. With fringes. One of a kind.)
- a 6-slide personality-test carousel "Svaka ima karakter. Koja si ti?" (Each one has character. Which one are you?)
- a Paint post for Cyber Monday with "50 % popusta na odabrane modele" (50% off selected models)

QA passes 11/11, and the images are in `another_brand_test/output/`.

**What the test showed:**
- **The templates and checks are tied to Dida Boža.** The agent had to rework the templates, palette, hashtag and some of the checks (`check_copy.py`, `qa.py`). So the recipe cannot be applied to another brand without code changes.
- **Two QA checks passed falsely on the first run:** only the logo was checked, and contrast was measured on Dida Boža's colours. The agent changed the checks to read the products, fonts and colour pairs from the plan. Those changes exist only in the test copy; the main `qa.py` does not have them yet.
- **Phase 2 has no path for an Instagram-only brand:** the crawl and `extract_style.py` need a website.
- **The Cormorant Garamond font draws the caron on š, č and ž wrongly**, so it was replaced with EB Garamond. Croatian letters should be tested before choosing a font.

**Next step:**
- collect everything brand-specific (hashtag, allowed offer, forbidden claims, palette, fonts, contrast pairs) into one file, e.g. `brand.json`, read by the templates and checks;
- define post formats in the plan, with generic templates (cover, slide with photo and text, call to action, Paint);
- add an "Instagram only" path to phase 2;
- QA checks should fail if they check no element at all.

## Structure

```
brief.json  analysis.md  sources.json  plan.json/.md  copy.json/.md  qa.md
prompts/                prompt pack for phases 1–6 and schemas.md (shape of the JSON files)
src/render.js           HTML → PNG
src/backgrounds.js      AI backgrounds (openai | pollinations | manual)
src/prompts/            prompts for the backgrounds
src/templates/          templates for posts 1–3
src/lib/common.js       colours, fonts, helpers
scripts/                download_assets.py, extract_style.py, verify_sources.py, approve_plan.py, check_copy.py, qa.py, text_sizes.mjs, contact_sheet.py, build_pdf.mjs
tests/                  pytest unit tests (run on every push by .github/workflows/tests.yml)
crawl/                  crawl scripts, crawl/pages.json (URL list) and crawl/style.json; the copied page text is not included
assets/                 logo and jar photos (not included; downloaded with `npm run assets`)
backgrounds/            AI backgrounds, PROMPTS.md, manual.json
output/                 finished posts
docs/                   PDF guide and review
another_brand_test/     the same recipe adapted to the Croxet brand
```
