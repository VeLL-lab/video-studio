import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BEATS } from "../generated/timeline";

// STAGE THREE cutaway: hospital corridor during "diagnosed stage three"
// Speaker shrinks to corner pip (pip-circle technique), b-roll fills frame
const BROLL_ENTER = BEATS.stageThree.enter - 6;
const BROLL_EXIT = BEATS.stageThree.exit;

export const BRoll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < BROLL_ENTER || frame >= BROLL_EXIT) return null;

  const age = frame - BROLL_ENTER;
  const exitAge = frame - (BROLL_EXIT - 12);

  const enterProgress = spring({ frame: age, fps, config: { damping: 28, stiffness: 80, mass: 1 } });
  const exitProgress = exitAge > 0 ? spring({ frame: exitAge, fps, config: { damping: 28, stiffness: 80, mass: 1 } }) : 0;

  const opacity = Math.min(
    interpolate(enterProgress, [0, 1], [0, 1]),
    interpolate(exitProgress, [0, 1], [1, 0]),
  );

  const clipStartSec = 0; // start from beginning of the b-roll clip

  return (
    <AbsoluteFill style={{ opacity }}>
      {/* Full-frame hospital corridor footage — dark graded */}
      <OffthreadVideo
        src={staticFile("broll/hospital_corridor.mp4")}
        startFrom={Math.round(clipStartSec * fps)}
        volume={0}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          // Dark cinematic grade: cool cast, slight underexpose
          filter: "brightness(0.72) saturate(0.82) hue-rotate(-8deg) contrast(1.06)",
        }}
      />

      {/* Vignette to anchor the frame */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(13,17,23,0.6) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Bottom gradient for captions legibility */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 320,
          background: "linear-gradient(180deg, transparent 0%, rgba(13,17,23,0.75) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
