# Production Brief — Robert Kiyosaki "Fake Money vs Real Money" Clip

Source: `raw_demo1/RobertRaw.mp4` (60.099s, 1920×1072, 30fps, found footage — not a DAJA AI client)
Style: **post-xhs ("xhs style")** — `tools/directors/compose-director.md`
Constraint: **no emojis** — professional look, matches `motion/iman-watches`, `motion/chris-quote`, `motion/mrbeast-clip`
Language: English only.

## Step 0 — Fact Sheet intake

No Fact Sheet (found footage). Same explicit-override credit convention as the prior
found-footage builds this session (mrbeast-clip): **"ROBERT KIYOSAKI"** — filename/content-
identified public-figure credit, small lower-third only, not a business-contact identity.
Speaker is instantly recognizable from the monologue content (real vs fake money, silver
as sound money, "they don't teach this at school") — this is his own well-known talking
point, not a third-party quote.

## Edit-director confirmation

- Raw: 60.099s, 1920×1072, 30fps (exactly 30/1, no NTSC resample needed).
- Filler removal: genuinely light — only ONE true filler in the whole 60s ("um," at
  9.02-9.10s in the clean-cut timeline / ~9.84-9.92s raw). This speaker's cadence uses
  long dramatic pauses (0.6-1.4s) between thoughts as a rhetorical device, not filler —
  cutting those out entirely would flatten his delivery. Editorial choice: keep the
  single filler removed, and shorten (not eliminate) the 15 pauses longer than 0.6s down
  to ~0.45s each (tighter for short-form pacing, still a perceptible beat). See
  `scripts/cut_source.py` comment for the full reasoning and exact segment list.
- **Found a real threshold interaction, not just a style choice**: an initial pass
  shortened pauses to ~0.33s, which is UNDER `build_data.py`'s `GAP_THRESHOLD_MS=400`
  phrase-break threshold — this silently merged multiple sentences into giant caption
  blobs (9 phrases total, several spanning 15-20s, for a 50s video). Re-cut with pauses
  shortened to ~0.45s instead (safely clears 400ms with margin) fixed it: 21 phrases,
  none longer than ~7s. Documented in `cut_source.py` as a hard floor, not just "snappier."
