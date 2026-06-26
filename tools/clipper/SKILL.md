---
name: clipper
description: AI-powered highlight clipper. Turns one long-form video into several vertical 9:16 shorts by picking the best moments itself and auto-reframing around the speaker's face. Side tool — not part of the core video-studio pipeline, intentionally undocumented in the root CLAUDE.md.
---

# Clipper

Long video in → several short, vertical, caption-burned clips out. This is a personal/side
tool layered on top of `tools/video-use`'s transcription and render machinery, not a
replacement for it. It is deliberately **not** referenced from `video-studio/CLAUDE.md` —
keep it self-contained here.

## Philosophy (same stance as video-use)

No hand-tuned scoring function ("highlight score = 0.4*laughter + 0.3*keyword_density + ...").
That's an anti-pattern — it overfits to whatever you tuned it on and breaks silently on new
footage. Instead: an LLM (you, the agent running this skill) reads the packed transcript and
*judges* which moments are clip-worthy, the same way video-use's editor judges cuts. The only
new "automation" here is mechanical: face-aware vertical reframing, which is a geometry
problem, not a taste problem — that part is fine to script.

## Workflow

### 1. Transcribe (reuse video-use, don't duplicate it)

```bash
python ../video-use/helpers/transcribe.py <path/to/long-video.mp4> --edit-dir <clip-project>/edit
python ../video-use/helpers/pack_transcripts.py --edit-dir <clip-project>/edit
```

This produces `<clip-project>/edit/takes_packed.md` — phrase-level transcript with
`[start-end]` timestamps. Read it.

### 2. Pick highlights (you decide — this is the actual "AI" part)

Read `takes_packed.md` in full. Pick 3–8 disjoint moments that would work as standalone
15–60s vertical shorts: a complete thought, a strong hook line near the start of the
window, no dangling references to things said outside the window. Prefer moments that open
with a punchy line in the first ~2s (the "hook") — that's what decides scroll-stop on
shorts.

Write `<clip-project>/edit/clips.json`:

```json
{
  "source": "long-video.mp4",
  "clips": [
    {
      "id": "01",
      "slug": "the-hook-line",
      "start": 42.1,
      "end": 87.6,
      "title": "Short, human title for this clip",
      "reason": "why this moment stands alone"
    }
  ]
}
```

`start`/`end` are seconds in the **source** video's timeline. Snap them to word boundaries
from the transcript (same word-boundary-precision rule as video-use EDLs) — don't cut
mid-word.

### 3. Render each clip

```bash
python helpers/clip.py <clip-project>/edit/clips.json
```

For each entry this:
1. Detects whether the source is landscape. If so, runs `helpers/smart_crop.py` to find a
   face-centered 9:16 crop window for that time range (falls back to a centered crop if no
   face is found).
2. Extracts the segment, crops/scales to 1080×1920, applies the `neutral_punch` grade
   (same default as the main pipeline — see `helpers/render_clip.py`).
3. Burns word-synced captions (2–3 word kinetic chunks, same proven subtitle style as
   `video-use/helpers/render.py`).
4. Loudness-normalizes audio to -14 LUFS.

Output: `<clip-project>/clips/<id>_<slug>.mp4` + `<clip-project>/clips/manifest.json`.

## Face-aware reframe details

See `helpers/smart_crop.py`. No face-detection library is installed globally — it runs via
`uv run --python 3.12 --with mediapipe --with opencv-python` so nothing pollutes the system
Python. v1 takes a **single static crop per clip**: samples frames across the clip's time
range, runs MediaPipe BlazeFace on each, takes the median face-center, and crops a fixed
9:16 window around it for the whole clip. This is robust and fast; it does not pan/track
frame-by-frame. If a clip has the speaker moving across the frame significantly, split it
into two `clips.json` entries instead of expecting the crop to follow them.

## Manual override

If `smart_crop.py` picks a bad window (e.g. two people in frame, wrong one centered), pass
`--crop-x <0..1> --crop-y <0..1>` to `clip.py` for that clip id to hard-set the normalized
center instead of auto-detecting.

## Files

```
tools/clipper/
├── SKILL.md              ← this file
├── clip.py                ← orchestrator: clips.json -> rendered clips/
└── helpers/
    ├── smart_crop.py       ← mediapipe face-center detection -> crop window JSON
    └── render_clip.py      ← one clip: trim + crop/scale + captions + loudnorm
```
