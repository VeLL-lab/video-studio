# Scene Plan — Chris Quote Clip

## Video spec

```
Source: public/source.mp4 (clean cut)
Duration: 13.423s (401 frames)
FPS: 30
Canvas: 1080×1920 (9:16 portrait)
Source dims: 1440×2560 → sourceRatio = 0.5625
Card ratio (both modes): 0.565 → 0.5625 is within ±12% (0.497–0.633)
Fit mode: COVER + objectPosition calibration (near-perfect native match, unlike
  iman-watches' landscape source — no letterbox/blur treatment needed)
FOOTAGE_END = 401
OUTRO_FROM  = 401
Outro tail  = 90 frames (3.0s) — proportionally similar to iman-watches' ~11% tail
TOTAL_FRAMES = 491
INTRO_OUT = 90 (3.0s, matches chapter 1's own quote-card timing)
```

## No Workflow mode in this build

Nothing here is a framework/mechanism needing full-canvas graphic space (confirmed in
production-brief's Visual Opportunity Analysis — no numbers, no UI references, no process
steps). SpeakerCard stays in **Dominant mode for the entire runtime** — no
SPEAKER_MODE_SCHEDULE, no shrink/grow transitions, and therefore none of the
sequential-handoff risk that `iman-watches` had to fix (see that project's qa-director.md
checklist item). Documented here specifically because the *absence* of that risk is a
deliberate scene decision, not an oversight.

## Chapters (3 — well under the 4-chapter cap; short-form quote piece, not data-heavy)

```
frame 0    HOOK      Dominant — quote card (Jason Pargin pull-quote)
frame 120  MESSAGE   Dominant — caption only (no natural graphic — confirmed in brief)
frame 301  PAYOFF    Dominant — caption only, leads to outro CTA
```

## Beat schedule

```
"Jason Pargin says" (spoken f2-f33)        quote card reveal starts f8 (near-immediate —
                                             can't pull 50f early from the very start of
                                             the video)
"...full of s**t." (spoken through f106)   quote card fully visible, holds
quote card exit                            f96-f120 (fades out, completing exactly at the
                                             MESSAGE chapter boundary — clean handoff, no
                                             SpeakerCard transition to worry about here)
```

## Pacing check

```
HOOK    (0-120,   120f/4.0s): quote card in+hold+out = continuous visual event    ✓
MESSAGE (120-301, 181f/6.0s): caption-only, phrases change every ~1-2s (karaoke     ✓
                               sweep itself is the non-trivial animation per section)
PAYOFF  (301-401, 100f/3.3s): caption-only, same reasoning                          ✓
```

No section exceeds a 3s gap with zero visual change — caption phrase changes count as
pulse events per CLAUDE-v2.md §3b, and this is explicitly the correct choice (not a
shortcut) per the Visual Opportunity Analysis: there is no number/UI/process to anchor a
richer graphic to in MESSAGE or PAYOFF.

## Zone allocation

- **HOOK** (Dominant): quote card in the lower band (same safe zone as iman-watches —
  y≈1250-1750, clear of the face). Large pull-quote text: "Accept that all of your heroes
  are full of s**t." + attribution line "— JASON PARGIN". Small "CHRIS" credit line
  (bottom-left lower-third, same convention as iman-watches' IntroTitle) fades with the
  rest of the intro band.
- **MESSAGE** (Dominant): no card — full-bleed video + karaoke caption only, per Visual
  Opportunity Analysis.
- **PAYOFF** (Dominant): no card — same as MESSAGE, leads into outro CTA.
- **Outro** (cream, no video): DAJA AI brand bar persists (chrome), CTA question tied to
  the quote's theme (e.g. "WHAT WOULD YOU SACRIFICE?") + subtitle + terracotta pill
  "COMMENT BELOW" — same topical-CTA pattern as iman-watches (found footage, not a client
  piece, no contact/QR card).

## Cluster spec

```
CLUSTER: quote
  start: 8   end: 120
  title: "" (no kicker needed — the pull-quote text IS the content)
  quote: "Accept that all of your heroes are full of s**t."
  attribution: "JASON PARGIN"
```

## Outro design

Cream background, no frozen video. CTA question tied to the sacrifice/success theme,
subtitle, terracotta pill. No name/role/contact/QR (found footage, per established
convention).
