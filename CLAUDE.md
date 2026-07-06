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

## Style Presets

Style presets are **opt-in** — they are NOT the default. Only apply a preset when the user explicitly names it (e.g., "use the `xiaojin-editorial` preset" or "use the `daja-default` preset"). Without a preset name, use the default DAJA style described under Default Style below.

To invoke: mention the preset name in your prompt, e.g.:
> "Edit raw/myvideo.mp4 — use `xiaojin-editorial` style."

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

## Extended Style Techniques (`style_refs/extended/`)

These are **component-level techniques** — a menu of moves you can pull into any style when the context calls for it. They don't replace the full presets above; they extend them. Mix and match freely. No preset name needed — just describe the technique in your prompt.

Reference videos live in `style_refs/extended/` (5 downloaded: Nike Breakdown, Expensive Edits, Addicted Viewers, AI Editing, How I Edit 2026). Instagram reels still need fresh browser cookies: run `yt-dlp <url> --cookies-from-browser chrome -o "style_refs/extended/%(uploader)s - %(title)s.%(ext)s"`.

---

### TYPOGRAPHY & TEXT

---

#### Technique: `chromatic-aberration-glitch`
**Source:** `The Secrets to Editing like a PRO - NIKE Commercial Breakdown.mp4`

Impact word rendered as **multiple offset copies in different colors** — cyan layer slightly left, magenta slightly right, white original on top. Creates a distorted glitch effect, like a misaligned screen or a VHS tape fault.

- Offset: 4–8px horizontal between layers
- Colors: `#00FFFF` (cyan) + `#FF00CC` (magenta) + `#FFFFFF` base
- Works on ALL-CAPS heavy-weight text only — too subtle on thin text
- Can be animated: layers slide apart then slam to center on the beat
- **When to use:** High-energy hooks, music-video content, hype titles. Not for professional/insurance/B2B contexts. Pair with a sound design hit on impact.

---

#### Technique: `drip-decay-text`
**Source:** `The Secrets to Editing like a PRO - NIKE Commercial Breakdown.mp4`

Typography with a **paint drip or dissolution effect** — letters look like they're melting downward or have ink bleeding off the edges.

- Achieved via After Effects / SVG mask animation or a distortion map
- Mood: dark, edgy, grunge — pairs with deep color grades
- **When to use:** Rebellious brand content, music/sports, dramatic reveals. Completely wrong for corporate or educational content.

---

#### Technique: `section-number-blur`
**Source:** `The Secrets to Editing like a PRO - NIKE Commercial Breakdown.mp4`

Section marker: **background blurs out, large bold number appears centered** over the speaker.

- Background: same footage, gaussian blur ~40px, dimmed 30%
- Number: white, heavy weight, ~200–280px, centered, no panel behind it
- Hold: ~18–24 frames before cutting to the section content
- **When to use:** List-format YouTube ("5 reasons...", "3 things..."). Gives structure without a full chapter nav. Too slow for Shorts.

---

#### Technique: `boxed-lower-third`
**Source:** `The Secrets to Editing like a PRO - NIKE Commercial Breakdown.mp4`

Classic name/title tag: **white filled rectangle, black bold ALL-CAPS text**.

- Box: `#FFFFFF`, minimal border radius (~4px), padding 10px 20px
- Text: black, bold, ~18–22px, ALL CAPS, letter-spacing 1–2px
- Position: lower-center or lower-left, ~15% from bottom
- Animation: slide up from below or quick fade, hold 3–4s, fade out
- **When to use:** Tutorial YouTube, speaker introductions, topic labels. Too formal for lifestyle content — use floating text instead.

---

#### Technique: `navy-numbered-cards`
**Source:** `I Tried AI Video Editing for 8 Days - Here's what DOES work.mp4`

Numbered item list on a **deep navy blue background** (`#0A0A2E`–`#0D0D3F`): left-aligned text appears as the card slides in from the right, each card labeled "Tool 1", "Tool 2" etc.

- Card: white rounded rect, ~280×160px, soft shadow, label in top-left ("Tool" small + large number)
- Cards slide in from right-edge via spring, stagger 8–12 frames apart
- Left side: matching text appears simultaneously ("Save you money", "Speeds up workflow", etc.)
- Line/curve SVG path connects text to card — optional but distinctive
- **When to use:** "Top N tools / tips / reasons" tutorial content on dark bg. Pairs well with the `pip-circle` for the speaker overlay.

