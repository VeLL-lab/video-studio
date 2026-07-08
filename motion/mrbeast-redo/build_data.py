import os, sys, json, requests

env = {}
with open(os.path.join("..", "..", ".env")) as f:
    for line in f:
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip()

api_key = env.get("ELEVENLABS_API_KEY") or os.environ.get("ELEVENLABS_API_KEY")

TRANSCRIPT_CACHE = "edit/transcripts/source.json"

if os.path.exists(TRANSCRIPT_CACHE):
    print(f"Using cached transcript {TRANSCRIPT_CACHE}")
    with open(TRANSCRIPT_CACHE, encoding="utf-8") as f:
        data = json.load(f)
else:
    print("Transcribing public/source.mp4 ...")
    with open("public/source.mp4", "rb") as f:
        resp = requests.post(
            "https://api.elevenlabs.io/v1/speech-to-text",
            headers={"xi-api-key": api_key},
            files={"file": ("source.mp4", f, "video/mp4")},
            data={"model_id": "scribe_v1", "language_code": "en", "timestamps_granularity": "word"},
            timeout=300,
        )
    data = resp.json()
    os.makedirs(os.path.dirname(TRANSCRIPT_CACHE), exist_ok=True)
    with open(TRANSCRIPT_CACHE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"Wrote {TRANSCRIPT_CACHE}")

GAP_THRESHOLD_MS = 300
MAX_PHRASE_MS = 3500  # force a break even without a qualifying gap — this transcription
# pass has almost no natural pauses in its back half (max gap 221ms across ~30 words),
# so gap-only splitting produced a single ~9s caption block covering half the video,
# which visually overlapped the BUDGET section's InfoCard (caught via QA still, f600).
CONFIDENCE_FLAG_THRESHOLD = -0.5

phrases = []
current = None
for word in data["words"]:
    if word["type"] != "word":
        continue
    start = int(round(word["start"] * 1000))
    end = int(round(word["end"] * 1000))
    logprob = word.get("logprob", 0.0)
    if current is not None and (
        (start - current["endMs"]) > GAP_THRESHOLD_MS
        or (end - current["startMs"]) > MAX_PHRASE_MS
    ):
        phrases.append(current)
        current = None
    if current is None:
        current = {"text": "", "startMs": start, "endMs": end, "_minLogprob": logprob, "_lowWords": []}
    current["text"] = (current["text"] + " " + word["text"]).strip() if current["text"] else word["text"]
    current["endMs"] = end
    if logprob < current["_minLogprob"]:
        current["_minLogprob"] = logprob
    if logprob < CONFIDENCE_FLAG_THRESHOLD:
        current["_lowWords"].append(word["text"])
if current is not None:
    phrases.append(current)

out_phrases = [{
    "text": p["text"], "startMs": p["startMs"], "endMs": p["endMs"],
    "confidence": round(p["_minLogprob"], 3), "lowConfidenceWords": p["_lowWords"],
} for p in phrases]

with open("public/captions.json", "w", encoding="utf-8") as f:
    json.dump(out_phrases, f, ensure_ascii=False, indent=2)

print(f"Wrote {len(out_phrases)} phrases to public/captions.json")
for p in out_phrases:
    flag = f"  <-- LOW CONF: {p['lowConfidenceWords']}" if p["lowConfidenceWords"] else ""
    print(f"  [{p['startMs']:>6}-{p['endMs']:>6}] {p['text']}{flag}")
