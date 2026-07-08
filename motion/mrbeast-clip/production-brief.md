# Production Brief — MrBeast Production Timeline & Budget Clip

Source: `raw_demo1/MrBeastRaw.mp4` (24.195s, 720×1280, 29.97fps, found footage — not a DAJA AI client)
Style: **post-xhs ("xhs style")** — `tools/directors/compose-director.md`
Constraint: **no emojis** — professional look, matches `motion/iman-watches` and `motion/chris-quote`
Language: English only.

## Step 0 — Fact Sheet intake

No Fact Sheet (found footage). Same explicit-override credit convention as the prior two
builds this session: **"MRBEAST"** — filename-supplied public-figure credit, small
lower-third only, not a business-contact identity. No third party is being quoted here
(unlike the Chris clip's Jason Pargin attribution) — this is the on-screen speaker
describing his own production process.

## Content map

Raw-timestamp content map (edit-director will re-transcribe the clean cut for actual
frame numbers — see Edit-director confirmation below).

```
[0.0–8.0s]    IDEATION — planning lead time
               Tone: matter-of-fact, informational
               Key phrase: "We work on videos probably three to four months in advance...
               they sit in ideation... brainstorm what they are for a month or two."
               Data: "3-4 months" (advance planning), "1-2 months" (ideation)

[8.0–17.9s]   TIMELINE — full production breakdown
               Tone: explanatory, process-driven
               Key phrase: "...probably one to two months [idea to upload]... three to
               four months working on the idea... a couple weeks filming... three weeks
               editing."
               Data: "3-4 months" (development), "couple weeks" (filming), "3 weeks" (editing)

[17.9–20.2s]  TOTAL — the timeline payoff
               Tone: summary
               Key phrase: "So probably five months from start to finish."
               Data: "5 months" (total)

[20.3–24.2s]  BUDGET — the reveal
               Tone: dramatic, the clip's real hook
               Key phrase: "Two years ago we were spending 100 grand a video, now we're
               spending probably 1.5 million a video."
               Data: "$100K" (2 years ago) -> "$1.5M" (now) — a 15x jump, the single
               strongest visual moment in this clip
```

## Data points

```
"three to four months"  → planning lead time         → spoken ~1.9s
"a month or two"        → ideation duration            → spoken ~7.3s
"one to two months"     → idea-to-upload window        → spoken ~10.4s
"three to four months"  → development duration         → spoken ~13.0s
"a couple weeks"        → filming duration              → spoken ~15.2s
"three weeks"           → editing duration               → spoken ~16.9s
"five months"           → total timeline                 → spoken ~18.7s
"100 grand"             → budget, 2 years ago             → spoken ~21.3s
"1.5 million"           → budget, now                      → spoken ~23.2s
```

All timestamps taken from ElevenLabs Scribe word-level output on the raw source. Will be
re-derived against the clean-cut timeline in edit-director step (fillers removed shift
everything after ~4.2s).

## Facts table

```
name_en    → "MrBeast"     → source: explicit user override (public figure credit, filename-
                              supplied, no Fact Sheet, not spoken in transcript)
company    → "DAJA AI"      → BrandBar/channel identity only
```

## Tone classification

**Aspirational/behind-the-scenes → warm mode** (same cream/terracotta system as the other
two builds this session, per compose-director.md's single fixed palette). The budget reveal
has "dramatic reveal" energy but the established convention this session keeps one palette
across all style-study pieces for consistency.

## Visual opportunity analysis (per CLAUDE-v2.md #4b — mandatory before any component code)

```
Beat                                    Trigger type        Richest visual
Ideation/planning numbers                Numbers/duration    InfoCard cluster (Dominant
(3-4mo advance, 1-2mo ideation)                               mode) — same pattern as
                                                               iman-watches' Origin section

Full production timeline (idea→          Process/multi-step  Workflow-mode horizontal
upload→dev→film→edit→5mo total)                               timeline graphic — same
                                                               pattern as iman-watches'
                                                               Collection Grows section.
                                                               This is a genuine framework
                                                               needing full-canvas space
                                                               (5 stages), unlike Chris's
                                                               clip which had nothing here.

Budget reveal ($100K → $1.5M)            Number/comparison    Before/after count-up
                                                               comparison — the single
                                                               richest moment in the clip,
                                                               deserves the most dramatic
                                                               treatment (bigger than a
                                                               plain count-up: a visual
                                                               "then vs now" jump)
```

Every number in this clip gets a graphic treatment — none are left as plain text pills,
per the mandatory rule (spoken figure -> count-up/gauge/timeline, never a text-only pill).

## B-roll availability check

Not used — the timeline and budget graphics fill the content zone; b-roll would be
filler for its own sake here too (same reasoning as the prior two builds).

## Edit-director confirmation

- Real filler removal this time (unlike chris-quote/iman-watches): cut "like," + false-start
  "th-" (4.18-4.74s raw), "like" (10.42-10.56s), "uh," (11.66-11.70s), "like" (16.60-16.86s).
  5 keep segments, ~2s removed total (24.20s raw -> 22.18s clean, ~92% kept — modest trim,
  matches how clean this producer-level take already was).
- **Real bug found and fixed**: `-ss`/`-to` both placed after `-i`, combined with an
  `afade=t=out` filter, silently zeroed all audio past the fade-out point in 3 of 5
  segments (video kept playing fine — only audio died). First transcription pass came
  back with only 6s of a 22s clip transcribed, the rest silently dropped — caught by
  exactly the qa-director "caption completeness vs. video duration" check that exists for
  this failure mode. Root-caused via `ffmpeg -af silencedetect`, fixed by seeking with
  `-ss` *before* `-i` and `-t` (duration) instead of `-to` (end time). Documented as a new
  CLAUDE-v2.md gotcha (see `scripts/cut_source.py` comment).
- Final: `public/source.mp4`, 720×1280, 30fps, 665 frames, 22.179s, verified silence-free
  end to end.
- Source ratio 720/1280 = 0.5625 → within band → cover-fit + objectPosition calibration
  (same as chris-quote, near-native match).
- Audio: loudnorm I=-12 (louder target than the other two builds, since raw was quieter at
  -25.8dB before boosting) → -21.8dB mean / -1.6dB max. Still under target but safe from
  clipping.
- Captions: 10 phrase-level entries. 3 phrases flagged low-confidence ("work", "or", "they",
  "now") — all checked against context, all fit naturally, no homophone-substitution risk.
  Resolved, not defects.

## Chapter names (3 — under the 4-chapter cap)

```
INTRO      "INTRO"      (Dominant)
TIMELINE   "TIMELINE"   (Workflow — genuine multi-stage process, unlike chris-quote which
                          had nothing needing this)
BUDGET     "BUDGET"     (Dominant — the reveal)
```
