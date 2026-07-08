---
name: compose-director
description: Full xiaojin-editorial style codex for Remotion composition. Read this before writing a single line of TSX. Encodes every design decision confirmed across all production builds.
---

# Compose Director — xiaojin-editorial Style Codex

This is the canonical style reference for all DAJA AI video productions. Every decision here has been confirmed through production runs. Do not deviate without explicit user instruction.

**Keyword: "xhs style" / "post-xhs style" refers to THIS file** — Dominant mode (960×1700 card used for most of the runtime) + Workflow mode as a ratio-matched corner pip (300×531) + 48px captions + ratio/crop policy. For the prior layout (Intro/Workflow as differently-shaped cards, 40px captions), see `compose-director.legacy-split-layout.md`, keyword **"pre-xhs style."**

## Facts — source of truth (MANDATORY, before writing any component)

`production-brief.md` contains a FACTS table (name/title/company/license/contact),
already merged from the user's Fact Sheet and the verbatim transcript by research-director.
Before writing a single component:

1. Write `src/generated/facts.ts` exporting exactly those resolved values:
   ```typescript
   export const FACTS = {
     nameEn: "Dickson", nameZh: "",
     titleEn: "AI Educator", titleZh: "",
     company: "DAJA AI",
     licenseNo: "",
     contact: "",
   } as const;
   ```
2. Every component that renders a name, title, company, or credential imports from it:
   `import { FACTS } from "../generated/facts"`. **Never type a name/title/company/number
   literal directly into JSX** — if `facts.ts` doesn't have the value, it isn't verified,
   and it doesn't go on screen.
3. If a FACTS field is empty, the corresponding UI element either omits that line
   (e.g. no license row if `licenseNo` is empty) or renders nothing — it is never
   filled with an invented value. An empty field is not an invitation to guess.