---

#### Technique: `gold-particle-title`
**Source:** `How to edit SO good your viewers get addicted to your videos.mp4`

Large bold centered text on a **warm amber/gold background with floating particle bokeh** and a subtle grid overlay behind.

- Background: `#8B6914`–`#C49A22` gradient or solid warm gold
- Particles: soft bokeh spheres, slight drift upward, opacity 0.3–0.7, varied sizes
- Grid: very faint at ~8% opacity, adds depth without competing
- Text: white, heavy weight, ~80–100px, centered, slight letterpress or drop shadow
- **When to use:** Chapter title cards, section headers for aspirational/achievement content. Has a "cinematic award" energy.

---

### FOOTAGE & BACKGROUND

---

#### Technique: `colored-card-caption`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

Single word or short phrase on a **solid color full-bleed background card** — no speaker, no b-roll, pure color + text.

- Background: any solid — `#000`, dark green `#1E5C3A`, navy, cream — chosen for mood, not fixed palette
- Text: centered, white, bold sans-serif, ~48–64px
- Duration: 10–18 frames (flash cut, not a long hold)
- **When to use:** Between b-roll cuts to land a punchline or breathing room. Casual/lifestyle. Too informal for corporate.

---

#### Technique: `footage-in-frame`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

B-roll shown inside a **rounded-rectangle frame floating on a solid background** — footage becomes an object.

- Frame: ~60–70% canvas width, ~20px border radius, subtle shadow
- Background: solid color matching the clip's mood
- Optional: slight tilt ±3°, attribution text below
- **When to use:** Reposting or referencing clips, "found footage" moments, visual variety in a montage.

---

#### Technique: `floating-product-on-white`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

A **physical object or product isolated on pure white** (`#FFFFFF`) with a soft drop shadow — no environment, no context, just the object. Like a product shot or an Apple ad.

- Object: can be a vintage item (CRT TV, camera, cassette), a phone mockup, or any prop
- Shadow: soft gaussian, `rgba(0,0,0,0.12)`, spread 60px, below the object
- Optional: subtle rotation ±5°, spring entrance from below
- Label: typewriter-style text on the object itself (like "Blender Year One" on a DVD slot) adds storytelling without overlay text
- **When to use:** Tool reveals, product comparisons, nostalgic reference moments. Works in tutorials and lifestyle equally.

---

#### Technique: `3d-cgi-broll`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

**Dramatic 3D rendered or CGI footage** cut in as B-roll — skull in fire, abstract space, particles, cinematic 3D scenes. Not original footage, sourced from stock.

- Grade: often pre-graded; match your color temperature to avoid jarring cut
- Cut length: 1–3 seconds max — purely atmospheric
- **When to use:** Dramatic hooks, "dangers of X" content, music video inserts. Sources: Motion Array, Envato, Mixkit.

---

#### Technique: `macro-texture-broll`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

**Extreme close-up of fabric, leather, metal, or organic material** shot as a texture detail. No people, no context, just texture filling the frame.

- Common subjects: denim weave, leather grain, brushed metal, wood grain, concrete
- Cut on a beat; these shots work best as 1–2 second palette cleansers
- **When to use:** Fashion/lifestyle, product inserts, visual "breathers" in fast-paced edits. Elevates production feel cheaply.

---

#### Technique: `night-driving-broll`
**Source:** `How to edit SO good your viewers get addicted to your videos.mp4`

Interior car shot, **night, from the passenger seat** — bokeh city lights through the window, moody and cinematic.

- Grade: slight teal-orange split, underexpose ~0.5 stops, boost contrast
- Cut on the music beat, 2–4 seconds
- **When to use:** Lifestyle vlogs, aspirational content, "story of my week" format. Signals authenticity and movement.

---

### TRANSITIONS & CUTS

---

#### Technique: `circle-mask-transition`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

**Circular iris mask** expands from center to reveal the next clip, or contracts to black before the cut.

- Easing: ease-in to close, ease-out to open
- Duration: 12–20 frames
- **When to use:** Between distinct scenes, chapter breaks. Not for talking-head sentence cuts.

---

#### Technique: `solid-color-flash-cut`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

**1–3 frames of pure solid color** inserted at a cut point — dark green, pure black, cream. Punches through the edit like a camera flash.

