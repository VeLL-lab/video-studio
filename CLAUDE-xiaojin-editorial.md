# CLAUDE-xiaojin-editorial.md — Style Preset

Independent style file. Only read/apply this when the user explicitly names `xiaojin-editorial`. Do not mix with `daja-default` or `xiaohongshu-style` in the same build.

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

