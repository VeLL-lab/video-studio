---
name: scene-director
description: Transcript → section map → beat schedule. Converts the research brief into a precise frame-level production plan before any code is written.
---

# Scene Director

Run after research-director. Input: `production-brief.md` + transcript JSON. Output: `scene-plan.md` with exact frame numbers for every overlay event.

## Purpose

Every overlay card must be anchored to a spoken word, not estimated. The scene plan is the contract between production and composition — if a frame number is wrong here, nothing downstream will be correct.

## Process

### Step 1 — FPS and frame math
Confirm the source video FPS (from ffprobe). All frame numbers are absolute (from 0 at the start of the clean-cut source).

```
VIDEO SPEC
─────────────────────────────────────────────────────────
Source: [filename]
Duration: [Xs clean cut]
FPS: [25 or 30]
Total frames: [duration × fps]
Canvas: 1080×1920 (9:16 portrait)
Source ratio: [width/height] → [cover-fit | contain-fit]
```

Also compute `sourceRatio = width / height` from the already-probed video dimensions and
compare it against 0.565 (both SpeakerCard modes' box ratio, per compose-director.md).
Within ±12% → cover-fit (near-zero crop); outside that → contain-fit with a styled
letterbox (never a plain crop). Record the result here so compose-director doesn't have
to re-derive it.

### Step 2 — Section boundaries → chapter frames
Map each content-map section to its start frame. Frame = (timestamp_seconds × fps).

```
CHAPTERS
─────────────────────────────────────────────────────────
0         INTRO      (Dominant mode, title overlay)
[frame]   SECTION 1  name in zh + en, MODE: Dominant | Workflow
[frame]   SECTION 2  ...
[frame]   CTA        always last section, ~10% of duration
```

Max 4 chapters. CTA section starts when speaker pivots to "contact me" / "leave a comment" / "renew now".

### Step 3 — Beat schedule
For every data point and key phrase from the research brief, find the spoken-word start frame from the transcript JSON.

**Critical rule: pull the overlay start 50 frames BEFORE the keyword frame**, so the card lands visually on the beat rather than lagging behind. This was the most common QA failure in previous builds.

**Second critical rule, added after a confirmed production bug (`motion/mrbeast-clip`):
a beat's reveal must never precede the end of the PREVIOUS beat's own spoken phrase.**
The flat "-50 frames" rule assumes pauses between data points — true for spaced-out
delivery (iman-watches, the renewal builds), false for rapid back-to-back enumeration
("idea to upload... development... filming... editing... total" spoken almost
continuously). Applying -50 blindly there made a later stage's number pop in while the
speaker was still mid-sentence on the *previous* stage — in one case, a stage's card
appeared before the prior stage's own keyword had even been spoken yet. Compute each
beat as:

```
reveal_frame = max(keyword_frame - 50, previous_beat_phrase_end_frame + ~8-10f buffer)
```

where `previous_beat_phrase_end_frame` is the END timestamp of whatever the *prior* data
point's own phrase was (not just its keyword start) — pull the full phrase's word-level
end time from the transcript, not just the anchor word. When beats are spaced out (a
clear pause after the prior phrase), this floor won't bind and the beat still gets the
full 50-frame lead. When beats are packed tight, the floor takes over and the lead
shrinks — sometimes to near-zero — which is correct: better a beat that lands right on
its own word than one that visibly outruns the sentence before it.

```
BEAT SCHEDULE
─────────────────────────────────────────────────────────
[keyword]       spoken at frame [N]    overlay starts at max(N-50, prev_phrase_end+8)
[keyword]       spoken at frame [N]    overlay starts at max(N-50, prev_phrase_end+8)
...
```

For the beat frame: use `transcript.words.find(w => w.word includes "[keyword]").start × fps`.
For `prev_phrase_end_frame`: use the END of the previous beat's own *clause*
(comma/period-delimited — scan forward from its keyword to the next punctuation-
terminated word), not just its keyword's own end and NOT the enclosing caption's end.
The caption is wrong when several beats share one long caption (e.g. "the yen, the
rupee, the dollar," is one caption but three separate clause-level beats) — flooring
all three by the caption's end collapses them onto the same frame instead of staggering
them.

**Use `tools/transcript-tools/transcript_helper.py beats` instead of computing this by
hand.** Give it an ordered list of `{name, keyword}` beats and it applies the
`-50 floored by previous clause-end +10` rule automatically, including the clause-vs-
caption distinction above. Validated against a real build (motion/robert-raw): matched
every hand-computed frame exactly, except for beats that start a NEW cluster in the same
screen position as a previous one — that needs a scene-plan decision (the cluster
handoff frame), not just transcript timing, so pass it explicitly via `"min_frame"` (see
the tool's README). This is the one thing the transcript alone can't tell you; the rest
of the arithmetic it gets right.

### Step 3b — Pacing schedule (fast-cut, platform-appropriate)

At least one visual event (overlay in/out, mode transition Dominant↔Workflow, chip
appear/disappear) at least every ~3s of runtime — never leave a 4s+ stretch with no
visual change, matching the fast-paced, short-attention-span convention of short-form
social platforms. If the keyword-anchored beat schedule from Step 3 leaves a gap longer
than that, insert a lightweight "pulse" event (a chip, a chapter-nav update, a
caption-only beat) to fill it — don't force an unrelated data overlay just to hit the
density target.

**Beats vs. chapters — these are different knobs, don't conflate them:**
- **Beats** = pacing-level visual events (this step). No cap — density-driven.
- **Chapters** = nav-level section boundaries (Step 2). Still capped at 4 — this is a
  layout/pinning constraint (ChapterNav width, see Rules), not a pacing lever. Faster
  pacing comes from more beats within a chapter, never from more chapters.

```
PACING CHECK
─────────────────────────────────────────────────────────
Section [name]: [duration]s, [N] beats → max gap [Xs] ✓/✗
```

### Step 4 — Zone allocation

For each section, decide the **MODE** first:
- **Dominant** (default) — near-full-bleed card (see compose-director.md); data points render as beat-anchored InfoCard clusters directly on the content zone.
- **Workflow** — only when the section explains a framework/mechanism that genuinely needs full-canvas graphic space (your own test: "does this need real visuals and room to explain, or would the face-cam alone suffice?"). The speaker shrinks to the bottom-right corner pip. Keep these sections short — 3-6s target — so the face-first identity isn't lost for long stretches.

Pinned zones (do not move): `NAV` y=0–88 (ChapterNav), `CAPTION` bottom=90, `BRAND` y=1848, `PROG` y=1912. In Dominant mode the content zone is CONTENT_TOP=100 down to ~1808 (the card itself, per compose-director.md). In Workflow mode the same zone applies minus the pip's footprint (x=740–1040, y=1200–1731) — a much larger content zone than the old top-anchored Workflow card left available.

For each section, decide what fills the content zone:
| Zone type | Use when | Components |
|---|---|---|
| Info card cluster | Data-heavy section | 2–4 pill rows, spring stagger |
| Step cards | Process/workflow section | 4 tall cards with icon+title+sub |
| Big text hero | CTA, single message | 76px+ question text + terracotta pill |
| Concept reveal | Topic intro | Typing animation + pipeline chips |
| Outro | After footage end | Name card + role + CTA pill on cream |

Content must fill ≥80% of the zone at the section midpoint frame. If a zone will be <80% filled, flag it here for additional elements — or reconsider whether this section actually needs Workflow mode at all.

### Step 5 — Overlay card spec
For each info card cluster, specify the exact rows:

```
CLUSTER: [id]
  start: [frame]    end: [frame]
  title.zh: "..."   title.en: "..."
  rows:
    - zh: "..."  en: "..."  value: "..."  unit: "..."  tone: [accent|good|bad|normal]
    - ...
  warn: [true if danger/urgency styling]
```

### Step 6 — Output: `scene-plan.md`

Write a complete plan with:
1. Video spec (incl. source ratio / fit-mode)
2. Chapter list (zh/en/frame, MODE per section)
3. Beat schedule (all keyword frames, all overlay start frames)
4. Pacing check (beat density per section)
5. Zone allocation per section (MODE + content zone contents)
6. Cluster specs for all data overlays
7. Outro design (cream bg, name, role, CTA)

This file becomes the source of truth for `src/generated/timeline.ts`.

## Rules

- **Never estimate frame numbers** — always derive from transcript timestamps
- **Pull overlays 50 frames early, bounded by a floor** — tested and confirmed across
  dajaai-walking and renewal builds for spaced-out delivery; but for rapid back-to-back
  enumeration (multiple data points spoken almost continuously, e.g. a numbered process
  breakdown) the -50 offset must be floored at `previous_beat_phrase_end + ~8-10f`, or a
  later beat visibly outruns the sentence describing the one before it (confirmed bug,
  `motion/mrbeast-clip`) — see Step 3 above for the exact formula
- **CTA section must include a terracotta pill** — question text alone leaves 400-500px empty
- **Outro is always cream background** — no frozen video, no dark overlay
- **ComplianceBar (if regulatory content)** — must be persistent every frame from f0
- **Maximum 4 chapters** — more breaks the ChapterNav layout at 1080px width, not a pacing lever
- **Beats are uncapped, chapters are not** — get faster pacing via beat density within a chapter (Step 3b), never by adding more chapters
- **Dominant mode is the default; Workflow mode is the exception** — only use it where a framework/mechanism genuinely needs full-canvas graphic space, and keep it short (3-6s target)
