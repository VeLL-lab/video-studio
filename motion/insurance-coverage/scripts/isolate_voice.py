"""Isolate/clean the voiceover via ElevenLabs Audio Isolation (removes room noise,
hum, background — keeps speech natural). Reads key from video-studio/.env."""
import os, sys, pathlib, requests

ROOT = pathlib.Path(r"C:\Users\Marvelle\video-studio")
ENV = ROOT / ".env"
IN_WAV = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
OUT_WAV = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else None

key = os.environ.get("ELEVENLABS_API_KEY")
if not key and ENV.exists():
    for line in ENV.read_text(encoding="utf-8").splitlines():
        if line.strip().startswith("ELEVENLABS_API_KEY="):
            key = line.split("=", 1)[1].strip()
if not key:
    sys.exit("no ELEVENLABS_API_KEY")

with open(IN_WAV, "rb") as f:
    resp = requests.post(
        "https://api.elevenlabs.io/v1/audio-isolation",
        headers={"xi-api-key": key},
        files={"audio": (IN_WAV.name, f, "audio/wav")},
        timeout=300,
    )
if resp.status_code != 200:
    sys.exit(f"isolation failed {resp.status_code}: {resp.text[:300]}")

OUT_WAV.write_bytes(resp.content)
print(f"isolated -> {OUT_WAV} ({len(resp.content)//1024} KB)")
