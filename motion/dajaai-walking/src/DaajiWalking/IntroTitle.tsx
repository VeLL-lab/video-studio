import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, H, inter, tc } from "../theme";
import { INTRO_OUT } from "../generated/timeline";

// Full-canvas dark overlay sits over the large intro SpeakerCard.
export const IntroTitle: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > INTRO_OUT + 12) return null;

  const enter = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const exit = interpolate(frame, [INTRO_OUT - 8, INTRO_OUT + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const opacity = enter * (1 - exit);
  const ty = (1 - enter) * 28;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: H,
        background:
          "linear-gradient(180deg, rgba(13,17,23,0.86) 0%, rgba(13,17,23,0.48) 42%, rgba(13,17,23,0.78) 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 22,
        opacity,
        transform: `translateY(${ty}px)`,
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: inter,
          fontSize: 14,
          letterSpacing: 7,
          color: COLOR.terracotta,
          fontWeight: 700,
          textTransform: "uppercase",
        }}
      >
        DAJA AI · AI EDUCATOR
      </span>

      <span
        style={{
          fontFamily: tc,
          fontSize: 92,
          fontWeight: 800,
          color: "#FFFFFF",
          lineHeight: 1.05,
          textAlign: "center",
          padding: "0 48px",
          textShadow: "0 4px 28px rgba(0,0,0,0.42)",
        }}
      >
        數字人
        <br />
        製作流程
      </span>

      <div
        style={{
          width: 64,
          height: 4,
          borderRadius: 2,
          background: COLOR.terracotta,
          marginTop: 4,
        }}
      />

      <span
        style={{
          fontFamily: inter,
          fontSize: 26,
          fontWeight: 600,
          color: "rgba(242,235,224,0.70)",
          letterSpacing: 1,
        }}
      >
        AI Avatar Workflow
      </span>
    </div>
  );
};
