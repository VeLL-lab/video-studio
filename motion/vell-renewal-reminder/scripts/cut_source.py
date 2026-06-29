"""
cut_source.py — Build a clean, linear source.mp4 from the raw take.

The raw recording (raw_demo1/DavidPacificLife.mp4, 64.5s) contains three
stumbles/retakes. This script keeps only the good segments, re-encodes them
to a constant 30fps with tiny audio fades at each join (prevents clicks), and
concatenates into a single 0-based clean clip at public/source.mp4.

After running this, re-transcribe public/source.mp4 so caption timestamps are
aligned to the clean timeline (no remapping needed downstream).

Run:  python scripts/cut_source.py
"""
import subprocess
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1]
RAW = PROJECT.parents[1] / "raw_demo1" / "DavidPacificLife.mp4"
OUT = PROJECT / "public" / "source.mp4"

# Keep-segments in RAW source seconds (start, end). See README for rationale.
SEGMENTS = [
    (3.85, 14.85),   # Hi there ... 28th of July.
    (19.25, 26.70),  # your current plan ... $8,400.   (drops "one point ha- uh")
    (31.88, 47.14),  # I've put the full breakdown ... your rate.  (drops 1st take + trailing "If")
    (51.18, 54.35),  # If you have any questions, just WhatsApp me directly,  (drops "I-")
    (54.90, 62.95),  # or scan the QR code below ... Take care.   (drops "s-")
]

FADE = 0.015  # 15ms audio fade at each segment edge


def build_filter() -> str:
    parts = []
    for i, (s, e) in enumerate(SEGMENTS):
        dur = e - s
        fade_out_st = max(0.0, dur - FADE)
        parts.append(f"[0:v]trim={s}:{e},setpts=PTS-STARTPTS[v{i}]")
        parts.append(
            f"[0:a]atrim={s}:{e},asetpts=PTS-STARTPTS,"
            f"afade=t=in:st=0:d={FADE},afade=t=out:st={fade_out_st:.3f}:d={FADE}[a{i}]"
        )
    concat_inputs = "".join(f"[v{i}][a{i}]" for i in range(len(SEGMENTS)))
    parts.append(f"{concat_inputs}concat=n={len(SEGMENTS)}:v=1:a=1[v][a]")
    return ";".join(parts)


def main():
    assert RAW.exists(), f"raw not found: {RAW}"
    OUT.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg", "-y", "-i", str(RAW),
        "-filter_complex", build_filter(),
        "-map", "[v]", "-map", "[a]",
        "-r", "30",
        # Force constant frame rate + regular GOP so Remotion's compositor can
        # seek to any frame (avoids "No frame found at position" on concat joins).
        "-fps_mode", "cfr",
        "-g", "30",
        "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p",
        "-video_track_timescale", "30000",
        "-c:a", "aac", "-b:a", "192k",
        str(OUT),
    ]
    print("Running ffmpeg with", len(SEGMENTS), "segments...")
    subprocess.run(cmd, check=True)
    total = sum(e - s for s, e in SEGMENTS)
    print(f"Done -> {OUT}  (~{total:.2f}s clean from 64.55s raw = {total/64.55*100:.0f}%)")


if __name__ == "__main__":
    main()
