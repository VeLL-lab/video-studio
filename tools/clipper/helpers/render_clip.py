"""Render one highlight clip: trim + crop/scale to 9:16 + burned captions + loudnorm.

Reuses video-use's proven HDR tonemap, grade presets, subtitle force_style and
two-pass loudnorm directly (imported, not duplicated) -- this is new
orchestration on top of existing machinery, not a parallel render pipeline.

Usage:
    python helpers/render_clip.py <source.mp4> <start> <end> -o <out.mp4> \
        [--crop-json crop.json] [--transcript transcript.json] [--grade neutral_punch]
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

# Reused video-use helpers print non-ASCII (e.g. "->") -- guard against the
# default cp1252 Windows console encoding crashing on those prints.
sys.stdout.reconfigure(encoding="utf-8", errors="replace")

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "video-use" / "helpers"))

from grade import get_preset  # noqa: E402
from render import (  # noqa: E402
    SUB_FORCE_STYLE,
    TONEMAP_CHAIN,
    apply_loudnorm_two_pass,
    is_hdr_source,
)

PUNCT_BREAK = set(".,!?;:")


def _srt_timestamp(seconds: float) -> str:
    total_ms = int(round(max(0.0, seconds) * 1000))
    h, rem = divmod(total_ms, 3600_000)
    m, rem = divmod(rem, 60_000)
    s, ms = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def build_clip_srt(transcript_path: Path, start: float, end: float, out_path: Path) -> bool:
    """2-word UPPERCASE chunks, remapped to clip-local time. Returns False if no words."""
    transcript = json.loads(transcript_path.read_text())
    words = [
        w
        for w in transcript.get("words", [])
        if w.get("type") == "word"
        and w.get("start") is not None
        and w.get("end") is not None
        and w["end"] > start
        and w["start"] < end
    ]
    if not words:
        return False

    chunks: list[list[dict]] = []
    current: list[dict] = []
    for w in words:
        text = (w.get("text") or "").strip()
        if not text:
            continue
        current.append(w)
        ends_in_punct = text[-1] in PUNCT_BREAK
        if len(current) >= 2 or ends_in_punct:
            chunks.append(current)
            current = []
    if current:
        chunks.append(current)

    lines: list[str] = []
    for i, chunk in enumerate(chunks, start=1):
        local_start = max(0.0, chunk[0]["start"] - start)
        local_end = max(local_start + 0.1, chunk[-1]["end"] - start)
        text = " ".join((w.get("text") or "").strip() for w in chunk)
        text = re.sub(r"\s+", " ", text).strip().rstrip(",;:").upper()
        lines.append(str(i))
        lines.append(f"{_srt_timestamp(local_start)} --> {_srt_timestamp(local_end)}")
        lines.append(text)
        lines.append("")

    out_path.write_text("\n".join(lines))
    return True


def render_clip(
    source: Path,
    start: float,
    end: float,
    out_path: Path,
    crop: dict | None,
    transcript_path: Path | None,
    grade_name: str,
    work_dir: Path,
) -> None:
    duration = end - start
    out_path.parent.mkdir(parents=True, exist_ok=True)
    work_dir.mkdir(parents=True, exist_ok=True)

    vf_parts: list[str] = []
    if is_hdr_source(source):
        vf_parts.append(TONEMAP_CHAIN)
    if crop:
        vf_parts.append(f"crop={crop['crop_w']}:{crop['crop_h']}:{crop['x']}:{crop['y']}")
    vf_parts.append("scale=1080:1920")

    grade_filter = get_preset(grade_name) if grade_name and grade_name != "none" else ""
    if grade_filter:
        vf_parts.append(grade_filter)

    srt_path = work_dir / f"{out_path.stem}.srt"
    has_subs = False
    if transcript_path and transcript_path.exists():
        has_subs = build_clip_srt(transcript_path, start, end, srt_path)
    if has_subs:
        subs_abs = str(srt_path.resolve()).replace("\\", "/").replace(":", r"\:")
        vf_parts.append(f"subtitles='{subs_abs}':force_style='{SUB_FORCE_STYLE}'")

    vf = ",".join(vf_parts)
    fade_out_start = max(0.0, duration - 0.03)
    af = f"afade=t=in:st=0:d=0.03,afade=t=out:st={fade_out_start:.3f}:d=0.03"

    prenorm = work_dir / f"{out_path.stem}.prenorm.mp4"
    cmd = [
        "ffmpeg", "-y",
        "-ss", f"{start:.3f}",
        "-i", str(source),
        "-t", f"{duration:.3f}",
        "-vf", vf,
        "-af", af,
        "-c:v", "libx264", "-preset", "fast", "-crf", "20",
        "-pix_fmt", "yuv420p", "-r", "30",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-movflags", "+faststart",
        str(prenorm),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

    apply_loudnorm_two_pass(prenorm, out_path, preview=False)
    prenorm.unlink(missing_ok=True)


def main() -> None:
    ap = argparse.ArgumentParser(description="Render one highlight clip")
    ap.add_argument("source", type=Path)
    ap.add_argument("start", type=float)
    ap.add_argument("end", type=float)
    ap.add_argument("-o", "--output", type=Path, required=True)
    ap.add_argument("--crop-json", type=Path, default=None)
    ap.add_argument("--transcript", type=Path, default=None)
    ap.add_argument("--grade", type=str, default="neutral_punch")
    args = ap.parse_args()

    source = args.source.resolve()
    if not source.exists():
        sys.exit(f"source not found: {source}")

    crop = json.loads(args.crop_json.read_text()) if args.crop_json else None
    out_path = args.output.resolve()

    render_clip(
        source=source,
        start=args.start,
        end=args.end,
        out_path=out_path,
        crop=crop,
        transcript_path=args.transcript,
        grade_name=args.grade,
        work_dir=out_path.parent / "_work",
    )
    print(f"done: {out_path} ({out_path.stat().st_size / (1024*1024):.1f} MB)")


if __name__ == "__main__":
    main()
