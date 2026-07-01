import React from "react";
import { OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { APPLE, COLOR } from "../theme";
import { OUTRO_FROM } from "../generated/timeline";

// === Scene positions: [frame, x, y, w, h] on 1080×1920 canvas ===
// Source: 478×850 portrait. objectFit:cover with objectPosition "50% 10%"
// scales to width (2.09×) and shows the upper 34% of source (face/shoulders).
const SCENES = [
  // Intro: near-full-screen portrait card  (bottom = 100+1700 = 1800 ✓)
  [   0,  60, 100, 960, 1700 ],
  [  60,  60, 100, 960, 1700 ],
  // → Workflow: landscape crop in upper zone  (bottom = 100+720 = 820 ✓)
  [  80,  40, 100, 1000, 720 ],
  [ OUTRO_FROM, 40, 100, 1000, 720 ],
] as const;

const KF_OP_F = [0, 80, OUTRO_FROM, OUTRO_FROM + 20];
const KF_OP_V = [1.0, 1.0, 1.0, 0.0];

export const SpeakerCard: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= OUTRO_FROM + 20) return null;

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

  const enter = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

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
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: [
          `0 32px 80px ${COLOR.shadow}`,
          `0 10px 28px rgba(60,45,30,0.18)`,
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
          objectPosition: "50% 18%",
          filter: "contrast(1.05) brightness(1.02) saturate(1.04)",
        }}
      />
      {/* Top scrim — tames bright sky/background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(20,12,6,0.22) 0%, rgba(20,12,6,0) 28%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