- Final: `public/source.mp4`, 1920×1072, 30fps, 1559 frames, 51.965s (~86% of raw —
  modest trim, justified by how little actual filler existed, same reasoning as
  mrbeast-clip's 92%-kept precedent).
- Audio: raw was quiet (-27.0dB mean / -7.0dB max). `loudnorm=I=-12:TP=-1.5:LRA=11` →
  -16.7dB mean / -1.4dB max. Verified silence-free end to end (`silencedetect`, no gap
  over ~0.6s anywhere in the clean cut — confirms the `-ss`-before-`-i` fix is working,
  no repeat of the mrbeast-clip audio-death bug).
- Source ratio 1920/1072 = **1.791** → far outside the ±12% band around 0.565 (the
  SpeakerCard ratio) → **CONTAIN-fit + blurred/darkened letterbox fill** required (this
  is the first build this session where the source is genuinely landscape, unlike
  chris-quote/iman-watches/mrbeast-clip which were all near-native portrait matches).
- Captions: 21 phrase-level entries (target 20-35 scaled for a ~52s video — in range).
  Two phrases flagged low-confidence:
  - `"my,"` (conf -0.676) in "Now my, my advice..." — a genuine verbal restart/stutter,
    correctly transcribed. Resolved: correct as-is.
  - `"good"` (conf -0.577) in "'cause it's good as toilet paper." — checked against the
    surrounding sentence (fake money compared to toilet paper is a well-known Kiyosaki
    line); resolved: correct as-is, just fast/slurred delivery.
  - **Cross-pass discrepancy resolved, not logprob-flagged**: the initial full-raw
    transcription pass (before the clean cut existed) heard `"No," they say, "this."` at
    this point; the authoritative clean-cut re-transcription (normalized audio, isolated
    segment — the pass this pipeline always trusts per edit-director.md Step 3) heard
    `"No, I'll save this."` with decisively high per-word confidence (-0.028, -0.0001,
    -0.00003, -0.00005 — not a borderline call). Resolved in favor of the clean-cut
    pass: **"No, I'll save this."** — also the thematically consistent reading (he offers
    silver, the person refuses and chooses to keep/save the fiat cash instead), matching
    the monologue's whole thesis. No audio-playback tool is available in this environment
    to do a literal listen-check; this is the best-available resolution (highest-quality
    pass + decisive confidence + narrative consistency), documented here per the
    "unresolved flagged word" QA gate so it's traceable, not silently assumed.

## Content map

```
[0.0–6.5s]    HOOK — investment advice, the reveal setup
              Tone: confident, direct address
              Key phrase: "My advice to young Indians is, this is the best investment
              in the world today. It's called silver."
              Data: none yet (silver named, price comes later)

[6.5–15.9s]   WHY — his reasoning, fake money intro
              Tone: explanatory, building the argument
              Key phrase: "I study history a lot. This here is fake money. I would
              never work for this stuff 'cause it's good as toilet paper."
              Data: none numeric — the "fake money" concept is introduced here

[15.9–20.1s]  PRICE — the accessible price point
              Tone: matter-of-fact, the practical hook
              Key phrase: "The biggest investment today is this. This is 35 US.
              And I think everybody in the world can afford this today."
              Data: "$35 US" (price of the silver piece he's holding)

[20.1–37.3s]  REJECTION / FAKE VS REAL — the comparison, the core visual bit
              Tone: dramatic, a little wry (people refuse the advice)
              Key phrase: "I tell people every day, 'You should buy this.' 'No, I'll
              save this.' ... this is fake money, this is real money, and this here is
              gold. Real money, fake money."
              Data: none numeric — pure real/fake comparison (silver+gold vs cash)

[37.3–42.6s]  ALL FIAT IS FAKE — the sweep
              Tone: building, listing
              Key phrase: "So the yen, the rupee, the dollar, the peso, all fake."
              Data: 4 named currencies (yen, rupee, dollar, peso) — a list, not a number

[42.6–51.9s]  ORIGIN / CTA — his personal origin story + the closing jab
              Tone: reflective, then pointed
              Key phrase: "When I was nine or 10 years old, I started finding that
              out. I said, 'How come they don't teach us money at school?' Well, they
              don't want you to know it's fake."
              Data: "9 or 10 years old"
```

## Data points

```
"$35 US"                    → price of the silver piece shown  → spoken ~19.1-19.5s (clean-cut)
"yen, rupee, dollar, peso"  → list of fiat currencies, all "fake" → spoken ~38.2-41.6s
"9 or 10 years old"         → his age when he started questioning money → spoken ~43.9-44.5s
```

Genuinely data-light clip compared to the insurance/finance-explainer builds — the
content is conceptual (real vs fake money) more than numeric. Per compose-director.md's
Data Display Analysis, the $35 figure gets a count-up treatment and the currency list
gets a sequential reveal (not a plain static row) — see Visual opportunity analysis below.

## Facts table

```
name_en    → "Robert Kiyosaki"  → source: explicit override (public figure credit,
                                    content-identified, no Fact Sheet, not spoken by name
                                    in this specific clip)
company    → "DAJA AI"           → BrandBar/channel identity only
```

## Tone classification

**Educational / aspirational → warm mode.** Same cream/terracotta system as the other
found-footage builds this session (mrbeast-clip, chris-quote, iman-watches), per
compose-director.md's single fixed palette convention. Content has a "did you know"
comparison bit (real vs fake money) that could argue for dark mode, but this session's
established convention keeps one palette across all style-study pieces for consistency —
not deviating without explicit user instruction.

## Visual opportunity analysis (per CLAUDE-v2.md #4b — mandatory before any component code)

```
Beat                                Trigger type       Richest visual
"$35 US" (silver price)             Number              Count-up: $0 -> $35, coin/bar
                                                          icon, "1 OZ SILVER" label

Fake money vs real money            Comparison/reveal    Split card: ✗ FAKE (paper bill
(paper cash vs gold/silver)                               icon, red) vs ✓ REAL (coin/bar
                                                          icon, terracotta/gold) — the
                                                          single richest moment, gets the
                                                          Workflow-mode full-canvas treatment

"Yen, rupee, dollar, peso, all      List/enumeration     Sequential reveal: 4 currency
fake"                                                     chips popping in one per name
                                                          on its own beat, then all struck
                                                          through / marked ✗ together on
                                                          "all fake" — not a static list

"9 or 10 years old" (origin story)  Number/age           Small age callout chip (count-up
                                                          not warranted for a single stated
                                                          age — a chip is the right scale
                                                          here per compose-director's own
                                                          "cards are the fallback for data
                                                          with no natural visual" carve-out,
                                                          this one has no richer visual)
```

Every genuinely numeric/comparative moment gets a graphic; the age callout is the one
data point where a well-anchored chip is the appropriate (not lazy) choice — it's a
single incidental figure in a personal-story beat, not a headline statistic.

## B-roll availability check

Not used — the fake/real comparison graphic and currency chips fill the content zone;
b-roll would be filler for its own sake (same reasoning as the prior found-footage
builds this session).

## Build note — stale webpack cache from cloning a template project

Scaffolded this project by copying `mrbeast-clip`'s `node_modules` wholesale (fast path,
avoids a fresh `npm install`). This carries a real gotcha: `node_modules/.cache/webpack/
remotion-production-*` is a content cache keyed in a way that doesn't invalidate across
projects — the first QA stills came back showing a completely different video (a totally
different person, not Robert Kiyosaki) at some frames, because Remotion served mrbeast-
clip's bundled `public/source.mp4` instead of this project's. Verified the real
`public/source.mp4` was correct throughout via a direct `ffmpeg` frame extraction before
concluding the bug was cache-side, not a footage/concat problem. **Fix: delete
`node_modules/.cache` (not `.remotion` — that's just the downloaded Chrome binary, safe
to keep) immediately after copying `node_modules` from another project, before the first
render or still.** Worth adding to `tools/directors/edit-director.md` or a scaffolding
note for future template-cloned projects.

## Chapter names (3 — under the 4-chapter cap)

```
INTRO      "INTRO"       (Dominant)  — hook + silver + $35 price
COMPARE    "REAL/FAKE"   (Workflow)  — the fake-vs-real comparison + currency sweep;
                                        genuine full-canvas moment (the single richest
                                        visual bit in the clip)
ORIGIN     "ORIGIN"      (Dominant)  — personal story + closing line + CTA
```
