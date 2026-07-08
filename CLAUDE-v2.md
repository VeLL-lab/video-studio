# Video Studio — CLAUDE-v2.md

Updated learnings from real production runs (Hyperframes vs Remotion comparison video).
Original pipeline docs remain in `CLAUDE.md` — this file extends, not replaces, them.

---

## Motion Graphics: Remotion is now primary

After a direct side-by-side production test (same footage, same prompt, both tools):

| | Hyperframes | Remotion |
|---|---|---|
| Token cost (full video) | ~$28 | ~$19 |
| Actual run time | ~62 min | ~43 min |
| Output quality | Acceptable (needs heavy polish) | Usable on first pass |
| LLM training coverage | Low (newer, HTML/web-skewed) | High (years of community content) |
| Complex animation ROI | Poor | Good |

**Conclusion:** Use Remotion as the default for motion graphics. Hyperframes is not banned but its ROI is too low for typical talking-head content — only revisit if there's a specific reason (e.g. a purely web/HTML composition).

The Quick Reference commands for Hyperframes in `CLAUDE.md` remain valid; just deprioritise them.

### Remotion community-first for effects

Remotion has years of open-source community components. Before building a complex animation from scratch, search the Remotion community and official template gallery for an existing implementation. Someone has almost certainly already built it — check if it's free or paid, then reuse it.

---

## Workflow Principles (from production experience)

### 1. Prototype the first 20–30s, then extend

Never build the full video on the first pass. Build and lock the opening 20–30s segment first:
- Iterate freely at low cost (short render, fast feedback)
- All structural decisions (layout, card style, caption style, pacing) get made here
- Once satisfied, instruct the agent to apply the same style to the full video

### 2. 720p placeholder during development, final quality on export

While iterating, use 720p for speed. Only switch to full resolution (1080p / 4K) for the final export run. Put this in the initial prompt:

> "During development use 720p as a placeholder. Once all visual effects are confirmed, render the final export at [target resolution]."

### 3. Preview locally — don't render until visually confirmed

Spin up the local preview server (`npm run dev` for Remotion) and scrub the composition in the browser. Do not do a full render until the layout is confirmed frame-by-frame. Rendering is expensive and slow; the browser preview is free.

### 4. Front-load transcription in the initial prompt

Don't wait for the agent to ask for a transcript — include the transcription request in the very first message. This skips a round-trip and saves tokens:

> "First, transcribe the video and show me the content map with timestamps. Then propose the structure."

### 4b. Visual opportunity analysis — MANDATORY before writing any component code

**This step runs after transcription and before a single component is written.** Skipping it produces builds where spoken moments are represented as plain text chips instead of the richest possible visual.

**The analysis is a table with one row per spoken moment:**

| Timestamp | Spoken content | Trigger type | Richest visual | Fallback |
|---|---|---|---|---|
| 10.8s | "在WhatsApp輸入對白" | UI reference | WhatsApp chat bubble with typing dots → sent ✓✓ | Step chip |
| 16.8s | "個AI Agent" | Process / agent | Circular processing ring 0→100% sweep | Step chip |
| 19s | "製作好你的數字人" | Product output | Avatar silhouette materialisation (outline fills in) | Step chip |
| 27.2s | "上傳到社交媒體平台" | Numbers / list | Progress bar under each platform icon, staggered | Icon row |

**Trigger types that ALWAYS require a graphic treatment (never plain text pills):**
- **Number / statistic** — any spoken figure (100%, 3 steps, 4 platforms, HK$X) → count-up, gauge, ring, or bar
- **UI reference** — any named product/app (WhatsApp, YouTube, Notion) → floating UI mockup card
- **Process step** — an action the AI takes → animated state change (processing ring, progress fill, materialisation)
- **Product output / result** — what the user gets back → before/after split, animated reveal
- **Time / duration** — any implied time saving → countdown, comparison bar

**Trigger types where a chip/card is acceptable:**
- Pure labels, titles, section headers
- Supporting context text
- Anything spoken too fast to anchor a graphic to

**The rule:** every moment where a number, named product/app, AI action, or product result is spoken must use a graphic. Text-only pills for these moments score 0 on the Minor Mistakes rubric criterion.

