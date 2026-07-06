from __future__ import annotations

import json
from datetime import datetime, timezone
from enum import Enum
from pathlib import Path

from pydantic import BaseModel, Field

STAGES = [
    "queued",
    "edit",
    "research",
    "scene",
    "compose",
    "qa",
    "done",
    "failed",
]


class StagePreset(str, Enum):
    xiaojin_editorial = "xiaojin-editorial"
    daja_default = "daja-default"


class Language(str, Enum):
    yue = "yue"
    en = "en"
    zh = "zh"


class FactSheet(BaseModel):
    """Canonical on-screen facts, supplied once at submission time.

    Every field is optional. A blank field is NOT license to invent — downstream
    stages must fall back to exactly what's spoken in the transcript (e.g. if the
    speaker says "I'm Dickson" and name_en is blank here, on-screen text must show
    "Dickson", never a guessed/completed surname). See tools/directors/research-director.md
    and compose-director.md for how this gets merged with the transcript.
    """

    name_en: str = ""
    name_zh: str = ""
    title_en: str = ""
    title_zh: str = ""
    company: str = ""
    license_no: str = ""
    contact: str = ""


class JobBrief(BaseModel):
    target_duration_s: int = Field(45, ge=10, le=180)
    language: Language = Language.en
    style_preset: StagePreset = StagePreset.daja_default
    notes: str = ""
    facts: FactSheet = Field(default_factory=FactSheet)


class StageCost(BaseModel):
    stage: str
    total_cost_usd: float = 0.0
    num_turns: int = 0
    duration_ms: int = 0
    subtype: str = ""


class Job(BaseModel):
    id: str
    status: str = "queued"
    current_stage: str = "queued"
    brief: JobBrief
    raw_filename: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    stage_costs: list[StageCost] = Field(default_factory=list)
    error: str | None = None
    final_video: str | None = None

    def path(self, root: Path) -> Path:
        return root / self.id

    def job_json_path(self, root: Path) -> Path:
        return self.path(root) / "job.json"

    def save(self, root: Path) -> None:
        self.updated_at = datetime.now(timezone.utc).isoformat()
        self.job_json_path(root).write_text(
            self.model_dump_json(indent=2), encoding="utf-8"
        )

    @classmethod
    def load(cls, root: Path, job_id: str) -> "Job":
        data = json.loads((root / job_id / "job.json").read_text(encoding="utf-8"))
        return cls.model_validate(data)
