# batch-stills.mjs

Renders multiple QA stills from ONE Remotion bundle + ONE headless Chrome instance,
instead of one `npx remotion still` CLI invocation per frame.

## Why

Every `npx remotion still` call pays a full Node start + webpack bundle + Chrome launch
before it renders a single frame. qa-director.md's QA pass typically needs 10-20 stills
per build (one per beat/transition), and mandates running them sequentially (a Windows
webpack-cache race rules out `--parallel`). That means 10-20x the fixed per-call
overhead, serialized.

Benchmarked 2026-07-06 on `motion/robert-raw`, the same 14 frames used in that build's
real QA pass: **80s (CLI, sequential) → 12s (this script)** — a ~6.7x speedup. The ratio
improves further with more frames (setup is ~2s flat; CLI overhead is ~6.4s *per frame*).

Verified pixel-correctness: SSIM 0.965-0.989 against fresh CLI output across all 14
frames, consistently. Visual diff showed only sub-pixel text/blur anti-aliasing edges —
zero difference in layout, position, color, or content (confirmed not a config mismatch;
tried matching `gl` renderer and `forceDeviceScaleFactor`, neither changed the SSIM at
all — this is normal Chrome/Skia rendering non-determinism between separate launches,
not a bug). Safe for QA purposes: layout/timing/overlap/fill checks are unaffected by
sub-pixel noise.

## Usage

Copy `batch-stills.mjs` into the project's `scripts/` folder (same convention as
`cut_source.py` / `build_data.py` — it needs to run from inside the project so its
`@remotion/*` imports resolve against that project's own `node_modules`).

```bash
cd motion/<project>
node scripts/batch-stills.mjs <CompositionId> <outDir> <frame1,frame2,...> [scale=0.5]

# Example — the actual QA pass frame set from a build:
node scripts/batch-stills.mjs RobertRaw out/qa 10,95,600,842,858,1000,1085,1272,1288,1400,1530,1597 0.5
```

Writes `<outDir>/f<N>.png` for each frame, plus `<outDir>/batch-stills-manifest.json`
with per-frame timing.

## When NOT to use it

If you only need 1-2 stills (e.g. a single crop-calibration check), the CLI's `npx
remotion still` is simpler and the setup-cost advantage doesn't matter. This script pays
off once you're doing a real multi-frame QA pass.

## If a future check shows a real discrepancy

A low-SSIM outlier (<0.8) or a diff with solid blocks of difference (not just thin edges)
would indicate an actual bug, not rendering noise — re-verify against
`npx remotion still` for that specific frame before trusting this script's output.
