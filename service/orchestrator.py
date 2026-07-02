"""Runs the director pipeline for a job, stage by stage.

Wired so far: edit-director, research-director, scene-director, compose-director.
The qa/render stage is still un-implemented — the job halts there rather than
pretending to be done, so status in the UI stays honest.
"""

from __future__ import annotations

import logging
from pathlib import Path

from agent_runner import StageResult
from models import Job, StageCost
from stages.compose_director import run_compose_director
from stages.edit_director import run_edit_director
from stages.research_director import run_research_director
from stages.scene_director import run_scene_director

logger = logging.getLogger("orchestrator")


def _record(job: Job, stage: str, result: StageResult) -> None:
    job.stage_costs.append(
        StageCost(
            stage=stage,
            total_cost_usd=result.total_cost_usd,
            num_turns=result.num_turns,
            duration_ms=result.duration_ms,
            subtype=result.subtype,
        )
    )


async def run_pipeline(job: Job, generated_root: Path, raw_video_path: Path) -> None:
    job_dir = job.path(generated_root)

    try:
        job.status = "edit"
        job.current_stage = "edit (probing, transcribing, deciding cuts)"
        job.save(generated_root)

        edit_result = await run_edit_director(
            job_dir=job_dir,
            raw_video_path=raw_video_path,
            target_duration_s=job.brief.target_duration_s,
            language=job.brief.language.value,
        )
        _record(job, "edit", edit_result)

        job.status = "research"
        job.current_stage = "research (building content brief)"
        job.save(generated_root)

        research_result = await run_research_director(job_dir, job.brief)
        _record(job, "research", research_result)

        job.status = "scene"
        job.current_stage = "scene (frame-accurate beat schedule)"
        job.save(generated_root)

        scene_result = await run_scene_director(job_dir)
        _record(job, "scene", scene_result)

        job.status = "compose"
        job.current_stage = "compose (building components, calibrating speaker card)"
        job.save(generated_root)

        compose_result = await run_compose_director(job_dir)
        _record(job, "compose", compose_result)

        # qa/render stage not yet wired — halt here with an honest status
        # rather than claiming completion.
        job.status = "qa"
        job.current_stage = "qa (not yet implemented — halting after compose-director)"
        job.save(generated_root)
        logger.info("Job %s: compose-director complete, halting before qa stage", job.id)

    except Exception as exc:  # noqa: BLE001 - surface any failure to job state
        job.status = "failed"
        job.current_stage = "failed"
        job.error = str(exc)
        job.save(generated_root)
        logger.exception("Job %s pipeline failed", job.id)
