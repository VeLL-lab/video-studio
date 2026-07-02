# Service Layer MVP — Build Progress

Tracks execution against the approved plan at
`C:\Users\Marvelle\.claude-dajaai\plans\polished-puzzling-wilkinson.md`.
Goal: prove the 5-director pipeline (`tools/directors/`) can run unattended via
the Claude Agent SDK, triggered by a local web upload form (WhatsApp deferred).

## PAUSED — decision point, 2026-07-02

Work stopped intentionally after Step 3, before finishing Step 4. Reason: the
actual near-term stakeholder ask turned out to be "a plan," not a fully
working app — the whole point of this service layer is to connect to the
WhatsApp API, which isn't available yet. Continuing to build the most
expensive, most speculative remaining stages (compose-director, qa-director,
final render, interface polish) ahead of knowing the real WhatsApp constraints
(message size limits, webhook timeout behavior, what "the channel" actually
looks like) risks building the wrong thing and burning tokens on rework.

**What this pause does NOT throw away:**
- The core architectural question is answered: **yes, the director pipeline
  can run unattended via the Agent SDK** — edit/research/scene-director all
  completed successfully with no human reviewing intermediate output.
- Three real ASR/transcription bugs were found and are now permanently fixed
  in `tools/directors/edit-director.md` and `qa-director.md` — this benefits
  any future run of this pipeline, WhatsApp-triggered or not.
- `service/` is a working, tested FastAPI + Agent SDK orchestrator for steps
  1–3. Resuming later means picking compose-director back up with a fix
  already applied, not starting from zero.

**To resume:** re-read this file, then continue at "Wire compose-director" —
the retry-resilience fix (see below) has NOT yet been confirmed by a
successful full run; that's the next thing to verify.

## Status

| Step | Stage | Status | Notes |
|---|---|---|---|
| 1 | FastAPI service + upload UI + job.json state machine | ✅ Done | Verified end-to-end: upload → scaffold → status poll → download |
| 2 | edit-director (ffprobe, cut decision, transcribe, CFR encode) | ✅ Done | 3 real bugs found + fixed (see below) |
| 3 | research-director + scene-director (Agent SDK query()) | ✅ Done | Clean on first real test — no bugs found |
| 4 | compose-director (theme, components, speaker-card calibration) | ⏸️ Paused | Blocker root-caused + fixed, fix NOT yet confirmed by a passing run |
| 5 | qa-director (self-refine loop + final render) | ⬜ Not started | |
| 6 | Interface polish (progress UI, result delivery, QA stills) | ⬜ Not started | |

## Blocker hit at Step 4 — root-caused, fix applied, unconfirmed

Test job `dd62f4f8a486` failed partway through **scene-director** (not
compose-director itself — pipeline hadn't reached that stage yet) with:
`Exception: Claude Code returned an error result: success`. Traced to the SDK
source (`claude_agent_sdk/_internal/query.py:852`): the underlying `claude` CLI
subprocess itself emitted a malformed transport message
`{"type": "error", "error": "success"}`, which the SDK unconditionally raises
as a bare exception. This is not caused by anything in our prompts, director
docs, or options — it's a transient CLI/transport-layer glitch (the identical
scene-director call succeeded cleanly in the Step 3 test).

**Fix applied:** `agent_runner.run_stage()` now retries up to 2 additional
times (3 total attempts, 5s backoff) on any transport-level exception from
`query()`. Safe because every stage writes to fixed output paths — a retry
overwrites rather than duplicates. **A full pipeline run with this fix in
place had not finished confirming when work paused** — the next resume step
should re-run the step-4 test end to end before writing any more code.

## Bugs found and fixed (Step 2 — edit-director)

1. **Wrong transcription helper reused.** `video-use`'s `transcribe_one()` adds
   `diarize`+`tag_audio_events` (built for multi-speaker interviews), which
   produced collapsed/degenerate word timestamps on single-speaker footage.
   Switched to a minimal Scribe call matching `edit-director.md`'s own example.
2. **`timestamps_granularity: "word"` is silently required.** Omitting it (as
   the director doc's own inline example does) doesn't error — it just returns
   garbage word timing. Now documented in `edit-director.md` as mandatory.
3. **ASR hallucination at clip boundaries.** Leaving any lead-in/trailing
   silence in the cut caused Scribe to hallucinate subtitle-metadata-style
   words ("音效"/"配音") into the silence. Fixed at the prompt level (keep-segment
   decision now explicitly forbids padding beyond the first/last word) plus a
   narrow boundary-only blocklist in `pack_phrases` as a safety net. Also added
   a max-phrase-duration cap so continuous speech doesn't produce unreadably
   long caption blobs.

All three are documented in `tools/directors/edit-director.md` and
`qa-director.md` so future runs don't rediscover them.

## Known scope gaps (accepted for MVP, not bugs)

- **WhatsApp deferred.** Interface is a local web upload form for now, built as
  a swappable channel adapter per the plan. This is the actual blocker on
  finishing the real goal — see "PAUSED" above.
- **`compose-director.md` only covers `xiaojin-editorial`.** The job brief
  supports both `xiaojin-editorial` and `daja-default` style presets, but only
  the former has a director doc. compose-director always produces
  xiaojin-editorial output regardless of the brief's preset choice.
- **Single job at a time**, local file storage, no auth — demo scope only.
- **Orphaned `claude.exe` subprocesses observed** after test runs (small
  memory footprint, not correctness-affecting). Not yet root-caused; flagged
  for step 6 if it becomes a real problem at higher job volume.

## Cost/timing observed so far (per stage, single test video ~33s)

| Stage | Cost | Duration | Turns |
|---|---|---|---|
| edit | ~$0.25–0.34 | ~60–90s | 3 |
| research | ~$0.21 | ~85–100s | 3 |
| scene | ~$0.53 | ~5 min | 6 |
| compose | unknown — no successful run yet | — | — |

Rough total for a complete edit→scene run: **~$1.00, ~7-8 minutes**, before
compose (expected to be the largest cost/time contributor — max budget was set
to $15/$80-turns as a starting ceiling, untuned).