**Output of this step:** a short list like:
```
Beat X → [graphic type]: [brief description]
Beat Y → [graphic type]: [brief description]
...
(everything else → standard step chip)
```
Present this list and wait for user approval before building any component. This is the last chance to catch "boring card" moments cheaply.

### 5. Templates compound — invest in them early

Every motion project you build is a reusable template for future videos. The more videos you produce, the cheaper each subsequent one gets (agent reuses prior structure, card styles, overlay patterns). Prioritise getting a clean, reusable base template over polishing one-off effects.

### 5b. Captions — always use karaoke color reveal

Every build must include animated captions with a **character-by-character color reveal** (karaoke sweep):
- Spoken characters: `COLOR.terracotta` (sweeps left→right as phrase plays)
- Upcoming characters: `#FFFFFF` (white, full opacity)
- Progress: `interpolate(ms, [phrase.startMs, phrase.endMs], [0, chars.length])`, then `Math.floor()` to get the highlighted character count
- Short phrases < 200ms: set `progress = 1` (fully highlighted, no sweep)
- Reference implementation: `motion/dajaai-walking/src/DaajiWalking/Captions.tsx` (v4)

**Never use `createTikTokStyleCaptions`** for Cantonese/Mandarin — it merges all tokens into one page. Use direct `captions.find((c) => ms >= c.startMs && ms < c.endMs)` lookup only.

### 5a. Animation vocabulary — use the right tool for each moment

**Rule: every section must use at least 1 non-trivial animation.** Fade+slide alone is not acceptable for primary headline entrances.

| Type | Use when | Remotion pattern |
|---|---|---|
| Typing reveal | Section header Chinese text | char-by-char opacity slice, 5-frame delay per char, blink cursor |
| Spring scale | Main headline entrance | `spring({damping:14, stiffness:220})`, scale 0.8→1 |
| Count-up | Numbers / stats | `interpolate(age,[0,20],[0,target])` + `Math.round` |
| Sweep line | Section divider reveals | `width: \`${pct * W}px\`` |
| Fade+slide | Secondary / supporting elements only | `interpolate` opacity + `translateX/Y` |

### 6. When words fail, draw it

If you can't describe a layout in text, sketch it (even a rough diagram), screenshot a reference, or use a vision model to generate a mockup image. Send the image directly — the agent can match a visual reference far more reliably than an ambiguous text description.

### 7. Fix one thing at a time; batch same-layer changes

When you see multiple issues, identify which layer they're on (caption, overlay, video timeline). Fix all issues on the same layer in one message to avoid back-and-forth. Don't mix caption fixes with layout changes in the same prompt turn — it increases the chance of regression.

### 8. Pre-render checklist — catch minor mistakes before any render

Run this before triggering ANY render (draft or final). Failure on any item scores 0 on the "Minor mistakes" rubric criterion.

```
□ Card bottom ≤ 1800px in every scene position (BrandBar sits at y=1848 — 48px clearance required)
□ Captions at bottom=90 throughout — no per-section bottomPos overrides anywhere
□ Every section's content fills ≥ 80% of its available zone at the section midpoint frame
□ No section content at y < 88 (ChapterNav zone is reserved — off-limits)
□ No caption div overlapping section cards or tool items (verify with stills at each section midpoint)
□ Chips/bubbles/icons are large enough to fill their zone — emoji ≥ 44px, label ≥ 20px for pipeline chips; anything smaller creates empty whitespace and reads as "empty section"
□ CTA and outro sections: content must span at least 60% of the available zone vertically — add a terracotta pill or secondary CTA if the question text alone leaves > 400px empty below it
□ Every beat's entrance frame is within ~8 frames of the caption phrase/word it illustrates (check the beat's `start` in timeline.ts against captions.json's `startMs * fps`) — a few frames of lead-in is fine, lagging the words is not
□ A beat never reveals before the PREVIOUS beat's own spoken phrase has ended — the standard "pull 50 frames early" offset must be floored at `previous_beat_phrase_end_frame + ~8-10f`. Assuming a flat -50 works everywhere breaks on rapid back-to-back enumeration (multiple data points spoken almost continuously, no pause between them): confirmed bug (`motion/mrbeast-clip`) where a 5-stage timeline's later stages popped in while the speaker was still mid-sentence on the stage before. Check every beat against both its own keyword AND the prior beat's phrase-end timestamp, not just its own.
□ No two beats occupying the *same screen position* overlap — a new beat's entrance frame is not earlier than the previous occupant's `end` + its exit-fade duration (check consecutive beats sharing a position in timeline.ts). Beats in genuinely different positions (e.g. two intro chips on opposite edges) are exempt. **This rule also governs a content cluster vs. the SpeakerCard's own mode-transition schedule**: if SPEAKER_MODE_SCHEDULE has a transition completing at frame N (running N-20 to N), any cluster occupying that same screen region must have its `end` at or before N-20 — not the chapter boundary the cluster happens to share — so it is fully gone (opacity 0) before the card starts moving through/into that space. General principle: when animation/element B is about to appear (or the card is about to move somewhere), animation/element A occupying that space must have *already* finished disappearing, not be fading out concurrently. Confirmed production bug: an InfoCard's `end` was set to the chapter frame instead of the shrink-start frame, so it was still visible mid-fade while the SpeakerCard was already shrinking into the same position, visibly covering the shrinking face-cam.
□ No content-zone gap while the card is shrunk (Workflow mode) exceeds ~60 frames (2s) with nothing scheduled — either grow the card back to Intro size to fill that stretch (e.g. across a compliance-disclaimer sentence with no dedicated graphic) or restructure the shrink windows so they only span continuous graphic coverage
```

