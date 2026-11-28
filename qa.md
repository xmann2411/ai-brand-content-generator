# QA: Dida Boža, three posts (phase 6)

2026-11-28. To re-run: `npm run render`, then `python scripts/qa.py`. The detailed result is in `output/qa_report.json`.

## 1. Checklist from the plan

| Check | Result | How it was checked |
|---|---|---|
| The logo and jar are original photos, not generated | ✅ | `qa.py`: all jars and the logo are loaded only from `assets/`, and the files were downloaded from didaboza.hr (URL and sha256 are in `qa_report.json`). A review of all 5 AI backgrounds confirmed that none has a jar, bottle or logo. |
| Product name is the same as on the label | ✅ | Fig: "EKOLOŠKI DŽEM · 240 G", and the label says "Ekološki ekstra džem Smokva, 240 g". Plum: "PEKMEZ · 240 G · BEZ DODANOG ŠEĆERA", and the label says "PEKMEZ Šljiva, bez dodanog šećera, 240 g". The "25 PLODOVA ŠLJIVE" (25 plums) badge is visible on the jar in the same image. |
| Every claim has a source in `sources.json` | ✅ | `check_copy.py`: all sources exist, none is missing. |
| No invented discounts, prices or health claims | ✅ | `check_copy.py` looks for: sugar-free, eco for the plum spread, diabetics, vitamins, blood pressure, detox, %, €, superlatives and "zdrav" (healthy). Nothing was found. "Dida ne radi popuste na kvalitetu" (Dida doesn't discount quality) is a slogan without a discount amount. |
| Colours and fonts come from the brand analysis | ✅ | `qa.py`: all colours in posts 1 and 2 are from the palette. The fonts are Lora, Open Sans and Patrick Hand, plus Pixelify Sans and VT323 for Paint. |
| Text is legible on a phone | ✅ | The smallest visible text is 24 px (≈ 8.6 pt on a 390 px wide screen), measured in the browser. All colour pairs have contrast above WCAG AA (5.8–21). Checked visually at phone size: `output/mobile_preview.png`. |

## 2. Additional automatic checks

- ✅ 10 images, all 1080×1350 (post 1: 6, post 2: 1, post 3: 3).
- ✅ The captions (`caption.txt`) match `copy.json`; each is under 2,200 characters and has 3–4 hashtags.
- ✅ The origin of the AI backgrounds is recorded in `backgrounds/manual.json` (ChatGPT, 2026-11-28, prompts from `backgrounds/PROMPTS.md`).
- ✅ The Pollinations test image is not used in the posts; it is only in `backgrounds/_test_pollinations/`.
- ✅ Every colour from `src/lib/common.js` is recorded in `plan.json → palette`. The three derived colours (`#1d1f3a`, `#efe3a4`, `#e6c77a`) have their origin recorded in the plan.
- ✅ All 20 website facts are verified against the stored page text by `scripts/verify_sources.py` (excerpt found, SHA-256 of the source recorded); 10 facts from label photos and Instagram are marked for manual checking.
- ✅ The plan approval is bound to the plan's SHA-256 (`scripts/approve_plan.py`); the hash was recorded after the English translation of the plan's notes.
- Total: `npm run qa` → **13/13**.

## 2a. Reproducibility test run (2026-11-28)

A new agent with no context got a clean copy of the project and the start command from `prompts/00_start.md`. It went through phases 1–6 in ~13 minutes, and QA passed after it added `manual.json` itself. It produced comparable posts ("Jedna tegla. Četiri ideje.", "Šljiva. Za hladna jutra.", "Ovo nije AI. Ovo je Paint."). It reported 17 unclear points, and all were fixed:
- added `prompts/schemas.md` (shape of `sources.json`, `plan.json`, `copy.json`);
- `main.py` now writes `crawl/main/`;
- prompt 03 says the templates fix the formats;
- `backgrounds.js` creates `manual.json`;
- QA reads the palette from the code and reports a clear message;
- the phase skip rules are correct;
- phase 1 checks dates;
- added `scripts/extract_style.py` and instructions for Instagram without logging in;
- headlines are limited to at most 36 characters;
- the rule about Dida was clarified.

## 3. Manual review of the images

- ✅ The jars do not collide with the food or the text. On post 2 the jar stands in front of the cup and plate, so it looks like one photo.
- ✅ The headlines follow the brand's style (short sentences ending with a full stop), and the logo is small, top left, as on the brand's Instagram.
- ✅ Post 3 has no Windows or Microsoft logo. The joke is on AI, and Dida is in the conditional in the caption.
- ⚠️ In the Brie cake photo (post 1, slide 3), the top half of the cheese is put back on the jam, while the steps only cut and spread it. The difference is small; optionally add a step or generate a new image.
- ⚠️ Black Friday 2026 was on 27 Nov. Post 3 is delivered as a demo for that day; the same copy also works for "Black Weekend" or Cyber Monday (30 Nov).

## 4. Human approval

- [ ] Karla reviews all slides (`output/contact_sheet.png`) and captions (`output/post*/caption.txt`) before delivery.
