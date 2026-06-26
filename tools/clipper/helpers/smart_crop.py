"""Find a face-centered 9:16 crop window for one clip time range.

v1 is deliberately simple: a SINGLE static crop for the whole clip, not
frame-by-frame tracking. Samples frames across [start, end] at --sample-fps,
runs MediaPipe BlazeFace on each, takes the largest face per frame, and uses
the MEDIAN center across samples (robust to one or two bad detections / a
background extra walking through). If no face is found in any sample, falls
back to a centered crop.

No face-detection library is installed system-wide on purpose -- run this via
uv so nothing pollutes the project's Python:

    uv run --python 3.12 --with mediapipe --with opencv-python \
        python helpers/smart_crop.py <video> <start> <end> [-o crop.json]

Output (stdout + optional -o file): JSON with the source dimensions and the
computed crop window in source-pixel coordinates, ready for ffmpeg's
`crop=w:h:x:y`.
"""

from __future__ import annotations

import argparse
import json
import statistics
import sys
from pathlib import Path

# MediaPipe's pip wheel for Windows ships only the newer Tasks API -- the
# legacy `mp.solutions.face_detection` module isn't present (confirmed via
# `dir(mediapipe)` on 0.10.35: no `solutions`, no `python`, only `tasks`).
# So this uses vision.FaceDetector with a locally cached BlazeFace model
# instead of the solutions-style API used in older mediapipe tutorials.
MODEL_PATH = Path(__file__).resolve().parent / "models" / "blaze_face_short_range.tflite"


def sample_face_centers(
    video_path: Path,
    start: float,
    end: float,
    sample_fps: float,
) -> tuple[list[tuple[float, float]], int, int]:
    import cv2
    import mediapipe as mp
    from mediapipe.tasks.python import vision
    from mediapipe.tasks.python.core.base_options import BaseOptions

    if not MODEL_PATH.exists():
        sys.exit(f"face model not found: {MODEL_PATH}")

    detector = vision.FaceDetector.create_from_options(
        vision.FaceDetectorOptions(base_options=BaseOptions(model_asset_path=str(MODEL_PATH)))
    )

    # cv2.VideoCapture needs a native Windows path (no posix-style /c/... prefixes).
    cap = cv2.VideoCapture(str(video_path))
    if not cap.isOpened():
        sys.exit(f"could not open video: {video_path}")

    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    centers: list[tuple[float, float]] = []
    step = 1.0 / sample_fps
    t = start
    while t < end:
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000.0)
        ok, frame = cap.read()
        if not ok:
            t += step
            continue
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
        result = detector.detect(mp_image)
        if result.detections:
            # Largest face by bbox area -- the on-camera speaker, not a
            # background face.
            best = max(
                result.detections,
                key=lambda d: d.bounding_box.width * d.bounding_box.height,
            )
            box = best.bounding_box
            cx = (box.origin_x + box.width / 2) / width
            cy = (box.origin_y + box.height / 2) / height
            centers.append((cx, cy))
        t += step

    cap.release()
    return centers, width, height


def compute_crop(
    width: int,
    height: int,
    cx: float,
    cy: float,
    face_found: bool,
) -> dict:
    """9:16 crop window in source-pixel coords, centered on (cx, cy)."""
    target_w_over_h = 9 / 16

    if width / height > target_w_over_h:
        # Source is wider than 9:16 -- crop width, keep full height.
        crop_h = height
        crop_w = round(height * target_w_over_h)
    else:
        # Source is taller/narrower than 9:16 -- crop height, keep full width.
        crop_w = width
        crop_h = round(width / target_w_over_h)

    x = round(cx * width - crop_w / 2)
    y = round(cy * height - crop_h / 2)
    x = max(0, min(x, width - crop_w))
    y = max(0, min(y, height - crop_h))

    return {
        "source_w": width,
        "source_h": height,
        "crop_w": crop_w,
        "crop_h": crop_h,
        "x": x,
        "y": y,
        "face_center_x": round(cx, 4),
        "face_center_y": round(cy, 4),
        "face_found": face_found,
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="Find a face-centered 9:16 crop window")
    ap.add_argument("video", type=Path)
    ap.add_argument("start", type=float, help="Clip start, seconds (source timeline)")
    ap.add_argument("end", type=float, help="Clip end, seconds (source timeline)")
    ap.add_argument("--sample-fps", type=float, default=2.0)
    ap.add_argument("-o", "--output", type=Path, default=None)
    args = ap.parse_args()

    video = args.video.resolve()
    if not video.exists():
        sys.exit(f"video not found: {video}")

    centers, width, height = sample_face_centers(video, args.start, args.end, args.sample_fps)

    if centers:
        cx = statistics.median(c[0] for c in centers)
        cy = statistics.median(c[1] for c in centers)
        face_found = True
    else:
        # Centered, slight headroom above dead-center (typical talking-head framing).
        cx, cy = 0.5, 0.45
        face_found = False

    result = compute_crop(width, height, cx, cy, face_found)
    result["samples"] = len(centers)

    text = json.dumps(result, indent=2)
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(text)
    print(text)


if __name__ == "__main__":
    main()
