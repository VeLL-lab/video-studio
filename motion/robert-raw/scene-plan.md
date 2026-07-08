# Scene Plan — Robert Kiyosaki "Fake Money vs Real Money" Clip

## Video spec

```
Source: public/source.mp4 (clean cut)
Duration: 51.9s (1557 frames)
FPS: 30
Canvas: 1080×1920 (9:16 portrait)
Source dims: 1920×1072 → sourceRatio = 1.791
Card ratio (both modes): 0.565 → 1.791 is FAR outside ±12% → CONTAIN-fit + blurred/
  darkened letterbox fill (first build this session with a genuinely landscape source —
  chris-quote/iman-watches/mrbeast-clip were all near-native portrait, cover-fit).
  Single locked-off camera the whole clip (verified via stills at f2/20/35/48s — no
  angle changes), so one static fit calibration works for the whole runtime.
FOOTAGE_END = 1557
OUTRO_FROM  = 1557
Outro tail  = 120 frames (4.0s)
TOTAL_FRAMES = 1677
INTRO_OUT = 90 (3.0s)
```

## Fit-mode calibration (both modes need separate treatment because contain vs cover
## behave completely differently — documented here per the ratio/crop policy)

- **Dominant mode (contain-fit)**: full source frame shown, nothing cropped. Scaled to
  card width (960px) → visible video height = 960/1.791 = 536px, vertically centered in
  the 1700px-tall card → letterbox bands of 582px top and 582px bottom, each filled with
  a blurred(40px)+darkened(0.5) copy of the same frame per compose-director.md. This
  actually works in our favor: the bottom letterbox band (y≈1218–1800 in canvas coords)
  is free real estate for InfoCards without ever occluding his face, and the full frame
  being visible (not cropped) preserves the coin/cash-in-hand gesture that's central to
  this clip's whole demonstration — cropping any of that away would hurt, not help.
