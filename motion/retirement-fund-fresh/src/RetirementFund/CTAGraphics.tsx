import { AbsoluteFill, interpolate, spring, useVideoConfig } from "remotion";
import { COLOR, inter, tc } from "../theme";
import { CTA_QUESTION, WHATSAPP_BUBBLE } from "../generated/timeline";
import { FACTS } from "../generated/facts";
import { useBeat } from "./useBeat";

// Recap count-up flashing back to the $60,000 figure from earlier, then
// settling into the "?" hook — ties the CTA back to the number instead of
// a static emoji callout.
const CTAQuestionMark: React.FC = () => {
  // exitFrames=4 (not the default 10) — WHATSAPP_BUBBLE enters at 1850, only
  // 4 frames after CTA_QUESTION.end (1846); the default fade overlapped both
  // beats (occupying nearby, overlapping y-ranges) for 6 frames.
  const { visible, age, exitOpacity, enter } = useBeat(CTA_QUESTION, 4);
  if (!visible) return null;
  const recapCount = Math.round(interpolate(age, [0, 18], [0, 60000], { extrapolateRight: "clamp" }));
  // Short (8-frame) crossfade — a wider window left both the number and the
  // "?" visibly double-exposed on top of each other (caught via QA still).
  const settle = interpolate(age, [24, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 150,
        textAlign: "center",
        opacity: enter * exitOpacity,
      }}
    >
      <div style={{ position: "relative", height: 190 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 1 - settle,
            fontFamily: tc,
            fontWeight: 800,
            fontSize: 100,
            color: COLOR.terracotta,
            textShadow: "0 10px 32px rgba(0,0,0,0.55)",
          }}
        >
          HK${recapCount.toLocaleString()}
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: settle,
            fontSize: 170,
            fontWeight: 800,
            color: COLOR.terracotta,
            textShadow: "0 10px 32px rgba(0,0,0,0.55)",
          }}
        >
          ❓
        </div>
      </div>
      <div
        style={{
          fontFamily: tc,
          fontWeight: 800,
          fontSize: 54,
          color: "#FFFFFF",
          textShadow: "0 3px 16px rgba(0,0,0,0.65)",
        }}
      >
        How much could <span style={{ color: COLOR.terracotta }}>YOU</span> save?
      </div>
    </div>
  );
};

// WhatsApp-style chat bubble: typing dots resolve into a sent message with
// double-check marks. Pops up from the bottom edge with a spring instead of
// fading/scaling in place.
const WhatsAppBubble: React.FC = () => {
  const { visible, age, exitOpacity } = useBeat(WHATSAPP_BUBBLE);
  const { fps } = useVideoConfig();
  if (!visible) return null;
  const sent = age > 45;
  const dotPhase = Math.floor(age / 8) % 3;
  const pop = spring({ frame: age, fps, config: { damping: 13, stiffness: 190 } });
  const translateY = interpolate(pop, [0, 1], [220, 0]);
  const firstName = FACTS.nameEn.split(" ")[0];

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 170,
        display: "flex",
        justifyContent: "center",
        opacity: exitOpacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          background: "#25D366",
          borderRadius: "32px 32px 32px 6px",
          padding: "30px 40px",
          maxWidth: 680,
          boxShadow: `0 22px 54px ${COLOR.shadow}`,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <span style={{ fontFamily: inter, fontWeight: 700, fontSize: 20, color: "rgba(255,255,255,0.85)" }}>
          WhatsApp {firstName}
        </span>
        {sent ? (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontFamily: inter, fontWeight: 700, fontSize: 34, color: "#FFFFFF" }}>
              Run my numbers 🙋
            </span>
            <span style={{ color: "#D9FDD3", fontSize: 24 }}>✓✓</span>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 10 }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  opacity: dotPhase === i ? 1 : 0.4,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const CTAGraphics: React.FC = () => (
  <AbsoluteFill>
    <CTAQuestionMark />
    <WhatsAppBubble />
  </AbsoluteFill>
);
