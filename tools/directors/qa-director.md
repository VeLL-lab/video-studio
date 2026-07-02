---
name: qa-director
description: Self-refining QA loop. Run before every render. Autonomous — no user input needed between iterations until all 6 criteria hit 70+.
---

# QA Director

Run before ANY render (draft or final). This is the gatekeeper stage — if any criterion is below 70, fix it before rendering. Rendering is expensive; QA with stills is free.

## Pre-Render Checklist (score 0 on criterion 6 if any fail)

```
□ Card bottom ≤ 1800px in every scene position
  - Intro: x=60, y=100, w=960, h=1700 → bottom=1800 ✓
  - Workflow: x=40, y=100, w=1000, h=720 → bottom=820 ✓
  - Verify: no SCENES entry has y+h > 1800

□ Captions at bottom=90 throughout
  - No per-section bottomPos overrides anywhere in Captions.tsx
  - Verify: single style object, bottom: 90, no conditionals

□ No content at y < 88 (ChapterNav zone reserved)
  - Check all absolute-positioned elements: top must be ≥ 88

□ Content fills ≥ 80% of zone at each section midpoint
  - Zone: y=840–1800 = 960px available
  - Take a still at the midpoint frame of each section
  - Measure how much of that 960px is covered by visible content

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
    last phrase looks truncated or nonsensical, flag it — this is a transcription
    defect, not something compose-director can fix by rewording.
```

## QA Stills Protocol

Take one still at each of these frames before rendering:

```bash
# From motion/<project>/
npx remotion still src/index.ts <CompId> out/qa_f[N].png --frame=[N] --scale=0.5
# ALWAYS run sequentially — parallel stills cause webpack cache race on Windows
```

| Frame | What to check |
|---|---|
| f10 | Intro title + speaker card crop (showing face+chest, not just head) |
| f[INTRO_OUT+5] | Chapter nav appeared, intro title gone |
| f[S_SECTION1 midpoint] | Content fills zone, no empty space, chips/cards big enough |
| f[S_SECTION2 midpoint] | Step cards all correct size, karaoke caption visible |
| f[S_CTA_AT+30] | CTA question + terracotta pill both visible |
| f[FOOTAGE_END+40] | Outro on cream: name card hero, no video bg |

## 6-Criteria Rubric

Score each out of 100. Minimum passing score: **70 on every criterion**.

```
1. TRANSITIONS (70+)
   - Section entrances use spring (not just fade)
   - Hard cuts between major sections (not wipes)
   - Outro has sweep transition, not hard cut
   - Speaker card moves smoothly between scene positions (APPLE ease)

2. CAPTIONS (70+)
   - Karaoke char-by-char reveal active (terracotta sweep)
   - Phrase-level display (not word-by-word flicker)
   - Suppressed during intro and outro
   - bottom=90 constant throughout
   - No collision with card content

3. CARDS/OVERLAYS (70+)
   - Beat-anchored (50 frames before keyword)
   - Emoji ≥ 44px, text ≥ 20px on chips
   - Step cards ≥ 165px height, icon ≥ 50px, title ≥ 34px
   - Info card clusters have spring stagger (not simultaneous)
   - CTA pill present

4. REFERENCE MATCH (70+)
   - Floating rounded card (NOT full-bleed)
   - Cream background (not black, not white)
   - Terracotta accent dominant
   - ChapterNav always visible
   - Rainbow progress bar at bottom
   - BrandBar persistent

5. VISUAL COHESION (70+)
   - Same font pair throughout (TC + Inter)
   - Same card radius (18-24px) throughout
   - Shadow depth consistent
   - Terracotta used only for accent (not as background)
   - No jarring color shifts between sections

6. MINOR MISTAKES (0 if any fail, 100 if all pass)
   - All pre-render checklist items ✓
   - TypeScript compiles clean (npx tsc --noEmit → no output)
   - No console errors in Remotion browser preview
```

## Self-Refine Loop

1. Score all 6 criteria from the QA stills
2. If any score < 70:
   - Identify the lowest-scoring criterion
   - Fix ONLY that criterion's layer (don't touch others)
   - Re-take affected stills
   - Re-score
3. Repeat until all 6 ≥ 70, OR until 3 consecutive iterations produce no improvement → surface the blocker to the user
4. Only after all 6 ≥ 70: trigger draft render

Use per-criterion scores (not average) to decide what to fix:
- Low transitions → fix spring configs and section exit/enter timing
- Low captions → fix karaoke logic, check suppression ranges
- Low cards → fix sizes, beat anchoring, stagger timing
- Low reference match → compare stills to `motion/vell-renewal-reminder/` screenshots
- Low cohesion → check font/color consistency across all section components
- Low minor mistakes → work through checklist item by item

## Render Commands

```bash
# Draft (fast feedback, 0.5 scale)
bash -c "npx remotion render src/index.ts <CompId> out/draft.mp4 --scale=0.5 --concurrency=2 > out/render.log 2>&1; echo EXIT:$?"

# Final (full quality)
bash -c "npx remotion render src/index.ts <CompId> out/final.mp4 --crf=18 --concurrency=2 > out/render_final.log 2>&1; echo EXIT:$?"
```

**Always use bash, not PowerShell** — PowerShell 5.1 treats Node stderr as NativeCommandError, kills the pipeline.
**Always `--concurrency=2`** — default 6 causes webpack cache race conditions on Windows (~frame 44 crash).