- Duration: 1 frame for subliminal, 3 frames for noticeable
- Color: dark green `#1E5C3A` feels organic/indie; black feels cinematic; cream feels editorial
- Pair with a sound design hit (thud, whoosh, or silence)
- **When to use:** Music-driven content, high-energy b-roll montages, style reels. Not appropriate in corporate or insurance delivery.

---

#### Technique: `spinning-object-transition`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

A **white card or phone with a logo spins on a solid background** during a transition — like a loading spinner but styled. Communicates "switching to something new."

- Card: white rounded rect, logo centered (YouTube, app icon, etc.)
- Spin: full 360° over 15 frames, slight motion blur
- Background: solid color (dark green, navy) — same as `colored-card-caption` family
- **When to use:** Topic or platform switches within a video ("now on YouTube" → "now on Instagram"). Short, punchy.

---

#### Technique: `black-flash-frame`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

**Single pure-black frame** between two cuts. The simplest possible transition — creates a micro-pause that emphasizes the cut.

- 1 frame = subliminal rhythm hit; 3–5 frames = breath/punctuation; 10+ frames = dramatic pause
- Combine with a bass drop or silence for maximum impact
- **When to use:** Music video edits, emotional beats, climax moments. Too abrupt for tutorial content.

---

### UI & SCREEN RECORDING

---

#### Technique: `pip-circle`
**Source:** `I Tried AI Video Editing for 8 Days - Here's what DOES work.mp4`

Speaker as a **small circular pip** while screen recording fills the canvas. Casual version of the `xiaojin-editorial` rounded-rectangle pip.

- Circle: ~120–160px diameter, crisp crop, slight drop shadow
- Position: top-right OR bottom-left, 16px from edges
- No border radius subtlety here — full circle
- **When to use:** Software demos, screen-share tutorials, tech reviews. More casual than the xiaojin card pip.

---

#### Technique: `premiere-timeline-broll`
**Source:** `The Secrets to Editing like a PRO - NIKE Commercial Breakdown.mp4`, `How to edit SO good your viewers get addicted to your videos.mp4`, `how I edit my youtube videos in 2026.mp4`

**NLE timeline as B-roll** — shows the editing process in action. Works in Premiere Pro or DaVinci Resolve.

- **Premiere / colorful timeline:** bright pink clip blocks with green audio — high energy, expressive
- **Premiere / razor-cut view:** red cut marks prominent — demonstrates the tightening step
- **DaVinci / Color Curves panel:** R/G/B curve channels open on right, footage on left, timeline below, circular speaker pip in corner — communicates grading expertise
- **DaVinci / Camera LUT dropdown:** LUT selector showing Apple Log, ARRI LogC, Blackmagic Film, Canon Log etc. — ideal B-roll for a "what camera do you use" moment
- **When to use:** Editing/grading tutorials, behind-the-scenes, process content. Tells the viewer "this was crafted."

---

#### Technique: `youtube-mockup-card`
**Source:** `How to edit SO good your viewers get addicted to your videos.mp4`

A **YouTube video card mockup** (gray thumbnail, red progress bar, silhouette) placed on top of a blurred NLE background. Generic placeholder aesthetic.

- Card: white rounded rect, gray thumbnail area with human silhouette, red bar at bottom, stacked gray lines below (title + channel placeholder)
- Background: blurred Premiere/editor dark bg
- **When to use:** When talking about "your video" abstractly — analytics discussions, growth strategy, audience content. Not a real clip.

---

#### Technique: `ai-plugin-panel`
**Source:** `I Tried AI Video Editing for 8 Days - Here's what DOES work.mp4`

**AI sidebar panel** shown inside Premiere (or other NLE) — demonstrates AI tools: video generation, background removal, upscale, reframe. Interface as the B-roll.

- Full Premiere layout visible: timeline at bottom, preview top-left, plugin panel top-right
- Panel shows before/after thumbnails, model selector dropdown, green "Generate" button
- Speaker PiP (circle) in bottom-left corner
- **When to use:** AI tool reviews, workflow automation demos, tech tutorial content. Signals "modern pipeline."

---

#### Technique: `grid-texture-bg`
**Source:** `How to edit SO good your viewers get addicted to your videos.mp4`

Dark background with a **subtle geometric grid overlay** as texture.

