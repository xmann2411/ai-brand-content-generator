# Running the recipe in Claude Code

Phases 1–4 (brief, analysis, plan, copy) are carried out by an agent in Claude Code, following the prompts in this folder.
Phases 5–6 (visuals, QA) are carried out by code (`npm run …`). The shape of the JSON files the code reads is in `prompts/schemas.md`.

The post copy (text on the images and captions) is written in **Croatian**, for a Croatian audience. Everything else (analysis, plan, notes, code) is in English.

## Start command

Open the project folder in Claude Code and send:

```
Run the AI recipe for Instagram posts following prompts/01_brief.md to prompts/06_qa.md, in order.
Before each phase, check whether ALL of its output files exist; if they do, skip it.
After phase 3, stop and ask me to approve the plan. Do not invent facts: every claim
must have a source in sources.json.
```

## Skip rules (resume from the last saved phase)

| Phase | Skipped if this exists |
|---|---|
| 1 | `brief.json` (if files from `brief.json → assets` are missing, e.g. in a fresh clone, run `npm run assets` instead of redoing the brief) |
| 2 | `analysis.md` and `sources.json` (`crawl/main/` is only needed to redo the analysis) |
| 3 | `plan.json` approved, and `python scripts/approve_plan.py --check` passes (the approval matches the plan's SHA-256) |
| 4 | `copy.json`, and `npm run check` passes |
| 5 | all backgrounds from `backgrounds/PROMPTS.md` **and** all PNGs in `output/post1–3/` |
| 6 | never skipped (takes ~10 s) |

For another brand, replace `brief.json` and delete the outputs of phases 2–6.

## Requirements

- Claude Code (in the demo, the model Claude Opus 5.5) with web and browser access for Instagram
- Node 22+, Chrome or Edge, Python 3 with Pillow (`pip install pillow`), `npm install`
- For the AI backgrounds, one of: `OPENAI_API_KEY` in `.env`, manual generation in ChatGPT or Gemini, or `--provider=pollinations`

## Human steps

1. Answer the brief (phase 1) and download the logo and product photos (or allow the agent to download them).
2. Approve the plan after phase 3.
3. In manual mode: generate the backgrounds from `backgrounds/PROMPTS.md` and write the tool and date in `backgrounds/manual.json`.
4. Review `qa.md` and the images before delivery.
