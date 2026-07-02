"""scene-director stage: production-brief.md -> frame-accurate scene-plan.md + timeline.ts.

One Agent SDK query() call. Reads the brief + transcript + clean-cut video metadata
(fps/duration, written by edit-director), writes scene-plan.md and
src/generated/timeline.ts — the contract compose-director consumes next.
"""

from __future__ import annotations

import json
import logging
from pathlib import Path

from agent_runner import StageResult, run_stage
from directors_loader import load_director

logger = logging.getLogger("scene_director")


async def run_scene_director(job_dir: Path) -> StageResult:
    brief_path = job_dir / "production-brief.md"
    captions_path = job_dir / "public" / "captions.json"
    video_meta_path = job_dir / "video_meta.json"
    scene_plan_path = job_dir / "scene-plan.md"
    timeline_path = job_dir / "src" / "generated" / "timeline.ts"

    video_meta = json.loads(video_meta_path.read_text(encoding="utf-8"))

    prompt = f"""\
Inputs for this stage:
- production-brief.md: {brief_path}
- captions.json (phrase-level transcript, word timing not included — use phrase
  startMs/endMs for beat anchoring): {captions_path}
- Clean-cut video spec (already CFR-encoded): fps={video_meta['fps']},
  duration={video_meta['duration']:.2f}s, {video_meta['width']}x{video_meta['height']}

Follow your process exactly: confirm FPS/frame math (Step 1) using the spec above —
total_frames = round(duration * fps). Map content-map sections to chapter frames
(Step 2, max 4 chapters). Build the beat schedule (Step 3) — for every data point and
key phrase in the brief, find its frame from captions.json phrase timing
(frame = round(startMs / 1000 * fps)), then pull the overlay start 50 frames earlier
per your hard rule. Allocate zones per section (Step 4). Specify cluster rows for any
data overlays (Step 5).

Write two files:
1. {scene_plan_path} — the full scene plan per your Step 6 format (markdown, no code).
2. {timeline_path} — a TypeScript file exporting the frame constants your plan
   produces: FPS, FOOTAGE_END, OUTRO_FROM, TOTAL_FRAMES, all section start frames,
   all beat frames (name each constant descriptively, matching what a component file
   would import), and a CHAPTERS array of {{ zh, en, frame }} (max 4 entries). Use the
   exact naming convention `export const NAME = value;` per constant — this file gets
   imported directly by TSX components in the next stage, so it must be valid,
   self-contained TypeScript with no placeholder/TODO values.

Use the Write tool only for these two files.
"""
    result = await run_stage(
        stage_name="scene",
        system_prompt=load_director("scene"),
        prompt=prompt,
        cwd=job_dir,
        allowed_tools=["Read", "Write"],
        max_turns=15,
        max_budget_usd=2.5,
    )
    if not result.success or not scene_plan_path.exists() or not timeline_path.exists():
        raise RuntimeError(
            f"scene-director failed: subtype={result.subtype} errors={result.errors}"
        )
    logger.info(
        "scene-plan.md (%d bytes) + timeline.ts (%d bytes) written",
        scene_plan_path.stat().st_size,
        timeline_path.stat().st_size,
    )
    return result
