# Phase 2: Brand analysis

**Input:** `brief.json` · **Output:** `analysis.md`, `sources.json`, `crawl/`

If `analysis.md` and `sources.json` exist, go to phase 3. (`crawl/main/` is not in the public repo; it is only needed to redo the analysis.)

1. **Official website.** Run every command from the project root (the scripts write to `./crawl/`):
   - `python crawl/scripts/crawl.py` crawls the pages and saves `crawl/html/`, `crawl/txt/`, `crawl/pages.json`.
     For another brand, adjust `BASE`, the start URLs (`queue`), the path filter (`/hr/`) and `SKIP` at the top of `crawl.py`.
   - If some pages returned **502**, run `python crawl/scripts/retry.py`, then `python crawl/scripts/more.py`
     (crawls links found only on the retried pages). **404** errors are dead links: record them in `unavailable`.
   - `python crawl/scripts/main.py` extracts the main content into `crawl/main/<slug>.txt` (and everything together into `crawl/all_main.txt`).
   Read `crawl/main/`: the brand story, products (name, ingredients, packaging, serving ideas), FAQ, awards, where to buy, recipes, blog.
2. **Labels.** Open the product photos in `assets/` (zoom into a crop if needed) and write down exactly what the label says.
   The label takes precedence over the website.
3. **Visual identity from the website:** `python scripts/extract_style.py` → `crawl/style.json` (colours without Bootstrap,
   where they are used, logo colours, fonts).
4. **Instagram.** Open the profile in a browser. Without logging in, ~12 posts are visible and likes and comments are mostly hidden:
   record that as a limitation. For each post, record the date, format (carousel/reel icon), topic, headline on the image,
   the full caption (from the post page's `og:description`, because the visible text is truncated) and the hashtags.
   Sample the card colours from the post images (canvas in the page). Decline optional cookies.
5. **Tone.** Example sentences, form of address (informal "ti" / formal "vi"), regional expressions, jokes.

In `analysis.md`, mark every claim: **[V]** verified (with a link), **[A]** assumption,
**[!]** risk or inconsistency. Call out separately:
- claims on the website that must NOT be used (health claims, "sugar-free" when the label says
  "no added sugar", "100% organic" for the whole range, outdated data, expired offers);
- inconsistencies between pages;
- unavailable sources.

Write `sources.json` exactly as described in `prompts/schemas.md` (keys `facts`, `do_not_use`, `unavailable`).
For every fact from the website, add `excerpts`: one or more short phrases copied **verbatim** (in Croatian) from the page.
Then run `python scripts/verify_sources.py`: it checks each excerpt against the stored page text, records the result and the
source SHA-256 in `verification`, and marks label photos and Instagram facts as `manual`. Fix every excerpt it cannot find.
Quotes from Croatian sources stay in Croatian, with an English explanation where needed.
