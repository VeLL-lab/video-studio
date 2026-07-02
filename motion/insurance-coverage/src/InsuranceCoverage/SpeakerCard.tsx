import React from "react";
import { OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { APPLE } from "../theme";
import { FOOTAGE_END } from "../generated/timeline";

// === SCENES: [frame, x, y, w, h] — card travels the full 1080×1920 canvas ===
// Chrome boundaries: top label ~88px, compliance bar bottom ~1840px
const SCENES = [
  //         f      x     y     w     h
  // Hook: large, face fills upper half
  [    0,   60,   80,  960, 1040 ],
  [  200,   60,   80,  960, 1040 ],
  // → STAGE THREE b-roll covers (card shrinks to corner pip)
  [  212,  700, 1400,  340,  380 ],
  [  370,  700, 1400,  340,  380 ],
  // → Post-broll: large again
  [  382,   60,   80,  960, 1040 ],
  [  820,   60,   80,  960, 1040 ],
  // → Decision (20min vs 2yr): small pip, bottom-center — content fills upper canvas
  [  832,  260, 1320,  560,  560 ],
  [ 1000,  260, 1320,  560,  560 ],
  // → TheClient (scared/covered): large again
  [ 1020,   60,   80,  960, 1040 ],
  [ 2250,   60,   80,  960, 1040 ],
  // → Outro: card off-stage
  [ FOOTAGE_END,  60,   80,    0,    0 ],
] as const;

// Opacity dips during card travel (smooth arc, not a hard cut)
const KF_OP_F = [
    0,  200,  206,  212,
  370,  376,  382,
  820,  826,  832,
 1000, 1010, 1020,
 2250, FOOTAGE_END,
];
const KF_OP_V = [
  1.0, 1.0, 0.7, 0.55,
  0.55, 0.7, 1.0,
  1.0, 0.7, 0.55,
  0.55, 0.8, 1.0,
  1.0, 0.0,
];

export const SpeakerCard: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= FOOTAGE_END) return null;

  const opts = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const, easing: APPLE };
  const frames = SCENES.map((s) => s[0] as number);

  const cx = interpolate(frame, frames, SCENES.map((s) => s[1] as number), opts);
  const cy = interpolate(frame, frames, SCENES.map((s) => s[2] as number), opts);
  const cw = interpolate(frame, frames, SCENES.map((s) => s[3] as number), opts);
  const ch = interpolate(frame, frames, SCENES.map((s) => s[4] as number), opts);

  const cardOpacity = interpolate(frame, KF_OP_F, KF_OP_V, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  // First-frame entrance: rises up from below
  const enter = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  if (cw < 2) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: cx,
        top: cy,
        width: cw,
        height: ch,
        opacity: enter * cardOpacity,
        transform: `translateY(${(1 - enter) * 80}px)`,
        borderRadius: 28,
        overflow: "hidden",
        boxShadow: [
          `0 36px 90px rgba(0,0,0,0.72)`,
          `0 12px 32px rgba(0,0,0,0.40)`,
          `inset 0 1.5px 0 rgba(255,255,255,0.38)`,
        ].join(", "),
        border: "4px solid rgba(255,255,255,0.85)",
        background: "#000",
      }}
    >
      <OffthreadVideo
        src={staticFile("source.mp4")}
        volume={0}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 30%",
          filter: "contrast(1.04) brightness(0.92) saturate(1.05)",
        }}
      />
      {/* Top scrim — tames blown highlights */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(13,17,23,0.32) 0%, transparent 30%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
