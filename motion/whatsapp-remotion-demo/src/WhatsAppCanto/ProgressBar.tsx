import React from "react";
import { useCurrentFrame } from "remotion";
import { PROG, RAINBOW, W } from "../theme";
import { TOTAL_FRAMES } from "../generated/timeline";

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(frame / TOTAL_FRAMES, 1) * 100;

  return (
    <div
      style={{
        position: "absolute",
        top: PROG.y,
        left: 0,
        width: W,
        height: PROG.h,
        background: "rgba(42,38,32,0.14)",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${pct}%`,
          background: RAINBOW,
        }}
      />
    </div>
  );
};
