"""edit-director stage: raw footage -> clean CFR source.mp4 + phrase-level captions.json.

Mostly deterministic (ffprobe/ffmpeg/ElevenLabs), per tools/directors/edit-director.md.
The one judgment call — which segments to keep (removing filler/gaps/false starts) —
runs as a single small, bounded Agent SDK query() rather than a hand-tuned heuristic,
per the video-use/directors philosophy ("the LLM judges, the mechanics are scripted").
"""

from __future__ import annotations

import json
import logging
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import requests

from agent_runner import StageResult, run_stage
from directors_loader import load_director

VIDEO_USE_HELPERS = Path(__file__).parent.parent.parent / "tools" / "video-use" / "helpers"
sys.path.insert(0, str(VIDEO_USE_HELPERS))
from transcribe import extract_audio, load_api_key  # noqa: E402 - reuse audio extraction only

logger = logging.getLogger("edit_director")

GAP_THRESHOLD_MS = 400
MIN_MEAN_VOLUME_DB = -20.0
MAKEUP_GAIN_DB = 6
SCRIBE_URL = "https://api.elevenlabs.io/v1/speech-to-text"


def transcribe_minimal(video_path: Path, api_key: str, language: str, out_path: Path) -> Path:
    """Minimal Scribe call per edit-director.md Step 3 — no diarize, no audio-event
    tagging (those are video-use's multi-speaker-interview extras, not needed for our
    single-speaker talking-head footage).

    `timestamps_granularity: "word"` is NOT optional despite being omitted from
    edit-director.md's inline example — confirmed by direct testing that leaving it
    unset makes Scribe silently return degenerate word timing (multiple consecutive
    words sharing identical start==end) plus a spurious leading-noise hallucination.
    Always pass it explicitly.
    """
    if out_path.exists():
        return out_path
    out_path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        audio_path = Path(tmp) / f"{video_path.stem}.wav"
        extract_audio(video_path, audio_path)
        with audio_path.open("rb") as f:
            resp = requests.post(
                SCRIBE_URL,
                headers={"xi-api-key": api_key},
                files={"file": (audio_path.name, f, "audio/wav")},
                data={
                    "model_id": "scribe_v1",
                    "language_code": language,
                    "timestamps_granularity": "word",
                },
                timeout=1800,
            )
    if resp.status_code != 200:
        raise RuntimeError(f"Scribe returned {resp.status_code}: {resp.text[:500]}")
    out_path.write_text(json.dumps(resp.json(), ensure_ascii=False, indent=2), encoding="utf-8")
    return out_path


def probe_video(path: Path) -> dict:
    out = subprocess.run(
        [
            "ffprobe", "-v", "quiet", "-print_format", "json",
            "-show_streams", str(path),
        ],
        check=True, capture_output=True, text=True,
    )
    streams = json.loads(out.stdout)["streams"]
    v = next(s for s in streams if s["codec_type"] == "video")
    num, den = (v["r_frame_rate"].split("/") + ["1"])[:2]
    fps = round(float(num) / float(den))
    duration = float(v.get("duration") or 0.0)
    return {
        "fps": fps,
        "duration": duration,
        "width": v["width"],
        "height": v["height"],
    }


async def decide_keep_segments(
    job_dir: Path,
    raw_transcript_path: Path,
    raw_duration_s: float,
    target_duration_s: int,
) -> tuple[list[list[float]], StageResult]:
    keep_segments_path = job_dir / "keep_segments.json"
    prompt = f"""\
Raw source duration: {raw_duration_s:.2f}s. User's target final duration: {target_duration_s}s.

The word-level raw transcript (ElevenLabs Scribe JSON) is at:
{raw_transcript_path}

Follow your Step 2 ("Define keep segments") exactly: read the transcript, identify
filler words, false starts, dead air / silence gaps, and repeated takes. Decide the
keep-segments (in RAW source seconds) that produce a clean cut. Target 60-70% of raw
duration unless the user's target_duration_s implies a different ratio — respect
target_duration_s as the primary constraint when the two disagree.

CRITICAL: the first kept segment's start MUST be the first spoken word's own start
timestamp (plus ~50ms padding per Hard Rule 7), never earlier. Do not include any
lead-in dead air / room-tone / silence before the first word — even ~1s of leading
silence has been confirmed to make the downstream ASR hallucinate garbage words into
that silent stretch once it's re-encoded with a fade-in. Same rule at the tail: end
padding ~80ms after the last word, never trailing dead air.

Write your decision to {keep_segments_path} as JSON, exactly this shape (no prose,
no markdown fences, just the JSON file):
{{"segments": [[start_s, end_s], ...], "notes": "one line explaining the cuts"}}

Segments must be sorted, non-overlapping, within [0, {raw_duration_s:.2f}], and each
start snapped to a word boundary from the transcript. Use the Write tool only for
{keep_segments_path} — do not modify any other file.
"""
    result = await run_stage(
        stage_name="edit.keep_segments",
        system_prompt=load_director("edit"),
        prompt=prompt,
        cwd=job_dir,
        allowed_tools=["Read", "Write"],
        max_turns=10,
        max_budget_usd=2.0,
    )
    if not result.success or not keep_segments_path.exists():
        raise RuntimeError(
            f"keep-segment decision failed: subtype={result.subtype} errors={result.errors}"
        )
    data = json.loads(keep_segments_path.read_text(encoding="utf-8"))
    segments = [[float(s), float(e)] for s, e in data["segments"]]
    if not segments:
        raise RuntimeError("agent returned zero keep segments")
    return segments, result


