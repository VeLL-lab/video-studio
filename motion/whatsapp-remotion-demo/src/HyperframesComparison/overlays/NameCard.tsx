import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { makeTransform, rotateY, translateX } from "@remotion/animation-utils";

export const NameCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const swing = spring({
    frame,
    fps,
    config: { damping: 9, mass: 0.8 },
    durationInFrames: 18,
  });

  const barStagger = spring({
    frame: frame - 6,
    fps,
    config: { damping: 11 },
    durationInFrames: 10,
  });

  const x = interpolate(swing, [0, 1], [-500, 0]);
  const angle = interpolate(swing, [0, 1], [-70, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 220,
        left: 64,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        perspective: 900,
      }}
    >
      <div
        style={{
          width: interpolate(barStagger, [0, 1], [0, 96]),
          height: 8,
          background: "#FFC15E",
          borderRadius: 4,
        }}
      />
      <div
        style={{
          transform: makeTransform([translateX(x), rotateY(angle)]),
          transformOrigin: "left center",
          color: "#FFF8F0",
          fontFamily: "Arial, sans-serif",
          fontWeight: 900,
          fontSize: 72,
          textTransform: "uppercase",
          letterSpacing: 1,
          textShadow: "0 4px 18px rgba(0,0,0,0.55)",
        }}
      >
        Dickson
      </div>
      <div
        style={{
          transform: makeTransform([translateX(x * 0.7), rotateY(angle * 0.7)]),
          transformOrigin: "left center",
          color: "#FFC15E",
          fontFamily: "Arial, sans-serif",
          fontWeight: 700,
          fontSize: 36,
          letterSpacing: 4,
          textTransform: "uppercase",
        }}
      >
        AI Educator
      </div>
    </div>
  );
};
