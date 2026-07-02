# DAJA AI — Director Skills

OpenMontage-inspired director architecture adapted for the DAJA AI video production stack.

## Pipeline Order

```
1. edit-director.md      Raw footage → clean source.mp4 + captions.json
2. research-director.md  Content brief — sections, data points, tone
3. scene-director.md     Transcript → frame-level beat schedule + cluster specs
4. compose-director.md   Style codex — read before writing any TSX
5. qa-director.md        6-criteria rubric + self-refine loop (run before every render)
```

## How to use

Before starting any new video project, read each director in order. Each one is a reference document — not a script, not a prompt. You internalize the rules in each director before executing that stage.

Key difference from a plain CLAUDE.md:
- **Staged loading**: only the relevant director is read per stage, reducing context waste
- **Explicit contracts**: each director defines inputs, outputs, and non-negotiable rules
- **Failure modes documented**: every rule includes the failure it prevents

## Reference implementations

- `motion/vell-renewal-reminder/` — first confirmed full xiaojin-editorial build (English, 9:16, 45s)
- `motion/dajaai-walking/` — second build (Cantonese, 9:16, 38s) with karaoke captions

## Stack

| Tool | Use |
|---|---|
| Remotion | Composition + rendering |
| ElevenLabs Scribe | Transcription (yue/en/zh) |
| FFmpeg | CFR encoding, concat, audio grade |
| video-use | Filler word removal (optional) |
| Pexels/Archive.org | Free b-roll retrieval (optional) |
