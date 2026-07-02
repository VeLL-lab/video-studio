import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter, tc, W } from "../theme";
import { OUTRO_FROM } from "../generated/timeline";

export const OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < OUTRO_FROM) return null;

  const age = frame - OUTRO_FROM;

  // Wipe line: sweeps left→right in 20 frames
  const wipeP = interpolate(age, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Elements spring in after wipe
  const nameIn  = spring({ frame: Math.max(0, age - 14), fps, config: { damping: 14, stiffness: 200 } });
  const lineIn  = spring({ frame: Math.max(0, age - 20), fps, config: { damping: 14, stiffness: 220 } });
  const roleIn  = spring({ frame: Math.max(0, age - 24), fps, config: { damping: 14, stiffness: 200 } });
  const ctaIn   = spring({ frame: Math.max(0, age - 36), fps, config: { damping: 14, stiffness: 180 } });
  const subIn   = spring({ frame: Math.max(0, age - 46), fps, config: { damping: 14, stiffness: 180 } });
  const pillIn  = spring({ frame: Math.max(0, age - 46), fps, config: { damping: 16, stiffness: 160 } });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: COLOR.cream,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Wipe line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${wipeP * W}px`,
          height: 3,
          background: `linear-gradient(to right, ${COLOR.terracotta}, ${COLOR.orange})`,
        }}
      />

      {/* Channel label */}
      <div
        style={{
          position: "absolute",
          top: 240,
          fontFamily: inter,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 7,
          color: COLOR.terracotta,
          textTransform: "uppercase",
          opacity: nameIn,
        }}
      >
        PACIFIC LIFE
      </div>

      {/* Name — hero element */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 60,
          right: 60,
          fontFamily: tc,
          fontSize: 100,
          fontWeight: 800,
          color: COLOR.ink,
          lineHeight: 1.05,
          opacity: nameIn,
          transform: `translateY(${(1 - nameIn) * 20}px)`,
        }}
      >
        David Lee
      </div>

      {/* Gradient underline */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 60,
          height: 3,
          width: `${lineIn * 220}px`,
          background: `linear-gradient(to right, ${COLOR.terracotta}, ${COLOR.orange})`,
          borderRadius: 2,
        }}
      />

      {/* Role */}
      <div
        style={{
          position: "absolute",
          top: 550,
          left: 60,
          fontFamily: inter,
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: 4,
          color: COLOR.inkSoft,
          textTransform: "uppercase",
          opacity: roleIn,
          transform: `translateY(${(1 - roleIn) * 12}px)`,
        }}
      >
        FINANCIAL CONSULTANT
      </div>

      {/* Separator */}
      <div
        style={{
          position: "absolute",
          top: 680,
          left: 60,
          right: 60,
          height: 1,
          background: COLOR.line,
          opacity: roleIn,
        }}
      />

      {/* CTA question */}
      <div
        style={{
          position: "absolute",
          top: 730,
          left: 60,
          right: 60,
          fontFamily: tc,
          fontSize: 56,
          fontWeight: 700,
          color: COLOR.ink,
          lineHeight: 1.3,
          opacity: ctaIn,
          transform: `translateY(${(1 - ctaIn) * 20}px)`,
        }}
      >
        Ready to renew?
        <br />
        <span style={{ color: COLOR.terracotta }}>Renew before July 28.</span>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          top: 1060,
          left: 60,
          right: 60,
          fontFamily: inter,
          fontSize: 24,
          fontWeight: 500,
          color: COLOR.inkSoft,
          lineHeight: 1.5,
          opacity: subIn,
          transform: `translateY(${(1 - subIn) * 12}px)`,
        }}
      >
        Don't miss the deadline — WhatsApp me and I'll handle everything for you.
      </div>

      {/* Terracotta pill */}
      <div
        style={{
          position: "absolute",
          top: 1200,
          left: 60,
          right: 60,
          background: COLOR.terracotta,
          borderRadius: 50,
          padding: "32px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: pillIn,
          transform: `translateY(${(1 - pillIn) * 20}px)`,
        }}
      >
        <span style={{ fontFamily: tc, fontSize: 40, fontWeight: 800, color: "#FFFFFF" }}>
          WhatsApp David Now 📲
        </span>
      </div>
    </div>
  );
};