def cut_source(
    raw_video: Path,
    segments: list[list[float]],
    fps: int,
    out_path: Path,
) -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        seg_paths: list[Path] = []
        for i, (start, end) in enumerate(segments):
            seg_path = tmp_dir / f"seg{i}.mp4"
            dur = end - start
            fade_out_start = max(0.0, dur - 0.015)
            subprocess.run(
                [
                    "ffmpeg", "-y", "-i", str(raw_video),
                    "-ss", str(start), "-to", str(end),
                    "-af", f"afade=t=in:st=0:d=0.015,afade=t=out:st={fade_out_start:.3f}:d=0.015",
                    str(seg_path),
                ],
                check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
            )
            seg_paths.append(seg_path)

        list_path = tmp_dir / "list.txt"
        list_path.write_text(
            "\n".join(f"file '{p.as_posix()}'" for p in seg_paths), encoding="utf-8"
        )

        subprocess.run(
            [
                "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(list_path),
                "-c:v", "libx264", "-fps_mode", "cfr", "-r", str(fps), "-g", str(fps),
                "-video_track_timescale", str(fps * 1000),
                "-c:a", "aac", "-b:a", "192k",
                str(out_path),
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )


MAX_PHRASE_MS = 6000
CJK_PUNCT = "。！？，、"

# Boundary-only hallucination guard: ElevenLabs Scribe has been observed (confirmed by
# direct testing on this pipeline) to hallucinate subtitle-metadata-style phrases —
# "音效"(sound effect)/"配音"(dubbing)-type words — right at the very start or end of a
# tightly-trimmed clip, even with zero silence padding. logprob does NOT reliably
# distinguish these from real words (checked directly — real words showed equally low
# scores), so this is a narrow, boundary-only substring blocklist instead. Deliberately
# NOT applied mid-transcript, where these words could appear as legitimate content.
BOUNDARY_HALLUCINATION_TERMS = [
    "音效", "配音", "无人声", "無人聲", "无人", "無人", "字幕", "背景音乐", "背景音樂",
]


BOUNDARY_SEARCH_CHARS = 6  # search within the first/last N chars, not a strict prefix

# Mid-transcript confidence flag: Scribe returns a per-word `logprob`. Sampled real
# transcripts show common words around -0.01 to -0.33 and a confirmed transcription
# error at -2.21 — -0.5 is a starting heuristic that catches the outlier without
# flooding every phrase; tune per project if a take comes back all-flagged or
# never-flagged. This is a REVIEW AID, not proof of error: at clip BOUNDARIES
# specifically, real words have been observed with equally low scores (that's why
# BOUNDARY_HALLUCINATION_TERMS above uses a substring blocklist instead of logprob).
# Mid-transcript, this is the closest signal available to a homophone substitution
# error (e.g. Cantonese 導/道, both "dou6") — flag it for verification against audio,
# don't auto-trust or auto-reject.
CONFIDENCE_FLAG_THRESHOLD = -0.5


def _strip_boundary_hallucination(text: str, from_start: bool) -> str:
    window = text[:BOUNDARY_SEARCH_CHARS] if from_start else text[-BOUNDARY_SEARCH_CHARS:]
    for term in BOUNDARY_HALLUCINATION_TERMS:
        idx = window.find(term)
        if idx == -1:
            continue
        if from_start:
            cut = idx + len(term)
            return text[cut:]
        else:
            cut = len(text) - BOUNDARY_SEARCH_CHARS + idx if len(text) > BOUNDARY_SEARCH_CHARS else idx
            return text[:cut]
    return text


def pack_phrases(transcript_json: dict) -> list[dict]:
    phrases: list[dict] = []
    current = {"text": "", "startMs": 0, "endMs": 0, "words": [], "last_punct_idx": -1}

    def flush():
        logprobs = [w["logprob"] for w in current["words"] if w.get("logprob") is not None]
        low_confidence_words = [
            {"text": w["text"], "logprob": w["logprob"]}
            for w in current["words"]
            if w.get("logprob") is not None and w["logprob"] < CONFIDENCE_FLAG_THRESHOLD
        ]
        phrases.append({
            "text": current["text"].strip(),
            "startMs": current["startMs"],
            "endMs": current["endMs"],
            "timestampMs": current["startMs"],
            "confidence": min(logprobs) if logprobs else None,
            "lowConfidenceWords": low_confidence_words,
        })

    for word in transcript_json.get("words", []):
        if word.get("type") != "word":
            continue
        start = int(word["start"] * 1000)
        end = int(word["end"] * 1000)
        text = word["text"]

        gap_break = current["words"] and (start - current["endMs"]) > GAP_THRESHOLD_MS
        length_break = (
            current["words"]
            and (end - current["startMs"]) > MAX_PHRASE_MS
            and current["last_punct_idx"] >= 0
        )

        if length_break and not gap_break:
            # Split at the last punctuation seen; carry the remainder into the new phrase.
            split_at = current["last_punct_idx"] + 1
            carried = current["words"][split_at:]
            current["words"] = current["words"][:split_at]
            current["text"] = "".join(w["text"] for w in current["words"])
            current["endMs"] = int(current["words"][-1]["end"] * 1000)
            flush()
            current = {
                "text": "".join(w["text"] for w in carried),
                "startMs": int(carried[0]["start"] * 1000) if carried else start,
                "endMs": int(carried[-1]["end"] * 1000) if carried else end,
                "words": carried,
                "last_punct_idx": -1,
            }
        elif gap_break:
            flush()
            current = {"text": "", "startMs": start, "endMs": end, "words": [], "last_punct_idx": -1}

        current["text"] += text
        current["endMs"] = end
        if not current["words"]:
            current["startMs"] = start
        current["words"].append(word)
        if any(ch in CJK_PUNCT for ch in text):
            current["last_punct_idx"] = len(current["words"]) - 1

    if current["words"]:
        flush()

    if phrases:
        phrases[0]["text"] = _strip_boundary_hallucination(phrases[0]["text"], from_start=True).strip()
        phrases[-1]["text"] = _strip_boundary_hallucination(phrases[-1]["text"], from_start=False).strip()
        # Stray connector punctuation left behind after stripping (e.g. a dash that
        # was only there to join real content to the hallucinated tail).
        phrases[0]["text"] = phrases[0]["text"].lstrip("-— ")
        phrases[-1]["text"] = phrases[-1]["text"].rstrip("-— ")
        phrases = [p for p in phrases if p["text"]]
    return phrases


def check_and_fix_audio_level(video_path: Path) -> float:
    out = subprocess.run(
        ["ffmpeg", "-i", str(video_path), "-af", "volumedetect", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    match = re.search(r"mean_volume:\s*(-?\d+\.?\d*)\s*dB", out.stderr)
    mean_db = float(match.group(1)) if match else 0.0

    if mean_db < MIN_MEAN_VOLUME_DB:
        boosted = video_path.with_suffix(".boosted.mp4")
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", str(video_path),
                "-af", f"volume={MAKEUP_GAIN_DB}dB",
                "-c:v", "copy",
                str(boosted),
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        boosted.replace(video_path)
        logger.info("audio boosted +%ddB (mean was %.1fdB)", MAKEUP_GAIN_DB, mean_db)

    return mean_db


async def run_edit_director(
    job_dir: Path, raw_video_path: Path, target_duration_s: int, language: str,
) -> StageResult:
    probe = probe_video(raw_video_path)
    logger.info("probe: %s", probe)

    api_key = load_api_key()
    raw_transcript_path = transcribe_minimal(
        raw_video_path, api_key, language, job_dir / "_raw_transcribe.json",
    )

    segments, decision_result = await decide_keep_segments(
        job_dir, raw_transcript_path, probe["duration"], target_duration_s,
    )
    logger.info("keep segments: %s", segments)

    public_dir = job_dir / "public"
    source_path = public_dir / "source.mp4"
    cut_source(raw_video_path, segments, probe["fps"], source_path)

    clean_transcript_path = transcribe_minimal(
        source_path, api_key, language, job_dir / "_clean_transcribe.json",
    )
    clean_transcript = json.loads(clean_transcript_path.read_text(encoding="utf-8"))
    phrases = pack_phrases(clean_transcript)
    (public_dir / "captions.json").write_text(
        json.dumps(phrases, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    logger.info("packed %d phrases", len(phrases))

    check_and_fix_audio_level(source_path)

    clean_probe = probe_video(source_path)
    (job_dir / "video_meta.json").write_text(
        json.dumps(clean_probe, indent=2), encoding="utf-8"
    )
    logger.info("clean cut probe: %s", clean_probe)

    return decision_result