**This is the fix for a confirmed production bug**: a prior build hardcoded a
speaker's on-screen name as "Dickson Lee" directly in a component when the speaker
only ever said "Dickson" — no surname exists anywhere in that project's transcript.
The name was typed by the agent composing the scene, not sourced from anything
verifiable. `facts.ts` closes that gap by making "not hardcoded, always imported"
mechanically checkable in QA (see qa-director's Factual/textual accuracy criterion).

## Canvas & Theme

```typescript
// theme.ts — always starts with these constants
export const W = 1080;
export const H = 1920;

export const COLOR = {
  cream:      "#F2EBE0",   // background
  creamDeep:  "#E7DCC9",
  card:       "#FFFFFF",
  ink:        "#2A2620",
  inkSoft:    "#7A7060",
  terracotta: "#C4714A",   // primary accent
  orange:     "#E0552F",
  blue:       "#4D9EFF",
  line:       "rgba(42,38,32,0.10)",
  shadow:     "rgba(60,45,30,0.22)",
} as const;

// Pinned chrome zones — content MUST NOT enter these
export const NAV   = { h: 88 };           // ChapterNav top 88px
export const BRAND = { y: 1848, h: 64 };  // BrandBar
export const PROG  = { y: 1912, h: 8  };  // ProgressBar (rainbow)
```

Fonts: `@remotion/google-fonts/NotoSansTC` (Traditional Chinese — HK content is TC, NOT Simplified) + `@remotion/google-fonts/Inter`.
Load with restricted subsets to avoid ~900 network requests:
```typescript
loadFont("normal", { weights: ["500","700","800"], subsets: ["chinese-traditional","latin"] })
```

Background: always `COLOR.cream`. Never black, never white.

## Layer Stack (index.tsx render order)

```
1. SpeakerCard          ← always bottom (video layer)
2. ContentZone          ← section overlays, cards, chips
3. IntroTitle           ← only first 3s
4. Chrome (ChapterNav, BrandBar, ProgressBar)  ← always visible
5. Captions             ← above chrome
6. OutroCTA             ← top layer, only after FOOTAGE_END
```

Never reorder these. Chrome must always be visible (never hidden by section content).

## SpeakerCard

- **Never full-bleed** — always a floating rounded-corner card with shadow and white border. This is the core brand identity; do not remove it in pursuit of a platform-native look (a platform-appropriate face-dominant feel comes from making the card big and using it for most of the runtime, not from removing the card).
- **Dominant mode** (default — use for most of the runtime, not just an opening beat): `x=60, y=100, w=960, h=1700` (near-full portrait, bottom = 1800 ✓, ratio 0.565). This was formerly called "Intro mode" and used only for the first 3s — it's now the default state throughout, which is how the majority of runtime stays face-first without dropping the card treatment.
- **Workflow mode** (shrink state — use only when a section genuinely needs full-canvas graphic space to explain a framework/mechanism): a small corner pip, NOT the old 1000×900 shape. `x=740, y=1200, w=300, h=531` (bottom=1731, clear of BrandBar at 1848; ratio 0.565 — same as Dominant mode). Bottom-right corner placement reuses the existing "B-roll screen-recording" pip pattern already documented in CLAUDE.md's xiaojin-editorial preset. **Caveat confirmed in production (`motion/mrbeast-clip`): bottom=1731 is NOT automatically clear of the caption zone** — a 2-line, fontSize-48 caption's top edge sits at ~1676, overlapping this pip's bottom ~55px. Check the actual captions active during the Workflow window before assuming y=1200 is safe; nudge `y` up (keep w/h, hence ratio, unchanged) if any of them wrap to 2+ lines. See qa-director.md's "Workflow pip clears the caption zone" checklist item for the exact math.
- **Why the ratio changed from the old Workflow mode:** the old 1000×900 shape (ratio 1.11, landscape-ish) was a different shape from Intro mode's 960×1700 (ratio 0.565, portrait), which is exactly why a full `objectFit:"cover"` crop was needed on every transition. Keeping both modes at the same ~0.565 ratio (matching a typical vertical selfie/webcam source) means the transition is a clean scale-down, not a reshape — cropping stays minimal by construction. See the ratio/crop policy below for sources that don't match this ratio at all.
- Transition: APPLE easing `Easing.bezier(0.25, 0.1, 0.25, 1.0)` over 20 frames.
- `objectFit`: see ratio/crop policy below.
- Style: `borderRadius: 24`, `border: "5px solid #FFFFFF"`, drop shadow + inset highlight — same in both modes.
- Grade filter: `contrast(1.05) brightness(1.02) saturate(1.04)` + top scrim `rgba(20,12,6,0.22)→transparent`
- Outro fade: opacity 1.0 → 0.0 over 20 frames from OUTRO_FROM (not 40 — 20 is snappier)

### Ratio / crop policy (extends the calibration discipline below to sources that don't match the card ratio)

Compute `sourceRatio = video width / height` (already probed by edit-director). Compare against 0.565 (both card modes' ratio):
- Within ±12% (typical vertical selfie/webcam footage) → `objectFit: "cover"` + calibrate `objectPosition` per the procedure below — cropping stays minimal.
- Outside that (e.g. landscape source) → `objectFit: "contain"` instead of forcing a crop, with the letterbox bars filled by a second, blurred+darkened copy of the same footage (`filter: blur(40px) brightness(0.5)`) rather than a plain black/empty bar.

### objectPosition Calibration (MANDATORY — do this BEFORE writing section components)

The subject's face position varies per source video. Never hardcode a value without verifying. Calibrate separately for each mode actually used in a build (Dominant mode always; Workflow mode only if the scene plan includes a section that needs it):

1. Set `objPos = 50` as initial guess for the active mode.
2. Render still at the first frame of that mode: `npx remotion still ... --frame=<N> --scale=0.5`
3. In the still: face must be at 20–40% from top of the card, with chest/shoulders visible in lower portion
4. If face too low (>50% from top) → decrease objPos
5. If face too high / body cut off → increase objPos
6. Formula: `objPos ≈ (face_center_y_in_source / source_height) * 100`
7. Re-render still until correct, then document per mode: `// Dominant objPos=61: face center at y≈440/850 of source`

**Why this matters:** matching the card's ratio to the source (see above) means most builds need only a small objPos nudge, not a rescue from a shape mismatch. User has flagged "don't just cut half of my body and only leave my head hanging" — body + face must both be visible in every mode used.

**CONTENT_TOP with the repositioned Workflow pip:** since Workflow mode is now a small bottom-right corner pip rather than a top-anchored card, the content zone opens up dramatically. Set `CONTENT_TOP = 100` (same top as Dominant mode, just below NAV) and lay out InfoCards/StepCards across the full width, avoiding only the pip's footprint (`x=740–1040, y=1200–1731`). Available content zone: roughly 100–1808 minus that corner — well over double the old 768px "Workflow mode" content zone.

## ChapterNav

- Persistent y=0 to y=88, full width
- Background: `rgba(242,235,224,0.96)` (cream translucent)
- Chapter list: centered, horizontal, `gap: 32px`
- Active chapter: `COLOR.terracotta`, underline dot, bold
- Inactive: `COLOR.inkSoft`, normal weight
- Font: Inter 13px, letterSpacing 1.5, uppercase
- Update smoothly — no jump cuts on chapter change

## InfoCards (Data Overlays)

Pill-row clusters that appear over the content zone. The most important overlay component.

```typescript
// Card container
background: "rgba(13,17,23,0.86)"  // dark ink panel
borderRadius: 16
padding: "20px 24px"
boxShadow: "0 8px 32px rgba(0,0,0,0.32)"

// Each pill row
background: "rgba(255,255,255,0.06)"
borderRadius: 10
padding: "12px 16px"
marginBottom: 8
display: "flex", justifyContent: "space-between"

// Tone colors
accent: "#C4714A"  (terracotta)
good:   "#4F9D69"  (green)
bad:    "#CF5448"  (red)
normal: "#FFFFFF"

// Font sizes
title.zh: TC 15px weight 700, letterSpacing 2
title.en: Inter 11px weight 600, letterSpacing 3, opacity 0.55
row.zh:   TC 18px weight 700
row.value: Inter 26px weight 800, color = tone color
row.unit:  Inter 12px weight 600, opacity 0.7
```

Spring entrance: `spring({damping:14, stiffness:220})`, `translateX(-40→0)`, stagger 6 frames between rows.

**Beat anchoring**: overlay `start = keyword_frame - 50`. This was validated across both renewal and dajaai-walking builds — 50 frames early is the correct offset.

## Step Cards (Process/Workflow)

For workflow sections with 3-4 sequential steps.

```typescript
// Card
background: "#FFFFFF"
borderRadius: 18
border: "1.5px solid rgba(42,38,32,0.08)"
boxShadow: "0 8px 32px rgba(60,45,30,0.11)"
height: 165         // not 138 — bigger fills the zone
padding: "0 32px"
gap: 24

// Content
icon:  fontSize 50, lineHeight 1
title: TC fontSize 36, fontWeight 800
sub:   Inter fontSize 22, fontWeight 500, color inkSoft
num:   Inter fontSize 18, fontWeight 700, color step.color, opacity 0.7
```

Spring entrance: slide in from right `translateX(60→0)`, spring `{damping:14, stiffness:220}`, stagger 1 card per beat.

## Pipeline Chips (Concept Preview)

For intro sections showing a workflow overview.

```typescript
// Each chip
background: "#FFFFFF"
borderRadius: 20
padding: "22px 28px"
minWidth: 128
gap: 10

emoji: fontSize 46
label: TC fontSize 22, fontWeight 700

// Arrow between chips
Inter fontSize 30, color terracotta
```

Layout: single row with `→` connectors, centered, stagger 8 frames each.

## Captions — Karaoke Style (ALWAYS REQUIRED)

Every build must include animated captions. This is non-negotiable — the karaoke color-sweep is a signature piece of our style, not something to trade away for platform fit. What DOES adapt for platform convention (XHS creators lean heavily on captions) is size: bumped from 40px to 48px for more prominence, everything else about the treatment (pill, sweep, timing) is unchanged.

```typescript
// Container
position: "absolute"
bottom: 90          // ALWAYS 90 — never change per section
left: 40, right: 40
textAlign: "center"

// Pill
background: "rgba(42,38,32,0.82)"
borderRadius: 12
padding: "10px 28px"

// Text — karaoke char-by-char reveal
fontSize: 48, fontWeight: 700          // bumped from 40 for platform-appropriate prominence
// Spoken chars: COLOR.terracotta
// Upcoming chars: "#FFFFFF"
// progress = interpolate(ms, [phrase.startMs, phrase.endMs], [0, chars.length])
// highlightedCount = Math.floor(progress * chars.length)
```

Suppress captions during: intro title (first ~65 frames) + outro (after FOOTAGE_END).
Short phrases < 200ms: show fully highlighted (skip fade math — interpolate will throw monotonic error).

Direct phrase lookup only — NO createTikTokStyleCaptions (merges all Cantonese tokens into one page):
```typescript
const active = captions.find((c) => ms >= c.startMs && ms < c.endMs);
```

## CTA Section

Position: `top: 880` (leaves 60px gap below speaker card which ends at y=820).

Required elements (in order):
1. Main question: TC 76px weight 800, 3 lines, key phrase in terracotta
2. Divider sweep: gradient line, animates width 0→340px
3. Subtitle: Inter 28px "Leave a comment below!"
4. **Terracotta pill** (mandatory): `padding: "34px 0"`, full width, TC 44px, `留言告訴我！👇`

Without the pill, 400-500px of cream is empty below the subtitle. The pill fills the zone.

## Outro (OutroCTA)

Background: cream (no frozen video, no dark overlay — the base background IS the outro background).
Transition: a 3px terracotta vertical wipe line sweeps left→right in 20 frames, then content springs in.

Layout (top to bottom, all on cream):
```
y=240   "DAJA AI"       Inter 16px weight 700, terracotta, letterSpacing 7, uppercase
y=280   Name            TC 100px weight 800, ink — the hero element — {FACTS.nameZh || FACTS.nameEn}, NEVER a typed literal
y=520   Gradient line   terracotta→orange, h=3, w animates 0→220px
y=550   Role            Inter 20px weight 600, inkSoft, letterSpacing 4, uppercase — {FACTS.titleZh || FACTS.titleEn}
y=680   Separator       h=1, color: line
y=730   CTA question    TC 56px weight 700, 2 lines, second line in terracotta
y=1060  Subtitle        Inter 24px, inkSoft
y=1200  Terracotta pill TC 40px, padding "32px 0", full content width
```

**Name and Role come from `FACTS` only** (see "Facts — source of truth" above) — this is
the exact spot a prior build hallucinated "Dickson Lee" from a speaker who only said
"Dickson." If `FACTS.nameEn`/`FACTS.nameZh` is short (first name only, no surname), render
it exactly that short — a shorter hero name is correct output, not a bug to "fix" by
completing it.

Spring stagger: name at age-14, role at age-24, question at age-36, sub at age-46, pill at age-56.

## ProgressBar

Rainbow gradient, `h=8`, pinned at `y=1912`. Fills left to right with `frame / totalFrames`. Always visible.

## BrandBar

Pinned at `y=1848, h=64`. Shows channel name + tagline. Always visible, every frame.

## ComplianceBar (Insurance/Financial content only)

If the video contains financial advice, coverage amounts, or regulatory content: add a persistent compliance text bar, every frame from f0. Font Inter 11px, muted color, centered. Non-negotiable for regulated content. License numbers and company name come from `FACTS.licenseNo` / `FACTS.company` — never typed directly; if `FACTS.licenseNo` is empty, omit the license clause rather than inventing a placeholder number.

## Animation Vocabulary

| Type | Use for | Pattern |
|---|---|---|
| Typing reveal | Section header Chinese text | char-by-char opacity, 5-10f delay per char, blink cursor |
| Spring scale | Main headline | `spring({damping:14, stiffness:220})`, scale 0.8→1 |
| Sweep line | Divider reveals, underlines | `width: pct * targetW` |
| Count-up number | Stats, amounts, percentages | `interpolate(age,[0,40],[0,target])` + `Math.round` + formatted string |
| Circular gauge / arc | Risk level, time remaining | SVG arc: `strokeDashoffset` animates from full → partial fill |
| Calendar graphic | Date reveals | Mini calendar grid, target cell pulses with terracotta ring |
| Progress ring | Countdown, % complete | SVG circle `strokeDasharray`/`strokeDashoffset` spring |
| Spring slide | Card/cluster entrances | translateX/Y, stagger 6-8f |
| Karaoke sweep | Captions | char-by-char terracotta reveal |
| Fade+slide | Secondary elements only | `interpolate` opacity + translate |

**Rule: every section must use at least 1 non-trivial animation** (anything above "Spring slide" in the table). Slide-in cards alone are NOT sufficient — ask "is there a number to count up? a date to highlight on a calendar? a risk to show on a gauge?" before defaulting to plain cards.

## Data Display Analysis (MANDATORY pre-build step)

Before designing overlays, scan the transcript for every hard data point. For each one, ask: **could this be a graphic rather than a card label?**

| Data type | Default wrong approach | Better approach |
|---|---|---|
| Countdown days | Pill: "30 DAYS" text | Circular countdown ring, arc filling to show urgency |
| Specific date | Text: "July 28" | Mini calendar, target date circled with pulse animation |
| Coverage amount | Label: "HK$1.5M" | Count-up digits: HK$0 → HK$1,500,000 |
| Premium / rate | Label: "$8,400" | Count-up + monthly breakdown bar |
| Risk consequence | Text: "lapses" | Arc gauge: COVERED → RISK zone animating |
| Percentage | Text: "80%" | Animated bar or pie fill |
| Timeline / deadline | Text description | Visual timeline with animated progress marker |

**If a number is spoken, count it up. If a date is mentioned, show a calendar. If a risk is described, show a gauge.** Cards with text labels are the fallback for data that has no natural visual, not the default.

## Pre-Build Checklist

Before writing any component code, confirm:
- [ ] `src/generated/facts.ts` written from production-brief.md's FACTS table — this happens before any other component file
- [ ] `scene-plan.md` exists with all frame numbers
- [ ] `timeline.ts` has FPS, FOOTAGE_END, OUTRO_FROM, TOTAL_FRAMES, all CHAPTERS, all beats
- [ ] `captions.json` is phrase-level (not word-level tokens)
- [ ] Source video is CFR-encoded (`-fps_mode cfr -r [fps]`)
- [ ] `theme.ts` uses TC + Inter with restricted font loading
- [ ] **Data display analysis done** — every hard data point (number, date, %) has been assigned a graphic type (count-up, calendar, gauge, etc.) not just a text label
- [ ] **Speaker card objectPosition calibrated** — QA stills taken at the first frame of each mode used (Dominant always; Workflow only if a section uses it), face at 20–40% from card top with body visible below. objPos value(s) documented in SpeakerCard.tsx comment.
- [ ] **Ratio/fit-mode documented** per the ratio/crop policy — cover+objPos or contain+letterbox, based on source ratio vs. 0.565
- [ ] **QR code PNG exists** in `public/qr.png` and rendered as `<Img src={staticFile("qr.png")} />` in the contact section (not a text placeholder)

## Pre-Render QA Checklist (run BEFORE every render — stills only)

Run stills at: intro beat, first data display frame, section midpoints, contact section, outro fully-loaded frame.

For each still verify:
- [ ] Card bottom ≤ 1800px in every section (Dominant mode = 1800, Workflow pip = 1731; BrandBar at y=1848)
- [ ] Captions at `bottom: 90` throughout — no per-section overrides
- [ ] Content fills ≥ 80% of available zone at section midpoint (now measured against the much larger zone freed up by the corner-pip Workflow mode, not the old 768px strip)
- [ ] No content in ChapterNav zone (y=0–88) or overlapping the Workflow pip's footprint (x=740–1040, y=1200–1731) when that mode is active
- [ ] **Face + upper body visible in speaker card** — face at 20–40% from card top, chest/shoulders in lower portion. If head-only → recalibrate objPos before proceeding.
- [ ] **No plain black/empty letterbox bar** — if a source triggered contain-fit (ratio/crop policy), verify the styled blurred-footage fill actually renders
- [ ] **All data points are graphics** — no number/date/percentage shown as a plain text pill. Count-ups, gauges, calendars required.
- [ ] **Font sizes** — data values ≥ 36px (52px preferred), body text ≥ 20px, pill/CTA text ≥ 26px. Anything visually tiny at 0.5 scale = blocker.
- [ ] **QR code is an actual image**, not a text card
- [ ] **No hardcoded name/title/company/number literals in any .tsx** — grep for the values in `facts.ts` vs. literal strings in components; every on-screen fact traces back to a `FACTS.*` import
