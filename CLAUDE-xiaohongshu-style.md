### Preset: `xiaohongshu-style`

**Reference videos:** 3 Xiaohongshu (小红书) creator finance/lifestyle vlogs —
1. "3大真相 香港保单藏得住吗" — Laney斑斓姐聊海外
2. Untitled HK insurance breakdown — Jason在香港
3. Untitled HK lifestyle vlog — Cindy姐在香港

**Vibe:** Raw, native, unproduced. This is the opposite end of the spectrum from `xiaojin-editorial` — no floating cards, no chapter nav, no branded overlay system, no motion graphics layer at all. It reads as "a real person talking to camera and posting it," not "a produced explainer." The credibility comes from looking unpolished, not from polish.

**Do NOT apply any `xiaojin-editorial` or `daja-default` elements to this preset** — no card system, no keyword pill clusters, no spring-entrance graphics, no chapter bar, no rainbow progress bar. Mixing those in defeats the point of this style.

**Format:** 9:16 vertical, full-bleed talking head. No card, no crop frame, no background treatment — the speaker fills the canvas exactly as shot.

**Locations / backdrop:** Real environments relevant to the topic — home bookshelf, street corner, office, restaurant terrace. Never a solid-color studio backdrop or greenscreen replacement. The location itself is part of the credibility signal.

**Platform chrome (keep it in, don't strip it):**
- Top-left: small white pill with "小红书" logo
- Top-right: small circular avatar + creator handle (e.g. "Jason在香港", "Cindy姐在香港")
- These are native app watermarks — leaving them in reinforces the "authentic repost" feel. Do not add a custom brand badge on top of this preset.

**Captions — three acceptable variants, pick one per project (don't mix within one video):**
1. **Bilingual stack** — bold Chinese line, smaller plain-white English translation directly below, no background pill, no card. (e.g. "那第一个 / The first question")
2. **Keyword color-pop** — sentence in bold white/outlined text, with the one or two key terms recolored (amber/gold) inline. No background pill. (e.g. "而**缺点**的话" — 缺点 in accent color, rest white)
3. **Plain white, no emphasis** — bold white sentence-case text, no background, no color-pop, no bilingual line. Used for slower, less info-dense sections.

Common to all three variants: **no background pill or card behind the text, ever.** Text sits directly on the footage, bold weight, drop-shadow or outline for legibility only (not a design element). No karaoke sweep, no per-character animation — captions cut in/out with the spoken phrase, hard appear/disappear.

**Persistent title bar (optional technique, not universal):** Some builds keep a short bold title (2 lines max, yellow/gold, e.g. "3大真相 / 香港保单藏得住吗") pinned at the top of frame for the entire video, even through B-roll cutaways. Use this only when the video has a clear single-topic hook worth restating throughout — skip it for looser vlog-style content.

**B-roll:** Real handheld location cutaways, not stock/CGI — subway platforms, shopping malls, trams, city streets. Shot in the same raw, unstabilized handheld style as the talking-head footage (or walking POV). Cut in for 2–5 seconds at a time when the speaker references a place or scene. Captions (if present) continue over the B-roll in the same style as the talking-head segments.

**Grade:** None. Natural available light, whatever the source footage looked like straight out of camera. No LUT, no S-curve, no punch pass. Grading this footage undermines the authenticity the whole style depends on.

**Editing rhythm:** Straight cuts only — no wipes, no zooms, no transition effects between talking-head and B-roll. Pacing is driven by trimming pauses/filler (this is exactly what the `video-use` trim step in the main pipeline already does) — the style needs almost no additional motion-graphics work on top of a clean trim.

**When to use:** Financial/lifestyle content where the creator's credibility depends on looking like an unscripted, in-the-moment native post — not a polished brand explainer. Good fit for HK insurance/finance commentary, day-in-the-life, street-vlog content. Wrong choice for anything that needs to look "produced" (product launches, tutorials with UI walkthroughs, anything where `xiaojin-editorial`'s card system would add clarity).

**Practical implication for the pipeline:** because there's no motion-graphics layer, most `xiaohongshu-style` videos only need the `video-use` trim step (Step 2) — often skip Step 3 (Hyperframes/Remotion) entirely, or use it only to burn in captions in one of the three variants above.
