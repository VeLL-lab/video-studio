import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter, tc } from "../theme";
import { S_WORKFLOW } from "../generated/timeline";

// Typing reveal for "AI 道師" then name tag card fades in
const TITLE_CHARS = "AI 道師".split("");
const FRAMES_PER_CHAR = 7;
const TITLE_DONE = TITLE_CHARS.length * FRAMES_PER_CHAR;

export const IntroTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exit: fade out 10 frames before WORKFLOW
  const exitStart = S_WORKFLOW - 14;
  const opacity = frame >= exitStart
    ? interpolate(frame, [exitStart, exitStart + 12], [1, 0], { extrapolateRight: "clamp" })
    : 1;

  if (frame >= S_WORKFLOW) return null;

  // Cursor blink
  const showCursor = frame < TITLE_DONE && Math.floor(frame / 8) % 2 === 0;

  // Name tag entrance (spring up)
  const nameAge = Math.max(0, frame - TITLE_DONE - 4);
  const nameP = spring({ frame: nameAge, fps, config: { damping: 18, stiffness: 200 } });
  const nameY = (1 - nameP) * 24;

  return (
    <AbsoluteFill style={{ opacity }}>
      {/* Big title — typing reveal */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 400,
          right: 60,
        }}
      >
        <div
          style={{
            fontFamily: inter,
            fontSize: 96,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.05,
            textShadow: "0 4px 20px rgba(0,0,0,0.45)",
          }}
        >
          {TITLE_CHARS.map((ch, i) => {
            const visible = frame >= i * FRAMES_PER_CHAR;
            return (
              <span
                key={i}
                style={{ opacity: visible ? 1 : 0 }}
              >
                {ch}
              </span>
            );
          })}
          {showCursor && (
            <span
              style={{
                opacity: 1,
                color: COLOR.terracotta,
                fontSize: 88,
              }}
            >
              ▌
            </span>
          )}
        </div>

        {/* Name tag — spring entrance after typing done */}
        <div
          style={{
            marginTop: 28,
            opacity: nameP,
            transform: `translateY(${nameY}px)`,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 5,
              height: 52,
              background: COLOR.terracotta,
              borderRadius: 3,
              flexShrink: 0,
            }}
          />
          <div>
            <div
              style={{
                fontFamily: inter,
                fontSize: 34,
                fontWeight: 700,
                color: "#FFFFFF",
                textShadow: "0 2px 12px rgba(0,0,0,0.40)",
              }}
            >
              Dickson Lee
            </div>
            <div
              style={{
                fontFamily: tc,
                fontSize: 24,
                fontWeight: 500,
                color: "rgba(255,255,255,0.80)",
                textShadow: "0 2px 8px rgba(0,0,0,0.35)",
                marginTop: 2,
              }}
            >
              AI 教育者 · DAJA AI
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
