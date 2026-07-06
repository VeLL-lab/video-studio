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

### Step 0 — Fact Sheet intake (do this before reading the transcript)

The caller supplies a Fact Sheet: name (EN/ZH), title (EN/ZH), company, license number,
contact — every field optional. This is the ceiling on what may ever appear as a name,
title, company, or credential on screen. It does not get re-derived or corrected — it's
supplied as-is by the user.

For any field left blank, the value comes from the transcript instead, verbatim — never
completed or guessed. Example: if the Fact Sheet's `name_en` is blank and the speaker
says "I'm Dickson" with no surname anywhere in the transcript, the resolved name is
exactly `Dickson` — not a name you complete from context, training data, or plausibility.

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

### Step 2b — Facts table (name/title/company/credentials)
Resolve every identity/regulatory fact by merging the Step 0 Fact Sheet with the
transcript — Fact Sheet wins when both give a value; a blank Fact Sheet field falls back
to the verbatim transcript quote; if neither has it, leave the field empty (do not fill
it with a plausible-sounding guess).

```
FACTS
─────────────────────────────────────────────────────────
name_en    → "Dickson"        → source: transcript [0:04] (Fact Sheet left blank)
name_zh    → ""                → source: not given, not spoken
title_en   → "AI Educator"    → source: Fact Sheet
company    → "DAJA AI"        → source: Fact Sheet
license_no → ""                → source: not given
contact    → "wa.me/..."      → source: Fact Sheet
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
- **Facts table** (name/title/company/license/contact — each tagged with its source: Fact Sheet or transcript quote+timestamp; see Step 2b)
- Tone classification + color mode decision
- B-roll availability notes (optional)
- Suggested chapter names (zh + en, max 4 characters each in Chinese)

## Rules

- **Verify all numbers against transcript audio** — do not assume. If a number sounds ambiguous, flag it.
- **Never invent or complete a name, title, company, or credential.** Same standard as numbers: source strictly from the Fact Sheet or a verbatim transcript quote. A partial spoken name (first name only, no surname given) stays partial — do not complete it, even if a plausible-sounding surname seems obvious.
- **Chapter names must match what the speaker actually discusses** — not what sounds editorial. 4 sections max.
- **Tone is decided here, not in compose** — all downstream stages inherit this decision.
- Do not begin scene planning until the content map is complete and data points are confirmed.
