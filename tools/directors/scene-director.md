---
name: scene-director
description: Transcript → section map → beat schedule. Converts the research brief into a precise frame-level production plan before any code is written.
---

# Scene Director

Run after research-director. Input: `production-brief.md` + transcript JSON. Output: `scene-plan.md` with exact frame numbers for every overlay event.

## Purpose

Every overlay card must be anchored to a spoken word, not estimated. The scene plan is the contract between production and composition — if a frame number is wrong here, nothing downstream will be correct.

## Process

### Step 1 — FPS and frame math
Confirm the source video FPS (from ffprobe). All frame numbers are absolute (from 0 at the start of the clean-cut source).

```
VIDEO SPEC
─────────────────────────────────────────────────────────
Source: [filename]
Duration: [Xs clean cut]
FPS: [25 or 30]
Total frames: [duration × fps]
Canvas: 1080×1920 (9:16 portrait)
```

### Step 2 — Section boundaries → chapter frames
Map each content-map section to its start frame. Frame = (timestamp_seconds × fps).

```
CHAPTERS
─────────────────────────────────────────────────────────
0         INTRO      (speaker card large, title overlay)
[frame]   SECTION 1  name in zh + en
[frame]   SECTION 2  ...
[frame]   CTA        always last section, ~10% of duration
```

Max 4 chapters. CTA section starts when speaker pivots to "contact me" / "leave a comment" / "renew now".

### Step 3 — Beat schedule
For every data point and key phrase from the research brief, find the spoken-word start frame from the transcript JSON.

**Critical rule: pull the overlay start 50 frames BEFORE the keyword frame**, so the card lands visually on the beat rather than lagging behind. This was the most common QA failure in previous builds.

```
BEAT SCHEDULE
─────────────────────────────────────────────────────────
[keyword]       spoken at frame [N]    overlay starts at [N-50]
[keyword]       spoken at frame [N]    overlay starts at [N-50]
...
```

For the beat frame: use `transcript.words.find(w => w.word includes "[keyword]").start × fps`.

### Step 4 — Zone allocation
For each section, define what occupies the content zone (below speaker card, above caption zone).

Speaker card occupies y=100–820 during workflow mode (720px height). Content zone is y=840–1800 (960px). Caption zone is always y=1830 (bottom=90). BrandBar at y=1848. These are pinned — do not move them.

For each section, decide:
| Zone type | Use when | Components |
|---|---|---|
| Info card cluster | Data-heavy section | 2–4 pill rows, spring stagger |
| Step cards | Process/workflow section | 4 tall cards with icon+title+sub |
| Big text hero | CTA, single message | 76px+ question text + terracotta pill |
| Concept reveal | Topic intro | Typing animation + pipeline chips |
| Outro | After footage end | Name card + role + CTA pill on cream |

Content must fill ≥80% of the zone at the section midpoint frame. If a zone will be <80% filled, flag it here for additional elements.

### Step 5 — Overlay card spec
For each info card cluster, specify the exact rows:

```
CLUSTER: [id]
  start: [frame]    end: [frame]
  title.zh: "..."   title.en: "..."
  rows:
    - zh: "..."  en: "..."  value: "..."  unit: "..."  tone: [accent|good|bad|normal]
    - ...
  warn: [true if danger/urgency styling]
```

### Step 6 — Output: `scene-plan.md`

Write a complete plan with:
1. Video spec
2. Chapter list (zh/en/frame)
3. Beat schedule (all keyword frames, all overlay start frames)
4. Zone allocation per section
5. Cluster specs for all data overlays
6. Outro design (cream bg, name, role, CTA)

This file becomes the source of truth for `src/generated/timeline.ts`.

## Rules

- **Never estimate frame numbers** — always derive from transcript timestamps
- **Always pull overlays 50 frames early** — tested and confirmed across dajaai-walking and renewal builds
- **CTA section must include a terracotta pill** — question text alone leaves 400-500px empty
- **Outro is always cream background** — no frozen video, no dark overlay
- **ComplianceBar (if regulatory content)** — must be persistent every frame from f0
- **Maximum 4 chapters** — more breaks the ChapterNav layout at 1080px width
