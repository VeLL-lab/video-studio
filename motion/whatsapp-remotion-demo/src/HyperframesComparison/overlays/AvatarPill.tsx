import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { makeTransform, rotate, scale } from "@remotion/animation-utils";

export const AvatarPill: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 6, mass: 0.5 },
    durationInFrames: 14,
  });

  const pillScale = interpolate(enter, [0, 1], [0, 1]);
  const diamondSpin = (frame / fps) * 140;

  return (
    <div
      style={{
        position: "absolute",
        top: 180,
        right: 56,
        transform: makeTransform([scale(pillScale)]),
        transformOrigin: "right center",
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "16px 28px",
        borderRadius: 999,
        background: "rgba(13,17,23,0.55)",
        border: "2px solid #FFC15E",
      }}
    >
      <div
        style={{
          width: 22,
          height: 22,
          background: "#FFC15E",
          transform: makeTransform([rotate(diamondSpin)]),
        }}
      />
      <div
        style={{
          color: "#FFF8F0",
          fontFamily: "Arial, sans-serif",
          fontWeight: 800,
          fontSize: 34,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        AI Avatar
      </div>
    </div>
  );
};
