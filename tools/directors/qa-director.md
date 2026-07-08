---
name: qa-director
description: Self-refining QA loop. Run before every render. Autonomous — no user input needed between iterations until all 7 criteria hit 70+.
---

# QA Director

Run before ANY render (draft or final). This is the gatekeeper stage — if any criterion is below 70, fix it before rendering. Rendering is expensive; QA with stills is free.

## Pre-Render Checklist (score 0 on criterion 6 if any fail)

```
□ Card bottom ≤ 1800px in every scene position
  - Dominant mode: x=60, y=100, w=960, h=1700 → bottom=1800 ✓
  - Workflow mode (corner pip): x=740, y=1200, w=300, h=531 → bottom=1731 ✓
  - Verify: no SCENES entry has y+h > 1800

□ Captions at bottom=90 throughout
  - No per-section bottomPos overrides anywhere in Captions.tsx
  - Verify: single style object, bottom: 90, no conditionals
  - Karaoke pill + color-sweep intact, fontSize 48 (bumped from 40 — see compose-director.md)

□ No content at y < 88 (ChapterNav zone reserved)
  - Check all absolute-positioned elements: top must be ≥ 88

□ Content fills ≥ 80% of zone at each section midpoint
  - In Workflow mode this zone is CONTENT_TOP=100 down to ~1808, minus the corner
    pip's footprint (x=740–1040, y=1200–1731) — much larger than the old top-anchored
    Workflow card's 768px strip
  - Take a still at the midpoint frame of each section
  - Measure how much of the available zone is covered by visible content

□ Sequential handoffs never overlap: when animation/section B appears, animation A
  must have ALREADY finished disappearing — not still fading out alongside it
  - Applies to any two content elements sharing screen space, but check it explicitly
    at every SpeakerCard mode-schedule transition (Dominant→Workflow shrink and
    Workflow→Dominant grow-back): the outgoing cluster's exit must complete BEFORE
    the transition's own 20-frame window starts, not fade concurrently with the card
    moving through/into that same region. If SPEAKER_MODE_SCHEDULE has an entry at
    frame N (meaning the transition runs N-20 to N), the outgoing cluster's `end`
    must be ≤ N-20, not the chapter boundary the cluster's content happens to share.
  - Confirmed production bug: an InfoCard cluster's `end` was set to the chapter
    boundary instead of the shrink-start frame, so the card was still visible (mid
    fade) while the SpeakerCard was already shrinking into the same screen position
    — it visually covered the shrinking face-cam. Fix: give the cluster its own
    `end` anchored to the transition's start frame, not the chapter frame.
  - Verify with two stills per transition: one just before the transition starts
    (outgoing content still fully visible, card hasn't moved) and one just after
    (outgoing content fully gone, card already moving/moved) — never a still where
    both are true at once.

□ Workflow pip clears the caption zone, even at 2 lines — check the math, not just luck
  - Caption bottom is fixed (`bottom: 90`), i.e. its bottom edge sits at CANVAS_H-90.
    A 2-line caption at fontSize 48/lineHeight 1.4 with 10px pill padding top+bottom is
    ~154px tall, so its TOP edge sits at (CANVAS_H-90-154) ≈ 1676 on a 1920-tall canvas.
  - The canonical Workflow pip (x=740,y=1200,w=300,h=531, bottom=1731) OVERLAPS that —
    confirmed production bug (`motion/mrbeast-clip`): a real 2-line caption's pill
    visibly clipped the bottom-left corner of the pip's white border. This wasn't
    caught in earlier builds only because their Workflow-window captions happened to
    fit on one line — the canonical position is not safe by construction.
  - Fix per project: nudge the pip's `y` up so bottom ≤ ~1651 (2-line-safe with a 20px
    buffer) — keep w/h unchanged so the 0.565 ratio (matching Dominant mode) is
    preserved, only reposition. Don't assume the canonical y=1200 is safe; check
    the actual captions active during the Workflow window and compute clearance.

□ Fit-mode documented per mode, per source
  - Each SpeakerCard instance's comment states cover+objPos or contain+letterbox,
    matching the ±12% ratio-tolerance rule in compose-director.md
  - No plain black/empty letterbox bar — verify the styled fill (blurred footage)
    actually renders when contain-mode triggers

□ Chips/bubbles: emoji ≥ 44px, label ≥ 20px
  - Anything smaller reads as empty whitespace

□ CTA zone: main text + subtitle + terracotta pill
  - Pill is mandatory — question text alone leaves 400-500px empty below

□ Outro: no frozen video background
  - OutroCTA must NOT contain <OffthreadVideo> or <Freeze>
  - Background is the base cream — no explicit background overlay needed

□ No IIFE patterns: {cond && (() => {...})()}
  - Crashes multi-tab concurrent renderer
  - Use {cond && (<div>...</div>)} or module-level const

□ No createTikTokStyleCaptions
  - Merges all Cantonese/Mandarin tokens into one page
  - Use captions.find((c) => ms >= c.startMs && ms < c.endMs)

□ Short caption guard: dur < 200 ? 1 : interpolate(...)
  - Phrases < 200ms have startMs+80 > endMs-60 → non-monotonic crash

□ Caption completeness vs. video duration
  - ElevenLabs Scribe can occasionally drop real spoken content near a clip's tail and
    replace it with a short hallucinated phrase (confirmed during edit-director
    automation — not just boundary noise, actual words missing from the transcript).
    Sanity check: does captions.json's last phrase's endMs land within ~500ms of the
    video's actual duration, and does the last phrase's text plausibly match what the
    speaker would say to close the video (not a stray 1-3 character fragment)? If the
    last phrase looks truncated or nonsensical, flag it — this is not something
    compose-director can fix by rewording. Two distinct root causes confirmed so far,
    check both: (1) a genuine Scribe transcription defect, or (2) an edit-director
    cutting bug — `-ss`/`-to` both after `-i` combined with `afade=t=out` can silently
    zero out audio past a certain point in the clean cut while video keeps playing fine
    (confirmed on `motion/mrbeast-clip` — only 6s of a 22s clip came back transcribed).
    Rule out (2) first with `ffmpeg -i public/source.mp4 -af silencedetect=noise=-30dB:d=0.3
    -f null -` on the actual clean-cut file — if it reports a long silence span, the cut
    is broken, not the transcription; re-cut with `-ss` before `-i` and `-t` (duration)
    instead of `-to`, then re-transcribe.
```

