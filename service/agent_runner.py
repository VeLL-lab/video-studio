"""Thin wrapper around claude_agent_sdk.query() for one director stage.

Every director stage (research/scene/compose/qa, and the keep-segment
decision inside edit) runs as one bounded, unattended query() call: scoped
to the job folder, system prompt = that director's .md verbatim, capped on
turns and budget so a stuck agent can't run forever unbilled-for.
"""

from __future__ import annotations

import asyncio
import logging
from dataclasses import dataclass
from pathlib import Path

from claude_agent_sdk import ClaudeAgentOptions, ResultMessage, query

logger = logging.getLogger("agent_runner")

MAX_TRANSPORT_RETRIES = 2  # up to 3 total attempts
RETRY_BACKOFF_S = 5


@dataclass
class StageResult:
    success: bool
    result_text: str
    total_cost_usd: float
    num_turns: int
    duration_ms: int
    subtype: str
    errors: list[str] | None = None


async def run_stage(
    *,
    stage_name: str,
    system_prompt: str,
    prompt: str,
    cwd: Path,
    allowed_tools: list[str],
    max_turns: int = 20,
    max_budget_usd: float = 5.0,
) -> StageResult:
    options = ClaudeAgentOptions(
        cwd=str(cwd),
        system_prompt=system_prompt,
        allowed_tools=allowed_tools,
        permission_mode="bypassPermissions",
        max_turns=max_turns,
        max_budget_usd=max_budget_usd,
    )

    result: ResultMessage | None = None
    # The underlying `claude` CLI subprocess has been observed (confirmed by
    # direct testing) to occasionally emit a malformed transport-level message
    # — {"type": "error", "error": "success"} — that the SDK raises as a bare
    # Exception unrelated to anything in our prompt/options. Re-running the
    # identical call has succeeded cleanly before, so this is a transient
    # transport glitch, not a real failure — retry a bounded number of times
    # before giving up. Writes in each stage are idempotent (fixed output
    # paths), so a retry safely overwrites rather than duplicating anything.
    last_exc: Exception | None = None
    for attempt in range(MAX_TRANSPORT_RETRIES + 1):
        try:
            async for message in query(prompt=prompt, options=options):
                if isinstance(message, ResultMessage):
                    result = message
                logger.debug("[%s] %r", stage_name, message)
            last_exc = None
            break
        except Exception as exc:  # noqa: BLE001 - SDK transport-level failure
            last_exc = exc
            if attempt < MAX_TRANSPORT_RETRIES:
                logger.warning(
                    "[%s] transport error on attempt %d/%d: %s — retrying in %ds",
                    stage_name, attempt + 1, MAX_TRANSPORT_RETRIES + 1, exc, RETRY_BACKOFF_S,
                )
                await asyncio.sleep(RETRY_BACKOFF_S)
            else:
                logger.error(
                    "[%s] transport error on final attempt %d/%d: %s — giving up",
                    stage_name, attempt + 1, MAX_TRANSPORT_RETRIES + 1, exc,
                )

    if last_exc is not None:
        return StageResult(
            success=False,
            result_text="",
            total_cost_usd=0.0,
            num_turns=0,
            duration_ms=0,
            subtype="transport_error",
            errors=[str(last_exc)],
        )

    if result is None:
        return StageResult(
            success=False,
            result_text="",
            total_cost_usd=0.0,
            num_turns=0,
            duration_ms=0,
            subtype="no_result",
            errors=["query() produced no ResultMessage"],
        )

    success = result.subtype == "success" and not result.is_error
    logger.info(
        "[%s] subtype=%s cost=$%.4f turns=%d duration=%dms",
        stage_name,
        result.subtype,
        result.total_cost_usd or 0.0,
        result.num_turns,
        result.duration_ms,
    )
    return StageResult(
        success=success,
        result_text=result.result or "",
        total_cost_usd=result.total_cost_usd or 0.0,
        num_turns=result.num_turns,
        duration_ms=result.duration_ms,
        subtype=result.subtype,
        errors=result.errors,
    )