### 9. Score before you ship — the quality rubric (self-refining)

Before calling a composition done (and before triggering the final 4K render), run this rubric. The loop is autonomous — no user input needed between iterations.

**The rubric prompt:**
```
Score the current composition out of 100 on each of these:
1. Transitions — smoothness, timing, variety across cut boundaries
2. Captions — sync accuracy, readability, kinetic feel
3. Cards / overlays — relevance to spoken content, placement, animation quality
4. Reference match — how closely the style matches the provided reference screenshots
5. Overall visual cohesion — does it feel like one polished piece?
6. Beat-to-caption sync — does every graphic's entrance land within ~8 frames of the caption phrase/word it illustrates (cross-check the beat's `start` in timeline.ts against captions.json's `startMs * fps`)? A beat popping in visibly before its words works as a small lead-in; a beat lagging the words it's supposed to illustrate does not. Score 0 if any beat lags its caption by more than ~10 frames, or list the specific beats that are early/late. Also score 0 if any beat reveals before the *previous* beat's own spoken phrase has finished — the "50 frames early" convention must be floored at `previous_beat_phrase_end + ~8-10f`; on rapid back-to-back enumeration this floor often binds and shrinks the lead well below 50f, which is correct (confirmed bug, `motion/mrbeast-clip`: a flat -50 popped a later stage's number in mid-sentence on the stage before it).
7. Beat spacing — three failure modes, all score 0 if found:
   - **Overlapping beats in the same position**: a new beat's card/graphic appears before the previous occupant of that screen position has fully faded out (list the two beats and the overlapping frame range).
   - **Dead content-zone space**: the card is shrunk (Workflow mode) but no beat graphic is active for a stretch of more than ~60 frames — list the gap's frame range. Fix by growing the card back to Intro size for that stretch (see SpeakerCard schedule below) rather than leaving empty cream space.
   - **Cluster vs. card-transition overlap**: a content cluster is still visible (even mid-fade) while the SpeakerCard is moving through/into that same screen region on a Dominant↔Workflow transition. Check every SPEAKER_MODE_SCHEDULE entry: the cluster occupying that space must have `end` ≤ (entry.frame - 20), not the chapter boundary. Take stills just before and just after each transition's start frame — the outgoing cluster must be fully gone in the second, never partially visible in both.
8. Minor mistakes — are any pre-render checklist items violated? Score 0 if any item fails:
   - Card bottom ≤ 1800px in every section (BrandBar at y=1848)
   - Captions at bottom=90 throughout — no per-section overrides
   - Content fills ≥ 80% of available zone at section midpoint
   - No content in ChapterNav zone (y=0–88)
   - **Speaker card shows face + chest/shoulders** — face at 20–40% from top of card, body visible below. Head-only = 0.
   - **All data points are graphics** — count-ups, gauges, calendars. No numeric value as a plain text pill. Any text-only number = 0.
   - **Font sizes pass** — data values ≥ 36px, body text ≥ 20px, pill text ≥ 26px. Any visually tiny text at 0.5 scale = 0.
   - **QR code is an actual `<Img>`**, not a text placeholder

For each score below 70, list the specific frames or moments that dragged it down.
```

