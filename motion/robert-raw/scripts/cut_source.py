import subprocess, os, tempfile

INPUT = "../../raw_demo1/RobertRaw.mp4"
OUTPUT = "public/source.mp4"
FPS = 30  # source is already exactly 30/1

# Found footage (Robert Kiyosaki, "fake money vs real money / silver" clip) — single
# continuous take, very few actual verbal fillers (one "um, uh," at 9.8-10.4s). His
# speaking style otherwise uses long dramatic pauses (0.6-1.4s) between thoughts, which
# is authentic delivery, not filler — so this cut does NOT try to hit the 60-70% target
# by aggressively closing every gap (that would butcher his cadence). Instead:
#   - the one genuine filler ("um, uh,") is removed outright
#   - the 15 pauses longer than 0.6s are shortened to ~0.45s (still a perceptible beat,
#     just tighter for short-form pacing) by keeping ~0.40s of trailing silence after
#     the previous word and ~0.05s of lead-in before the next. 0.45s is a deliberate
#     floor, not just "snappier" — it must clear build_data.py's GAP_THRESHOLD_MS=400ms
#     phrase-break threshold with margin, or the shortened pause disappears from the
#     packer's view and multiple sentences collapse into one giant caption blob
#     (confirmed: an earlier pass at ~0.33s produced only 9 phrases for a 50s video,
#     several spanning 15-20s, vs. the 20-35-phrase target).
#   - pauses under 0.6s are left untouched (part of natural cadence)
# Result: 60.1s raw -> ~51.6s clean (~86% kept) — a modest trim justified by how little
# actual filler exists, matching the mrbeast-clip precedent of "don't force 60-70% on an
# already-clean take."
KEEP_SEGMENTS = [
    (0.29,  4.92),   # "Now my, my advice ... in the world today."
    (5.15,  7.42),   # "It's called silver. Okay."
    (7.75,  9.90),   # "And the reason I say that is because,"  [um, uh, removed next]
    (10.38, 12.42),  # "I study history a lot."
    (13.21, 14.90),  # "This here is fake money."
    (15.83, 19.36),  # "I would never work for this stuff. It's good as toilet paper."
    (20.15, 31.40),  # "So the biggest investment ... 'No,' they say, 'this.'"
    (31.73, 33.46),  # ["No," they say] "this."
    (34.07, 37.08),  # "You see, they don't know the difference between this is fake money,"
    (37.43, 38.78),  # "this is real money."
    (38.97, 40.80),  # "And this here is gold."
    (41.57, 42.68),  # "Real money,"
    (42.93, 43.98),  # "fake money."
    (44.37, 49.72),  # "So the yen, the rupee, the dollar, the peso, all fake."
    (50.43, 54.06),  # "So when I was nine or 10 years old, I started finding that out."
    (54.41, 57.24),  # "I said, 'How come they don't teach us money at school?'"
    (57.85, 60.04),  # "Well, they don't want you to know it's fake."
]

# -ss BEFORE -i (input seek) + -t (duration), NOT -ss/-to both after -i. Confirmed bug
# (see CLAUDE-v2.md): that combined with an afade=out filter silently zeroes all audio
# past the fade-out point in the concatenated output while video keeps playing fine.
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
