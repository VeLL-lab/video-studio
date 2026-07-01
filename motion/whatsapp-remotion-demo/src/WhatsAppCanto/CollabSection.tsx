import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, H, W, inter, tc } from "../theme";
import { COLLAB_START, FOOTAGE_END } from "../generated/timeline";

// Card position: bottom-RIGHT pip (x=620, y=1340, w=400, h=460, bottom=1800)
// Content fills the upper zone (y=88 → 1320) — cream background, warm payoff.

const PIPELINE = [
  { en: "SCRIPT",   zh: "劇本"   },
  { en: "AVATAR",   zh: "虛擬人" },
  { en: "EDIT",     zh: "剪輯"   },
];

const STATS = [
  { num: 3,   suffix: "",   label: "AI TOOLS",  zh: "AI 工具" },
  { num: 80,  suffix: "%",  label: "TIME SAVED", zh: "時間節省" },
  { num: 100, suffix: "%",  label: "YOUR BRAND", zh: "品牌由你" },
] as const;

export const CollabSection: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - COLLAB_START;

  const exitStart = FOOTAGE_END - COLLAB_START - 16;
  const exitOpacity = interpolate(local, [exitStart, exitStart + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerIn = interpolate(local, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  const impactReveal = interpolate(local, [20, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  const pipeReveal = interpolate(local, [50, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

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
      {/* Section label */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 110,
          width: W,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          opacity: headerIn,
          transform: `translateY(${(1 - headerIn) * 18}px)`,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 13,
            letterSpacing: 6,
            fontWeight: 700,
            color: COLOR.terracotta,
          }}
        >
          THE PAYOFF
        </span>
        <span
          style={{
            fontFamily: tc,
            fontSize: 44,
            fontWeight: 800,
            color: COLOR.ink,
            lineHeight: 1,
          }}
        >
          AI 工具協作
        </span>
        <div style={{ marginTop: 8, width: W - 120, height: 1.5, background: COLOR.line }} />
      </div>

      {/* Impact statement — top:260 (was 340) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 260,
          right: 60,
          opacity: impactReveal,
          transform: `translateY(${(1 - impactReveal) * 28}px)`,
        }}
      >
        <div
          style={{
            fontFamily: inter,
            fontSize: 86,
            fontWeight: 800,
            color: COLOR.ink,
            lineHeight: 0.95,
            letterSpacing: -2,
          }}
        >
          LESS TIME<br />
          <span style={{ color: COLOR.terracotta }}>EDITING.</span>
        </div>
        <div
          style={{
            marginTop: 20,
            fontFamily: tc,
            fontSize: 30,
            fontWeight: 600,
            color: COLOR.inkSoft,
          }}
        >
          節省更多時間，創造更多內容。
        </div>
      </div>

      {/* Divider + pipeline flow — top:620 (was 680) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 620,
          right: 60,
          opacity: pipeReveal,
          transform: `translateY(${(1 - pipeReveal) * 20}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <div style={{ flex: 1, height: 1, background: COLOR.line }} />
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: COLOR.terracotta }} />
          <div style={{ flex: 1, height: 1, background: COLOR.line }} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
          {PIPELINE.map(({ en, zh }, i) => (
            <React.Fragment key={en}>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: 20,
                    background: COLOR.creamDeep,
                    border: `2px solid ${COLOR.terracotta}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 16px rgba(60,45,30,0.10)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: inter,
                      fontSize: 36,
                      fontWeight: 800,
                      color: COLOR.terracotta,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: inter,
                    fontSize: 20,
                    fontWeight: 700,
                    color: COLOR.ink,
                    letterSpacing: 1,
                  }}
                >
                  {en}
                </span>
                <span
                  style={{
                    fontFamily: tc,
                    fontSize: 18,
                    fontWeight: 500,
                    color: COLOR.inkSoft,
                  }}
                >
                  {zh}
                </span>
              </div>

              {i < PIPELINE.length - 1 && (
                <div
                  style={{
                    fontSize: 22,
                    color: COLOR.terracotta,
                    opacity: 0.5,
                    flexShrink: 0,
                  }}
                >
                  →
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Stats counter row — appears at local frame 90 */}
      {local >= 90 && <StatsRow local={local} />}
    </div>
  );
};

const StatsRow: React.FC<{ local: number }> = ({ local }) => {
  const statsAge = local - 90;

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 900,
        right: 60,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        {STATS.map(({ num, suffix, label, zh }, i) => {
          const delay = i * 15;
          const age = Math.max(0, statsAge - delay);
          const op = interpolate(age, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const displayed =
            age < 20
              ? Math.round(
                  interpolate(age, [0, 20], [0, num], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                )
              : num;

          return (
            <div key={label} style={{ textAlign: "center", opacity: op }}>
              <div
                style={{
                  fontFamily: inter,
                  fontSize: 68,
                  fontWeight: 800,
                  color: COLOR.terracotta,
                  lineHeight: 1,
                }}
              >
                {displayed}{suffix}
              </div>
              <div
                style={{
                  fontFamily: inter,
                  fontSize: 13,
                  letterSpacing: 3,
                  fontWeight: 700,
                  color: COLOR.inkSoft,
                  marginTop: 6,
                  textTransform: "uppercase" as const,
                }}
              >
                {label}
              </div>
              <div
                style={{
                  fontFamily: tc,
                  fontSize: 13,
                  fontWeight: 500,
                  color: COLOR.inkSoft,
                  opacity: 0.7,
                  marginTop: 2,
                }}
              >
                {zh}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
