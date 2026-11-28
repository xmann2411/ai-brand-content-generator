# QA: Croxet, three Instagram posts

Date: 2026-11-28 · `npm run check`: no problems · `npm run qa`: **11/11** (`output/qa_report.json`), after the Gemini backgrounds were added.

## Automatic checks
| Check | Result | Note |
|---|---|---|
| Images exist, 1080×1350 | ✓ 10 images | post1 (1), post2 (6), post3 (3) |
| Captions | ✓ | caption.txt = copy.json, ≤2200 characters |
| Claims and sources (check_copy.py) | ✓ | "50 %" is allowed only in post3 (plan.json → allowed_offer) |
| Logo and products only from assets/ | ✓ | logo.jpg + 9 cut-outs, all in plan.json → assets_required |
| AI backgrounds | ✓ 5/5 | post1_image, post2_slide2–5 (Gemini) |
| Origin of the AI backgrounds | ✓ | `backgrounds/manual.json`: Gemini, 2026-11-28 |
| common.js palette in the plan | ✓ 8 colours | |
| Colours in posts 1 and 2 from the palette | ✓ | |
| Fonts | ✓ | EB Garamond, Open Sans, Patrick Hand, Pixelify Sans, VT323 |
| Contrast WCAG AA | ✓ | pairs from plan.json → contrast_pairs; lowest: white on coral 4.2 (large text, threshold 3), red on white 4.0 (large text) |
| Smallest text | ✓ 24 px | the 1/6 counter |

**The first run of the unchanged `qa.py` (7/11)** showed checks tied to Dida Boža: the logo-and-jars check
passed falsely (the regex `jar_|logo` only saw the logo and never checked the bags), contrast passed falsely (it measured Dida Boža's
fixed colour pairs), fonts failed because of a fixed list, and the smallest text failed because of the placeholder-background label (20 px).
All of this was fixed in `scripts/qa.py` and `scripts/text_sizes.mjs`.

## Manual review (contact sheet, `output/contact_sheet.png`)
- [x] The logo is original (`assets/logo.jpg`), shown as a round sticker; the bags are original cut-outs, none comes from the generator.
- [x] Model names and prices are not mentioned anywhere; the bag descriptions follow `brief.json` verbatim.
- [x] No bag is shown next to "50 %" (the discount is only on slide 3 of post 3, without a bag; the caption says "which models: DM me").
- [x] The "Svaka torbica 15€" (every bag €15) offer from the story highlight is not mentioned.
- [x] Pixelify Sans: no capital C or Z in the Paint headlines; the "50 % …" offer is in VT323 because in Pixelify Sans "5" reads like S or 8.
- [x] The cut-off edges of the cut-outs (fringes of the fringed bag, strap of the red bag) are slightly faded with a mask; on the hero the fringes run below the frame.
- [x] **Backgrounds:** no text, bags, crochet items or readable signs; on `post2_slide5` blurred passers-by are visible through the window (the prompt asked for no people) – minor.
- [x] **Headline font:** Cormorant Garamond drew the caron on š, č and ž detached ("Ulaziš", "staješ"), so it was replaced with EB Garamond.
- [x] Reviewed at phone size after the real backgrounds.

## Minor deviations
- Carousel cover: the fringed bag (no. 3) is smaller than the others because its fringes widen its bounding box.
- The burgundy clutch on the last slide stands on a sage band so it does not disappear into the burgundy background.
- The Gemini backgrounds are smaller than requested (1264×848 and 848×1264), so they are upscaled; the hero is slightly softer.
- On the hero, a white hanger is visible inside the bag's handle; it is in the user's original photo.

## Template and code changes
See the test report in the main README: post1.js (hero), post2.js (carousel), post3.js (ball of yarn and bag), common.js (palette, fonts, PRODUCTS,
productImg, logoSticker, fallbackBg), prompts/backgrounds.js, backgrounds.js (PROMPTS.md), check_copy.py, qa.py, text_sizes.mjs.

## User decisions (2026-11-28)
1. **Generative AI:** the profile says publicly that it "does not support generative AI". The user decided to use the 5 AI backgrounds from Gemini without an AI note in the captions.
2. For Cyber Monday only "50 % popusta na odabrane modele" (50% off selected models) applies; the €15 offer is not mentioned. Which models are discounted is still open (the caption sends people to DM).

## Human approval
☐ Approved for publishing · name: ____________ · date: ________
