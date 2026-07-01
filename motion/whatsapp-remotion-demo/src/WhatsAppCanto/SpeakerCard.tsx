import React from "react";
import { OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { APPLE, COLOR } from "../theme";
import { OUTRO_FROM } from "../generated/timeline";

// === Scene positions: [frame, x, y, w, h] on 1080×1920 canvas ===
const SCENES = [
  //        frame    x     y     w     h
  // Intro: near-full-screen
  [    0,   60,  104,  960, 1100 ],
  [   86,   60,  104,  960, 1100 ],
  // → Poem: bottom-LEFT pip (bottom=1780, clears BrandBar at 1848)
  [  120,   60, 1240,  480,  540 ],
  [  565,   60, 1240,  480,  540 ],
  // → AI Avatar: bottom-CENTER pip (bottom=1790, clears BrandBar)
  [  600,  290, 1250,  500,  540 ],
  [  712,  290, 1250,  500,  540 ],
  // → Tools: top-CENTER portrait (like renewal's LapseSection)
  [  750,  290,  104,  500,  580 ],
  [ 1022,  290,  104,  500,  580 ],
  // → Collaborate: bottom-RIGHT pip (bottom=1800, clears BrandBar)
  [ 1060,  620, 1340,  400,  460 ],
  [ OUTRO_FROM, 620, 1340, 400, 460 ],
] as const;

const KF_OP_F = [
     0,   86,   97,  108,  120,
   565,  576,  587,  600,
   712,  723,  734,  750,
  1022, 1033, 1044, 1060,
  OUTRO_FROM, OUTRO_FROM + 40,
];
const KF_OP_V = [
  1.00, 1.00, 0.90, 0.82, 1.00,
  1.00, 0.90, 0.82, 1.00,
  1.00, 0.90, 0.82, 1.00,
  1.00, 0.90, 0.82, 1.00,
  1.00, 0.00,
];

export const SpeakerCard: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= OUTRO_FROM + 40) return null;

  const frames = SCENES.map((s) => s[0]);
  const opts = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
    easing: APPLE,
  };

  const cx = interpolate(frame, frames, SCENES.map((s) => s[1]), opts);
  const cy = interpolate(frame, frames, SCENES.map((s) => s[2]), opts);
  const cw = interpolate(frame, frames, SCENES.map((s) => s[3]), opts);
  const ch = interpolate(frame, frames, SCENES.map((s) => s[4]), opts);

  const cardOpacity = interpolate(frame, KF_OP_F, KF_OP_V, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const enter = interpolate(frame, [0, 26], [0, 1], {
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
        transform: `translateY(${(1 - enter) * 90}px)`,
        borderRadius: 28,
        overflow: "hidden",
        boxShadow: [
          `0 36px 90px ${COLOR.shadow}`,
          `0 12px 32px rgba(60,45,30,0.20)`,
          `inset 0 1.5px 0 rgba(255,255,255,0.52)`,
        ].join(", "),
        border: "5px solid #FFFFFF",
        background: "#000",
      }}
    >
      <OffthreadVideo
        src={staticFile("source.mp4")}
        volume={1}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 30%",
          filter: "contrast(1.06) brightness(0.95) saturate(1.06)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(20,12,6,0.28) 0%, rgba(20,12,6,0) 32%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
