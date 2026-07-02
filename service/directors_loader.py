"""Loads tools/directors/*.md verbatim as system prompts for Agent SDK stages.

Single source of truth: the director docs are never duplicated into the
service — each stage's system_prompt is just that stage's markdown file,
read fresh at call time.
"""

from __future__ import annotations

from pathlib import Path

DIRECTORS_DIR = Path(__file__).parent.parent / "tools" / "directors"

_STAGE_FILES = {
    "edit": "edit-director.md",
    "research": "research-director.md",
    "scene": "scene-director.md",
    "compose": "compose-director.md",
    "qa": "qa-director.md",
}


def load_director(stage: str) -> str:
    if stage not in _STAGE_FILES:
        raise ValueError(f"unknown stage: {stage}")
    path = DIRECTORS_DIR / _STAGE_FILES[stage]
    if not path.exists():
        raise FileNotFoundError(f"director doc missing: {path}")
    return path.read_text(encoding="utf-8")
