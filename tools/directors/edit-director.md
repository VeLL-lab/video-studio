---
name: edit-director
description: Source footage preparation — filler removal, CFR encoding, transcription. Run before scene-director. Outputs a clean source.mp4 ready for Remotion.
---

# Edit Director

Run after research-director, before scene-director. Input: raw footage. Output: clean `source.mp4` + `captions.json`.

## Step 1 — Probe the source

```bash
ffprobe -v quiet -print_format json -show_streams raw.mp4 | python -c "
import json,sys; s=json.load(sys.stdin)['streams']
v=[x for x in s if x['codec_type']=='video'][0]
print(f'FPS: {v[\"r_frame_rate\"]}  Duration: {v.get(\"duration\",\"?\")}s  Size: {v[\"width\"]}×{v[\"height\"]}')
"
```

Record: FPS (25 or 30), duration, dimensions. These go into `timeline.ts` constants.

## Step 2 — Define keep segments

Watch the raw footage. Mark:
- **Gap 1, 2...**: silence gaps, filler, false starts (start_s → end_s to REMOVE)
- **Keep segments**: the clean content (start_s → end_s to KEEP)

Target 60-70% of raw duration. 100% of raw is never clean.

**Never let the first kept segment start before the first spoken word.** Confirmed by
direct testing: leaving even ~1s of lead-in silence/room-tone in the kept range causes
Scribe to hallucinate a garbage word into that silent stretch once it's re-encoded with
a fade-in (Step 2 of `cut_source.py`'s 15ms fade). Snap the first segment's start to the
first word's own timestamp (+ ~50ms padding), never earlier. Same at the tail — no
trailing dead air past the last word (+ ~80ms padding).

**Use `tools/transcript-tools/transcript_helper.py gaps` instead of doing this
arithmetic by hand.** Given the raw word-level transcript JSON, it flags every gap over
a threshold, applies the lead/trail padding rules above automatically, and prints a
ready-to-paste `KEEP_SEGMENTS` list plus an estimated time-saved figure. Validated
against a real build (motion/robert-raw) — reproduced the hand-computed segments
exactly except for genuine filler-word spans (e.g. "um, uh,"), which still need a human/
agent read of the surrounding text to identify — the tool isn't meant to auto-detect
filler, only to remove the tedious gap-threshold math. See its README for usage.

Write `scripts/cut_source.py`:
```python
import subprocess, os

INPUT = "../../raw_demo1/[filename].mp4"
OUTPUT = "public/source.mp4"
FPS = 30  # or 25 — match source

KEEP_SEGMENTS = [
    (0.0,   4.44),   # segment 1
    (6.52,  33.38),  # segment 2 — gaps removed
    (35.26, 38.9),   # segment 3
]

# Build concat list with 15ms audio fades
# -ss BEFORE -i (input seek) + -t (duration) — NOT -ss/-to both after -i. That form,
# combined with afade=t=out, silently zeroes all audio past the fade-out point (video
# keeps playing fine, only audio dies, no ffmpeg warning). Confirmed production bug —
# see CLAUDE-v2.md's ffmpeg gotchas.
segments = []
for i, (start, end) in enumerate(KEEP_SEGMENTS):
    seg = f"/tmp/seg{i}.mp4"
    duration = end - start
    subprocess.run(["ffmpeg","-y","-ss",str(start),"-i",INPUT,"-t",str(duration),
        "-af","afade=t=in:st=0:d=0.015,afade=t=out:st={:.3f}:d=0.015".format(duration-0.015),
        seg], check=True)
    segments.append(seg)

# Write list + concat with CFR re-encode
with open("/tmp/list.txt","w") as f:
    for s in segments: f.write(f"file '{s}'\n")

subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i","/tmp/list.txt",
    "-c:v","libx264","-fps_mode","cfr","-r",str(FPS),"-g",str(FPS),
    "-video_track_timescale",str(FPS*1000),
    "-c:a","aac","-b:a","192k",
    OUTPUT], check=True)

print(f"Done → {OUTPUT}")
```

**CFR re-encode is mandatory.** Concatenated sources have irregular PTS → Remotion throws "No frame found at position N" at frame ~31. The `-fps_mode cfr -r [fps]` flag fixes this.

## Step 3 — Transcribe the CLEAN cut

Transcribe `public/source.mp4` (not the raw). Captions then align to the clean timeline with zero timestamp remapping.

Use ElevenLabs Scribe:
```python
import requests, os, json

api_key = os.environ["ELEVENLABS_API_KEY"]
with open("public/source.mp4","rb") as f:
    resp = requests.post(
        "https://api.elevenlabs.io/v1/speech-to-text",
        headers={"xi-api-key": api_key},
        files={"file": ("source.mp4", f, "video/mp4")},
        data={
            "model_id":"scribe_v1",
            "language_code":"yue",  # yue for Cantonese, en for English
            "timestamps_granularity":"word",  # NOT optional — see warning below
        }
    )
data = resp.json()
```

**`timestamps_granularity: "word"` is mandatory, not a nice-to-have.** Confirmed by
direct testing (service-layer edit-director automation, first unattended run): omitting
this field makes Scribe silently return degenerate word timing — multiple consecutive
words sharing an identical `start == end` timestamp — plus a spurious few-hundred-ms
hallucinated prefix before real speech starts (e.g. garbage characters transcribed from
room tone / lead-in silence). This corrupts `pack_phrases`' gap-detection (Step 3 below),
collapsing what should be 20-35 natural phrases into 3-4 giant multi-sentence blobs.
Symptom to watch for: captions.json has far fewer, far longer entries than expected.

Extract phrase-level captions (NOT word-level tokens):

```python
# Build phrase segments from word-level data
phrases = []
current = {"text":"","startMs":0,"endMs":0,"words":[]}
GAP_THRESHOLD_MS = 400  # new phrase if gap > 400ms between words

for word in data["words"]:
    if word["type"] != "word": continue
    start = int(word["start"] * 1000)
    end   = int(word["end"]   * 1000)
    
    if current["words"] and (start - current["endMs"]) > GAP_THRESHOLD_MS:
        phrases.append({"text":current["text"].strip(),"startMs":current["startMs"],"endMs":current["endMs"]})
        current = {"text":"","startMs":start,"endMs":end,"words":[]}
    
    current["text"] += word["text"]
    current["endMs"] = end
    if not current["words"]: current["startMs"] = start
    current["words"].append(word)

if current["words"]:
    phrases.append({"text":current["text"].strip(),"startMs":current["startMs"],"endMs":current["endMs"]})

with open("public/captions.json","w",encoding="utf-8") as f:
    json.dump(phrases, f, ensure_ascii=False, indent=2)
print(f"Wrote {len(phrases)} phrases")
```

Target: 20-35 phrases for a 35-45s video. If you get 100+ entries, the gap threshold is too small.

### Step 3b — Confidence flagging (catches mid-speech ASR errors)

Each phrase's `confidence` field is the minimum per-word `logprob` Scribe returned for
that phrase (not hardcoded null), and a `lowConfidenceWords` list names the specific
word(s) below a threshold (default -0.5 — see `CONFIDENCE_FLAG_THRESHOLD` in
`edit_director.py`). This exists to catch homophone substitution errors that occur
mid-speech — e.g. a confirmed defect where Cantonese ASR wrote 道师 instead of 導師
(導/道 are both "dou6") — which the boundary-hallucination guard above does NOT cover
(that guard is scoped to garbage words appearing in silence at clip edges, a different
failure mode). Any flagged word must be verified against the audio before it's trusted
in a caption or an on-screen graphic — this is a review aid, not an auto-correction;
qa-director's Factual/textual accuracy criterion gates on unresolved flags.

## Step 4 — Timestamp remapping (if multi-segment concat)

If the clean cut removes internal gaps, spoken timestamps from the raw do NOT align to the clean source. For each removed gap, compute the cumulative shift and subtract from all subsequent timestamps:

```
gap1: raw 4.44s → 6.52s removed → shift = 6.52 - 4.44 = 2.08s (all timestamps after 4.44s: -2.08s)
gap2: raw 33.38s → 35.26s removed → shift += 1.88s (cumulative: -3.96s for timestamps after 33.38s)
```

**Simpler alternative**: transcribe AFTER cutting (Step 3 above). Then no remapping is needed.

## Step 5 — Verify audio level

```bash
ffmpeg -i public/source.mp4 -af volumedetect -f null - 2>&1 | grep -E "mean_volume|max_volume"
```

Voice should read ~-15 to -12 dBFS mean. If it's below -20, add makeup gain:
```bash
ffmpeg -i public/source.mp4 -af "volume=6dB" public/source.mp4
```

## Output

- `public/source.mp4` — CFR-encoded, clean, correct volume
- `public/captions.json` — phrase-level, 20-35 entries, each with `confidence` (min word logprob) and `lowConfidenceWords` (see Step 3b) for downstream QA
- `scripts/cut_source.py` — reproducible (if re-cut is needed)
- Production brief update: add clean duration + FPS confirmed

## Rules

- **Always CFR-encode the final source** — no exceptions
- **Transcribe the clean cut, not the raw** — saves timestamp remapping work
- **phrase-level captions, not word tokens** — word tokens cause `createTikTokStyleCaptions` merge problems
- **Keep target: 60-70% of raw duration** — below 60% loses content, above 70% probably didn't cut enough
- **Language codes**: Cantonese = `yue`, English = `en`, Mandarin = `zh`
