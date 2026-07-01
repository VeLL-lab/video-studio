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
6. Minor mistakes — are any pre-render checklist items violated? (card below dashboard, caption collision, empty zones > 400px, nav obscured) Score 0 if any item fails.

For each score below 70, list the specific frames or moments that dragged it down.
```

**Self-refinement loop (no user prompting required):**
1. Score all six criteria
2. If any score is below 70 → identify the lowest-scoring criterion → fix *that layer only* (don't touch others) → re-score
3. Repeat until all six hit 70+ or until three consecutive iterations produce no improvement (then surface the blocker to the user instead of looping endlessly)
4. Only once all six are 70+ → confirm with the user → trigger final export

Use the per-criterion breakdown (not the overall average) to decide what to fix — a low transitions score means one type of fix, a low reference-match score means a different one. Fix one criterion per iteration to avoid regressions.

### 10. Style reference policy — don't add unrelated references

Do NOT pull in new external reference videos without explicit user request. The established `xiaojin-editorial` style is our channel template — the working reference is `motion/vell-renewal-reminder/`. New unrelated references introduce inconsistency rather than improvement. Style evolution happens through prompting and CLAUDE.md updates — not reference dumps.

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
