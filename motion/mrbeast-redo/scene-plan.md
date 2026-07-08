# Scene Plan — MrBeast redo (speed benchmark)

```
Source: public/source.mp4, 22.179s, 665 frames @ 30fps, 720×1280 (ratio 0.5625,
  within ±12% of 0.565 -> cover-fit, same as original)
FOOTAGE_END=665, OUTRO_FROM=665, outro tail=110f, TOTAL_FRAMES=775
INTRO_OUT=90
```

## SPEAKER_MODE_SCHEDULE (unchanged from original — same structural decision)

```
f0    dominant
f218  workflow  (transition window 198-218)
f548  dominant  (transition window 528-548)
```

## Chapters

```
f0    INTRO      Dominant
f218  TIMELINE   Workflow
f548  BUDGET     Dominant
```

## Beats (from transcript_helper.py, see production-brief.md)

```
CLUSTER ideation   start=8   end=190
  planning          f1    "3-4 MONTHS" advance
  ideationDuration  f140  "1-2 MONTHS" ideation

CLUSTER timeline (Workflow)   start=232  end=520
  ideaToUpload  f232  "UNDER 2 MONTHS" idea->upload
  development   f318  "3-4 MONTHS" dev
  filming       f380  "COUPLE WEEKS" filming
  editing       f445  "3 WEEKS" editing
  total         f477  "5 MONTHS" total (payoff)

CLUSTER budget   start=548  end=665
  budgetThen  f548  "$100K" 2 years ago
  budgetNow   f605  "$1.5M" today
```

All cluster `end` values match the original build's — anchored to transition-start
frames (190=218-20-8 margin, 520=548-20-8 margin), unchanged since the chapter/transition
structure itself didn't change.

## Zone allocation / visual design

Unchanged from `motion/mrbeast-clip` — same dark-mode + MrBeast red/yellow palette,
same InfoCard/timeline/budget-comparison components. Reusing the approved design
directly; this run is testing pipeline SPEED, not re-deciding the creative direction.
