# transcript_helper.py

Automates the two most time-consuming manual-arithmetic steps in edit-director.md /
scene-director.md, which previously ate many separate tool calls of hand-scanning a
transcript dump and adding up decimal-second gaps / frame numbers by hand.

Validated 2026-07-06 against `motion/robert-raw` (a real, already-shipped build): both
subcommands were run against that project's actual transcript and produced results
matching the hand-computed `cut_source.py`/`timeline.ts` values exactly (8/8 exact
frame matches on `beats`, see "Known limitations" below for the one case that needs a
manual input).

## `gaps` — KEEP_SEGMENTS suggestion

```bash
python transcript_helper.py gaps <words.json> [--threshold 0.6] [--shorten-to 0.45]
```

`words.json` = the raw ElevenLabs Scribe response (or any `{"words": [...]}` /
plain-list JSON with `{type, text, start, end}` in seconds).

Flags every gap longer than `--threshold` seconds as a cut candidate, shortens it to
`--shorten-to` seconds (default 0.45 — this floor matters: it must clear
`build_data.py`'s `GAP_THRESHOLD_MS=400` phrase-break threshold with margin, confirmed
via a real bug where 0.33s pauses silently merged multiple sentences into one giant
caption blob), and prints a ready-to-paste `KEEP_SEGMENTS` list plus an estimated
time-saved figure.

**Does not detect filler words** ("um", "uh", "like" used as a verbal tic) — that's a
semantic judgment call, not a gap-timing one. Read the flagged cuts' surrounding text
and manually split a segment further if a genuine filler needs excising (the gap-based
segments already give you 90%+ of the arithmetic; only the filler-specific splits need
a human/agent decision on top).

## `beats` — frame-accurate reveal timing

```bash
python transcript_helper.py beats <words.json> <fps> <keywords.json>
```

`keywords.json` = an ordered list of the beats you want, in spoken order:
```json
[
  {"name": "fakeReveal", "keyword": "fake"},
  {"name": "realReveal", "keyword": "real"},
  {"name": "yen", "keyword": "yen", "min_frame": 1128}
]
```

For each beat: finds the keyword's spoken frame, computes `keyword_frame - 50`, and
floors it at `(previous beat's own clause end) + 10` — the clause (comma/period-
delimited), not the word alone and not the enclosing caption. This distinction matters:
using the word alone under-floors (doesn't wait for the rest of the clause to finish);
using the caption over-floors when several beats share one long caption (e.g. "the yen,
the rupee, the dollar," are three separate clauses in one caption — flooring all three
by the caption's end would collapse them onto the same frame instead of staggering
them, which is the bug an earlier version of this script had).

- `"occurrence": N` — if a keyword appears earlier in the transcript than the beat you
  actually mean (e.g. "fake" said once in the intro, then again later at the real
  reveal), skip to the Nth match from the current search position.
- `"min_frame": N` — manual floor override for constraints the transcript alone can't
  express (see "Known limitations").

## Fixed since the first validation pass (found during a second real build, motion/mrbeast-redo)

- **Multi-word keywords now work.** `"keyword": "three to four months"` originally
  matched nothing — the check compared the whole phrase against a single transcript
  word's text, which never contains a multi-word phrase as a substring. Fixed with
  `find_phrase_matches`: slides a window across consecutive words and matches each
  token in sequence. Confirmed necessary: every multi-word beat in mrbeast-redo's
  keyword list came back "not found" until this was fixed.
- **Clause-end scan now capped at 3 words.** Re-transcribing the *same* audio a second
  time (mrbeast-redo vs. the original mrbeast-clip) produced different ASR punctuation —
  a comma that existed between two clauses in one pass was simply absent in the other
  ("100 grand a video now we're spending..." with no punctuation at all between "video"
  and "now"). Without a cap, the clause-end scan ran all the way to the end of the
  sentence looking for the next punctuation mark, over-flooring the following beat past
  `FOOTAGE_END` entirely. `max_lookahead_words=3` bounds this — a pragmatic cap, not a
  precise clause detector. Regression-tested against the original 8/8 robert-raw values
  after this change: all still exact matches.
- **Takeaway: ElevenLabs Scribe is not perfectly deterministic across separate calls on
  identical audio** — both word timing AND word choice/punctuation can vary slightly
  run to run. Keyword specs must match the ACTUAL transcribed text for that specific
  run (read the real transcript before writing `keywords.json`, don't assume it'll say
  exactly what a previous run said), and the clause-end heuristic needs the cap above
  precisely because punctuation placement isn't reliable.

## Known limitations (need a manual input, by design)

The **previous-beat-phrase-end floor** only knows about spoken timing. It does NOT know
about **cluster/screen-position handoffs** — e.g. "this beat is the first content of a
new visual cluster that must wait for the PREVIOUS cluster's own exit-fade to finish,"
which is a scene-plan design decision (see `feedback_sequential_handoffs` /
qa-director.md), not something inferable from the transcript. When a beat is the first
one in a new cluster occupying the same screen region as a previous cluster, pass
`"min_frame"` set to that cluster-transition's completion frame. Confirmed in the
robert-raw validation: `yen` (first beat of the currencies cluster) needed
`"min_frame": 1128` to match the hand-computed value — without it the script correctly
computes the *spoken-timing* floor (1096) but that's earlier than the cluster's exit-
fade completion, which the transcript has no way of knowing about.
