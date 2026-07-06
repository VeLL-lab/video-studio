# Production Brief — Iman Gadzhi Watch Story

Source: `raw_demo1/ImanGadzhiRaw.mp4` (35.30s, 1920×1080, 60fps, found footage — not a DAJA AI client)
Style: **post-xhs ("xhs style")** — `tools/directors/compose-director.md`
Constraint: **no emojis** — all icons/graphics replaced with clean line-art SVG or typographic treatment
Language: English only — content is a monolingual English speaker; bilingual ZH/EN chrome (tied to the HK/Cantonese use case) is dropped, English-only labels used throughout. Card system, typography scale, colors, and animation vocabulary carry over unchanged.

## Step 0 — Fact Sheet intake

No Fact Sheet was supplied (this is found footage, not a client production). Per user decision (2026-07-06):
- Speaker credited by name only, as an explicit override to the normal Fact-Sheet-or-transcript rule (public figure, standard editorial attribution practice) — NOT treated as a business-contact identity.
- No contact/QR/license — this is not a lead-gen or regulated-content piece.

## Content map

```
[0.00–6.32s]   INTRO — "I don't go anywhere without a watch"
                Tone: confident, personal, establishing
                Key phrase: "I don't go anywhere without a watch."
                Data: none

[6.84–18.36s]  ORIGIN — first watch story
                Tone: nostalgic, explanatory
                Key phrase: "...infatuated with from the time I was eight years old
                when I bought my first Timex from 15 pounds."
                Data: age 8, "Timex", "£15", "Argos... London"

[18.38–26.22s] COLLECTION — growth of the collection
                Tone: milestone, matter-of-fact pride
                Key phrase: "...watch collecting journey really started when I was 18
                and I bought my first Rolex, so at this point I've probably owned
                50 plus watches."
                Data: age 18, "Rolex", "50 plus watches"

[26.78–35.22s] REVEAL / CTA — the grail piece
                Tone: reveal, confident close
                Key phrase: "my favorite piece ever, the Patek Philippe Nautilus 5711R...
                If I had to have one watch for the rest of my life, it would be this."
                Data: "Patek Philippe Nautilus 5711R"
```

Max 4 chapters, matches the 4 sections above exactly — no chapter invented beyond what's spoken.

## Data points

```
"eight years old"              → age at first watch      → spoken at 10.22s
"Timex"                        → first watch brand        → spoken at 11.98s
"15 pounds"                    → first watch price         → spoken at 13.02s
"Argos... London"              → purchase location         → spoken at 14.76s / 15.94s
"18"                           → age at first Rolex        → spoken at 20.34s
"Rolex"                        → first serious watch       → spoken at 21.46s
"50 plus watches"              → current collection size   → spoken at 25.20s
"Patek Philippe Nautilus 5711R" → favorite/grail piece     → spoken at 29.60–31.94s
```

All timestamps taken from ElevenLabs Scribe word-level output on the raw source (English, `en`). Will be re-derived against the clean-cut timeline in edit-director step (expected to shift by ≤0.13s — only the lead-in silence is trimmed, no internal gaps removed).

## Facts table

```
name_en    → "Iman Gadzhi"   → source: explicit user override (public figure credit, not spoken, no Fact Sheet)
name_zh    → ""              → n/a, English content
title_en   → ""              → not stated anywhere; left empty rather than guessed ("entrepreneur" etc. not spoken)
company    → "DAJA AI"       → BrandBar/channel identity only (this is a DAJA AI edit demo, not Iman Gadzhi's own channel)
license_no → ""              → not regulated content
contact    → ""              → no CTA contact/QR — topical CTA only ("What's your dream watch?")
```

## Tone classification

**Aspirational → warm mode.** Lifestyle/success-story register (watch collecting passion, milestone framing) maps directly to the research-director tone table's "Aspirational" row. Warm mode = cream background, terracotta/orange accents — also reads as the most professional, least "techy/neon" option, matching the user's explicit ask.

## B-roll availability check

Not used. All four sections have enough spoken data points (ages, brand names, price, watch count) to fill the content zone with InfoCards/graphics without needing stock b-roll — adding it would violate the "don't add b-roll for its own sake" rule.

## Edit-director confirmation

- Clean cut: single continuous segment (0.13s–35.30s of raw) — no filler/false starts to remove, only lead-in silence trimmed. CFR re-encoded to 30fps (from 60fps source).
- Final: `public/source.mp4`, 1920×1080, 30fps, 1057 frames, 35.300s
- Source ratio 1920/1080 = 1.778 → **outside** the 0.565±12% band → **contain-fit + blurred/darkened letterbox** (per compose-director.md ratio/crop policy), not cover+crop
- Audio: was -24.3dB mean (below the -20dB floor) → loudnorm (I=-16:TP=-1.5:LRA=11) applied → now -18.9dB mean / -1.4dB max. Left short of the -15..-12dB target deliberately — pushing further risked clipping given the -1.4dB peak headroom; -18.9dB is a safe, real improvement over the source.
- Captions: 16 phrase-level entries in `public/captions.json` (gap-based + sentence-punctuation split, with a max-3200ms-duration secondary split at nearest comma — the plain 400ms-gap rule alone collapsed this fluent monologue into 6 giant multi-clause blocks, one spanning 7.3s)
- Confidence flag: "weeks" in "saved up for a couple weeks for it" (logprob -0.69) — checked against context, fits naturally, no plausible alternative reading. Resolved, not a defect.

## Chapter names

```
INTRO       "INTRO"
ORIGIN      "ORIGIN"
COLLECTION  "COLLECTION"
REVEAL      "THE GRAIL"
```

English-only (see Language note above) — no Chinese labels forced onto English-language content.
