# Production Brief — MrBeast Timeline & Budget (redo, speed benchmark)

Source: `raw_demo1/MrBeastRaw.mp4` (24.195s, 720×1280, 29.97fps, found footage).
Style: post-xhs, dark mode + MrBeast red (#FF3B30)/yellow (#FFD400) palette — reusing
the established, user-approved design from `motion/mrbeast-clip` (this is a from-scratch
timing benchmark of the PROCESS, not a redesign — content/style decisions are known-good
and reused deliberately, per real production practice: a second build of similar content
goes faster because the creative decisions are already made).

No Fact Sheet — same explicit-override convention as the original: `nameEn: "MrBeast"`.

## Content map (unchanged from original build — same source audio)

```
[0-8s]    IDEATION — 3-4 months advance planning, 1-2 months(ish) ideation
[8-18s]   TIMELINE — idea-to-upload breakdown: dev, filming, editing
[18-24s]  BUDGET — $100K (2yrs ago) -> $1.5M (today), the 15x reveal
```

## Re-transcription note (real finding from this run)

Re-transcribing the IDENTICAL source audio a second time produced measurably different
ASR output vs. the original build:
- "one to two months" (original) became "under two months" (this run)
- A comma present between "...a video" and "now we're spending..." in the original
  pass is absent in this one — no punctuation at all between those clauses.

Confirms ElevenLabs Scribe is not perfectly deterministic across calls on identical
audio. Keyword specs for `transcript_helper.py beats` were written against THIS run's
actual transcribed text (not assumed from the original build) — see `keywords.json`.

## Beats (computed via `tools/transcript-tools/transcript_helper.py beats`, not by hand)

```
planning          f1     (3-4 months advance)
ideationDuration  f140   (1-2 month(ish) ideation)
ideaToUpload      f232   ("under two months" idea->upload)
development       f332   (3-4 months dev)
filming           f401   (couple weeks)
editing           f445   (3 weeks)
total             f477   (5 months)
budgetThen        f540   ($100K)
budgetNow         f605   ($1.5M)
```

Clean cut: same validated `KEEP_SEGMENTS` as the original (identical raw source, filler
words in the same places) — 22.179s / 665 frames @ 30fps.

## Facts

```
name_en -> "MrBeast" (explicit override, found footage, no Fact Sheet)
company -> "DAJA AI"
```

## Chapters (3, unchanged from original)

```
f0    INTRO     Dominant
f218  TIMELINE  Workflow
f548  BUDGET    Dominant
```
