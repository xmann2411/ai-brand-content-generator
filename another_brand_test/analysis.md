# Brand analysis: Croxet

Date: 2026-11-28 · Sources: Instagram [@croxetingprojects](https://www.instagram.com/croxetingprojects/) (without logging in),
`brief.json` (the user's answers), the photos in `assets/`. Raw record: `crawl/main/instagram.txt`. The ids in brackets are from `sources.json`.
Quotes from the brand stay in the original Croatian, with an English translation.

Markers: **[V]** verified · **[A]** assumption · **[!]** risk or inconsistency

## 1. Official website
- **[!]** The brand has no website or web shop (`brief.json → website: null`). Steps 1 and 3 of the recipe (`crawl.py`, `extract_style.py`)
  do not apply; `extract_style.py` would fail because it reads `brief.json → website`. Instead of `crawl/main/<slug>.txt`,
  `crawl/main/instagram.txt` was written.
- **[!]** The bio links to a Google Sites catalogue. The brief says there is no website, so the catalogue was not opened.
  It may contain model names and prices: ask the user.

## 2. Products (photos in `assets/`, instead of labels)
The bags have no label. From the photos and `brief.json` (brief-products) [V]:

| File | Description (brief) | What the photo shows |
|---|---|---|
| `bag_fringe_brown_stripes.webp` | shoulder bag, striped, with fringes | wide dark brown/beige stripes, braided strap, long fringes; fringes cut off at the bottom edge of the photo |
| `bag_fringe_darkgreen_stripes.webp` | the same, brown/dark green/beige | a similar bag, dark green stripes, beige fringes |
| `bag_burgundy_grey_cream.webp` | handbag with a handle, burgundy/grey/cream | a low, wide bag, a slot for the hand, diagonal stitches |
| `clutch_peach.webp` | clutch, peach/beige | a "cushion" shape, no handle |
| `clutch_burgundy.webp` | clutch, burgundy in two shades | the same shape, dark burgundy |
| `bag_cream_handle.webp` | handbag with a round handle, cream | a thick rounded handle, chunky stitches |
| `bag_red_chain.webp` | shoulder bag, red, metal chain | bright red, a chain along the strap; strap cut off at the top of the photo |
| `bag_olive_flowers.webp` | shoulder bag, olive, flowers | pink, white and red crochet flowers |
| `bag_taupe_sticker.webp` | small bag, grey-brown, white edge | cut out like a sticker (white border), 512×512 px: only for small use |

- **[!]** Model names and prices are not known; none of the 9 bags is clearly recognisable in the 12 visible posts. Do not invent them.
- **[V]** Material: "od recikliranog materijala" (made from recycled material), "100% recycled" (ig-bio, ig-recycled); brief: "cotton tape (t-shirt yarn)" (brief-material).
  **[!]** Use only "od recikliranog materijala" / "od trake" (made from recycled material / from tape), without percentages.
- **[V]** "Čvrste su, drže oblik" (they are sturdy, they hold their shape) (ig-sturdy), "svaka unikat" (each one unique) (ig-unique), "can't promise same bag twice" (ig-bio).
- **[V]** Buying: catalogue in the bio, orders by DM (ig-order-dm); free shipping (ig-free-shipping); a free keyring with a bag
  ordered through Instagram (ig-keychain-gift, post of 19 Nov; **[A]** that it still applies).

## 3. Visual identity
- **Logo [V]** (logo): a round stamp, the CROXET lettering repeated around the circle, coral red **#c05e5d**, sage green **#d4ddb0**,
  pink cheeks **#f8acb5**, a drawing of a girl with a bun and a crochet hook. A JPG with a white background: in the posts it is used as a round "sticker".
- **Photos on the profile [V]:** real photos, muted and darker (black jackets, autumn leaves, a meadow, a fair), the bag in
  hands or on the shoulder. Text on the images: a thin serif font, white, left-aligned, the signature "Croxet" at the bottom centre.
  **[A]** The font is unknown; the closest free one is Cormorant Garamond (later replaced with EB Garamond because of how it draws Croatian carons).
- **Product colours [V]** (asset-colors): dark brown #2a1f20, burgundy #5a2835, peach #cdb29a, red #860f22, olive.
- Cards: 3 of the 12 posts have a collage/text ("Kako do torbice" / how to get a bag: cream, burgundy, stars); the rest are photos with text over the image.

## 4. Instagram (12 visible posts, a limitation without logging in)
- Formats: 6 images, 5 carousels, 1 reel. Most likes: the 2024 welcome post (149), then posts 10–12 (52–59).
  **[!]** The figures come from `og:description`; the comments are not visible. The dates in `og:description` (20 Nov) differ from the dates in the alt text (21–26 Nov).
- Topics: how to pronounce the name, the first Dronjak fair (autumn 2024), "they're sturdy", fluffy bags ("Snježna ili cappuccino?" / Snowy or cappuccino?),
  support for small brands, a free keyring, Black Friday.
- A pinned carousel "Kako do torbice" (how to get a bag) already explains ordering: the new carousel must not repeat it.
- Hashtags [V] (ig-hashtags): `#croxet` always first, then #handmadeincroatia #heklanetorbice #samobor #crochetbag #madeincroatia.

## 5. Tone [V] (ig-tone)
- Informal **ti** ("Koja je tvoja?" / which one is yours?, "javi se u DM" / DM me), short sentences, emojis at the end of the line (🧶 🤍 💌 🔗 👇).
- Self-irony: "baka u dvadesetima" (a granny in her twenties), "mali tim VELIKIH marketinških stručnjaka" (a small team of BIG marketing experts), "Očekivanja vs. realnost, sajam edition" (expectations vs. reality, fair edition).
- Croatian with English slang: POV, edition, bffs, Inspo. No Dalmatian expressions (the brand is from Samobor: "samoborski šarm" / Samobor charm).
- Questions for comments ("Napiši 🤍 ili 🤎 u komentar" / write 🤍 or 🤎 in the comments).

## 6. Risks and what must NOT be used
- **[!] Generative AI.** Post of 20 Nov 2026: "Ovaj profil ne podržava generativni AI (osim za prepravke opisa…)" (this profile does not support generative AI, except for editing captions) and
  "svaku fotku snimile prave osobe" (every photo was taken by real people) (ig-no-genai). The recipe's AI backgrounds are in direct conflict with the brand's public stance.
  Suggestion: the user's own photos instead of AI backgrounds (the same file names in `backgrounds/`), or a clear note in the caption.
  The Paint post is drawn entirely in code and can use this as a joke.
  *Later decision (2026-11-28): the user chose the Gemini backgrounds without a note in the caption (see `brief.json → decisions`).*
- **[!] Two offers.** The story highlight "BLACK FRIDAY Popusti / Svaka torbica 15€" (Black Friday discounts / every bag €15) and the reel "Popusti traju do ponedjeljka" (discounts last until Monday), while
  the user gives "50 % popusta na odabrane modele" (50% off selected models) for Cyber Monday. Do not mention €15; ask the user how the offers relate.
  *Later decision: only the 50% offer is used.*
- **[!]** Which models are discounted is not known: no bag may stand next to "50 %" as if it were the discounted one.
- **[!]** "Najnoviji model" (newest model) and "dostupna" (available) refer to the brown bag that is not in `assets/`.
- Do not use: "100%", "eko/održivo/ekološki" (eco/sustainable), "vodootporno" (waterproof), the names "Snježna/Cappuccino" for other bags, invented model names.
- **Date [V]:** Cyber Monday, 30 Nov 2026, is in 2 days (today is 28 Nov); the post deadline is 29 Nov: on time.

## 7. Unavailable
See `sources.json → unavailable` (website, stories, the other carousel slides, the Google Sites catalogue, fonts).