- Base: near-black `#111` or `#1A1A1A`
- Grid: 1px lines, `rgba(255,255,255,0.06)` — barely visible
- Optional: slight perspective tilt on the grid plane for depth
- **When to use:** Title cards, chapter screens, graphic/concept segments. Not for footage sections.

---

### COLOR & GRADE

---

#### Technique: `sglow-curves-sharpen`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

Specific grade recipe for a **music video / cinematic pop look**:
1. Sapphire `S_Glow` plugin — subtle bloom on highlights (Amount ~0.3, Size ~3)
2. Lumetri Curves — slight S-curve, pull shadows toward teal, lift highlights warm
3. Sharpen effect — value **23** (not more — kills skin tones above 30)

- Stack order: Sharpen → Curves → S_Glow (bottom to top in Effect Controls)
- Result: soft glowing highlights, punchy midtones, crisp edges without harshness
- **When to use:** Music-adjacent content, fashion, anything shot in soft/flat lighting that needs presence.

---

#### Technique: `handwritten-credits-on-black`
**Source:** `Make Your Edits Look EXPENSIVE (Simple Tricks).mp4`

Closing credits or attributions as **brush-script or handwritten-style text on pure black**. Gold/amber `#D4A017` or warm white.

- Font: script/handwritten (Pacifico, Sacramento, or actual pen-on-paper scanned)
- Background: pure `#000000` — no gradient, no texture
- Size: large, centered, ~60–80px
- Animation: fade in slowly (30–45 frames), hold, gentle fade out
- **When to use:** End cards, thank-you screens, personal/emotional finales. Has a "handmade" intimacy. Not for branded corporate content.

---

### AI-SPECIFIC

---

#### Technique: `greenscreen-to-scene`
**Source:** `I Tried AI Video Editing for 8 Days - Here's what DOES work.mp4`

AI video generation: **person filmed on green screen + AI places them into a generated background scene** (street, office, park). The character's movement and lighting adapt to the generated environment.

- Tools: Higgsfield Plugin in Premiere, Kling, Runway Act-Two
- Workflow: film on green → import to AI panel → select background description or reference image → Generate
- Quality check: look for edge fringing around hair, shadow inconsistency
- **When to use:** When you need location variety without actual location production. Works best with simple, stable poses.

---

#### Technique: `ai-character-consistent-broll`
**Source:** `I Tried AI Video Editing for 8 Days - Here's what DOES work.mp4`

