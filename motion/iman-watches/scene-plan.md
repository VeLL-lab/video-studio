# Scene Plan — Iman Gadzhi Watch Story

## Video spec

```
Source: public/source.mp4 (clean cut)
Duration: 35.300s (1057 frames)
FPS: 30
Canvas: 1080×1920 (9:16 portrait)
Source dims: 1920×1080 → sourceRatio = 1.778
Card ratio (both modes): 0.565 → 1.778 is far outside ±12% (0.497–0.633)
Fit mode: CONTAIN + blurred/darkened letterbox (per compose-director.md ratio/crop policy)
  - Two stacked <OffthreadVideo> of the same source/frame: back layer objectFit:"cover"
    + filter:"blur(40px) brightness(0.5)" fills the card; front layer objectFit:"contain",
    centered, sharp, on top. No objectPosition crop-calibration needed (nothing is cropped).
FOOTAGE_END = 1057
OUTRO_FROM  = 1057 (card fades exactly as footage ends)
Outro tail  = 120 frames (4.0s)
TOTAL_FRAMES = 1177
INTRO_OUT = 90 (3.0s title band, matches "first 3s" rule)
```

## Chapters (max 4 — exactly matches production-brief content map)

```
frame 0    INTRO       Dominant  — hook line + credit
frame 202  ORIGIN      Dominant  — first watch story (InfoCard cluster over video)
frame 548  COLLECTION  Workflow  — growth timeline (needs full-canvas graphic space)
frame 800  THE GRAIL   Dominant  — product reveal + CTA
```

## SpeakerCard mode schedule

```
frame 0    dominant   (default)
frame 518  workflow   (20f before COLLECTION cluster content starts at 538 — shrink completes on cue)
frame 780  dominant   (20f before THE GRAIL chapter at 800 — card is grown back for the reveal)
```

No dead content-zone gap: workflow window (538–780, 242 frames = 8.1s) is fully covered by the
COLLECTION cluster's own content (see below) — satisfies the "≤60 frame gap" rule.

## Beat schedule (overlay starts pulled 50 frames before the spoken keyword)

```
"Watches" (ch. marker)        spoken f202   —
"eight" → AGE 8                spoken f304   overlay f254
"Timex" → BRAND                spoken f356   overlay f306
"15"/"pounds" → PRICE £15      spoken f388   overlay f338
"Argos"/"London" → LOCATION    spoken f439   overlay f389
"And" (ch. marker)             spoken f548   —
"18" → AGE 18                  spoken f607   overlay f557
"Rolex," → BRAND                spoken f640   overlay f590
"50"/"plus" → COUNT 50+         spoken f752   overlay f702
"On" (ch. marker)              spoken f800   —
"Patek Philippe Nautilus 5711R" spoken f884   overlay f834
"If I had to have..." (CTA line, caption only, no separate card) spoken f986
```

## Pacing check

```
INTRO      (0–202,   202f/6.7s):  1 event (credit fade in/out)                    max gap ~6.7s (short section, acceptable — hook line only)
ORIGIN     (202–548, 346f/11.5s): 4 row reveals (f254,306,338,389)                max gap 2.6s ✓
COLLECTION (548–800, 252f/8.4s):  mode-shrink + 3 row reveals (f557,590,702)      max gap 3.7s ✓ (mode transition itself counts as a visual event at f538)
THE GRAIL  (800–1057,257f/8.6s):  mode-grow + product card (f834) + CTA caption   max gap 3.4s ✓
```

## Zone allocation

- **INTRO** (Dominant): IntroTitle layer only, first 90 frames — small credit line
  "FOOTAGE: IMAN GADZHI" (explicit override per user decision, not a FACTS.* business identity),
  fades with the rest of IntroTitle. No InfoCard needed — content is establishing, not data-heavy.
- **ORIGIN** (Dominant): InfoCard cluster, positioned in the LOWER band of the canvas
  (y≈960–1750, clear of the face which sits ~y=350–850 per the contain-fit visible-video band —
  see below) so the cluster never covers the subject. 4 rows: AGE (count-up 0→8), BRAND (Timex),
  PRICE (count-up £0→£15), LOCATION (Argos, London). Age + price are numbers → count-up per Data
  Display Analysis; brand + location are proper nouns → plain rows (no natural graphic exists for
  a brand name).
- **COLLECTION** (Workflow): pip at bottom-right (x=740,y=1200,w=300,h=531). Rest of canvas
  (100–1808 minus pip footprint) becomes an **age-milestone timeline** graphic: horizontal line
  with tick marks at 8 (already placed, carried over from ORIGIN for continuity) and 18 (reveals
  here), plus a count-up "50+" watches figure appearing after the 18 mark — the single richest
  graphic in the video, justifying the longer-than-3-6s-target Workflow window (3 beats need
  room, not just 1).
- **THE GRAIL** (Dominant): a single hero product-reveal card (StepCard-style, large type) in the
  lower band: "PATEK PHILIPPE" / "NAUTILUS 5711R" / "THE GRAIL PIECE" label. CTA line delivered
  via caption only (no redundant second card).
- **Outro** (cream, no video): DAJA AI wordmark (small, brand-bar style) + CTA question
  "WHAT'S YOUR DREAM WATCH?" + subtitle + terracotta pill "COMMENT BELOW" — topical CTA per user
  decision, no contact/QR card (not a lead-gen piece).

Content fills ≥80% of the zone at each section's midpoint — verified at QA-stills stage.

## Cluster specs

```
CLUSTER: origin
  start: 190   end: 548
  title: "FIRST WATCH"
  rows:
    - label: "AGE"       value: countUp(0→8)     tone: accent   reveal@local64  (f254)
    - label: "BRAND"     value: "TIMEX"          tone: normal   reveal@local116 (f306)
    - label: "PRICE"     value: countUp(£0→£15)  tone: accent   reveal@local148 (f338)
    - label: "PURCHASED" value: "ARGOS, LONDON"  tone: normal   reveal@local199 (f389)

CLUSTER: collection (Workflow-mode full-canvas timeline)
  start: 538   end: 800
  Timeline ticks: AGE 8 (carried in, already lit) → AGE 18 (reveal f557) → NOW
  rows:
    - "18"  → "FIRST ROLEX"                reveal@local19  (f557)
    - "Rolex" chip                          reveal@local52  (f590)
    - "50+"  → countUp(0→50) "WATCHES OWNED" reveal@local164 (f702)

CLUSTER: reveal
  start: 834   end: 1057
  title: "THE GRAIL PIECE"
  hero: "PATEK PHILIPPE" / "NAUTILUS 5711R"
  reveal@local0 (f834, on the spoken beat)
```

## Outro design

Cream background, no frozen video. DAJA AI small wordmark top, then:
- CTA question: "WHAT'S YOUR DREAM WATCH?" (76px, 2 lines allowed, key word in terracotta)
- Subtitle: "Tell us in the comments" (28px)
- Terracotta pill: "COMMENT BELOW" (mandatory — prevents dead cream space)

No name/role/contact/QR — this is found footage, not a DAJA AI client (per user decision).
