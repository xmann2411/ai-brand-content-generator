# Phase 1: Brief

**Input:** the user's answers · **Output:** `brief.json`, `assets/`

If `brief.json` exists, go to phase 2. If files from `brief.json → assets` are missing from `assets/` (e.g. in a fresh clone of the public repo), run `npm run assets` first.

Otherwise, ask the user briefly (one question per item, with an example answer):

1. The exact Instagram profile and the official website or web shop.
2. Which products to promote (with links if available).
3. Audience, goals of the posts (e.g. saves, purchases, shares), role models and inspiration.
4. Constraints: what must not be claimed, known offers or prices.
5. Logo and product photos: file paths or download links.

Rules:
- The logo and product photos must be the brand's originals. If they need to be downloaded, state the file name,
  source and size and wait for the user's confirmation. Save them in `assets/` and record the source URL of each file
  in `brief.json → assets.sources` (it later goes into `plan.json → assets_required`).
- Anything the user did not say and you assume (e.g. the audience) must be marked as an assumption.
- **Check dates:** if a goal is tied to an event (Black Friday, holidays, a sale), check that the date is still ahead
  of the publishing deadline. If it has passed, tell the user and record their decision in `brief.json`.

Save `brief.json` with the fields: brand, instagram, website, products_to_promote, audience, goals,
inspiration, constraints, assets (logo, jars, sources), deadline.
