import subprocess, os, tempfile

INPUT = "../../raw_demo1/MrBeastRaw.mp4"
OUTPUT = "public/source.mp4"
FPS = 30  # source is 29.97 (NTSC); resample to clean 30

# Real filler removal this time (unlike chris-quote/iman-watches, which were already
# clean produced takes) — raw transcript word gaps showed actual "like," "uh," and a
# false start "th-". Keep segments below snap to word boundaries around each cut:
#   removed: "like," + "th-" (4.18-4.74s, filler + false start before "they sit in ideation")
#   removed: "like" (10.42-10.56s, verbal tic before "one to two months")
#   removed: "uh," (11.66-11.70s, filler before "coming up with the idea")
#   removed: "like" (16.60-16.86s, verbal tic before "three weeks editing")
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
    # -ss BEFORE -i (input seek) + -t (duration), NOT -ss/-to both after -i.
    # Confirmed bug: -ss/-to both after -i, combined with an afade=out filter,
    # silently zeroes all audio past the fade-out point (video keeps playing fine —
    # only audio dies). Caught via qa-director's "caption completeness vs. video
    # duration" check when Scribe's transcript ended at 6s of a 22s clip. This
    # input-seek + -t form does not reproduce it.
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
