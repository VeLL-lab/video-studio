import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, W, inter, tc } from "../theme";
import { S_CTA, FOOTAGE_END } from "../generated/timeline";

// CTA zone: y=1050 → y=1800 = 750px target ≥ 60% fill (450px)
// Layout:
//   Divider:         20px
//   Question card:  350px (42px padding × 2 + content)
//   Gap:             28px
//   Pill:            70px
//   Gap:             20px
//   Follow text:     32px
// Total ≈ 520px = 69% ✓
const CONTENT_TOP = 1050;

export const CTASection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < S_CTA || frame >= FOOTAGE_END + 20) return null;

  const age = frame - S_CTA;

  // Question card — spring scale entrance
  const p = spring({ frame: age, fps, config: { damping: 14, stiffness: 200 } });
  const scale = 0.8 + 0.2 * p;
  const opacity = interpolate(age, [0, 12], [0, 1], { extrapolateRight: "clamp" });

  // Pill — delayed
  const pillAge = Math.max(0, age - 25);
  const pillP = spring({ frame: pillAge, fps, config: { damping: 16, stiffness: 180 } });
  const pillOpacity = interpolate(pillAge, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const pillTx = (1 - pillP) * 30;

  // Follow text — further delayed
  const followAge = Math.max(0, age - 40);
  const followOpacity = interpolate(followAge, [0, 15], [0, 1], { extrapolateRight: "clamp" });

  // Divider sweep
  const lineW = Math.min(age / 25, 1) * (W - 80);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 40,
          top: CONTENT_TOP,
          width: W - 80,
        }}
      >
        {/* Divider */}
        <div
          style={{
            width: lineW,
            height: 2,
            background: `linear-gradient(90deg, ${COLOR.terracotta}, transparent)`,
            borderRadius: 1,
            marginBottom: 28,
          }}
        />

        {/* Question card — spring scale */}
        <div
          style={{
            opacity,
            transform: `scale(${scale})`,
            transformOrigin: "center top",
            background: COLOR.card,
            borderRadius: 24,
            padding: "42px 32px",
            boxShadow: `0 12px 48px ${COLOR.shadow}`,
            border: `1.5px solid ${COLOR.line}`,
          }}
        >
          <div
            style={{
              fontFamily: inter,
              fontSize: 20,
              fontWeight: 700,
              color: COLOR.terracotta,
              letterSpacing: 4,
              marginBottom: 20,
            }}
          >
            YOUR TURN
          </div>
          <div
            style={{
              fontFamily: tc,
              fontSize: 64,
              fontWeight: 800,
              color: COLOR.ink,
              lineHeight: 1.15,
            }}
          >
            覺得這個工具
          </div>
          <div
            style={{
              fontFamily: tc,
              fontSize: 64,
              fontWeight: 800,
              color: COLOR.terracotta,
              lineHeight: 1.15,
              marginTop: 4,
            }}
          >
            會唔會幫到你？
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: tc,
              fontSize: 28,
              fontWeight: 500,
              color: COLOR.inkSoft,
              lineHeight: 1.4,
            }}
          >
            這個 AI 工作流能
            <span style={{ color: COLOR.terracotta, fontWeight: 700 }}>節省你的時間</span>
            嗎？
          </div>
        </div>

        {/* Engagement pill */}
        <div
          style={{
            marginTop: 28,
            opacity: pillOpacity,
            transform: `translateX(${pillTx}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: `linear-gradient(135deg, ${COLOR.terracotta}, ${COLOR.orange})`,
              borderRadius: 50,
              padding: "18px 36px",
            }}
          >
            <span style={{ fontSize: 30 }}>💬</span>
            <span
              style={{
                fontFamily: tc,
                fontSize: 30,
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              留言告訴我 ↓
            </span>
          </div>
        </div>

        {/* Follow CTA */}
        <div
          style={{
            marginTop: 20,
            opacity: followOpacity,
            fontFamily: tc,
            fontSize: 24,
            fontWeight: 500,
            color: COLOR.inkSoft,
            textAlign: "center" as const,
          }}
        >
          關注{" "}
          <span style={{ color: COLOR.terracotta, fontWeight: 700 }}>DAJA AI</span>
          {" "}瞭解更多 AI 工具
        </div>
      </div>
    </AbsoluteFill>
  );
};
