"""
build_data.py — Generate phrase-level captions.json from the clean transcript.

Per edit-director.md Step 3 / 3b: phrase-level (not word-level tokens), each
phrase carries its minimum per-word confidence + a lowConfidenceWords list for
qa-director's factual-accuracy gate.

Run: python build_data.py
"""
import json
from pathlib import Path

PROJECT = Path(__file__).resolve().parent
TRANSCRIPT = PROJECT / "edit" / "transcripts" / "source.json"
CAPTIONS_OUT = PROJECT / "public" / "captions.json"

GAP_THRESHOLD_MS = 400
CONFIDENCE_FLAG_THRESHOLD = -0.5
# This source is a continuous, fluently-spoken English monologue (few natural
# pauses >400ms) — gap-based splitting alone collapsed it to 6 giant multi-clause
# captions (one spanning 7.3s). Added a second pass: any phrase whose spoken
# duration exceeds MAX_PHRASE_MS gets split at the comma nearest its midpoint
# (or the nearest word, if no comma), so no single caption card lingers too long.
MAX_PHRASE_MS = 3200


def _finalize(words):
    text = " ".join(w["text"] for w in words)
    logprobs = [w.get("logprob", 0.0) for w in words]
    low = [w["text"] for w in words if w.get("logprob", 0.0) < CONFIDENCE_FLAG_THRESHOLD]
    return {
        "text": text,
        "startMs": round(words[0]["start"] * 1000),
        "endMs": round(words[-1]["end"] * 1000),
        "confidence": min(logprobs),
        "lowConfidenceWords": low,
    }


def _split_long(words):
    """Recursively split a word list at the comma nearest its midpoint if the
    phrase runs longer than MAX_PHRASE_MS; falls back to nearest word."""
    duration = (words[-1]["end"] - words[0]["start"]) * 1000
    if duration <= MAX_PHRASE_MS or len(words) < 4:
        return [words]

    mid = len(words) // 2
    comma_idx = None
    best_dist = None
    for i, w in enumerate(words[:-1]):  # never split after the last word
        if w["text"].endswith(","):
            dist = abs(i - mid)
            if best_dist is None or dist < best_dist:
                best_dist = dist
                comma_idx = i
    split_at = comma_idx if comma_idx is not None else mid - 1
    split_at = max(0, min(split_at, len(words) - 2))

    left, right = words[: split_at + 1], words[split_at + 1 :]
    return _split_long(left) + _split_long(right)


def build_captions():
    data = json.loads(TRANSCRIPT.read_text(encoding="utf-8"))
    sentences = []
    current = []

    for word in data["words"]:
        if word.get("type") != "word":
            continue
        start = round(word["start"] * 1000)
        if current and (start - round(current[-1]["end"] * 1000)) > GAP_THRESHOLD_MS:
            sentences.append(current)
            current = []
        current.append(word)
        if word["text"].rstrip().endswith((".", "!", "?")):
            sentences.append(current)
            current = []
    if current:
        sentences.append(current)

    phrases = []
    for sent in sentences:
        phrases.extend(_split_long(sent))

    out = [_finalize(words) for words in phrases]

    CAPTIONS_OUT.parent.mkdir(parents=True, exist_ok=True)
    CAPTIONS_OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"captions.json -> {len(out)} phrases")
    flagged = [p for p in out if p["lowConfidenceWords"]]
    if flagged:
        print(f"  {len(flagged)} phrase(s) with low-confidence words — verify against audio:")
        for p in flagged:
            print(f"    [{p['startMs']}-{p['endMs']}ms] \"{p['text']}\" -> {p['lowConfidenceWords']}")


if __name__ == "__main__":
    build_captions()
