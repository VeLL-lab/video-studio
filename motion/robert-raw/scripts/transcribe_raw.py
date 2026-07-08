import os, sys, json, requests

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
env_path = os.path.join(ROOT, ".env")
env = {}
with open(env_path) as f:
    for line in f:
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip()

api_key = env.get("ELEVENLABS_API_KEY") or os.environ.get("ELEVENLABS_API_KEY")
if not api_key:
    print("No ELEVENLABS_API_KEY found")
    sys.exit(1)

INPUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "..", "..", "raw_demo1", "RobertRaw.mp4")
INPUT = os.path.abspath(INPUT)
lang = sys.argv[1] if len(sys.argv) > 1 else "en"

print(f"Transcribing {INPUT} lang={lang}")
with open(INPUT, "rb") as f:
    resp = requests.post(
        "https://api.elevenlabs.io/v1/speech-to-text",
        headers={"xi-api-key": api_key},
        files={"file": ("RobertRaw.mp4", f, "video/mp4")},
        data={
            "model_id": "scribe_v1",
            "language_code": lang,
            "timestamps_granularity": "word",
        },
        timeout=300,
    )

print("Status:", resp.status_code)
data = resp.json()
out_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "raw_transcript.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

text = data.get("text", "")
print("---TEXT---")
print(text)
print("---")
print("Wrote", out_path)
