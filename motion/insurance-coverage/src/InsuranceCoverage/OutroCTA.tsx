import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter } from "../theme";
import { OUTRO_FROM, CONTACT } from "../generated/timeline";

export const OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const age = frame - OUTRO_FROM;
  if (age < 0) return null;

  const bgProgress = spring({ frame: age, fps, config: { damping: 28, stiffness: 80, mass: 1 } });
  const cardProgress = spring({ frame: Math.max(0, age - 8), fps, config: { damping: 20, stiffness: 120, mass: 1 } });
  const pillProgress = spring({ frame: Math.max(0, age - 18), fps, config: { damping: 20, stiffness: 120, mass: 1 } });

  const bgOpacity = interpolate(bgProgress, [0, 1], [0, 1]);
  const cardY = interpolate(cardProgress, [0, 1], [40, 0]);
  const cardOpacity = interpolate(cardProgress, [0, 1], [0, 1]);
  const pillY = interpolate(pillProgress, [0, 1], [20, 0]);
  const pillOpacity = interpolate(pillProgress, [0, 1], [0, 1]);

  return (
    <AbsoluteFill>
      {/* Freeze-frame portrait */}
      <Img src={staticFile("outro_freeze.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />

      {/* Dark gradient overlay fades in */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(13,17,23,0.0) 0%, rgba(13,17,23,0.88) 45%, rgba(13,17,23,0.97) 100%)",
          opacity: bgOpacity,
        }}
      />

      {/* David Chan card — lower center */}
      <div
        style={{
          position: "absolute",
          bottom: 280,
          left: 50,
          right: 50,
          transform: `translateY(${cardY}px)`,
          opacity: cardOpacity,
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.06)",
            border: `1px solid ${COLOR.cardBorder}`,
            borderRadius: 20,
            padding: "28px 32px",
          }}
        >
          <div style={{ fontFamily: inter, fontSize: 34, fontWeight: 800, color: COLOR.white, marginBottom: 6 }}>
            {CONTACT.name}
          </div>
          <div style={{ fontFamily: inter, fontSize: 18, fontWeight: 400, color: "rgba(255,255,255,0.55)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            {CONTACT.role}
          </div>
          <div style={{ marginTop: 18, height: 1, background: COLOR.cardBorder }} />
          <div style={{ marginTop: 14, fontFamily: inter, fontSize: 16, fontWeight: 300, color: "rgba(255,255,255,0.38)", letterSpacing: "0.02em" }}>
            One conversation. Real clarity.
          </div>
        </div>
      </div>

      {/* WhatsApp CTA pill */}
      <div
        style={{
          position: "absolute",
          bottom: 140,
          left: 50,
          right: 50,
          display: "flex",
          justifyContent: "center",
          transform: `translateY(${pillY}px)`,
          opacity: pillOpacity,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            background: "#25D366",
            borderRadius: 50,
            padding: "14px 36px",
            boxShadow: "0 4px 24px rgba(37,211,102,0.35)",
          }}
        >
          <span style={{ fontFamily: inter, fontSize: 22, fontWeight: 700, color: COLOR.white, letterSpacing: "0.01em" }}>
            Message David
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
