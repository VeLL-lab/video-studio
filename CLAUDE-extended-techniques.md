# CLAUDE-extended-techniques.md — Component-Level Technique Library

Independent file. These are component-level moves, not full style presets — mix and match into any of the style files (`xiaojin-editorial`, `daja-default`, `xiaohongshu-style`) when the context calls for it. No preset name needed — just describe the technique in your prompt, or reference it by name below.

Reference videos live in `style_refs/extended/` (5 downloaded: Nike Breakdown, Expensive Edits, Addicted Viewers, AI Editing, How I Edit 2026). Instagram reels still need fresh browser cookies: run `yt-dlp <url> --cookies-from-browser chrome -o "style_refs/extended/%(uploader)s - %(title)s.%(ext)s"`.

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

