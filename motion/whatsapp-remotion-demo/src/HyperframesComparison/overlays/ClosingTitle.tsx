import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { makeTransform, scale, translateY } from "@remotion/animation-utils";

export const ClosingTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  const line1 = spring({ frame, fps, config: { damping: 13 }, durationInFrames: 14 });
  const line2 = spring({
    frame: frame - 6,
    fps,
    config: { damping: 13 },
    durationInFrames: 14,
  });

  // Iris-style exit: a shrinking circular mask closes over the card in the
  // final 12 frames, echoing @remotion/transitions' `iris` presentation.
  const exitStart = durationInFrames - 12;
  const irisProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const irisRadius = interpolate(irisProgress, [0, 1], [Math.hypot(width, height), 0]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        clipPath: `circle(${irisRadius}px at 50% 50%)`,
      }}
    >
      <div
        style={{
          transform: makeTransform([
            scale(interpolate(line1, [0, 1], [0.6, 1])),
            translateY(interpolate(line1, [0, 1], [40, 0])),
          ]),
          color: "#FFF8F0",
          fontFamily: "Arial, sans-serif",
          fontWeight: 900,
          fontSize: 64,
          textAlign: "center",
        }}
      >
        Less time editing.
      </div>
      <div
        style={{
          transform: makeTransform([
            scale(interpolate(line2, [0, 1], [0.6, 1])),
            translateY(interpolate(line2, [0, 1], [40, 0])),
          ]),
          color: "#FFC15E",
          fontFamily: "Arial, sans-serif",
          fontWeight: 900,
          fontSize: 64,
          textAlign: "center",
        }}
      >
        More creating.
      </div>
    </div>
  );
};
