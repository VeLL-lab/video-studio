import React from "react";
import { useCurrentFrame } from "remotion";
import { DURATION_IN_FRAMES } from "../generated/timeline";

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = (frame / DURATION_IN_FRAMES) * 100;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        height: 5,
        background: "rgba(255,255,255,0.08)",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${pct}%`,
          background: "linear-gradient(90deg, #4D9EFF 0%, #A78BFA 35%, #F472B6 65%, #FB923C 85%, #FBBF24 100%)",
          transition: "none",
        }}
      />
    </div>
  );
};
