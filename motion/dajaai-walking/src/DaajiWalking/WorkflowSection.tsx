import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, W, inter, tc } from "../theme";
import {
  BEAT_CONCEPT,
  BEAT_WHATSAPP,
  BEAT_AGENT,
  BEAT_AVATAR,
  BEAT_UPLOAD,
  S_CTA_AT,
} from "../generated/timeline";

// === Concept Phase ===
const CONCEPT_CHARS = "數字人製作".split("");
const CHAR_FRAMES = 10;
const CONCEPT_START = BEAT_CONCEPT + 10;  // f100
const CURSOR_ON = CONCEPT_START + CONCEPT_CHARS.length * CHAR_FRAMES;  // f150
const CURSOR_OFF = CURSOR_ON + 50;
const CONCEPT_FADE_START = BEAT_WHATSAPP - 20;

const PIPELINE_CHIPS = [
  { icon: "💬", label: "WhatsApp" },
  { icon: "🤖", label: "AI Agent" },
  { icon: "🎬", label: "數字人" },
  { icon: "📲", label: "社交媒體" },
] as const;

// === Step Card Design ===
// 4 workflow step cards, each h=165, 14px gap between.
// Top of first card: y=855
const CARD_TOP = 855;
const CARD_H = 165;
const CARD_GAP = 14;

const STEPS = [
  {
    beat:  BEAT_WHATSAPP,
    icon:  "💬",
    title: "WhatsApp",
    sub:   "發送你的內容和對白",
    color: "#25D366",
  },
  {
    beat:  BEAT_AGENT,
    icon:  "🤖",
    title: "AI Agent",
    sub:   "自動理解並處理",
    color: COLOR.terracotta,
  },
  {
    beat:  BEAT_AVATAR,
    icon:  "🎬",
    title: "數字人 + 視頻",
    sub:   "整條剪接即時輸出",
    color: COLOR.blue,
  },
  {
    beat:  BEAT_UPLOAD,
    icon:  "📲",
    title: "社交媒體",
    sub:   "即時直接上傳",
    color: "#FF6B9D",
  },
] as const;

// Summary line appears 30 frames after last card
const SUMMARY_AT = BEAT_UPLOAD + 30;

// ===

