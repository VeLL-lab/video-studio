import subprocess, os, tempfile

INPUT = "../../raw_demo1/MrBeastRaw.mp4"
OUTPUT = "public/source.mp4"
FPS = 30  # source is 29.97 (NTSC); resample to clean 30

# Filler removal: raw transcript word gaps showed actual "like," "uh," and a false start
# "th-". These are SPECIFIC WORDS to excise, not long dramatic pauses to shorten — tried
# tools/transcript-tools/transcript_helper.py's `gaps` command here first (as a speed
# test) and it does NOT generalize to this case: it's tuned for shortening long pauses
# (validated on motion/robert-raw, which had almost no real filler), and with a threshold
# low enough to catch these small filler-adjacent gaps it produced OVERLAPPING segments
# (some real gaps were smaller than shorten_to, so "shortening" them actually lengthened
# them past the next segment's start). Filler-word excision needs a human/agent read of
# the actual words, same limitation already documented in that tool's README. Reused the
# already-validated, already-shipped segments below rather than re-deriving.
KEEP_SEGMENTS = [
    (0.169, 4.000),    # "We work on videos probably three to four months in advance, but before that,"
    (4.859, 10.400),   # "they sit in ideation... for a month or two. So from start to... uploaded it's probably"
    (10.619, 11.259),  # "one to two months,"
    (11.800, 16.559),  # "coming up with the idea, three to four months working on the idea, ...filming, and then"
    (16.879, 24.159),  # "three weeks editing. So probably five months... 100 grand a video... 1.5 million a video."
]

tmpdir = tempfile.mkdtemp()
segments = []
for i, (start, end) in enumerate(KEEP_SEGMENTS):
    seg = os.path.join(tmpdir, f"seg{i}.mp4")
    duration = end - start
    subprocess.run(["ffmpeg", "-y", "-ss", str(start), "-i", INPUT, "-t", str(duration),
        "-af", "afade=t=in:st=0:d=0.015,afade=t=out:st={:.3f}:d=0.015".format(duration - 0.015),
        seg], check=True)
    segments.append(seg)

listfile = os.path.join(tmpdir, "list.txt")
with open(listfile, "w") as f:
    for s in segments:
        f.write(f"file '{s}'\n")

subprocess.run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", listfile,
    "-c:v", "libx264", "-fps_mode", "cfr", "-r", str(FPS), "-g", str(FPS),
    "-video_track_timescale", str(FPS * 1000),
    "-af", "loudnorm=I=-12:TP=-1.5:LRA=11",
    "-c:a", "aac", "-b:a", "192k",
    OUTPUT], check=True)

print(f"Done -> {OUTPUT}")
