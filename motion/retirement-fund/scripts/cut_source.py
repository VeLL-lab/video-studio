"""
cut_source.py — Build a clean, linear source.mp4 from the raw take.

The raw recording (raw_demo1/RetirementFund.mp4, 88.3s) contains one stumbled
disclosure line, retried twice before the clean take. This script keeps only
the good segments, re-encodes them to a constant 30fps with tiny audio fades
at each join (prevents clicks), and concatenates into a single 0-based clean
clip at public/source.mp4.

After running this, re-transcribe public/source.mp4 so caption timestamps are
aligned to the clean timeline (no remapping needed downstream).

Run:  python scripts/cut_source.py
"""
import subprocess
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1]
RAW = PROJECT.parents[1] / "raw_demo1" / "RetirementFund.mp4"
OUT = PROJECT / "public" / "source.mp4"

# Keep-segments in RAW source seconds (start, end), snapped to word boundaries
# from the ElevenLabs Scribe transcript (../../raw_demo1/retirementfund_edit/
# transcripts/RetirementFund.json), + 50ms lead / 80ms trail padding.
SEGMENTS = [
    (9.669, 58.819),   # "Did you know..." through "...insurance authority guidelines."
    (70.149, 86.839),  # "I, David Chan, am a licensed agent..." (clean take) through "...down below."
    # Drops [58.819, 70.149]: two stumbled retakes of the licensing disclosure
    # ("...Pacific Life l-..." / "I, David Chan a-am...") before the clean take.
]

FADE = 0.03  # 30ms audio fade at each segment edge (Hard Rule 3, video-use SKILL.md)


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
    raw_dur = 88.3
    print(f"Done -> {OUT}  (~{total:.2f}s clean from {raw_dur}s raw = {total/raw_dur*100:.0f}%)")


if __name__ == "__main__":
    main()
