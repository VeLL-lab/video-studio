import React from "react";
import { useCurrentFrame } from "remotion";
import { W, PROG } from "../theme";
import { TOTAL_FRAMES } from "../generated/timeline";

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(1, frame / TOTAL_FRAMES);

  return (
    <div
      style={{
        position: "absolute",
        top: PROG.y,
        left: 0,
        width: W,
        height: PROG.h,
        background: "rgba(42,38,32,0.08)",
      }}
    >
      <div
        style={{
          width: `${pct * 100}%`,
          height: "100%",
          background: "linear-gradient(to right, #FF6B6B, #FFD93D, #6BCB77, #4D96FF, #FF6B6B)",
        }}
      />
    </div>
  );
};
