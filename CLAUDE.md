# Video Studio — CLAUDE.md

A full video production pipeline: raw footage → filler removal → motion graphics → final MP4.

## Pipeline Overview

```
Raw video (manual / HeyGen)
        ↓
  [TRIM]  video-use — AI transcript-driven cut agent
        ↓  removes umm/uh/gaps, outputs edit/final.mp4
  [MOTION]  Hyperframes — HTML+GSAP → MP4 renderer
        ↓  adds title cards, lower-thirds, overlays
  Final MP4
```

## Directory Layout

```
video-studio/
├── raw/                    ← drop source footage here
├── edit/                   ← video-use outputs land here (auto-created per project)
├── motion/                 ← hyperframes projects (one folder each)
│   └── <project-name>/
│       ├── index.html
│       ├── compositions/
│       ├── assets/
│       ├── meta.json
│       └── hyperframes.json
├── tools/
│   ├── video-use/          ← browser-use/video-use (cloned)
│   └── hyperframes-student-kit/  ← nateherkai/hyperframes-student-kit (cloned)
├── .env                    ← API keys (git-ignored)
└── CLAUDE.md               ← this file
```

## Step 1 — Raw Video

**Option A: Record manually**, drop the file into `raw/`.

**Option B: HeyGen avatar video** — generate at app.heygen.com, export, drop into `raw/`.

Supported formats: `.mp4`, `.mov`, `.mkv`, `.webm`. For online URLs, yt-dlp is supported.

## Step 2 — Trim with video-use

video-use is a Claude skill at `~/.claude/skills/video-use` (linked from `tools/video-use`).

**Activate the skill first:** navigate to the `raw/` folder (or video-studio root), then invoke it.

**Example prompts:**

```
Edit raw/interview.mp4. Remove all filler words (umm, uh, like). 
Target: 3 minutes. Keep all key points. No animations yet. No subtitles.
```

```
Edit raw/tutorial.mp4 into a launch video. 
Remove gaps and filler. Add 2-word UPPERCASE subtitles. 
Target: 90 seconds. Animations: yes (title card + lower-thirds via HyperFrames).
```

**What it does:**
1. Transcribes via ElevenLabs Scribe (word-level timestamps)
2. Proposes a cut strategy — waits for your approval
3. Cuts at word boundaries, adds 30ms audio fades
4. Outputs `edit/preview.mp4` (720p fast) + `edit/final.mp4` (production)

**Output files:**
- `raw/<source>/edit/final.mp4` — clean trimmed video
- `raw/<source>/edit/edl.json` — full cut/grade/overlay spec
- `raw/<source>/edit/project.md` — session log

**Requires:** `ELEVENLABS_API_KEY` in `.env` (see Setup).

## Step 3 — Motion Graphics with Hyperframes

Hyperframes renders HTML+GSAP compositions to MP4.

**Working directory:** `motion/<project-name>/`

**Commands:**

```bash
# From motion/<project-name>/
npx hyperframes preview          # live studio at localhost:3002
npx hyperframes lint             # validate before rendering
npx hyperframes render --quality draft --output renders/draft.mp4
npx hyperframes render --quality standard --output renders/final.mp4

# Browse and install components
npx hyperframes catalog --type block
npx hyperframes add <block-name>

# Transcribe source video for caption sync
npx hyperframes transcribe ../../raw/my-video.mp4 --model small.en --json

# Text-to-speech narration (on-device)
npx hyperframes tts "Your text here" --voice am_adam --output assets/narration.wav
```

**Create a new motion project from student kit template:**

```bash
# Copy a starter template
cp -r tools/hyperframes-student-kit/video-projects/may-shorts-19 motion/my-project
cd motion/my-project
# edit index.html and compositions/ to customize
npx hyperframes preview
```

**Best starter templates (minimal AIS branding):**
- `may-shorts-19` — polished 9:16 talking head with motion graphics
- `clickup-demo` — clean 16:9 SaaS walkthrough
- `claude-edit-intro` — lightweight editing intro

**Render flags:**
- `--quality draft|standard|high` (CRF 28/18/15)
- `--fps 24|30|60`
- `--format mp4|mov|webm`

## Alternative: Motion Graphics with Remotion

Remotion (React-based video renderer) is available as an alternative to Hyperframes when a project calls for code-driven/React compositions instead of HTML+GSAP.

