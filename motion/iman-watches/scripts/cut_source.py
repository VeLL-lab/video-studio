import subprocess, os, tempfile

INPUT = "../../raw_demo1/ImanGadzhiRaw.mp4"
OUTPUT = "public/source.mp4"
FPS = 30  # source is 60fps; resample to 30 for standard render/file size

# Single continuous segment — this source is already-produced interview footage
# (no filler words, no false starts, natural breath pauses only). Only the lead-in
# silence before the first word (0.18s) is trimmed; tail already ends within 80ms
# of the last word per the word-boundary-snap rule.
KEEP_SEGMENTS = [
    (0.13, 35.30),
]

tmpdir = tempfile.mkdtemp()
segments = []
for i, (start, end) in enumerate(KEEP_SEGMENTS):
    seg = os.path.join(tmpdir, f"seg{i}.mp4")
    subprocess.run(["ffmpeg", "-y", "-i", INPUT, "-ss", str(start), "-to", str(end),
        "-af", "afade=t=in:st=0:d=0.015,afade=t=out:st={:.3f}:d=0.015".format(end - start - 0.015),
        seg], check=True)
    segments.append(seg)

listfile = os.path.join(tmpdir, "list.txt")
with open(listfile, "w") as f:
    for s in segments:
        f.write(f"file '{s}'\n")

subprocess.run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", listfile,
    "-c:v", "libx264", "-fps_mode", "cfr", "-r", str(FPS), "-g", str(FPS),
    "-video_track_timescale", str(FPS * 1000),
    # Loudness normalization folded into this single pass (not a second remux
    # afterward) — a separate loudnorm remux with -c:v copy reintroduced irregular
    # PTS and crashed the Remotion compositor at frame 21 with "No frame found at
    # position" (the exact bug CFR-encoding is meant to prevent).
    "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
    "-c:a", "aac", "-b:a", "192k",
    OUTPUT], check=True)

print(f"Done -> {OUTPUT}")