- **Workflow mode (cover-fit, NOT contain)** — deliberate deviation from the default
  policy, justified: at pip scale (300×531), contain-fit's letterboxing would leave only
  a ~167px-tall sliver of actual face in the middle of the pip (531×(300/1920)/1.791 ≈
  167px) — that fails the "face+shoulders visible, not tiny" requirement worse than a
  crop would. Cover-fit at pip scale is height-constrained (scale = 531/1072 = 0.4953,
  since that's larger than the width-constrained 300/1920 = 0.1563), so there is ZERO
  vertical cropping — the full frame height is shown, only ~68.5% of the width is cut
  off (visible window = 300/0.4953 = 605.7px of the 1920px source width, i.e. 31.5%).
  Calibrated via 4 stills (f2/20/35/48s, same locked camera throughout): his face sits
  at roughly x 25–45% of frame width, primary (coin/cash) hand gesture at x 30–55%.
  objectPosition-X ≈ 35% keeps both in view (formula: window_start = (p/100) × 68.5,
  target window_start ≈ 24% → p ≈ 35). objectPosition-Y is irrelevant here (no vertical
  crop occurs) — left at center/50%. **To be confirmed/adjusted with an actual Remotion
  still once the Workflow section is built** — this is a calculation from a static frame
  export, not yet verified in-engine.

## SpeakerCard modes — Dominant/Workflow needed this time

Same justification pattern as mrbeast-clip/iman-watches: the fake-vs-real comparison +
currency sweep is a genuine multi-element reveal that benefits from full-canvas space,
everything else is a straightforward talking-head Dominant section.

```
frame 0     dominant
frame 870   workflow   (transition window 850-870, completes right as the "No, I'll
                         save this" rejection line resolves into the real/fake reveal)
frame 1300  dominant   (transition window 1280-1300, completes exactly as the ORIGIN
                         chapter's personal-story beat begins)
```

## Chapters (3 — under the 4-chapter cap)

```
frame 0     INTRO     Dominant  — hook, silver intro, $35 price, "you should buy this"
frame 870   COMPARE   Workflow  — real vs fake money reveal + currency sweep
frame 1300  ORIGIN    Dominant  — personal origin story + closing line + CTA
```

## Beat schedule (all frames = round(startMs/1000 × 30); overlay start = keyword frame
## − 50, floored by [previous same-zone beat's phrase-end + 10] and by any relevant
## SpeakerCard transition-window end — never both a lead violation AND a handoff overlap)

```
INTRO (Dominant, f0–850)
  "ROBERT KIYOSAKI" credit (small lower-third, persistent)   reveal f8    end f830
  "SILVER" concept badge (coin icon + label)   keyword "silver." f172   reveal f110   end f240
  "HISTORY" concept chip   keyword "history" f307   reveal f247   end f353
  "FAKE MONEY?" foreshadow chip (typing reveal)   keyword "fake" (1st mention) f363
    reveal f353 (floored by previous chip's end, not by −50 which would be f313)   end f440
  "toilet paper" gag chip   keyword "toilet" f465   reveal f440 (floored)   end f512
  $35 InfoCard (count-up $0→$35, "1 OZ SILVER" label)   keyword "35" f572
    reveal f522   end f830 (holds through "afford this / you should buy this" captions;
    ≤ 850−20=830 sequential-handoff margin before the Workflow shrink)
  $35 card pulse (subtle glow, no new element)   keyword "afford" f705   reveal f655
  $35 card pulse 2   keyword "buy" f805   reveal f755

COMPARE (Workflow, f870–1280)
  CLUSTER: realvsfake (split card, FAKE left / REAL right)
    start f892   end f1128 (fades out exactly as currencies cluster begins)
    - FAKE side reveals   keyword "fake" (in "this is fake money,") f942   reveal f892
        (floored by transition-end 870+10=880, and 892 > 880 so −50 wins here)
    - REAL side reveals   keyword "real" f986   reveal f970
        (−50 would be f936; floored by FAKE's own phrase-end 960+10=970 — this is the
        rapid-enumeration case the "previous beat's phrase end" rule exists for)
    - GOLD icon added to REAL side   keyword "gold" f1040   reveal f1011
        (floored by REAL's phrase-end 1001+10=1011)
  CLUSTER: currencies (YEN/RUPEE/DOLLAR/PESO chip row, sequential reveal → strike-through
    on "all fake")
    start f1128   end f1275 (≤ 1280 transition-start margin before Workflow→Dominant grow)
    - YEN chip      keyword "yen," f1146    reveal f1128 (floored by realvsfake cluster's
                                                            own end — can't start before
                                                            the outgoing cluster is gone)
    - RUPEE chip    keyword "rupee," f1171  reveal f1167 (floored by YEN phrase-end 1157+10)
    - DOLLAR chip   keyword "dollar," f1198 reveal f1196 (floored by RUPEE phrase-end 1186+10)
    - PESO chip     keyword "peso," f1231   reveal f1221 (floored by DOLLAR phrase-end 1211+10)
    - ALL FAKE strike-through (all 4 chips get a red strike + "✗" pulse together)
                    keyword "fake." f1269   reveal f1257 (floored by PESO phrase-end 1247+10)

ORIGIN (Dominant, f1300–1557, outro f1557–1677)
  AGE chip ("9 OR 10 YEARS OLD")   keyword "nine" f1318
    reveal f1300 (floored by transition-end 1300 — chapter/mode just arrived, can't
    reveal before the Dominant card has finished growing back)   end f1480
  CTA pulse ("THINK ABOUT IT" small pill, pre-outro teaser)   keyword "fake." (closing
    word) f1552   reveal f1500   end FOOTAGE_END (1557)
  Outro CTA (cream, f1557–1677): see Outro design below
```

## Pacing check

```
INTRO    (0-870,    870f/29.0s): 8 beats (f8,110,247,353,440,522,655,755)   max gap 3.4s
                                  (credit→silver gap is the widest at 102f/3.4s — a shade
                                  over the ~3s target, accepted: single-shot talking-head
                                  content, not a montage, and every other gap is ≤2.9s)
COMPARE  (870-1280, 410f/13.7s): 8 beats (f892,970,1011,1128,1167,1196,1221,1257)  max gap 1.6s ✓
ORIGIN   (1300-1557,257f/8.6s + outro): 2 beats (f1300, f1500)                     max gap 6.7s
                                  (accepted: this is the reflective/personal-story beat —
                                  a quieter pacing here matches the tone shift from the
                                  fast COMPARE section; the AGE chip holds through both
                                  captions 19-20 rather than manufacturing a beat with
                                  nothing real to anchor to)
```

## Zone allocation

- **INTRO** (Dominant, contain-fit): letterboxed video with free bottom blur-band
  (y≈1218–1800) hosting the credit line + concept chips + $35 InfoCard, stacked so they
  don't collide (chips are small and transient, InfoCard is the persistent element).
- **COMPARE** (Workflow, cover-fit pip at x=740,y=1120,w=300,h=531 (nudged up from the canonical y=1200 per the mrbeast-clip caption-clearance fix — bottom=1651, ratio unchanged) — **must re-check
  against the caption zone**: bottom=1731, same canonical position flagged as unsafe in
  qa-director.md when 2-line captions are active during the window — check every active
  caption's line count in this range before finalizing, nudge y up if any wrap to 2
  lines): full-canvas realvsfake split card (upper-middle), then currency chip row
  (lower-middle), avoiding the pip's footprint at x740-1040,y1200-1731.
- **ORIGIN** (Dominant, contain-fit): AGE chip in the bottom blur-band, then CTA pulse,
  then hard cut to Outro at FOOTAGE_END.

## Cluster specs

```
CLUSTER: silver_intro (concept chips, sequential, INTRO)
  SILVER badge   f110-240   icon: coin, label "SILVER"
  HISTORY chip   f247-353   icon: book, label "HISTORY"
  FAKE MONEY? chip f353-440 typing reveal, label "FAKE MONEY?"
  toilet paper chip f440-512 icon: 🧻→ NO EMOJI per brief constraint, use a plain
                              wordmark chip instead: label "GOOD AS TOILET PAPER?"

CLUSTER: price (INTRO)
  start f522   end f830
  $35 count-up: "$0 → $35" target, label "1 OZ SILVER TODAY"

CLUSTER: realvsfake (COMPARE, Workflow)
  start f892   end f1128
  FAKE side: label "FAKE", icon: bill/note shape, tone bad (red)     reveal f892
  REAL side: label "REAL", icon: coin/bar shape, tone good (terracotta/gold) reveal f970
  GOLD addition: small "+GOLD" tag on REAL side                       reveal f1011

CLUSTER: currencies (COMPARE, Workflow)
  start f1128   end f1275
  rows: YEN (f1128), RUPEE (f1167), DOLLAR (f1196), PESO (f1221) — each a small chip
  building left-to-right; on "all fake" (f1257) all 4 get a red strike-through + shake pulse

CLUSTER: age (ORIGIN, Dominant)
  start f1300   end f1480
  label "9 OR 10 YEARS OLD", sub "WHEN HE STARTED QUESTIONING MONEY"
```

## Outro design

Cream background, no frozen video (found footage — same convention as mrbeast-clip: no
name/role/contact/QR). CTA tied to the clip's core theme:

```
"DAJA AI"          Inter 16px, terracotta, letterSpacing 7, uppercase
Headline           TC/Inter 80px+ weight 800 — "REAL MONEY OR FAKE MONEY?" (2 lines,
                    "FAKE MONEY?" in terracotta)
Gradient line       terracotta→orange sweep
Subtitle            Inter 24px, inkSoft — "Which one are you actually holding?"
Terracotta pill     "COMMENT BELOW" (no emoji — brief constraint) full width
```

No name/title/company/license/contact — found footage, `FACTS` only carries
`nameEn: "Robert Kiyosaki"` for the small in-footage credit lower-third, not the outro
(outro has no name card, matching mrbeast-clip's found-footage precedent).