export const WorkflowSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hide whole section outside range
  if (frame < BEAT_CONCEPT || frame >= S_CTA_AT + 16) return null;

  // Section exit fade
  const sectionExit = interpolate(frame, [S_CTA_AT, S_CTA_AT + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Concept phase (typing reveal) ──
  const conceptVisible = frame < BEAT_WHATSAPP;
  const conceptOpacity = interpolate(
    frame,
    [BEAT_CONCEPT, BEAT_CONCEPT + 12, CONCEPT_FADE_START, BEAT_WHATSAPP],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // ── Step card spring entrances ──
  const stepSprings = STEPS.map((s) =>
    spring({ frame: Math.max(0, frame - s.beat), fps, config: { damping: 14, stiffness: 220 } })
  );
  const stepsVisible = frame >= BEAT_WHATSAPP;

  // ── Summary line ──
  const summaryOp = interpolate(frame, [SUMMARY_AT, SUMMARY_AT + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, opacity: sectionExit, pointerEvents: "none" }}>

      {/* ── Concept Phase ── */}
      {conceptVisible && (
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 860,
            opacity: conceptOpacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
          }}
        >
          {/* Label */}
          <span
            style={{
              fontFamily: inter,
              fontSize: 13,
              letterSpacing: 5,
              fontWeight: 700,
              color: COLOR.terracotta,
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            TODAY&apos;S TOPIC
          </span>

          {/* Typing reveal — centered, 118px */}
          <div style={{ display: "flex", alignItems: "baseline", gap: 0, justifyContent: "center" }}>
            {CONCEPT_CHARS.map((char, i) => {
              const charOp = frame >= CONCEPT_START + i * CHAR_FRAMES ? 1 : 0;
              return (
                <span
                  key={i}
                  style={{
                    fontFamily: tc,
                    fontSize: 118,
                    fontWeight: 800,
                    color: COLOR.ink,
                    lineHeight: 1,
                    opacity: charOp,
                  }}
                >
                  {char}
                </span>
              );
            })}
            {/* Blink cursor */}
            {frame >= CURSOR_ON && frame < CURSOR_OFF && (
              <span
                style={{
                  fontFamily: inter,
                  fontSize: 96,
                  fontWeight: 300,
                  color: COLOR.terracotta,
                  lineHeight: 1,
                  opacity: Math.floor((frame - CURSOR_ON) / 8) % 2 === 0 ? 1 : 0,
                  marginLeft: 4,
                }}
              >
                |
              </span>
            )}
          </div>

          {/* Sublabel */}
          <span
            style={{
              fontFamily: inter,
              fontSize: 20,
              fontWeight: 600,
              color: COLOR.inkSoft,
              letterSpacing: 1.5,
              marginTop: 14,
              opacity: frame >= CURSOR_ON ? 1 : 0,
            }}
          >
            AI Avatar Production
          </span>

          {/* Sweep underline */}
          {frame >= CURSOR_ON && (
            <div
              style={{
                marginTop: 20,
                height: 3,
                borderRadius: 2,
                background: `linear-gradient(90deg, ${COLOR.terracotta}, ${COLOR.orange})`,
                width: interpolate(frame, [CURSOR_ON, CURSOR_ON + 25], [0, 400], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            />
          )}

          {/* Pipeline preview chips — appear at CURSOR_ON+30 */}
          {frame >= CURSOR_ON + 30 && (
            <div style={{ marginTop: 52, display: "flex", alignItems: "center", gap: 8 }}>
              {PIPELINE_CHIPS.map((chip, i) => {
                const chipAge = frame - (CURSOR_ON + 30 + i * 8);
                const chipP = Math.min(Math.max(chipAge / 12, 0), 1);
                return (
                  <React.Fragment key={chip.label}>
                    <div
                      style={{
                        opacity: chipP,
                        transform: `translateX(${(1 - chipP) * 20}px)`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <div
                        style={{
                          background: "#FFFFFF",
                          borderRadius: 20,
                          padding: "22px 28px",
                          border: "1.5px solid rgba(42,38,32,0.08)",
                          boxShadow: "0 6px 24px rgba(60,45,30,0.12)",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 10,
                          minWidth: 128,
                        }}
                      >
                        <span style={{ fontSize: 46, lineHeight: 1 }}>{chip.icon}</span>
                        <span
                          style={{
                            fontFamily: tc,
                            fontSize: 22,
                            fontWeight: 700,
                            color: COLOR.ink,
                            textAlign: "center",
                            lineHeight: 1.2,
                          }}
                        >
                          {chip.label}
                        </span>
                      </div>
                    </div>
                    {i < PIPELINE_CHIPS.length - 1 && (
                      <span
                        style={{
                          fontFamily: inter,
                          fontSize: 30,
                          color: COLOR.terracotta,
                          opacity: chipP,
                          flexShrink: 0,
                        }}
                      >
                        →
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}

          {/* Bottom tagline */}
          {frame >= CURSOR_ON + 60 && (
            <div
              style={{
                marginTop: 56,
                opacity: interpolate(frame, [CURSOR_ON + 60, CURSOR_ON + 80], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  background: `rgba(196,113,74,0.10)`,
                  border: `2px solid rgba(196,113,74,0.30)`,
                  borderRadius: 50,
                  padding: "18px 44px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span style={{ fontFamily: tc, fontSize: 30, fontWeight: 700, color: COLOR.terracotta }}>
                  一個訊息，全程搞掂
                </span>
                <span style={{ fontSize: 30 }}>✨</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Step Cards ── */}
      {stepsVisible &&
        STEPS.map((step, i) => {
          const p = stepSprings[i];
          const cardOp = interpolate(p, [0, 1], [0, 1]);
          const cardX  = interpolate(p, [0, 1], [60, 0]);
          const cardSc = 0.92 + 0.08 * p;
          const cardTop = CARD_TOP + i * (CARD_H + CARD_GAP);

          return (
            <div
              key={step.title}
              style={{
                position: "absolute",
                left: 40 + cardX,
                top: cardTop,
                width: W - 80,
                height: CARD_H,
                opacity: cardOp,
                transform: `scale(${cardSc})`,
                transformOrigin: "left center",
                background: "#FFFFFF",
                borderRadius: 18,
                border: `1.5px solid rgba(42,38,32,0.08)`,
                boxShadow: "0 8px 32px rgba(60,45,30,0.11)",
                display: "flex",
                alignItems: "center",
                padding: "0 32px",
                gap: 24,
              }}
            >
              {/* Colored dot */}
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: step.color,
                  flexShrink: 0,
                }}
              />
              {/* Icon */}
              <span style={{ fontSize: 50, lineHeight: 1, flexShrink: 0 }}>{step.icon}</span>

              {/* Text */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: tc,
                    fontSize: 36,
                    fontWeight: 800,
                    color: COLOR.ink,
                    lineHeight: 1.2,
                  }}
                >
                  {step.title}
                </div>
                <div
                  style={{
                    fontFamily: inter,
                    fontSize: 22,
                    fontWeight: 500,
                    color: COLOR.inkSoft,
                    marginTop: 6,
                    letterSpacing: 0.5,
                  }}
                >
                  {step.sub}
                </div>
              </div>

              {/* Step number */}
              <span
                style={{
                  fontFamily: inter,
                  fontSize: 18,
                  fontWeight: 700,
                  color: step.color,
                  letterSpacing: 1,
                  opacity: 0.7,
                  flexShrink: 0,
                }}
              >
                0{i + 1}
              </span>
            </div>
          );
        })}

      {/* ── Summary line (after all 4 cards visible) ── */}
      {frame >= SUMMARY_AT && stepsVisible && (
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: CARD_TOP + 4 * (CARD_H + CARD_GAP) + 20,
            opacity: summaryOp * sectionExit,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <div style={{ height: 1, background: COLOR.line, width: "100%", marginBottom: 4 }} />
          <span
            style={{
              fontFamily: tc,
              fontSize: 30,
              fontWeight: 700,
              color: COLOR.terracotta,
              letterSpacing: 1,
            }}
          >
            以上全程 AI 自動完成
          </span>
          <span
            style={{
              fontFamily: inter,
              fontSize: 18,
              fontWeight: 600,
              color: COLOR.inkSoft,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            100% Automated
          </span>
        </div>
      )}
    </div>
  );
};
