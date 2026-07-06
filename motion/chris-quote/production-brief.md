# Production Brief — Chris Quote Clip

Source: `raw_demo1/ChrisRaw.mp4` (13.524s, 1440×2560, 60fps, found footage — not a DAJA AI client)
Style: **post-xhs ("xhs style")** — `tools/directors/compose-director.md`
Constraint: **no emojis** — professional look, matches `motion/iman-watches` build
Language: English only.

## Step 0 — Fact Sheet intake

No Fact Sheet (found footage). Two names are in play here, handled differently:
- **"Jason Pargin"** — the author actually being quoted. Explicitly spoken verbatim in the
  transcript ("Jason Pargin says...") — this is a real, transcript-grounded attribution, not
  an override. Shown on the quote card as the source of the pull-quote.
- **On-screen speaker ("Chris")** — same explicit-override credit treatment as
  `motion/iman-watches` (first-name-only, filename-supplied, not a business-contact identity).
  Small lower-third credit in the intro, consistent with the established convention.

**Profanity handling (user decision, 2026-07-06):** the quote contains "full of shit" —
audio plays verbatim (can't/shouldn't edit the recording), but the on-screen caption/quote-card
text is censored to "full of s**t". This is a censoring-only decision; the word is not muted.

## Content map

```
[0.00–3.62s]   HOOK — the quote
                Tone: provocative, attention-grabbing opener
                Key phrase: "Jason Pargin says, 'Accept that all of your heroes are full of s**t.'"
                Data: none — pure quote/attribution, no numbers

[4.06–9.86s]   MESSAGE — the idea behind the quote
                Tone: explanatory, grounded
                Key phrase: "Your heroes aren't gods, they're just regular people who got
                particularly good at one thing by sacrificing literally everything else."
                Data: none

[10.10–13.28s] PAYOFF — the takeaway
                Tone: closing, matter-of-fact
                Key phrase: "That's the price that you pay for success and most people
                wouldn't pay it."
                Data: none
```

Only 3 sections (well under the 4-chapter cap) — this is a short-form quote piece, not a
data-heavy explainer. No Workflow-mode section: nothing here is a framework/mechanism that
needs full-canvas graphic space, so the SpeakerCard stays in Dominant mode for the whole
runtime (simpler than `iman-watches`, no shrink/grow transitions at all).

## Facts table

```
name_en    → "Chris"          → source: explicit user override (filename-supplied speaker
                                  credit, same convention as iman-watches), NOT spoken
quoted_by  → "Jason Pargin"    → source: verbatim transcript quote at 0.119s — this one IS
                                  transcript-grounded, not an override
company    → "DAJA AI"         → BrandBar/channel identity only
```

## Tone classification

Closest research-director table match: **Dramatic reveal / hard-truth** register — but
compose-director.md (the "xhs style" codex actually being implemented) defines a single fixed
cream/terracotta palette, not a separate dark-mode variant. Kept the same palette as
`iman-watches` for visual consistency across both style-study pieces rather than introducing
an unrequested dark mode.

## Visual opportunity analysis (per CLAUDE-v2.md #4b — mandatory before any component code)

```
Beat                                          Trigger type       Richest visual
"Jason Pargin says... full of s**t"           Quoted attribution  Quote card: large pull-quote
                                                                   text + "— JASON PARGIN"
                                                                   attribution line (dark ink
                                                                   panel, same family as
                                                                   iman-watches' InfoCards)
"heroes aren't gods... sacrificing             No number/UI/      Caption emphasis only —
 everything else"                              process trigger    nothing to anchor a graphic
                                                                   to; text-only is correct here
                                                                   per the "no natural visual"
                                                                   exception, not a shortcut
"price... most people wouldn't pay it"        Closing thought     Caption only, leads into
                                                                   outro CTA
```

No count-ups, gauges, or calendars apply — there is no spoken number, date, or UI reference
anywhere in this clip. The quote card is the one graphic opportunity; everything else is
correctly a caption-only moment, not an under-designed one.

## B-roll availability check

Not used — 13s clip, one graphic (quote card) is sufficient; adding b-roll would be filler
for its own sake.

## Edit-director confirmation

- Clean cut: single continuous segment (0.069s–13.359s of raw) — no filler/false starts (verified: no gaps >0.44s, no um/uh). CFR re-encoded to 30fps (from 60fps source), loudnorm folded into the same pass (lesson from iman-watches — a separate remux pass corrupts PTS).
- Final: `public/source.mp4`, 1440×2560, 30fps, 401 frames, 13.423s
- Source ratio 1440/2560 = 0.5625 → within 0.565±12% → **cover-fit + objectPosition calibration** (not contain-fit like iman-watches' landscape source) — near-perfect native match to the card ratio.
- Audio: was likely low (raw, unmeasured pre-cut) → loudnorm (I=-16:TP=-1.5:LRA=11) applied → -20.0dB mean / -1.7dB max. Slightly under the -15..-12dB target but safe from clipping.
- Captions: 6 phrase-level entries in `public/captions.json`, all ≤3.2s. Censoring applied: "shit" → "s**t" (audio untouched, on-screen text only).
- Confidence: no low-confidence words flagged — clean transcript.

## Chapter names

```
HOOK      "HOOK"
MESSAGE   "MESSAGE"
PAYOFF    "PAYOFF"
```
