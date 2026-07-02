import React from "react";
import { Easing, interpolate, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { COLOR, BRAND } from "../theme";
import { FOOTAGE_END, OUTRO_FROM, S_COVERAGE } from "../generated/timeline";

// Intro: portrait 960×1700, full portrait — objPos 18% from top of source
// Workflow: 1000×900 card; David's face sits at ~51% of the portrait source.
//   objPos=61% centers the 431px window on his face while showing chest/shoulders below.
const INTRO    = { x: 60, y: 100, w: 960,  h: 1700, objPos: 18 };
const WORKFLOW = { x: 40, y: 100, w: 1000, h: 900,  objPos: 61 };

function ease(t: number) {
  return Easing.bezier(0.25, 0.1, 0.25, 1.0)(Math.max(0, Math.min(1, t)));
}

export const SpeakerCard: React.FC = () => {
  const frame = useCurrentFrame();

  const TRANS = 20;
  const t = frame >= S_COVERAGE && frame < S_COVERAGE + TRANS
    ? ease((frame - S_COVERAGE) / TRANS)
    : frame >= S_COVERAGE ? 1 : 0;

  const x      = INTRO.x      + (WORKFLOW.x      - INTRO.x)      * t;
  const y      = INTRO.y      + (WORKFLOW.y      - INTRO.y)      * t;
  const w      = INTRO.w      + (WORKFLOW.w      - INTRO.w)      * t;
  const h      = INTRO.h      + (WORKFLOW.h      - INTRO.h)      * t;
  const objPct = INTRO.objPos + (WORKFLOW.objPos - INTRO.objPos) * t;

  const outroAge = frame - OUTRO_FROM;
  const opacity = outroAge >= 0
    ? interpolate(outroAge, [0, 20], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  if (frame >= FOOTAGE_END + 20) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x, top: y, width: w, height: h,
        borderRadius: 24,
        overflow: "hidden",
        border: "5px solid #FFFFFF",
        boxShadow: `0 16px 64px ${COLOR.shadow}, 0 2px 8px rgba(0,0,0,0.12)`,
        opacity,
      }}
    >
      <OffthreadVideo
        src={staticFile("source.mp4")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: `50% ${objPct}%`,
          filter: "contrast(1.05) brightness(1.02) saturate(1.04)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(20,12,6,0.22) 0%, transparent 30%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

// Safe zone validation:
// INTRO: y=100, h=1700, bottom=1800 ✓ (BRAND.y=1848, 48px clearance)
// WORKFLOW: y=100, h=900, bottom=1000 ✓
void (BRAND.y);
