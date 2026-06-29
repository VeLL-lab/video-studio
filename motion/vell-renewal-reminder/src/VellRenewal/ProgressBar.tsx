import { useCurrentFrame, useVideoConfig } from "remotion";
import { PROGRESS, RAINBOW, W } from "../theme";

// Thin rainbow bar at the very bottom edge — fills left→right over the video.
export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = Math.min(1, frame / (durationInFrames - 1));
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: PROGRESS.y,
        width: W,
        height: PROGRESS.h,
        background: "rgba(0,0,0,0.10)",
      }}
    >
      <div
        style={{
          width: W * pct,
          height: "100%",
          background: RAINBOW,
        }}
      />
    </div>
  );
};
