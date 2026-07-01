import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { APPLE, COLOR, inter, tc } from "../theme";
import { CONTACT, FOOTAGE_END } from "../generated/timeline";

export const OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < FOOTAGE_END) return null;

  const age = frame - FOOTAGE_END;

  // Horizontal wipe line — sweeps left→right in 20 frames
  const sweepPct = interpolate(age, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  const lineOp = interpolate(age, [0, 3, 17, 20], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Name block — the hero element
  const nameP = spring({ frame: Math.max(0, age - 14), fps, config: { damping: 22, stiffness: 120 } });
  const nameY  = interpolate(nameP, [0, 1], [60, 0]);
  const nameOp = interpolate(nameP, [0, 1], [0, 1]);

  // Role + underline
  const roleP = spring({ frame: Math.max(0, age - 24), fps, config: { damping: 20, stiffness: 120 } });
  const roleOp = interpolate(roleP, [0, 1], [0, 1]);
  const roleY  = interpolate(roleP, [0, 1], [24, 0]);

  // CTA question
  const ctaP = spring({ frame: Math.max(0, age - 36), fps, config: { damping: 20, stiffness: 110 } });
  const ctaOp = interpolate(ctaP, [0, 1], [0, 1]);
  const ctaY  = interpolate(ctaP, [0, 1], [36, 0]);

  // Sub-text
  const subP = spring({ frame: Math.max(0, age - 46), fps, config: { damping: 18, stiffness: 120 } });
  const subOp = interpolate(subP, [0, 1], [0, 1]);

  // Pill CTA
  const pillP = spring({ frame: Math.max(0, age - 56), fps, config: { damping: 18, stiffness: 130 } });
  const pillOp = interpolate(pillP, [0, 1], [0, 1]);
  const pillY  = interpolate(pillP, [0, 1], [24, 0]);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>

      {/* Sweep wipe line */}
      <div style={{ position: "absolute", top: 0, left: 0, width: sweepPct * 1080, height: "100%", pointerEvents: "none" }}>
        <div style={{ position: "absolute", right: 0, top: 0, width: 3, height: "100%", background: `linear-gradient(180deg, transparent, ${COLOR.terracotta}, transparent)`, opacity: lineOp }} />
      </div>

      {/* ── Name block (hero) ── */}
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 60,
          right: 60,
          opacity: nameOp,
          transform: `translateY(${nameY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: inter,
            fontSize: 16,
            fontWeight: 700,
            color: COLOR.terracotta,
            letterSpacing: 7,
            textTransform: "uppercase" as const,
            marginBottom: 18,
          }}
        >
          DAJA AI
        </div>
        <div
          style={{
            fontFamily: tc,
            fontSize: 100,
            fontWeight: 800,
            color: COLOR.ink,
            lineHeight: 1.05,
          }}
        >
          {CONTACT.name}
        </div>
      </div>

      {/* Role + divider */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 60,
          right: 60,
          opacity: roleOp,
          transform: `translateY(${roleY}px)`,
        }}
      >
        <div
          style={{
            height: 3,
            background: `linear-gradient(90deg, ${COLOR.terracotta}, ${COLOR.orange})`,
            borderRadius: 2,
            width: interpolate(roleP, [0, 1], [0, 220], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            marginBottom: 18,
          }}
        />
        <div
          style={{
            fontFamily: inter,
            fontSize: 20,
            fontWeight: 600,
            color: COLOR.inkSoft,
            letterSpacing: 4,
            textTransform: "uppercase" as const,
          }}
        >
          {CONTACT.role}
        </div>
      </div>

      {/* Divider line */}
      <div
        style={{
          position: "absolute",
          top: 670,
          left: 60,
          right: 60,
          height: 1,
          background: COLOR.line,
          opacity: roleOp,
        }}
      />

      {/* CTA question */}
      <div
        style={{
          position: "absolute",
          top: 730,
          left: 60,
          right: 60,
          opacity: ctaOp,
          transform: `translateY(${ctaY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: tc,
            fontSize: 56,
            fontWeight: 700,
            color: COLOR.ink,
            lineHeight: 1.45,
          }}
        >
          你覺得這個工具
          <br />
          <span style={{ color: COLOR.terracotta }}>會唔會幫到你？</span>
        </div>
      </div>

      {/* Sub text */}
      <div
        style={{
          position: "absolute",
          top: 1060,
          left: 60,
          right: 60,
          opacity: subOp,
        }}
      >
        <div
          style={{
            fontFamily: inter,
            fontSize: 24,
            fontWeight: 500,
            color: COLOR.inkSoft,
            letterSpacing: 0.5,
          }}
        >
          Leave a comment below!
        </div>
      </div>

      {/* Pill CTA */}
      <div
        style={{
          position: "absolute",
          top: 1200,
          left: 60,
          right: 60,
          opacity: pillOp,
          transform: `translateY(${pillY}px)`,
        }}
      >
        <div
          style={{
            background: COLOR.terracotta,
            borderRadius: 50,
            padding: "32px 0",
            fontFamily: tc,
            fontSize: 40,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "0.05em",
            boxShadow: `0 12px 48px rgba(196,113,74,0.45)`,
            textAlign: "center",
          }}
        >
          留言告訴我！👇
        </div>
      </div>
    </div>
  );
};
