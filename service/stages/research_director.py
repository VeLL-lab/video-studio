"""research-director stage: transcript + user brief -> production-brief.md.

Pure text-planning, no file assets beyond what's already on disk from
edit-director. One Agent SDK query() call, scoped to Read the transcript and
Write exactly one file.
"""

from __future__ import annotations

import logging
from pathlib import Path

from agent_runner import StageResult, run_stage
from directors_loader import load_director
from models import JobBrief

logger = logging.getLogger("research_director")


async def run_research_director(job_dir: Path, brief: JobBrief) -> StageResult:
    captions_path = job_dir / "public" / "captions.json"
    brief_path = job_dir / "production-brief.md"
    f = brief.facts

    prompt = f"""\
The phrase-level transcript (captions.json) is at:
{captions_path}

User's brief for this video:
- target_duration_s: {brief.target_duration_s}
- language: {brief.language.value}
- style_preset: {brief.style_preset.value}
- notes: {brief.notes or "(none given)"}

FACT SHEET (ground truth for on-screen identity/regulatory text — do not deviate):
- name_en: {f.name_en or "(not given — use exactly what's spoken, do not complete it)"}
- name_zh: {f.name_zh or "(not given — use exactly what's spoken, do not complete it)"}
- title_en: {f.title_en or "(not given)"}
- title_zh: {f.title_zh or "(not given)"}
- company: {f.company or "(not given)"}
- license_no: {f.license_no or "(not given)"}
- contact: {f.contact or "(not given)"}

Follow your process exactly: read the transcript, build the content map (Step 1),
extract hard data points verified against the transcript (Step 2), classify tone
(Step 3, respecting the user's notes if they imply a tone), and note b-roll
availability only if genuinely useful (Step 4) — do not search the web for b-roll,
just note whether the content would benefit from it. Build the FACTS table per your
Fact Sheet intake rule, merging the Fact Sheet above with the transcript — every field
left "(not given)" above must be filled with the exact verbatim spoken form, never a
guess or completion.

Write the full production brief to {brief_path} in the exact markdown format your
process specifies (content map, data points table, FACTS table, tone classification,
suggested chapter names zh+en). Use the Write tool only for that one file.
"""
    result = await run_stage(
        stage_name="research",
        system_prompt=load_director("research"),
        prompt=prompt,
        cwd=job_dir,
        allowed_tools=["Read", "Write"],
        max_turns=15,
        max_budget_usd=2.5,
    )
    if not result.success or not brief_path.exists():
        raise RuntimeError(
            f"research-director failed: subtype={result.subtype} errors={result.errors}"
        )
    logger.info("production-brief.md written (%d bytes)", brief_path.stat().st_size)
    return result
