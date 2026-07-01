import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND, COLOR, W, inter, tc } from "../theme";
import { INTRO_OUT, OUTRO_FROM } from "../generated/timeline";

export const BrandBar: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= OUTRO_FROM) return null;

  const opacity = interpolate(frame, [INTRO_OUT, INTRO_OUT + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: BRAND.y,
        left: 0,
        width: W,
        height: BRAND.h,
        opacity,
        background: "rgba(42,38,32,0.92)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
      }}
    >
      <span style={{ fontFamily: inter, fontSize: 12, letterSpacing: 4, fontWeight: 700, color: COLOR.terracotta }}>
        DAJA AI
      </span>
      <div style={{ width: 1, height: 14, background: "rgba(255,255,255,0.18)" }} />
      <span style={{ fontFamily: tc, fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,0.45)" }}>
        AI 影片製作 · AI Video Production
      </span>
    </div>
  );
};
