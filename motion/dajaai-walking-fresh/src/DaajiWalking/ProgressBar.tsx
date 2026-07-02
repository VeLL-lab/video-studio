import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { PROG } from "../theme";
import { TOTAL_FRAMES } from "../generated/timeline";

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  void fps;
  const pct = Math.min(frame / TOTAL_FRAMES, 1);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 0, top: PROG.y, width: "100%", height: PROG.h,
          background: "rgba(0,0,0,0.08)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0, top: PROG.y,
          width: `${pct * 100}%`,
          height: PROG.h,
          background: "linear-gradient(90deg,#C4714A,#E0552F,#FFAA33,#4D9EFF,#C4714A)",
        }}
      />
    </AbsoluteFill>
  );
};