## Pre-Render Checklist — Factual Accuracy (score 0 on criterion 7 if any fail)

```
□ src/generated/facts.ts exists and every name/title/company/license/contact shown
  on screen traces back to a FACTS.* import — grep every .tsx under src/ for name/
  title/company/number-shaped literal strings not sourced from facts.ts

□ Every value in facts.ts matches production-brief.md's FACTS table exactly — no
  value was elaborated, corrected, or completed beyond what that table (Fact Sheet +
  verbatim transcript) actually contains. A short/partial name (e.g. first name only)
  staying short is correct, not a defect.

□ captions.json's lowConfidenceWords (any phrase) have each been checked against the
  audio and either confirmed correct or fixed — an unresolved flagged word left as-is
  in a caption or overlay fails this criterion. (See edit-director.md Step 3b — this
  is how a mid-speech ASR homophone error, e.g. 道师 instead of 導師, gets caught
  before it ships instead of after.)

□ Every spoken number/date/amount on screen matches the transcript digit-for-digit —
  cross-check against production-brief.md's DATA POINTS table, not just eyeballing
  the rendered card.
```

## QA Stills Protocol

Take one still at each of these frames before rendering. **Use the batch script, not
individual CLI calls** — `npx remotion still` pays a full Node+webpack+Chrome cold start
per invocation; `tools/batch-stills/batch-stills.mjs` bundles once and launches Chrome
once for the whole batch. Benchmarked 6.7x faster on a real 14-frame QA pass (80s → 12s),
verified pixel-correct (see `tools/batch-stills/README.md`). Copy it into the project's
`scripts/` folder once per project (needs to resolve `@remotion/*` against that
project's own `node_modules`):

```bash
# From motion/<project>/ — one call for the whole QA pass, not one per frame
node scripts/batch-stills.mjs <CompId> out/qa 10,95,600,842,858,... 0.5
```

Fall back to individual `npx remotion still ... --frame=N --scale=0.5` calls only for a
single one-off still (e.g. a quick crop-calibration check) where the batch script's
setup cost isn't worth it. The old "always sequential, parallel causes a webpack cache
race" caution still applies to the CLI form — the batch script sidesteps it entirely by
never spawning more than one bundle/browser in the first place.

| Frame | What to check |
|---|---|
| f10 | Intro title + speaker card crop (showing face+chest, not just head) |
| f[INTRO_OUT+5] | Chapter nav appeared, intro title gone |
| f[S_SECTION1 midpoint, Dominant mode] | Card fills most of the canvas, no empty space, chips/cards big enough |
| f[S_WORKFLOW midpoint, if any Workflow-mode section exists] | Content zone fills ≥80% (minus the corner pip), pip small but face+shoulders visible, clear of caption zone |
| f[S_SECTION2 midpoint] | Step cards all correct size, karaoke caption visible at fontSize 48 |
| f[S_CTA_AT+30] | CTA question + terracotta pill both visible |
| f[FOOTAGE_END+40] | Outro on cream: name card hero, no video bg |
| f[shrink_start - 8] and f[shrink_start + 8] (per mode transition) | Outgoing cluster fully gone in the SECOND still, not fading in the first — see "Sequential handoffs" checklist item |

## 7-Criteria Rubric

Score each out of 100. Minimum passing score: **70 on every criterion**.

```
1. TRANSITIONS (70+)
   - Section entrances use spring (not just fade)
   - Hard cuts between major sections (not wipes)
   - Outro has sweep transition, not hard cut
   - Speaker card moves smoothly between Dominant/Workflow positions (APPLE ease)
   - No sequential-handoff overlap: the outgoing cluster is fully gone before the
     card starts moving into/out of that cluster's screen space (0 if violated —
     see Pre-Render Checklist's "Sequential handoffs" item)

2. CAPTIONS (70+)
   - Karaoke char-by-char reveal active (terracotta sweep)
   - Phrase-level display (not word-by-word flicker)
   - Suppressed during intro and outro
   - bottom=90 constant throughout, fontSize 48 (bumped for prominence — see compose-director.md)
   - No collision with card content

3. CARDS/OVERLAYS (70+)
   - Beat-anchored (50 frames before keyword, floored at the previous beat's own
     phrase-end + ~8-10f — a later beat must never reveal before the prior one's
     sentence has finished, even if that means less than 50f of lead. Confirmed bug,
     `motion/mrbeast-clip`: a rapid 5-stage enumeration had a flat -50 pop a later
     stage's number in mid-sentence on the stage before it. Check every beat's
     `start` against BOTH its own keyword's start AND the previous beat's phrase
     end — score 0 if any beat violates the floor.)
   - Emoji ≥ 44px, text ≥ 20px on chips
   - Step cards ≥ 165px height, icon ≥ 50px, title ≥ 34px
   - Info card clusters have spring stagger (not simultaneous)
   - CTA pill present

4. REFERENCE MATCH (70+)
   - Floating rounded card (NOT full-bleed) — our signature look, kept even though the
     card is now sized much bigger by default (Dominant mode) than the old Intro-only usage
   - Cream background (not black, not white)
   - Terracotta accent dominant
   - ChapterNav always visible
   - Rainbow progress bar at bottom
   - BrandBar persistent

5. VISUAL COHESION (70+)
   - Same font pair throughout (TC + Inter)
   - Same card radius (18-24px) throughout, including the Workflow corner pip
   - Shadow depth consistent
   - Terracotta used only for accent (not as background)
   - No jarring color shifts between sections

6. MINOR MISTAKES (0 if any fail, 100 if all pass)
   - All pre-render checklist items ✓
   - TypeScript compiles clean (npx tsc --noEmit → no output)
   - No console errors in Remotion browser preview

7. FACTUAL/TEXTUAL ACCURACY (0 if any fail, 100 if all pass) — HARD GATE
   - Every name/title/company/license/contact shown on screen is sourced from
     `src/generated/facts.ts`, not a literal typed into a component
   - Every value in `facts.ts` exactly matches production-brief.md's FACTS table —
     nothing elaborated, corrected, or completed beyond what's actually there
   - Every `lowConfidenceWords` entry in captions.json has been checked against
     audio and resolved (confirmed correct or fixed) — none left unresolved
   - Every spoken number/date/amount on screen matches the transcript digit-for-digit
   This criterion exists because a wrong name or number in client-facing insurance
   content is a trust/compliance issue, not a style nitpick — it blocks render the
   same way other 0-gated criteria do, with no partial credit.
```

## Self-Refine Loop

1. Score all 7 criteria from the QA stills
2. If criterion 7 (Factual/textual accuracy) is below 70, fix it FIRST regardless of
   which criterion scores lowest — factual errors block shipping; the other six are
   aesthetic and do not. "Fix that layer" for criterion 7 means the source data
   (facts.ts, production-brief.md's FACTS table, captions.json), never animation code.
3. Otherwise, if any score < 70:
   - Identify the lowest-scoring criterion
   - Fix ONLY that criterion's layer (don't touch others)
   - Re-take affected stills
   - Re-score
4. Repeat until all 7 ≥ 70, OR until 3 consecutive iterations produce no improvement → surface the blocker to the user
5. Only after all 7 ≥ 70: trigger draft render

Use per-criterion scores (not average) to decide what to fix:
- Low transitions → fix spring configs and section exit/enter timing
- Low captions → fix karaoke logic, check suppression ranges
- Low cards → fix sizes, beat anchoring, stagger timing
- Low reference match → compare stills to `motion/vell-renewal-reminder/` screenshots
- Low cohesion → check font/color consistency across all section components
- Low minor mistakes → work through checklist item by item
- Low factual/textual accuracy → trace every on-screen fact back to facts.ts and
  production-brief.md; resolve every flagged low-confidence transcript word

## Render Commands

```bash
# Draft (fast feedback, 0.5 scale)
bash -c "npx remotion render src/index.ts <CompId> out/draft.mp4 --scale=0.5 --concurrency=2 > out/render.log 2>&1; echo EXIT:$?"

# Final (full quality)
bash -c "npx remotion render src/index.ts <CompId> out/final.mp4 --crf=18 --concurrency=2 > out/render_final.log 2>&1; echo EXIT:$?"
```

**Always use bash, not PowerShell** — PowerShell 5.1 treats Node stderr as NativeCommandError, kills the pipeline.
**Always `--concurrency=2`** — default 6 causes webpack cache race conditions on Windows (~frame 44 crash).
