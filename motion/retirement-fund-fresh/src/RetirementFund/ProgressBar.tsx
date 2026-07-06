import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PROG, RAINBOW } from "../theme";
import { TOTAL_FRAMES } from "../generated/timeline";

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(1, frame / TOTAL_FRAMES);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: PROG.y,
          left: 0,
          width: "100%",
          height: PROG.h,
          background: "rgba(0,0,0,0.15)",
        }}
      >
        <div style={{ width: `${pct * 100}%`, height: "100%", background: RAINBOW }} />
      </div>
    </AbsoluteFill>
  );
};
