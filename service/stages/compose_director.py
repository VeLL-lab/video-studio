"""compose-director stage: scene-plan.md + timeline.ts -> full Remotion composition.

Highest-risk stage in the pipeline — the first time this stage has run with no
human reviewing stills mid-flight. Given generous turn/budget ceilings
accordingly; tighten once real behavior is observed across more runs.

Known scope gap: tools/directors/compose-director.md is a style codex scoped
specifically to `xiaojin-editorial` (see its own title). It does not cover
`daja-default`. This stage always produces xiaojin-editorial output regardless
of the job brief's style_preset choice — daja-default isn't wired to a director
doc yet. Flagged here rather than silently ignored.
"""

from __future__ import annotations

import logging
from pathlib import Path

from agent_runner import StageResult, run_stage
from directors_loader import load_director

logger = logging.getLogger("compose_director")

COMPOSITION_ID = "Main"


async def run_compose_director(job_dir: Path) -> StageResult:
    scene_plan_path = job_dir / "scene-plan.md"
    timeline_path = job_dir / "src" / "generated" / "timeline.ts"
    root_path = job_dir / "src" / "Root.tsx"

    prompt = f"""\
Build the full Remotion composition for this project. Inputs already on disk:
- {scene_plan_path} — the frame-accurate scene plan
- {timeline_path} — exported frame constants (already valid TypeScript, do not
  regenerate it, only import from it)
- production-brief.md — content map, verified data points, tone
- public/captions.json — phrase-level transcript for karaoke captions
- public/source.mp4 — clean, CFR-encoded speaker footage

Follow your full style codex exactly (canvas/theme constants, layer stack order,
SpeakerCard incl. the mandatory objectPosition calibration procedure, ChapterNav,
data-display rules, animation vocabulary, captions, CTA, outro, Pre-Build Checklist,
Pre-Render QA Checklist).

Concretely, in this project's directory structure:
1. Write src/theme.ts with the canvas/color/font constants.
2. Write one .tsx component per layer under src/{{ProjectName}}/ (choose a short
   PascalCase ProjectName from the brief's topic — e.g. WalkingDemo).
3. Write src/{{ProjectName}}/index.tsx with the layer stack in the mandated order.
4. Update {root_path} to register the composition with id="{COMPOSITION_ID}",
   durationInFrames from timeline.ts's TOTAL_FRAMES, fps from timeline.ts's FPS,
   width=1080 height=1920.
5. Run the SpeakerCard calibration procedure for real: render a still at the
   first workflow-mode frame with `npx remotion still {COMPOSITION_ID}
   out/calib.png --frame=<N> --scale=0.5 --concurrency=2`, then Read that PNG
   directly (it's an image — look at it) and judge whether the subject's face
   sits at 20-40% from the card top with chest/shoulders visible below. Adjust
   objPos and re-render until correct. Document the calibrated value in a
   SpeakerCard.tsx comment.
6. Work through your Data Display Analysis — every hard data point from
   production-brief.md must be a graphic (count-up, gauge, calendar, etc.), never
   a plain text pill.
7. Run `node_modules/.bin/tsc --noEmit` and fix any errors until it's clean.
8. Take QA stills at each section midpoint (per your Pre-Render QA Checklist) and
   visually verify: card bottom <= 1800px, captions at bottom=90 throughout, no
   content in the ChapterNav zone, content fills >= 80% of each section's zone,
   fonts are large enough. Fix anything that fails before finishing.

Do NOT trigger a final full-length render — that happens in the next stage.
Stop once tsc is clean and your own QA stills confirm the checklist items pass.
"""
    result = await run_stage(
        stage_name="compose",
        system_prompt=load_director("compose"),
        prompt=prompt,
        cwd=job_dir,
        allowed_tools=["Read", "Write", "Edit", "Bash"],
        max_turns=80,
        max_budget_usd=15.0,
    )
    if not result.success or not root_path.exists():
        raise RuntimeError(
            f"compose-director failed: subtype={result.subtype} errors={result.errors}"
        )
    logger.info("compose-director finished, subtype=%s", result.subtype)
    return result
