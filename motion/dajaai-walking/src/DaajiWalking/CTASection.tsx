import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, W, inter, tc } from "../theme";
import { S_CTA_AT, FOOTAGE_END } from "../generated/timeline";

export const CTASection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < S_CTA_AT || frame >= FOOTAGE_END) return null;

  const age = frame - S_CTA_AT;

  const qP = spring({ frame: age, fps, config: { damping: 14, stiffness: 220 } });
  const qOp = interpolate(qP, [0, 1], [0, 1]);
  const qY  = interpolate(qP, [0, 1], [40, 0]);

  const subP = spring({ frame: Math.max(0, age - 16), fps, config: { damping: 18, stiffness: 180 } });
  const subOp = interpolate(subP, [0, 1], [0, 1]);
  const subY  = interpolate(subP, [0, 1], [28, 0]);

  const pillP = spring({ frame: Math.max(0, age - 30), fps, config: { damping: 16, stiffness: 160 } });
  const pillOp = interpolate(pillP, [0, 1], [0, 1]);
  const pillY  = interpolate(pillP, [0, 1], [32, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 880,
        width: W,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 52px",
      }}
    >
      {/* Main question */}
      <div
        style={{
          opacity: qOp,
          transform: `translateY(${qY}px) scale(${0.90 + 0.10 * qP})`,
          transformOrigin: "center top",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: tc,
            fontSize: 76,
            fontWeight: 800,
            color: COLOR.ink,
            lineHeight: 1.2,
            textAlign: "center",
          }}
        >
          你覺得
          <br />
          <span style={{ color: COLOR.terracotta }}>這個工具</span>
          <br />
          會唔會幫到你？
        </div>
      </div>

      {/* Divider sweep */}
      <div
        style={{
          marginTop: 36,
          height: 3,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${COLOR.terracotta}, ${COLOR.orange})`,
          opacity: subOp,
          width: interpolate(age, [16, 44], [0, 340], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Subtitle */}
      <div
        style={{
          marginTop: 22,
          opacity: subOp,
          transform: `translateY(${subY}px)`,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 28,
            fontWeight: 600,
            color: COLOR.inkSoft,
            letterSpacing: 0.5,
          }}
        >
          Leave a comment below!
        </span>
      </div>

      {/* CTA pill — fills the lower zone */}
      <div
        style={{
          marginTop: 180,
          opacity: pillOp,
          transform: `translateY(${pillY}px)`,
          width: "100%",
        }}
      >
        <div
          style={{
            background: COLOR.terracotta,
            borderRadius: 50,
            padding: "34px 0",
            fontFamily: tc,
            fontSize: 44,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "0.05em",
            boxShadow: `0 12px 48px rgba(196,113,74,0.42)`,
            textAlign: "center",
          }}
        >
          留言告訴我！👇
        </div>
      </div>
    </div>
  );
};
