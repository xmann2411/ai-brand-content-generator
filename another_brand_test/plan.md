# Plan for three posts: Croxet

**Status:** approved on 2026-11-28, **simulated** (recipe test; the user did not see the plan, see `plan.json → approval.simulated`).
Sources: `analysis.md`, `sources.json` (ids in brackets), `brief.json`. Text that appears on the images is quoted in Croatian, with an English translation.

## Shared rules
- **The image model only draws empty scenes**: no bags, text, logo, people or hands. The bag cut-outs from `assets/`, the logo and all text are added by code.
- **Palette** (`src/lib/common.js → C`): cream #f7f1e6 (derived), espresso #2a1f20 (fringed bag), coral #c05e5d (logo),
  dark coral #a3423f (derived, small text), sage #d4ddb0 (logo), pink #f8acb5 (logo), burgundy #5a2835 (burgundy clutch), white #ffffff (logo).
- **Fonts:** EB Garamond for headlines (it replaced Cormorant Garamond, which draws the Croatian carons wrongly), Open Sans, Patrick Hand, Pixelify Sans/VT323 for Paint.
- **Claims:** only "od recikliranog materijala" (made from recycled material), "svaka unikat" (each one unique), "čvrste su, drže oblik" (sturdy, they hold their shape), "katalog u biou, narudžbe u DM" (catalogue in the bio, orders by DM), "poštarina besplatna" (free shipping).
  No model names, prices, "100%", "eko", "najnoviji" (newest) or "dostupna" (available). The only offer: "50 % popusta na odabrane modele" (50% off selected models; 30 Nov 2026, post 3 only).
- **Hashtags:** `#croxet` first + 2–4 topical ones.

## Post 1 · Hero: "Prugasta. S resama. Jedina takva." (Striped. With fringes. One of a kind.)
- **Format:** single image 1080×1350 · **Goal:** purchase interest (a DM)
- **Concept:** the fringed shoulder bag (`bag_fringe_brown_stripes.webp`) large on the right, in front of the AI scene `post1_image`
  (a warm cream wall with autumn leaf shadows, a dark wooden floor). On the left: the label "Ručno heklano · Samobor" (handmade crochet · Samobor), the headline, the line
  "Od recikliranog materijala. Čvrsta, drži oblik." (made from recycled material; sturdy, holds its shape), at the bottom "Narudžbe u DM · katalog u biou". The logo as a round sticker.
  The fringes are cut off at the bottom edge of the photo, so the bag runs below the frame.
- **Why:** first in the brief and the most recognisable; uniqueness and sturdiness are verified brand claims (ig-unique, ig-sturdy);
  the warm autumn scene matches the real photos on the profile.

## Post 2 · Carousel: "Svaka ima karakter. Koja si ti?" (Each one has character. Which one are you?)
- **Format:** 6-slide carousel · **Goal:** shares and tagging friends, comments with a number 1–4
- **Concept (a small personality test):**
  1. Cover: headline + four bag cut-outs numbered 1–4 on cream with a sage circle (no AI).
  2. **The main character** · "Ulaziš. Svi se okrenu." (You walk in. Everyone turns.) · the red bag with a chain · scene `post2_slide2`: a cafe table on cobblestones at dusk.
  3. **A gardener at heart** · "Cvijeće i kad je studeni." (Flowers even in November.) · the olive bag with flowers · `post2_slide3`: a wooden garden table, pots with herbs.
  4. **A free spirit** · "Rese lete. Ti ne staješ." (The fringes fly. You don't stop.) · the striped fringed bag (dark green) · `post2_slide4`: a wooden fence, a meadow, golden hour.
  5. **Always ready** · "Kava s curama? Već si tamo." (Coffee with the girls? You're already there.) · the peach clutch · `post2_slide5`: a cafe table by the window, cappuccino.
  6. Call to action: "Tagaj frendicu koja je ova." (Tag the friend who is this one.) · "Nijedna torbica nije ista dvaput." (No two bags are the same.) · the other four bags in a row, logo (no AI).
  Each type slide has three playful "you know you're her if…" lines and one factual line with the bag description from the brief.
- **Why this one (the user's main open question):**
  - the brand itself writes that the bags are "sestre, svaka sa svojim karakterom" (sisters, each with its own character) and asks "Koja je tvoja?" (ig-character): this is
    the brand's own format developed into a carousel, not someone else's trend;
  - the goal in the brief is saves or shares: a personality test with "tag a friend" is the most natural reason to share,
    and the numbers 1–4 make commenting easy;
  - the self-ironic tone ("baka u dvadesetima" / a granny in her twenties, "POV", "edition") carries the playful type descriptions (ig-tone);
  - it does not repeat the pinned carousel "Kako do torbice" (how to get a bag); it shows 8 of the 9 bags without a single invented name or price;
  - uniqueness ("can't promise same bag twice") gives the last slide its point and a reason to send a DM quickly.

## Post 3 · Cyber Monday in Paint: "Heklica ne zna što je AI." (The crochet hook doesn't know what AI is.)
- **Format:** 3-slide Paint carousel, drawn entirely in code · **Goal:** reactions and shares, announcing the offer
- **Concept:** a joke on the brand's public stance "Ovaj profil ne podržava generativni AI" (this profile does not support generative AI) (ig-no-genai).
  1. "Heklica ne zna što je AI." · a clumsy Paint drawing of a ball of yarn, a crochet hook and a bag.
  2. "Ovo je prava fotka. Kunem se." (This is a real photo. I swear.) · the real photo of the bag with flowers pasted in, without mentioning the discount.
  3. "cyber monday. samo 30. 11." (only 30 Nov) · the word POPUST (discount) being erased, "50 % popusta na odabrane modele.", logo.
- **Why:** the brief asks for Paint; there are no AI images; the offer is verbatim from the brief; lower case because a capital C reads like O in Pixelify Sans.

## Risks and dates
- **[!] Generative AI:** the brand says publicly that it does not support generative AI and that "svaku fotku snimile prave osobe" (every photo was taken by real people). The five AI
  backgrounds (posts 1 and 2) conflict with that. The original recommendation was for the user to take her own photos of the same scenes and save them
  under the same names in `backgrounds/`, or to add "Pozadina je AI, torbica je prava." (the background is AI, the bag is real) to the caption.
  *Decision on 2026-11-28: the user chose the Gemini backgrounds without that note.*
- **[!] Two offers:** the story highlight "Svaka torbica 15€" (every bag €15, Black Friday) and the offer from the brief. Only the offer from the brief is mentioned.
- **[!]** Which models are discounted: unknown. No bag is shown next to "50 %"; the caption says "which models, DM me".
- **Date:** Cyber Monday, 30 Nov 2026, is in two days; deadline 29 Nov: post 3 goes out on the evening of 29 Nov or the morning of 30 Nov.
- Free keyring (post of 19 Nov): not used, because it is not certain that it applies to the discounted models.

## Template changes (phase 5)
post1.js → hero image; post2.js → 6-slide carousel; post3.js → ball of yarn and bag instead of the fig; common.js → Croxet palette and fonts;
backgrounds.js → scenes without the product; check_copy.py and qa.py → brand hashtag, allowed offer, bags instead of jars.

## Approval
☑ simulated approval (test) · ☐ user: ____________________ date: ________
