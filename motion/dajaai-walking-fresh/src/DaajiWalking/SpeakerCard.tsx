import React from "react";
import { Easing, interpolate, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { COLOR, BRAND } from "../theme";
import { FOOTAGE_END, S_WORKFLOW } from "../generated/timeline";

// Source: 478×850 portrait (Dickson walking). Face sits near the top of frame.
// objPos=18%: visible window (900px card, scale=2.09) starts at y≈75px in source,
//   face at ~150px → 75px from top of card = 8% from top. Good full-body framing.
// INTRO: large card (h=1560) shows 777/850 of source — nearly full body from top.
const INTRO    = { x: 60, y: 100, w: 960,  h: 1560, objPos: 10 };
const WORKFLOW = { x: 40, y: 100, w: 1000, h: 900,  objPos: 18 };

function ease(t: number) {
  return Easing.bezier(0.25, 0.1, 0.25, 1.0)(Math.max(0, Math.min(1, t)));
}

export const SpeakerCard: React.FC = () => {
  const frame = useCurrentFrame();

  const TRANS = 20;
  const t = frame >= S_WORKFLOW && frame < S_WORKFLOW + TRANS
    ? ease((frame - S_WORKFLOW) / TRANS)
    : frame >= S_WORKFLOW ? 1 : 0;

  const x      = INTRO.x      + (WORKFLOW.x      - INTRO.x)      * t;
  const y      = INTRO.y      + (WORKFLOW.y      - INTRO.y)      * t;
  const w      = INTRO.w      + (WORKFLOW.w      - INTRO.w)      * t;
  const h      = INTRO.h      + (WORKFLOW.h      - INTRO.h)      * t;
  const objPct = INTRO.objPos + (WORKFLOW.objPos - INTRO.objPos) * t;

  const outroAge = frame - FOOTAGE_END;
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
        border: "4px solid rgba(255,255,255,0.9)",
        boxShadow: `0 16px 64px ${COLOR.shadow}, 0 2px 8px rgba(0,0,0,0.10)`,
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
          filter: "contrast(1.04) brightness(1.03) saturate(1.05)",
        }}
      />
      {/* Top scrim for nav readability */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(20,12,6,0.18) 0%, transparent 25%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

// Safe zone:
// INTRO: y=100, h=1560, bottom=1660 ✓ (BRAND.y=1848, 188px clearance)
// WORKFLOW: y=100, h=900, bottom=1000 ✓
void (BRAND.y);
