import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, H, W, inter, tc } from "../theme";
import { POEM_END, POEM_KW, POEM_START } from "../generated/timeline";

// Card pip during this section: bottom-LEFT (x=60, y=1240, w=480, h=540, bottom=1780)
// Content lives in upper canvas (y:88 → 1220) — card-free zone.

const WORDS = [
  { key: "classroom" as const, en: "CLASSROOM", zh: "課室",   color: COLOR.terracotta },
  { key: "students"  as const, en: "STUDENTS",  zh: "學生",   color: COLOR.ink        },
  { key: "kingdom"   as const, en: "KINGDOM",   zh: "王國",   color: COLOR.terracotta },
  { key: "joy"       as const, en: "JOY",       zh: "喜悅",   color: COLOR.orange     },
];

// Fixed y-slots — absolute positions spread across zone y:248–1044
const SLOT_Y = [248, 480, 712, 944] as const;

// Typing reveal: 5 chars × 5 frames each = 25 frames total
const HEADER_CHARS = "詩朗讀展示".split("");
const FRAMES_PER_CHAR = 5;
const CURSOR_START = HEADER_CHARS.length * FRAMES_PER_CHAR;

export const PoemSection: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - POEM_START;

  const exitStart = POEM_END - POEM_START - 16;
  const exitOpacity = interpolate(local, [exitStart, exitStart + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subLabelIn = interpolate(local, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  // Blink cursor — appears after all chars typed, blinks for 50 frames then stops
  const cursorVisible =
    local >= CURSOR_START && local < CURSOR_START + 50
      ? Math.floor((local - CURSOR_START) / 8) % 2 === 0
      : false;

  // Most recent keyword spoken
  const activeIdx = (() => {
    const order: (keyof typeof POEM_KW)[] = ["classroom", "students", "kingdom", "joy"];
    let idx = -1;
    order.forEach((k, i) => {
      if (frame >= POEM_KW[k]) idx = i;
    });
    return idx;
  })();

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: H,
        background: COLOR.cream,
        opacity: exitOpacity,
      }}
    >
      {/* Section label — typing reveal for Chinese headline */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 110,
          width: W,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 13,
            letterSpacing: 6,
            fontWeight: 700,
            color: COLOR.terracotta,
            opacity: subLabelIn,
          }}
        >
          SCRIPT READING DEMO
        </span>
        <div style={{ display: "flex", alignItems: "baseline" }}>
          {HEADER_CHARS.map((char, i) => (
            <span
              key={i}
              style={{
                fontFamily: tc,
                fontSize: 44,
                fontWeight: 800,
                color: COLOR.ink,
                lineHeight: 1,
                opacity: local >= i * FRAMES_PER_CHAR ? 1 : 0,
              }}
            >
              {char}
            </span>
          ))}
          {cursorVisible && (
            <span
              style={{
                fontFamily: inter,
                fontSize: 36,
                fontWeight: 300,
                color: COLOR.terracotta,
                lineHeight: 1,
                marginLeft: 2,
                opacity: 0.8,
              }}
            >
              ▌
            </span>
          )}
        </div>
        <div
          style={{
            marginTop: 8,
            width: W - 120,
            height: 1.5,
            background: COLOR.line,
          }}
        />
      </div>

      {/* Keyword reveals — fixed absolute slots so zone fills top-to-bottom */}
      {WORDS.map(({ key, en, zh, color }, i) => {
        const beatFrame = POEM_KW[key];
        const age = frame - beatFrame;
        if (age < 0) return null;

        const inP = interpolate(age, [0, 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: APPLE,
        });

        const isDimmed = activeIdx > i;
        const dimP = isDimmed
          ? interpolate(frame - POEM_KW[WORDS[i + 1]?.key ?? key], [0, 20], [1, 0.18], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: APPLE,
            })
          : 1;

        return (
          <div
            key={key}
            style={{
              position: "absolute",
              left: 60,
              top: SLOT_Y[i],
              right: 60,
              opacity: inP * dimP,
              transform: `translateX(${(1 - inP) * -40}px)`,
              display: "flex",
              alignItems: "center",
              gap: 28,
            }}
          >
            <span
              style={{
                fontFamily: inter,
                fontSize: 18,
                fontWeight: 700,
                color: COLOR.inkSoft,
                minWidth: 28,
                letterSpacing: 1,
              }}
            >
              0{i + 1}
            </span>
            <div
              style={{
                width: 2,
                height: 64,
                background: isDimmed ? COLOR.line : color,
                borderRadius: 1,
                flexShrink: 0,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span
                style={{
                  fontFamily: inter,
                  fontSize: 72,
                  fontWeight: 800,
                  color: isDimmed ? COLOR.inkSoft : color,
                  lineHeight: 1,
                  letterSpacing: -1,
                }}
              >
                {en}
              </span>
              <span
                style={{
                  fontFamily: tc,
                  fontSize: 22,
                  fontWeight: 600,
                  color: COLOR.inkSoft,
                  letterSpacing: 2,
                }}
              >
                {zh}
              </span>
            </div>
          </div>
        );
      })}

      {/* Quote excerpt — appears once all 4 keywords are shown */}
      {frame >= POEM_KW.joy && (
        <QuoteBar localFrame={frame - POEM_KW.joy} />
      )}
    </div>
  );
};

const QuoteBar: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const p = interpolate(localFrame, [0, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        bottom: 760,
        right: 60,
        opacity: p,
        transform: `translateY(${(1 - p) * 20}px)`,
      }}
    >
      <div
        style={{
          background: "rgba(42,38,32,0.06)",
          borderRadius: 16,
          padding: "20px 28px",
          borderLeft: `4px solid ${COLOR.terracotta}`,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 18,
            fontWeight: 600,
            color: COLOR.inkSoft,
            fontStyle: "italic",
            lineHeight: 1.6,
          }}
        >
          "…their laughter stitching the air into a tapestry of pure, unscripted joy."
        </span>
      </div>
    </div>
  );
};
