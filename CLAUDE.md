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
├── style_refs/             ← full-style reference videos (xiaojin-editorial etc.)
│   └── extended/           ← component-technique reference videos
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

## Style System

Style is controlled by independent, parallel files — one file per style, never nested inside another, never auto-loaded together. Only read the file(s) the request actually needs.

| Style | File | When to use |
|---|---|---|
| `xiaojin-editorial` | `CLAUDE-xiaojin-editorial.md` | User explicitly names it — floating-card editorial look, warm/dark modes |
| `daja-default` | `CLAUDE-daja-default.md` | **Fallback** — used when no preset is named in the prompt |
| `xiaohongshu-style` | `CLAUDE-xiaohongshu-style.md` | User explicitly names it — raw/native talking-head look, no motion graphics layer |
| Extended techniques | `CLAUDE-extended-techniques.md` | Component-level moves (transitions, text effects, B-roll treatments) — mix into any style above, referenced by name, not a style on its own |

To invoke a preset: mention its name in your prompt, e.g. "Edit raw/myvideo.mp4 — use `xiaojin-editorial` style." Without a name, apply `daja-default`.

**Rule:** never load more than one full style file into the same build. Extended techniques may be pulled into whichever single style is active.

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