**SpeakerCard mode schedule** (generalizes the old single shrink/regrow pair): the card can shrink and grow *more than once* per video if the content calls for it. Define an ordered list `[{frame, mode: "intro"|"workflow"}, ...]` in timeline.ts; the card interpolates between consecutive entries over the usual 20-frame transition. Use this to both keep beats packed tightly against their captions (no need to stretch one beat's hold time to avoid a gap) and to satisfy the dead-space rule above by inserting an `"intro"` entry across any stretch with no content-zone graphic.

**Self-refinement loop (no user prompting required):**
1. Score all eight criteria
2. If any score is below 70 → identify the lowest-scoring criterion → fix *that layer only* (don't touch others) → re-score
3. Repeat until all eight hit 70+ or until three consecutive iterations produce no improvement (then surface the blocker to the user instead of looping endlessly)
4. Only once all eight are 70+ → confirm with the user → trigger final export

Use the per-criterion breakdown (not the overall average) to decide what to fix — a low transitions score means one type of fix, a low reference-match score means a different one. Fix one criterion per iteration to avoid regressions.

### 10. Style reference policy — don't add unrelated references

Do NOT pull in new external reference videos without explicit user request. The established `xiaojin-editorial` style is our channel template — the working reference is `motion/vell-renewal-reminder/`. New unrelated references introduce inconsistency rather than improvement. Style evolution happens through prompting and CLAUDE.md updates — not reference dumps.

### 11. Speed tooling — use these three, benchmarked and verified 2026-07-06

A 60s clip's full pipeline run (edit → research → scene → compose → QA → render) was
timed at ~50 minutes, and the QA/scaffolding overhead — not the actual video encode —
was the dominant cost. Three concrete, verified fixes:

- **QA stills: `tools/batch-stills/batch-stills.mjs`, not individual `npx remotion
  still` calls.** Each CLI invocation re-pays a full Node+webpack+Chrome cold start.
  The batch script bundles once and launches Chrome once for the whole QA pass.
  Benchmarked 80s → 12s on a real 14-frame QA pass (6.7x). Verified pixel-correct
  (SSIM 0.965-0.989 across all 14 frames, diff shows only anti-aliasing edges, zero
  layout/content difference) — see `tools/batch-stills/README.md`.
- **Scaffolding a new project's `node_modules`: use `robocopy /E /MT:32`, not `cp -r`.**
  Benchmarked on a real ~20,400-file `node_modules`: `cp -r` took 545s (9m5s); `robocopy
  /E /MT:32` took 13.5s — a **40x** difference, verified identical file count after
  (20,408 = 20,408). `cp -r` on Windows is single-threaded against tens of thousands of
  small files; robocopy multi-threads the copy. **Always `rm -rf node_modules/.cache`
  immediately after** regardless of copy method — it's a stale webpack bundle cache
  keyed in a way that doesn't invalidate across projects and will silently serve a
  DIFFERENT project's bundled video (confirmed production bug, motion/robert-raw).
  Also check for and remove any accidental `node_modules/node_modules` nesting if a
  copy was interrupted and resumed against an already-partially-populated destination
  (`cp -r`/`robocopy` both nest instead of merge when the destination already exists as
  a directory) — found and cleaned 756MB of exactly this in the same build.
- **Beat-frame / keep-segment arithmetic: `tools/transcript-tools/transcript_helper.py`,
  not by-hand.** `gaps` derives `KEEP_SEGMENTS` from word-level gap analysis (still needs
  a human/agent read for genuine filler-word spans, which are a semantic judgment, not a
  gap-timing one). `beats` computes `keyword_frame - 50` floored by the previous beat's
  own clause-end + 10 automatically. Both validated against a real shipped build
  (motion/robert-raw) — reproduced every hand-computed value exactly (`beats`: 8/8 once
  the one cluster-boundary case got its `min_frame` override — see the tool's README for
  why that one case needs an explicit input and the rest don't).

---

## Opus 4.8 — Dynamic Workflows

For large video tasks (e.g. transcribe + motion planning + clip selection + render in one session), Claude Code's **Dynamic Workflows** mode parallelises work across sub-agents and keeps the main context thread lean.

**Activate:** `/fast` → select max thinking level → the coloured UI confirms Dynamic Workflows is on.

**Use when:** A task has clearly independent modules that don't need to wait on each other — parallel is faster and cheaper than sequential because sub-agents read heavily from cache.

**Don't use when:** The task is simple and one-shot — spawning workflows has a fixed startup cost (each sub-agent reads your full initial context on launch).

**Critical: keep CLAUDE.md files lean.** Every spawned workflow reads your entire initial context (CLAUDE.md + memory + skills + MCP tools) before doing any work. With 7 workflows at 28K context each, that's ~196K tokens in startup reads alone — before a single line of code is written. Bloated instruction files multiply that cost across every agent.

---

## VeLL production pipeline — `xiaojin-editorial` in practice

First working implementation: **`motion/vell-renewal-reminder/`** (David / Pacific Life
renewal reminder, 9:16, 45s, 12.4 MB). This is the reusable base template (principle #5)
for any talking-head reminder/explainer in `xiaojin-editorial` style — clone it, swap the
footage, edit the keep-ranges and `timeline.ts`, re-run the scripts.

The early WhatsApp-video edit failed because it was **under-edited** — sparse overlays, no
clean-up of the raw take. The fix is a real pipeline with a clean-cut step up front and
beat-anchored overlays throughout. Steps, all scripted/reproducible:

1. **Clean-cut FIRST — the step the early edits skipped.** Raw talking-head footage has
   false starts, repeats and trailing takes. Define keep-segments (source seconds) in
   `scripts/cut_source.py`; it concatenates them with 15 ms audio fades into a clean,
   0-based `public/source.mp4`. Target ~60–70 % of raw duration (this run: 64.5s → 44.9s =
   70 %, matching the cut target already in `CLAUDE.md`).
2. **Re-transcribe the CLEAN cut**, not the raw — captions then align to the clean timeline
   with zero remapping. Run the video-use transcribe helper on `public/source.mp4`
   (`--language en`; delete the cached `source.json` first or it won't re-run).
3. **`python build_data.py`** turns the clean transcript into `src/generated/captions.json`
   (word-level), generates `public/qr.png` (WhatsApp deep-link), and writes
   `src/generated/compliance.ts` (mock agent/regulatory data — replace per real agent).
4. **Hand-author `src/generated/timeline.ts`** — the designed overlay beats. Anchor every
   card/cluster to the spoken-word frame (word start × fps). **Pull a cluster's `start`
   ~50 frames BEFORE its keyword** so the figure lands on the beat instead of lagging it
   (caught this in QA: HK$1.5M was appearing 1.7s after he said "one and a half million").
5. **Layer components** (`src/VellRenewal/`): SpeakerCard (floating rounded card, never
   full-bleed, with a `neutral_punch` grade + top scrim to tame bad exposure), ChapterNav
   (current section terracotta), InfoCards (beat-anchored pill clusters, spring stagger,
   remount-on-section-change for a clean rebuild), Captions (kinetic, word-highlighted),
   ComplianceBar (**persistent every frame — regulatory**), ProgressBar (rainbow bottom
   edge), Atmosphere (faint scattered terms), QRCard (WhatsApp CTA end-card).
6. **QA with stills, not full renders.** `npx remotion still <Comp> out/f<N>.png
   --frame=<N> --scale=0.5` at each beat is far cheaper than a video render — confirm
   layout/sync frame-by-frame, then one 0.5-scale draft for motion, then the full export.
   This is the practical form of principles #2/#3 when there's no human watching the browser.

6a. **Speaker card crop QA — take this still BEFORE writing section components.** Render a still
    at the first workflow-mode frame. In the still, the subject's face must sit at 20–40% from
    the top of the card, with chest and shoulders visible below. If face is too low (lots of
    background above) → decrease `WORKFLOW.objPos`. If face is cut off or body not visible →
    increase `WORKFLOW.objPos`. Formula: `objPos ≈ face_center_y_in_source / source_height * 100`.
    **Never assume a fixed objectPosition value works across different source videos.**
    Workflow card height minimum: **900px** (not 720px — 720px at 2.09× scale only reveals 344px
    of original height which crops to head-only). Document calibrated value in SpeakerCard comment.

6b. **QR code = `<Img>` element, not a text placeholder.** Any section that references a QR code
    must render an actual image: `<Img src={staticFile("qr.png")} />`. Copy `qr.png` from
    `motion/vell-renewal-reminder/public/qr.png` or regenerate via `build_data.py`. A card
    with text "scan QR" and no image is an incomplete build the user will flag.

**9:16 layout note:** the reference reels are mostly 16:9 (speaker-left / content-right
split). For a vertical talking head, adapt to stacked zones — nav top → speaker card
centered-upper → info cards lower → captions → compliance + rainbow bar pinned to the
bottom edge. All measurements live in `src/theme.ts`.

### Remotion technical gotchas (hit during this run — check these first)

- **"No frame found at position" on a cut/concatenated source** → the concat produces
  irregular PTS. Re-encode the clean cut with constant frame rate:
  `-fps_mode cfr -r 30 -g 30 -video_track_timescale 30000` (baked into `cut_source.py`).
- **`@remotion/google-fonts/NotoSansTC` fires ~900 network requests** (every weight × every
  subset) → `loadFont("normal", { weights: ["500","700","800"], subsets:
  ["chinese-traditional","latin"] })`. Cuts it to ~300 and speeds every render.
- **Importing `captions.json`** needs `"resolveJsonModule": true` in `tsconfig.json`.
- **WhatsApp sizing:** crf 18 at 1080×1920 / 45s → 12.4 MB, under WhatsApp's ~16 MB inline
  limit. No separate compression pass needed at this length; crf 18 is the delivery master.
- HK content is **Traditional Chinese** (Noto Sans TC), not Simplified.
- **`-ss`/`-to` both placed after `-i`, combined with an `afade=t=out` filter, can silently
  zero out ALL audio past the fade-out point** — video keeps playing fine, only audio dies,
  and it produces no ffmpeg warning/error. Confirmed on a filler-removal cut
  (`motion/mrbeast-clip`) where 3 of 5 concat segments came out completely silent from their
  fade-out point onward; the bug was invisible until the transcription step came back with
  only 6s of a 22s clip transcribed (caught by the "caption completeness vs. video duration"
  QA check — this is exactly the failure mode that check exists for). Root-cause with
  `ffmpeg -i seg.mp4 -af silencedetect=noise=-30dB:d=0.3 -f null -` on each individual
  concat segment before assuming the source or the transcription API is at fault. **Fix:**
  seek with `-ss <start>` *before* `-i`, and use `-t <duration>` instead of `-to <end>` for
  the trim — this form does not reproduce the bug. Update `cut_source.py`'s per-segment
  extraction to this pattern, not the `-i INPUT -ss -to` form shown in earlier examples.

---

## Updated Quick Reference

| Goal | Command / Prompt |
|------|-----------------|
| Start new Remotion project | `npx create-video@latest motion/<name> --blank --yes` |
| Preview in browser | `cd motion/<project> && npm run dev` |
| Draft render | `npx remotion render src/index.ts <CompositionId> out/draft.mp4` |
| Final render | `npx remotion render src/index.ts <CompositionId> out/final.mp4 --crf 18` |
| Reference starter | `tools/remotion-starter/` (Hello World, deps installed, test render verified) |
| Remove filler words | video-use skill — see `CLAUDE.md` |
| AI-powered clipper | `tools/clipper/` — see `tools/clipper/SKILL.md` |
| **VeLL reminder template** | `motion/vell-renewal-reminder/` (xiaojin-editorial, 9:16, working — clone & adapt) |
| Clean-cut raw footage | edit keep-ranges in `scripts/cut_source.py`, then `python scripts/cut_source.py` |
| Build caption/QR/compliance data | `python build_data.py` |
| QA one beat (cheap) | `npx remotion still <Comp> out/f.png --frame=<N> --scale=0.5` |
| **QA a full pass (fast — 6.7x)** | `node scripts/batch-stills.mjs <Comp> out/qa f1,f2,... 0.5` (copy `tools/batch-stills/batch-stills.mjs` into the project first) |
| **Scaffold node_modules (fast — 40x)** | `robocopy <src>/node_modules <dst>/node_modules /E /MT:32` then `rm -rf <dst>/node_modules/.cache` — never `cp -r` |
| **Compute KEEP_SEGMENTS/BEATS (automated)** | `python tools/transcript-tools/transcript_helper.py gaps\|beats ...` — see `tools/transcript-tools/README.md` |
