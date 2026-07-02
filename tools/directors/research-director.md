---
name: research-director
description: Pre-production content brief — run before any scripting or composition. Builds the knowledge base the rest of the pipeline draws from.
---

# Research Director

Run this stage FIRST, before touching any code or timeline. A grounded content brief prevents hallucinated data points and mis-timed overlays.

## Purpose

Answer 4 questions before production begins:
1. What is the speaker actually saying? (content map from transcript)
2. What are the hard facts that must appear on screen? (numbers, dates, names)
3. What is the emotional register? (urgent reminder? celebratory? educational?)
4. What visual evidence exists for b-roll? (free archives, product screenshots, diagrams)

## Process

### Step 1 — Transcript content map
Read the full transcript. Extract:
- **Section boundaries**: natural topic shifts (when speaker changes subject)
- **Hard data points**: any number, date, name, percentage, dollar amount — these MUST be verified and displayed exactly as spoken
- **Key phrases**: the 1-3 sentences the whole video hinges on (the hook, the core message, the CTA)
- **Speaker tone per section**: urgent / explanatory / reassuring / action-prompting

Output format:
```
CONTENT MAP
─────────────────────────────────────────────────────────
[0:00–0:08]  INTRO — Speaker introduces self and topic
              Tone: friendly/establishing
              Key phrase: "..."
              Data: none

[0:08–0:22]  SECTION 1 — [topic name]
              Tone: [urgent/calm/etc]
              Key phrase: "..."
              Data: [exact numbers/dates if any]
...
```

### Step 2 — Hard data extraction
List every data point that will appear as an overlay card, with its exact source (timestamp + spoken words). Never invent numbers.

```
DATA POINTS
─────────────────────────────────────────────────────────
"30 天" → renewal countdown   → spoken at [timestamp]
"28 JUL" → due date           → spoken at [timestamp]
"HK$1.5M" → coverage amount   → spoken at [timestamp]
...
```

### Step 3 — Tone classification
Pick ONE primary tone for the whole video. This drives color mode selection in the compose director.

| Tone | Color mode | Use when |
|---|---|---|
| Urgent reminder | warm mode | deadlines, expiry warnings, action required |
| Educational | warm mode | how-tos, explainers, AI workflow demos |
| Dramatic reveal / news | dark mode | new product, comparison, "did you know" |
| Aspirational | warm mode | results, success stories, lifestyle |

### Step 4 — B-roll availability check
For each section, note whether free archival footage exists. Search: Pexels free tier (pexels.com/search), Wikimedia Commons, Archive.org. Record the search terms that return relevant results — don't download yet, just confirm availability.

Only flag b-roll if it would genuinely replace a dead zone (>400px empty space below speaker card with no overlay content). Don't add b-roll for its own sake.

## Output

A `production-brief.md` file in the project folder with:
- Content map (timestamped sections)
- Hard data table (values + source timestamps)
- Tone classification + color mode decision
- B-roll availability notes (optional)
- Suggested chapter names (zh + en, max 4 characters each in Chinese)

## Rules

- **Verify all numbers against transcript audio** — do not assume. If a number sounds ambiguous, flag it.
- **Chapter names must match what the speaker actually discusses** — not what sounds editorial. 4 sections max.
- **Tone is decided here, not in compose** — all downstream stages inherit this decision.
- Do not begin scene planning until the content map is complete and data points are confirmed.
