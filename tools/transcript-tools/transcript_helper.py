#!/usr/bin/env python3
"""
Automates the two most time-consuming manual-arithmetic steps in edit-director.md /
scene-director.md: (1) deciding KEEP_SEGMENTS from word-level gap analysis, and
(2) computing BEATS frame numbers with the "-50, floored by previous phrase end +10"
rule applied correctly for rapid back-to-back enumeration.

Previously done by hand: reading a ~150-word transcript dump line by line, adding up
decimal-second gaps, and re-deriving frame math across many separate tool calls. This
script makes both steps deterministic and reviewable in one run.

Usage:
    python transcript_helper.py gaps <words.json> [--threshold 0.6] [--shorten-to 0.45]
    python transcript_helper.py beats <words.json> <fps> <keywords.json>

`keywords.json` — ordered list of beats to find, e.g.:
    [{"name": "fakeReveal", "keyword": "fake"}, {"name": "realReveal", "keyword": "real"}]
Each beat's keyword is matched against the NEXT occurrence after the previous beat's own
match (so repeated words like "fake"/"real" appearing multiple times resolve to the
right occurrence in spoken order) — pass a `"occurrence": N` field to skip to the Nth
match from the search start point if a beat needs a later occurrence than the default.
"""
import json
import re
import sys


def load_words(path):
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    words = data.get("words", data) if isinstance(data, dict) else data
    return [w for w in words if w.get("type") == "word"]


def analyze_gaps(words, threshold, shorten_to, lead_pad=0.05, trail_pad=None, last_trail_pad=0.08):
    if trail_pad is None:
        trail_pad = shorten_to - lead_pad

    gaps = []
    for i in range(1, len(words)):
        gap = words[i]["start"] - words[i - 1]["end"]
        if gap > 0:
            gaps.append({
                "after_word": words[i - 1]["text"],
                "after_end": words[i - 1]["end"],
                "before_word": words[i]["text"],
                "before_start": words[i]["start"],
                "gap": round(gap, 3),
                "cut_candidate": gap > threshold,
            })

    total_raw_gap_time = sum(g["gap"] for g in gaps if g["cut_candidate"])
    total_after_shorten = sum(shorten_to for g in gaps if g["cut_candidate"])
    saved = total_raw_gap_time - total_after_shorten

    # Build suggested KEEP_SEGMENTS by splitting at every cut_candidate gap.
    segments = []
    seg_start = words[0]["start"] - lead_pad
    for i in range(1, len(words)):
        gap = words[i]["start"] - words[i - 1]["end"]
        if gap > threshold:
            seg_end = words[i - 1]["end"] + trail_pad
            segments.append((round(seg_start, 3), round(seg_end, 3)))
            seg_start = words[i]["start"] - lead_pad
    segments.append((round(seg_start, 3), round(words[-1]["end"] + last_trail_pad, 3)))

    return {
        "gaps": gaps,
        "flagged_cuts": [g for g in gaps if g["cut_candidate"]],
        "total_raw_gap_time_s": round(total_raw_gap_time, 2),
        "estimated_time_saved_s": round(saved, 2),
        "suggested_keep_segments": segments,
        "note": (
            "shorten_to must stay > 0.4s (400ms) so the resulting pause still clears "
            "build_data.py's phrase-break GAP_THRESHOLD_MS — confirmed bug when this "
            "was set to ~0.33s: multiple sentences silently merged into one giant "
            "caption blob. Default here (0.45s) has margin."
        ),
    }


def normalize(text):
    return re.sub(r"[^\w]", "", text).lower()


CLAUSE_ENDERS = (",", ".", ";", ":", "!", "?", '"', "'")


def find_clause_end_s(words, matched_idx, max_lookahead_words=3):
    """Phrase-end for flooring purposes = the end of the CLAUSE (comma/period-delimited),
    not the word alone and NOT the enclosing caption. Using the full caption is wrong
    when several beats' keywords are packed into one caption (e.g. "the yen, the rupee,
    the dollar," all in one phrase) — that over-floors every later beat to the same
    frame instead of staggering them. Using just the matched word alone is too short —
    e.g. "fake" in "this is fake money," should floor the NEXT beat only once "money,"
    is also spoken, not immediately after "fake" itself. The clause (scan forward from
    the matched word until a word ending in punctuation, inclusive) matches both cases
    correctly — confirmed against a hand-verified build (motion/robert-raw) where this
    exact logic reproduced every manually-computed phrase-end frame.

    `max_lookahead_words` is a safety cap: ASR punctuation is not always inserted at a
    real clause boundary (confirmed on a repeat transcription of motion/mrbeast-clip's
    audio — a re-run of Scribe on the IDENTICAL source produced "100 grand a video now
    we're spending" with no comma/period between "video" and "now" at all, where the
    original transcription pass had one there). Without a cap, the scan ran all the way
    to the end of the sentence ("...1.5 million a video.") and floored the NEXT beat
    (budgetNow) past FOOTAGE_END entirely. Capping at a handful of words is a pragmatic
    bound, not a precise linguistic clause detector — if the correct clause genuinely
    needs more than `max_lookahead_words`, pass an explicit override for that beat.
    """
    limit = min(len(words), matched_idx + max_lookahead_words)
    for i in range(matched_idx, limit):
        text = words[i]["text"]
        if text.endswith(CLAUSE_ENDERS):
            return words[i]["end"]
    return words[limit - 1]["end"]