**AI-generated footage featuring the same character across multiple scenes** — maintains face/costume consistency through Seedance 2.0 or similar model. Used as narrative B-roll (the character "experiencing" the video's topic).

- Model: Seedance 2.0 (best consistency), Kling 3.0, Wan 2.1
- Character: defined via reference image or first-frame conditioning
- Scenes: city street, office, home — each generated from a text prompt
- **When to use:** Story-driven content, "imagine if..." scenarios, case study narratives without actors. Cut between AI B-roll and talking head like normal footage.

---

#### Technique: `pillarbox-archive-look`
**Source:** `how I edit my youtube videos in 2026.mp4`

Footage shown in **4:3 ratio with black pillarboxes**, rounded corners on the image, film grain overlay — simulates old camcorder, Super 8, or 16mm footage. Used for memory sequences, flashbacks, or nostalgic moments.

- Aspect ratio: 4:3 (1440×1080 cropped or pillarboxed inside 16:9)
- Corners: ~12px radius crop on the inner footage
- Grade: desaturate 15–25%, add warm yellow-green cast, grain overlay ~12% opacity
- Optional: light flicker, scratches, or vignette
- Caption style: handwritten or lowercase plain text, centered at bottom outside the film frame
- **When to use:** Personal storytelling, memories ("back in 2019..."), birthday/event recap. Signals "this really happened." Avoid for corporate or product content.

---

#### Technique: `font-showcase-card`
**Source:** `how I edit my youtube videos in 2026.mp4`

**Minimal card revealing a typeface**: font name large and center-dominant, a brief one-liner below it, small label above (e.g., "Adobe Fonts"). Background: solid, warm, brand-colored.

- Background: solid brand color — terracotta `#7B4A30`, cream `#F2EBE0`, or dark ink
- Font name: large (~80–100px), rendered IN that typeface
- Sublabel: italic or light weight, ~20px, centered below — "favorite serif font nowadays"
- Bottom footnote: even smaller, ~14px — additional context ("my go-to when finding new fonts")
- **When to use:** Tool/resource recommendations, workflow breakdown sections, "what I use" content. Very clean; works well as a beat-landing card between talking-head sections.

---

#### Technique: `color-space-label`
**Source:** `how I edit my youtube videos in 2026.mp4`

A small **color space / recording profile label in the corner** of footage — "Rec. 709, 8-bit" or "ARRI Log C, 10-bit". Used in grading tutorials to contextualize the before/after.

- Position: bottom-left, ~14px, white or light gray, monospace or sans
- Shows recording format so viewers know what's being transformed
- The label itself is the overlay — no card, no chip, just inline text
- **When to use:** Color grading tutorials, camera reviews, "I shot in Log" workflow explanations. Purely educational context.

---

#### Technique: `warm-float-brand`
**Source:** `how I edit my youtube videos in 2026.mp4`

A variant of `footage-in-frame` where the floating card uses a **consistent warm terracotta/earth-tone solid background** as the creator's brand color — every segment where footage floats uses this same backing color.

- Background: warm brown `#7B4A30`, terracotta `#C4714A`, clay `#A0522D` — earthy, handmade feel
- The warmth signals: personal, creative, human — not corporate, not tech
- All floating elements (video card, Procreate screen, Photoshop window) use the same bg
- Works as a cohesion tool: even when the content of the card changes, the bg stays constant → strong visual identity
- **When to use:** When building a personal/lifestyle creator brand that should feel warm and distinct. Vs. the `xiaojin-editorial` cool cream — this reads more intimate.

---

#### Technique: `ai-upscale-reframe`
**Source:** `I Tried AI Video Editing for 8 Days - Here's what DOES work.mp4`

**AI panel workflow** for upscaling or reframing existing footage — before/after comparison shown as split-screen in the preview panel, with a green Generate button.

- Reframe: auto-tracks subject for different aspect ratios (16:9 → 9:16)
- Upscale: 2×–4× resolution boost via AI interpolation
- Workflow visual: side-by-side preview card is itself a compelling B-roll frame
- **When to use:** When repurposing long-form content for Shorts/Reels, or when source footage is lower resolution than delivery target.

---

### HONG KONG / XIAOHONGSHU

Sourced from 3 downloaded HK insurance-creator references (`style_refs/xhs/`, stills in `style_refs/frames/xhs{1,2,3}/`) plus one tangential AI-workflow video (`xhs4`, not a style reference — kept for completeness). All 3 style references are native 720×1080 (9:16) vertical video, medium-length (3–7 min), shot indoors with natural window light, chest-up framing.

**These are à la carte reference techniques, like every other entry in this section — not the enforced default style.** A full imitation of these references (dropping the floating card, karaoke captions, and ChapterNav) was tried in `compose-director.md` and reverted: the brand's card-based, cream/terracotta identity stays the baseline. What DID carry over from this investigation into `compose-director.md`'s Dominant/Workflow SpeakerCard modes: using the near-full-bleed card as the default for most of the runtime (not just an opening beat), repositioning the shrink state as a ratio-matched corner pip instead of a differently-shaped card (avoids the crop that motivated `objectFit:"cover"` everywhere), and bumping caption size for platform-appropriate prominence. The techniques below remain documented for selective reuse — e.g. `pip-plus-full-graphic`'s dark dot-grid background could suit a specific dramatic section without adopting it as the whole build's default.

#### Technique: `true-full-bleed-facecam`
**Source:** all 3 references (`咸鱼不闲`, `Laney斑斓姐-港岛保典`, `崔璀优势星球`)

The speaker fills the **entire** 9:16 frame edge-to-edge for most of the runtime — no floating card, no rounded corners, no border, no drop shadow. This is the single biggest departure from the pipeline's prior "xiaojin-editorial" convention (which never lets the speaker go full-bleed). Chest-up to shoulders framing, subject roughly centered, natural indoor light (window light or warm lamp light), casual-but-tidy wardrobe (solid-color tops, minimal patterns).

- No card chrome of any kind during talking segments — the video **is** the background.
- Framing stays fairly tight and consistent shot-to-shot (not much camera movement) — feels like a static tripod selfie setup, not a produced multi-camera shoot.
- **When to use:** Tried as the pipeline default and reverted — the brand's floating card stays. Consider this only for a one-off build explicitly requesting a fully native/no-brand-chrome look.

#### Technique: `plain-burned-caption`
**Source:** all 3 references

Captions are **plain bold white text with no background pill at all** — just the text itself (a thin dark drop-shadow/outline for legibility over bright backgrounds, not a solid box). Positioned in the lower-middle third of frame, not glued to the very bottom edge like a broadcast-style safe-caption bar. Sentence/phrase-level display, not word-by-word.

- Occasionally **bilingual**: Chinese line first (bold, larger), English translation directly below in a smaller, lighter weight (seen in `Laney斑斓姐-港岛保典` — e.g. "那可能会 / Then it might", "针对分红部分 / be taxed on the dividend portion"). This pairs naturally with the pipeline's existing bilingual card convention (ZH primary + EN small subtitle), just applied to burned captions instead of card labels.
- No karaoke color-sweep — captions just appear/disappear per phrase, no per-character reveal animation.
- **When to use:** New HK-market caption default. Simpler and less "produced" than the karaoke-sweep captions, which matches the native/authentic feel of the reference content — use bilingual lines specifically for content likely to have a mixed-language or overseas-facing audience (e.g. HK insurance content aimed partly at mainland clients).

#### Technique: `persistent-topic-headline`
**Source:** `咸鱼不闲`, `Laney斑斓姐-港岛保典`

A bold, styled headline (gold/yellow fill, sometimes with a subtle glow or shimmer) pinned near the top of frame, that **persists across cuts for an entire topical section** — it stays on screen through both talking-head shots and B-roll cutaways within that section, not just a one-time title card. Functions like a "what this section is about" label, distinct from the pipeline's existing `ChapterNav` (which is a persistent list bar showing all chapters, not a single big styled headline for the current one).

- Font: bold serif/display face, noticeably heavier and larger than body captions.
- Color: gold/amber (`Laney`) or gold-on-black-glow (`咸鱼不闲`), not the pipeline's terracotta.
- Sits above the speaker, doesn't overlap the face even in full-bleed framing.
- **When to use:** Sections built around a specific claim/question the whole segment is answering (e.g. "香港保单藏得住吗" / "3大真相") — pairs well with the existing `Data Display Analysis` numbers/facts already flagged for graphic treatment.

#### Technique: `pip-plus-full-graphic`
**Source:** `咸鱼不闲`

When the content needs a data diagram or flow explanation, the speaker shrinks to a **small rounded-corner pip** (roughly 1/4–1/3 frame width) while the **rest of the canvas becomes the graphic** — a dark (near-black) background with a subtle dot-grid texture (matches the pipeline's already-documented `grid-texture-bg` technique), bold white/gold text and red up/down arrows showing cause-effect relationships (e.g. "全球化配置比例越高 ↑ 长期回报潜力越大 ↓ 波动也会更大").

- Pip position varies (bottom-center or bottom-left observed) — not fixed to one corner; place wherever keeps it clear of the current caption and headline.
- Background for this mode is dark/dot-grid, not the pipeline's cream — a deliberate contrast from full-bleed sections to signal "now explaining," not just a smaller video window.
- **When to use:** The corner-pip-for-framework-explanations idea carried over into compose-director.md's Workflow mode, but adapted rather than copied — the pip keeps our card border/shadow, and the freed-up canvas stays on the brand's cream background with InfoCards/StepCards, not a dark dot-grid. Use the dark/dot-grid treatment as documented here only for a section that specifically wants that dramatic, native-platform contrast.

#### Technique: `full-replace-broll`
**Source:** `Laney斑斓姐-港岛保典` (HK street/bank signage), `崔璀优势星球` (archival Marilyn Monroe clip in a bordered inset)

Some cutaways replace the speaker entirely rather than shrinking to a pip — the full frame becomes B-roll footage (with the persistent topic headline and captions still overlaid on top). The archival-clip case is already covered by the pipeline's existing `footage-in-frame`/`pillarbox-archive-look` techniques — reuse those directly rather than inventing a new one.

- **When to use:** Straight cutaway footage (street scenes, location shots) that doesn't need a speaker visible at all — different from `pip-plus-full-graphic`, which keeps the speaker visible in miniature specifically because the graphic content relates to something the speaker is actively explaining.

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
