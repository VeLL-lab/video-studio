import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, NAV, inter, tc } from "../theme";

const HIDE_AT = 65;

export const IntroTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame > HIDE_AT + 15) return null;

  const fadeOut = interpolate(frame, [HIDE_AT, HIDE_AT + 15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Typing reveal for "RENEWAL REMINDER" — 16 chars, 4 frames per char
  const CHARS = "RENEWAL\nREMINDER".split("");
  const charRevealDone = Math.min(frame / 3, CHARS.length);

  const tagIn = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 14, stiffness: 220 } });

  return (
    <div
      style={{
        position: "absolute",
        top: NAV.h + 20,
        left: 60,
        right: 60,
        opacity: fadeOut,
        pointerEvents: "none",
      }}
    >
      {/* Main typing title */}
      <div
        style={{
          fontFamily: inter,
          fontSize: 64,
          fontWeight: 800,
          color: COLOR.ink,
          lineHeight: 1.1,
          letterSpacing: -1,
          whiteSpace: "pre-line",
        }}
      >
        {CHARS.map((ch, i) => (
          <span
            key={i}
            style={{
              opacity: i < charRevealDone ? 1 : 0,
              color: i >= 8 ? COLOR.terracotta : COLOR.ink,
            }}
          >
            {ch}
          </span>
        ))}
        <span
          style={{
            opacity: charRevealDone < CHARS.length ? (Math.floor(frame / 8) % 2 === 0 ? 1 : 0) : 0,
            color: COLOR.terracotta,
          }}
        >
          ▌
        </span>
      </div>

      {/* Tag pill */}
      <div
        style={{
          marginTop: 20,
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: COLOR.terracotta,
          borderRadius: 50,
          padding: "8px 20px",
          opacity: tagIn,
          transform: `translateY(${(1 - tagIn) * 12}px)`,
        }}
      >
        <span style={{ fontFamily: inter, fontSize: 13, fontWeight: 700, color: "#fff", letterSpacing: 2, textTransform: "uppercase" }}>
          Pacific Life
        </span>
        <span style={{ fontFamily: tc, fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.8)" }}>
          保單通知
        </span>
      </div>
    </div>
  );
};