def find_phrase_matches(words, phrase, search_from):
    """Multi-word phrase matching — a keyword like "three to four months" must match a
    CONTIGUOUS run of words, not a single token (confirmed bug: the original single-word
    `keyword in normalize(word)` check silently matched nothing for any multi-word
    keyword, since no single transcript word ever contains a multi-word phrase as a
    substring — every multi-word beat came back "not found" until this was fixed).
    Returns list of (start_idx, end_idx) inclusive ranges.
    """
    tokens = [normalize(t) for t in phrase.split() if normalize(t)]
    n = len(tokens)
    matches = []
    for i in range(search_from, len(words) - n + 1):
        if all(tokens[k] in normalize(words[i + k]["text"]) for k in range(n)):
            matches.append((i, i + n - 1))
    return matches


def compute_beats(words, fps, keyword_specs, lead_frames=50, floor_buffer_frames=10):
    results = []
    search_from = 0
    prev_phrase_end_frame = None

    for spec in keyword_specs:
        name = spec["name"]
        occurrence = spec.get("occurrence", 1)

        matches = find_phrase_matches(words, spec["keyword"], search_from)
        if len(matches) < occurrence:
            results.append({"name": name, "error": f"keyword '{spec['keyword']}' not found"})
            continue
        idx, end_idx = matches[occurrence - 1]
        word = words[idx]

        keyword_frame = round(word["start"] * fps)
        naive_reveal = keyword_frame - lead_frames
        floor = (prev_phrase_end_frame + floor_buffer_frames) if prev_phrase_end_frame is not None else 0
        # Optional manual override for constraints the transcript alone can't express —
        # e.g. "this beat is the first content in a NEW cluster that must wait for the
        # previous cluster's own exit-fade to finish" (a scene-plan/cluster-boundary
        # decision, not a spoken-timing one). Confirmed necessary: in the robert-raw
        # build, "yen" is the first beat of the currencies cluster, which was deliberately
        # held until frame 1128 (when the realvsfake cluster's exit-fade completes) even
        # though the pure keyword/previous-phrase-end floor would allow frame 1096.
        if "min_frame" in spec:
            floor = max(floor, spec["min_frame"])
        reveal = max(naive_reveal, floor)

        # Scan for the clause end from the LAST word of the matched phrase, not the
        # first — a multi-word keyword like "three to four months" should floor the
        # next beat once the whole phrase (+ its clause) has been said, not just "three".
        phrase_end_s = find_clause_end_s(words, end_idx)
        phrase_end_frame = round(phrase_end_s * fps)
        matched_text = " ".join(words[i]["text"] for i in range(idx, end_idx + 1))

        results.append({
            "name": name,
            "keyword": spec["keyword"],
            "matched_word": matched_text,
            "keyword_frame": keyword_frame,
            "naive_reveal_minus50": naive_reveal,
            "floor_from_previous": floor,
            "reveal_frame": reveal,
            "floored": reveal != naive_reveal,
            "phrase_end_frame": phrase_end_frame,
        })

        prev_phrase_end_frame = phrase_end_frame
        search_from = end_idx + 1

    return results


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)

    cmd = sys.argv[1]

    if cmd == "gaps":
        words = load_words(sys.argv[2])
        threshold = float(sys.argv[sys.argv.index("--threshold") + 1]) if "--threshold" in sys.argv else 0.6
        shorten_to = float(sys.argv[sys.argv.index("--shorten-to") + 1]) if "--shorten-to" in sys.argv else 0.45
        report = analyze_gaps(words, threshold, shorten_to)
        print(json.dumps(report, indent=2))
        print(f"\n# {len(report['flagged_cuts'])} gaps flagged for shortening, "
              f"~{report['estimated_time_saved_s']}s estimated savings")
        print("\nKEEP_SEGMENTS = [")
        for s, e in report["suggested_keep_segments"]:
            print(f"    ({s}, {e}),")
        print("]")

    elif cmd == "beats":
        words = load_words(sys.argv[2])
        fps = float(sys.argv[3])
        with open(sys.argv[4], encoding="utf-8") as f:
            keyword_specs = json.load(f)
        results = compute_beats(words, fps, keyword_specs)
        print(json.dumps(results, indent=2))

    else:
        print(__doc__)
        sys.exit(1)


if __name__ == "__main__":
    main()
