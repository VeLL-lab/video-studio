# Scene Plan — MrBeast Production Timeline & Budget Clip

## Video spec

```
Source: public/source.mp4 (clean cut)
Duration: 22.179s (665 frames)
FPS: 30
Canvas: 1080×1920 (9:16 portrait)
Source dims: 720×1280 → sourceRatio = 0.5625
Card ratio (both modes): 0.565 → 0.5625 within ±12% → COVER-fit + objectPosition
  calibration (near-native match, same as chris-quote — no letterbox/blur needed)
FOOTAGE_END = 665
OUTRO_FROM  = 665
Outro tail  = 110 frames (3.7s) — this build has the richest CTA (budget reveal payoff)
TOTAL_FRAMES = 775
INTRO_OUT = 90 (3.0s)
```

## SpeakerCard modes — Dominant/Workflow needed this time

Unlike chris-quote, this clip has a genuine multi-stage process (5 data points: idea → dev
→ film → edit → total) that needs full-canvas graphic space — same justification as
iman-watches' "Collection Grows" section. SpeakerCard uses cover-fit (like chris-quote,
since the ratio matches) but WITH the Dominant/Workflow mode schedule (like iman-watches).

```
frame 0    dominant
frame 218  workflow   (transition window 198-218, completes exactly as TIMELINE chapter starts)
frame 548  dominant   (transition window 528-548, completes exactly as BUDGET chapter starts)
```

**Sequential-handoff rule applied from the start this time** (learned from iman-watches):
every ContentZone cluster's `end` is anchored to the relevant transition's START frame
(entry.frame - 20), never the chapter boundary. See cluster specs below.

## Chapters (3 — under the 4-chapter cap)

```
frame 0    INTRO      Dominant  — planning/ideation numbers
frame 218  TIMELINE   Workflow  — full production breakdown (5-stage graphic)
frame 548  BUDGET     Dominant  — $100K -> $1.5M reveal
```

## Beat schedule (overlay starts = max(keyword_frame - 50, previous beat's own phrase-end
+ ~8-10f) — see "Beat timing correction" below for why the floor matters here)

```
"three or four months" (planning)   spoken f51    overlay f8 (can't pull 50 early from f51
                                                    without colliding with intro credit; use
                                                    a smaller lead here)
"month or two" (ideation duration)  spoken f190   overlay f140
"one to two months" (idea->upload)  spoken f282   overlay f232 (constrained: workflow
                                                    content itself starts at f218, so this
                                                    is the first in-cluster reveal)
"three to four months" (dev)        spoken f337   overlay f330 (floored: prev phrase
                                                    "...coming up with the idea," doesn't
                                                    end until f322 — flat -50=f287 popped
                                                    this in mid-sentence on the prior stage)
"couple weeks" (filming)            spoken f404   overlay f399 (floored: prev phrase ends f391)
"three weeks" (editing)             spoken f445   overlay f443 (floored: prev phrase ends f435)
"five months" (total)               spoken f498   overlay f475 (floored: prev phrase ends f467)
"100 grand" (budget then)           spoken f576   overlay f548 (constrained: BUDGET chapter/
                                                    Dominant mode only completes at f548, so
                                                    this reveals right on cue rather than 50f
                                                    early)
"1.5 million" (budget now)          spoken f634   overlay f605 (floored: prev phrase "100
                                                    grand a video" doesn't end until f595 —
                                                    flat -50=f584 popped this in mid-word on
                                                    "grand", part of the THEN figure)
```

## Beat timing correction (user-flagged, 2026-07-06)

The original pass used a flat `keyword_frame - 50` for every TIMELINE/BUDGET beat. User
caught "3-4 months" (development) appearing before it was actually said. Root cause: this
clip enumerates 5 stages in rapid, near-continuous speech (unlike iman-watches/chris-quote,
which had clear pauses between data points) — a flat -50 landed several reveals while the
*previous* stage's own phrase was still being spoken. Fixed by flooring every reveal at
`previous_beat_phrase_end + ~8-10f`, computed from the actual clean transcript's word-level
end timestamps (not just the next beat's own start). Now a permanent rule in
scene-director.md, qa-director.md, and CLAUDE-v2.md — not just a one-off fix here.

## Pacing check

```
INTRO    (0-218,   218f/7.3s): 2 beats (f8, f140)                          max gap 4.9s
                                (acceptable — single opening section, credit + 2 numbers)
TIMELINE (218-548, 330f/11.0s): 5 beats (f232,330,399,443,475)             max gap 1.6s ✓
BUDGET   (548-665, 117f/3.9s + outro): 2 beats (f548, f605)                max gap 1.9s ✓
```

## Zone allocation

- **INTRO** (Dominant): InfoCard cluster, lower band (y~1250-1750, cover-fit crop means
  minimal deviation from native framing — same as chris-quote). 2 rows: PLANNING (3-4 MONTHS
  ADVANCE) and IDEATION (1-2 MONTHS). Small "MRBEAST" credit line, bottom-left (same
  lower-third convention as the other two builds).
- **TIMELINE** (Workflow): pip at bottom-right (x=740,y=1200,w=300,h=531). Full-canvas
  5-stage horizontal timeline (same visual language as iman-watches' age-timeline, extended
  to 5 stages): IDEA → DEV → FILM → EDIT → TOTAL, each stage's duration count-up/label
  revealing on its spoken beat, connectors between each pair filling any gap (same
  continuous-connector fix as iman-watches — no static dead-zone holds).
- **BUDGET** (Dominant): the reveal — big "THEN: $100K" fading/transforming into
  "NOW: $1.5M" (a before/after comparison, the richest single moment in the clip; bigger
  and more dramatic than a plain count-up given the 15x jump is the whole point).
- **Outro** (cream): CTA tied to the budget theme (e.g. "WOULD YOU SPEND $1.5M ON ONE
  VIDEO?") + subtitle + terracotta pill "COMMENT BELOW". No contact/QR (found footage).

## Cluster specs (end anchored to transition start, NOT chapter boundary)

```
CLUSTER: ideation
  start: 8    end: 190   (190 = 218-20-8 margin; well clear before the 198-218 shrink window)
  rows:
    - PLANNING: "3-4 MONTHS" (advance)   reveal f8
    - IDEATION: "1-2 MONTHS"              reveal f140

CLUSTER: timeline (Workflow full-canvas 5-stage graphic)
  start: 232  end: 520   (520 = 548-20-8 margin; clear before the 528-548 grow-back window)
  stages:
    - IDEA->UPLOAD: "1-2 MONTHS"   reveal f232
    - DEVELOPMENT:  "3-4 MONTHS"    reveal f287
    - FILMING:      "COUPLE WEEKS"  reveal f354
    - EDITING:      "3 WEEKS"        reveal f395
    - TOTAL:        "5 MONTHS"       reveal f448 (bigger/final stage, the payoff number)

CLUSTER: budget
  start: 548  end: 665
  then: "$100K" (2 YEARS AGO)   reveal f548
  now:  "$1.5M" (TODAY)          reveal f584 (the dramatic jump)
```

## Outro design

Cream background, no frozen video. CTA tied to the budget reveal's theme, subtitle,
terracotta pill. No name/role/contact/QR (found footage, same convention as the other
two builds this session).
