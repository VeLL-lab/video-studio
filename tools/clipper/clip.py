"""Orchestrator: clips.json -> rendered, captioned, face-cropped vertical clips.

See SKILL.md for the full workflow (transcribe -> pack -> pick highlights ->
this). This script only does the mechanical part: for each entry in
clips.json, find a face-centered 9:16 crop (if the source is landscape) and
render the final clip.

Usage:
    python clip.py <edit-dir>/clips.json
    python clip.py <edit-dir>/clips.json --crop-override 01:0.3:0.4
    python clip.py <edit-dir>/clips.json --no-face-detect   # center-crop only
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

HELPERS = Path(__file__).resolve().parent / "helpers"
VIDEO_USE_HELPERS = Path(__file__).resolve().parents[1] / "video-use" / "helpers"
sys.path.insert(0, str(VIDEO_USE_HELPERS))

from render import is_portrait_source  # noqa: E402

from helpers.smart_crop import compute_crop  # noqa: E402
from helpers.render_clip import render_clip  # noqa: E402


def run_face_detect(source: Path, start: float, end: float, out_json: Path) -> dict:
    cmd = [
        "uv", "run", "--python", "3.12",
        "--with", "mediapipe", "--with", "opencv-python",
        "python", str(HELPERS / "smart_crop.py"),
        str(source), str(start), str(end),
        "-o", str(out_json),
    ]
    print(f"  face-detecting [{start:.1f}-{end:.1f}]s ...")
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL)
    return json.loads(out_json.read_text())


def main() -> None:
    ap = argparse.ArgumentParser(description="Render all clips from a clips.json manifest")
    ap.add_argument("clips_json", type=Path)
    ap.add_argument(
        "--crop-override",
        action="append",
        default=[],
        metavar="ID:CX:CY",
        help="Hard-set normalized face center for a clip id, e.g. 01:0.3:0.4. Repeatable.",
    )
    ap.add_argument("--no-face-detect", action="store_true", help="Skip detection, center-crop only")
    ap.add_argument("--grade", type=str, default="neutral_punch")
    args = ap.parse_args()

    clips_json = args.clips_json.resolve()
    if not clips_json.exists():
        sys.exit(f"not found: {clips_json}")

    overrides: dict[str, tuple[float, float]] = {}
    for spec in args.crop_override:
        clip_id, cx, cy = spec.split(":")
        overrides[clip_id] = (float(cx), float(cy))

    manifest = json.loads(clips_json.read_text())
    edit_dir = clips_json.parent
    project_dir = edit_dir.parent
    source = (edit_dir / manifest["source"]).resolve()
    if not source.exists():
        source = (project_dir / manifest["source"]).resolve()
    if not source.exists():
        sys.exit(f"source video not found (tried relative to edit-dir and project-dir): {manifest['source']}")

    transcript_path = edit_dir / "transcripts" / f"{source.stem}.json"
    if not transcript_path.exists():
        print(f"warning: no transcript at {transcript_path} -- clips will render without captions")
        transcript_path = None

    clips_dir = project_dir / "clips"
    clips_dir.mkdir(parents=True, exist_ok=True)
    crop_cache_dir = clips_dir / "_crop_cache"

    landscape = not is_portrait_source(source)
    results = []

    for entry in manifest["clips"]:
        cid = entry["id"]
        start, end = float(entry["start"]), float(entry["end"])
        slug = entry.get("slug", cid)
        out_path = clips_dir / f"{cid}_{slug}.mp4"
        print(f"[{cid}] {entry.get('title', slug)}  {start:.1f}-{end:.1f}s")

        crop = None
        if landscape:
            if cid in overrides:
                cx, cy = overrides[cid]
                crop = compute_crop(*_source_dims(source), cx=cx, cy=cy, face_found=False)
            elif args.no_face_detect:
                crop = compute_crop(*_source_dims(source), cx=0.5, cy=0.45, face_found=False)
            else:
                crop_cache_dir.mkdir(parents=True, exist_ok=True)
                crop = run_face_detect(source, start, end, crop_cache_dir / f"{cid}.json")

        render_clip(
            source=source,
            start=start,
            end=end,
            out_path=out_path,
            crop=crop,
            transcript_path=transcript_path,
            grade_name=args.grade,
            work_dir=clips_dir / "_work",
        )
        results.append({"id": cid, "file": out_path.name, "start": start, "end": end,
                         "title": entry.get("title"), "crop": crop})

    (clips_dir / "manifest.json").write_text(json.dumps(results, indent=2))
    print(f"\n{len(results)} clip(s) -> {clips_dir}")


def _source_dims(source: Path) -> tuple[int, int]:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0",
         "-show_entries", "stream=width,height", "-of", "csv=p=0", str(source)],
        capture_output=True, text=True, check=True,
    )
    w, h = map(int, out.stdout.strip().split(","))
    return w, h


if __name__ == "__main__":
    main()