- `tools/remotion/` — full upstream monorepo source, cloned for reference/docs only (builds require `bun`, not installed — don't try to build this from source)
- `tools/remotion-starter/` — working scaffolded project (Hello World template), deps installed, verified with a test render

```bash
cd tools/remotion-starter
npm run dev              # opens Remotion Studio preview
npx remotion render src/index.ts <CompositionId> out/video.mp4
```

To start a new Remotion-based project from scratch: `npx create-video@latest <name> --hello-world --yes` (or `--blank`, `--audiogram`, etc. — see `tools/remotion/packages/create-video/src/templates.ts` for all template IDs).

## Setup

### Environment check

```bash
# New terminal (after install)
ffmpeg -version        # must show 8.1.1
node --version         # must be 20+
npx hyperframes doctor # run from motion/ project folder
```

### API keys

Copy `.env.example` to `.env` and fill in:

```
ELEVENLABS_API_KEY=your_key_here
```

Get your key at elevenlabs.io → Profile → API Keys.

### Python deps (video-use)

```bash
cd tools/video-use
uv sync
```

## Tools Installed

| Tool | Location | Status |
|------|----------|--------|
| video-use | `tools/video-use/` + `~/.claude/skills/video-use` | ✓ Cloned & linked |
| hyperframes (official SDK) | `tools/hyperframes/` | ✓ Cloned |
| hyperframes-student-kit | `tools/hyperframes-student-kit/` | ✓ Cloned + npm installed |
| Remotion (monorepo source) | `tools/remotion/` | ✓ Cloned (reference only — needs `bun` to build from source, not installed) |
| Remotion starter project | `tools/remotion-starter/` | ✓ Scaffolded (`create-video` Hello World template) + npm installed + test render verified |
| FFmpeg 8.1.1 | winget (restart shell to activate PATH) | ✓ Installed |
| Chrome headless | `~/.cache/hyperframes/chrome/` | ✓ Downloaded |
| uv | pip global | ✓ Installed |
| Node.js | v24.15.0 | ✓ Pre-existing |

## Style Presets

Style presets are **opt-in** — they are NOT the default. Only apply a preset when the user explicitly names it (e.g., "edit this in `lifestyle-float` style" or "use the `daja-default` preset"). Without a preset name, use the default DAJA style described under Default Style below.

To invoke: mention the preset name in your prompt, e.g.:
> "Edit raw/myvideo.mp4 — use `lifestyle-float` style."

---

### Preset: `lifestyle-float`

**Reference reels:** ⚠️ `ref1.mp4`, `ref2.mp4`, `ref3.mp4` were removed — replace with new lifestyle-float references when available.

**Vibe:** Personal storytelling, aspirational lifestyle, natural and warm. Like a high-end Instagram creator. NOT techy, NOT corporate.

**The signature move — everything floats naked on video:**
- Text sits directly on footage with no dark panel, card, chip, or badge behind it
- Photos, app screenshots, UI widgets appear as floating "real objects" in the scene — Polaroid-style slightly rotated, or phone/app mock-ups tilted in 3D space
- Elements fly in from off-screen (sides or above), land, hold, drift slightly, exit

**Typography rules:**
- Mixed weight within one line: small thin connective word ("in", "the", "with") + huge bold impact word ("SPORTS", "LAST YEAR", "OPTIONS")
- All-caps for big statements, lowercase for single-word subtitle moments
- Font: clean geometric sans-serif (Helvetica/Inter/Futura-like), no serifs
- Color: white or light lavender/purple for mood words; no cyan/lime
- No outline — ghost/semi-transparent on bright backgrounds, solid white on dark footage
- Size: impact word fills ~40% of frame width

**Overlay types (in priority order):**
1. **Giant keyword text** — 1–3 words, placed upper-third or center, appears on the spoken keyword beat
2. **Floating photo asset** — Polaroid or screenshot, rotated ±10°, springs in from a side, sits beside the speaker (never covering face)
3. **App/UI mock-up** — phone screen, map widget, or app card floating in upper area, slight 3D tilt
4. **No icon chips, no glow effects, no sparkles** — this style is clean, not playful-techy

**Subtitles:**
- Single word or 2–3 word phrase per cue (kinetic, not sentence subtitles)
- White, bold, centered horizontally, chest-height (MarginV ~580 in 1920px canvas)
- No color-pops on keywords — subtitle is uniform white
- `fad(80,50)` — snappier fade than default

**Pacing:**
- Cut on every new idea, not just fillers — target 1 cut per 2–4s
- Background/B-roll cuts welcome (intercut talking head with environment shots or detail shots)
- Total: aim for 60–70% of raw duration

**Grade:** `clean_lift` — slight highlight pull-down, natural skin tones, no saturation push. If footage is already well-exposed, `neutral_punch` at contrast=1.02 only.

---

### Preset: `xiaojin-editorial`

**Reference reels:** `style_refs/Codex 做Vibe motion 视频 [6a2e0ed40000000035021e54].mp4`, `style_refs/Claude Code 新功能 动态工作流实测 [6a1afe72000000000803f3ff].mp4`, `style_refs/地表最强、人人可用的 AI 模型，只活了三天 [6a31458b0000000011010bec].mp4`, `style_refs/分享19个我自己使用 Claude 的技巧 [69fabd34000000003502a73f].mp4`

**Creator:** 陈与小金 (XiaoHongShu). All 4 reference videos are his work.

**Vibe:** Clean, editorial, product-UI aesthetic. Quiet and premium — like a Notion/Linear product page come to life. NOT bold, NOT neon, NOT techy-flashy. The visual language says "I know what I'm talking about" without shouting.

**Two color modes — pick based on topic tone:**
- **Warm mode** (tutorials, how-tos): parchment/cream background `~#F2EBE0`, terracotta/muted-orange accents, warm neutrals throughout
- **Dark mode** (news, dramatic reveals, comparisons): near-black `~#0D1117`, electric blue `~#4D9EFF` accent highlights, white text

**The signature move — floating card speaker:**
The camera feed is NEVER full-bleed. It lives inside a **rounded-corner rectangle** (~12px radius) that floats on the background like a physical card, with a soft drop shadow. The card repositions left/right based on what content is on screen. When a UI recording is the focus, the speaker shrinks to a small rounded pip in a corner. This framing is non-negotiable — it's the entire personality of the style.

**Layout system:**
- Split ~50/50: speaker card on one side, graphic content on the other
- Speaker card floats with breathing room from all edges (not edge-to-edge)
- Content side builds progressively — don't dump all elements at once
- Atmosphere layer: small scattered code snippets, filenames, function calls float faintly in the background — very small, muted opacity (~15–20%), act as texture not information

**Chapter navigation bar:**
Persistent top bar listing all chapter/section names, with the current section highlighted or underlined. Updates as the video progresses. Think of it as a progress indicator built into the layout itself.

**Graphics / card system:**
- Cards: light background (`~#FFFFFF` or `~#F8F5F0`), rounded corners, very subtle border or none — paper aesthetic, not panel aesthetic
- List items appear as sequential **pill rows**, building one at a time on beats
- Labels are **bilingual** — Chinese primary text, small English subtitle underneath (e.g. "漏洞 / GAPS", "过度设计 / OVERENGINEERING")
- Status indicators: `✗ BAD` red circle prefix, `✓ GOOD` green circle prefix — clean, no glow
- Data/comparison cards (benchmarks, scores): dark background card with colored progress bars (blue fill, green/red highlight for winners/losers)
- Progress bars animate from 0 → value on entry, smooth ease

**UI / screen recording treatment:**
- Show as a floating macOS-style window (traffic light dots: red, yellow, green)
- Center stage when it's the main content, speaker moves to corner pip
- Subtle rounded corner crop on the window itself

**Intro sequence — 4 confirmed patterns, pick by topic tone:**
1. **Stats hook** (high-energy tutorial): Dark full-bleed opener, giant impact number (e.g. "100,000+ 观看"), progress bar below it, 2 pill rows building — then cuts to warm cream layout for the body
2. **Pure title card** (news/drama): Completely speakerless, dark cinematic bg, centered title with ONE key phrase highlighted in a red/orange box, timeline scrubber already showing at top — then cuts to full-bleed speaker
3. **Title + atmosphere** (tips/list format): Cream bg, massive impact title text (largest type in the whole video), floating keyword constellation very prominent, speaker as a tiny corner pip, brand badge top-right — then transitions to split layout
4. **Straight in with chips** (quick take): No title card at all — opens immediately on dark full-bleed speaker, left-side label chips build one at a time over him (icon prefix + text, rounded dark pill)

**Section transitions — confirmed:**
Clean cut between sections — no wipe, no flash, no zoom. The chapter nav bar at the top updates (current section highlighted), and the small "• Section Name" label in the top-left corner swaps. Content side clears and rebuilds fresh. The transition IS the nav bar update, not a visual effect.

**Animations (Remotion implementation):**
- Card entrances: `spring({ damping: 18, stiffness: 120 })` translate Y + fade — clean arrival, no overshoot
- List pill rows stagger: 4–6 frame delay between each item
- Speaker card repositioning between sections: `spring` translate X, not a cut
- Atmosphere elements: very slow sine drift (~0.08px/frame), no spring
- Label chips on dark footage: slide in from left, stagger 6 frames apart
- Between sections: hard cut — do NOT add a transition effect

**B-roll / screen recording — confirmed:**
When a UI recording is the main focus, speaker shrinks to a small rounded-corner pip in the bottom-right corner. The recording takes the full remaining canvas. Bottom rainbow progress bar remains visible. Speaker pip fades in/out with a short opacity spring — no dramatic entrance.

**Typography:**
- Font: Inter or PingFang SC — geometric, clean, no serifs
- Intro impact text (Pattern 3): very large, ~80–100px, bold, mixed weight — the ONE moment he goes big
- Body headers: medium weight, ~24–30px, restrained
- English sublabels on bilingual cards: light weight, ~13px, letter-spaced, ALL CAPS
- Accent: terracotta `~#C4714A` / orange-red `~#E05A3A` (warm mode) or blue `~#4D9EFF` (dark mode)
- Highlight box (Pattern 2 intros only): key phrase wrapped in a solid orange/red rounded rect, white text inside

**Subtitles — two modes:**
- Warm mode: dark semi-transparent pill `rgba(0,0,0,0.55)`, 8px radius, white text, centered, bottom third
- Dark mode: plain blue text `~#4D9EFF`, no background pill, centered — reads as part of the dark aesthetic
- Both modes: sentence case, standard fade, NOT kinetic word-by-word

**Bottom progress bar:**
Thin rainbow/multicolor bar at the very bottom edge of the frame, fills left-to-right as video plays. Always present. Subtle but consistent brand detail.

**Brand badge (tips/list format only):**
Small rounded chip top-right: channel icon + "CHANNEL NAME TIPS" in small caps. Only appears in the tips/list video format, not in news or tutorials.

**Grade:** `neutral_punch` low — contrast=1.03, gentle S-curve. Warm mode: +5 warmth. Dark mode: slight desaturate + cool cast.

**Reference implementation:** `motion/vell-renewal-reminder/` — working 9:16 build (warm mode) with the full layer stack. See CLAUDE-v2.md → "VeLL production pipeline" for the step-by-step.

---

### Default Style: `daja-default`

The existing DAJA AI style built in this project. Use this when no preset is named.

**Vibe:** Bold, playful, techy — AI educator persona. Keyword-synced pops, spring entrances, icon clusters, glow chips.

**Palette:**
- English video: warm amber (`#FFAA33`, `#FFF3DC`) on dark ink panels `rgba(13,17,23,0.86)`
- Cantonese video: electric cyan `#3DE0FF` + lime `#E4FF7E` on dark ink panels

**Overlays:** Dark semi-transparent cards/chips with colored labels, spring back.out entrances (scale 0.6→1.08→1.0), sparkle burst particles, animated processing dots, icon clusters.

**Subtitles:** Sentence-case, JhengHei Bold (Cantonese) or Arial Bold (English), keyword color-pops, `fad(140,90)`.

**Grade:** `neutral_punch` — contrast=1.06, S-curve.

**Reference edits:** `raw_demo1/edit/preview.mp4` (English warm), `raw_demo1/edit2/preview.mp4` (Cantonese cool).

---

## Quick Reference

| Goal | Command / Prompt |
|------|-----------------|
| Remove filler words | Invoke video-use skill, prompt: "Edit raw/X.mp4. Remove filler. Target: Ns." |
| Preview motion project | `cd motion/<project> && npx hyperframes preview` |
| Draft render | `npx hyperframes render --quality draft` |
| Final render | `npx hyperframes render --quality standard` |
| Check env | `npx hyperframes doctor` |
| Add motion block | `npx hyperframes add <name>` |
| Browse blocks | `npx hyperframes catalog --type block` |

@CLAUDE-v2.md
