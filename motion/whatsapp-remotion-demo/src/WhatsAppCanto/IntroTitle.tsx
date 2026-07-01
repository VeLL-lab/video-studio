import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, H, inter, tc } from "../theme";
import { INTRO_OUT } from "../generated/timeline";

// Full-canvas dark overlay that sits ON TOP of the large intro speaker card.
export const IntroTitle: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > INTRO_OUT + 12) return null;

  const enter = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const exit = interpolate(frame, [INTRO_OUT - 10, INTRO_OUT + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const opacity = enter * (1 - exit);
  const ty = (1 - enter) * 32;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: H,
        background:
          "linear-gradient(180deg, rgba(13,17,23,0.88) 0%, rgba(13,17,23,0.52) 45%, rgba(13,17,23,0.80) 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        opacity,
        transform: `translateY(${ty}px)`,
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: inter,
          fontSize: 16,
          letterSpacing: 7,
          color: COLOR.terracotta,
          fontWeight: 700,
        }}
      >
        DAJA AI · AI EDUCATOR
      </span>

      <span
        style={{
          fontFamily: tc,
          fontSize: 100,
          fontWeight: 800,
          color: "#FFFFFF",
          lineHeight: 1.0,
          textAlign: "center",
          padding: "0 56px",
          textShadow: "0 4px 32px rgba(0,0,0,0.40)",
        }}
      >
        AI 影片
        <br />
        製作流程
      </span>

      <div
        style={{
          width: 72,
          height: 4,
          borderRadius: 2,
          background: COLOR.terracotta,
          marginTop: 6,
        }}
      />

      <span
        style={{
          fontFamily: inter,
          fontSize: 28,
          fontWeight: 600,
          color: "rgba(242,235,224,0.72)",
          letterSpacing: 1,
        }}
      >
        AI Video Workflow
      </span>
    </div>
  );
};
