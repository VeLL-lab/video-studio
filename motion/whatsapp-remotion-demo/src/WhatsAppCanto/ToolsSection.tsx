import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, H, W, inter, tc } from "../theme";
import { TOOLS_END, TOOLS_START, TOOL_BEATS } from "../generated/timeline";

// Card position: top-CENTER portrait (x=290, y=104, w=500, h=580, bottom=684)
// All tool content flows BELOW the card (y=720+) so the face never covers the items.

const TOOLS = [
  {
    num: "01",
    en: "SCRIPT GENERATION",
    zh: "劇本生成",
    sub: "AI reads your brief, writes the script",
  },
  {
    num: "02",
    en: "AI AVATAR",
    zh: "AI 虛擬人",
    sub: "Lip-sync · Voice clone · Expression",
  },
  {
    num: "03",
    en: "VIDEO EDITING",
    zh: "影片剪接",
    sub: "AI tools cut, grade and publish",
  },
];

const Y_ITEMS = [720, 900, 1080] as const;

export const ToolsSection: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - TOOLS_START;

  const headerIn = interpolate(local, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  const linePct = interpolate(local, [20, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  const exitStart = TOOLS_END - TOOLS_START - 16;
  const exitOpacity = interpolate(local, [exitStart, exitStart + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Impact tagline appears 30 frames after the last tool card slides in
  const taglineStart = TOOL_BEATS[2] - TOOLS_START + 30;
  const taglineAge = Math.max(0, local - taglineStart);
  const taglineOp = interpolate(taglineAge, [0, 20], [0, 1], {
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
        background: COLOR.dark,
        opacity: exitOpacity,
      }}
    >
      {/* Section header — above card level */}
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
          WORKFLOW
        </span>
        <span
          style={{
            fontFamily: tc,
            fontSize: 44,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1,
          }}
        >
          AI 製作工具
        </span>
      </div>

      {/* Sweeping accent line below card */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 695,
          height: 2,
          width: `${linePct * (W - 120)}px`,
          background: COLOR.terracotta,
          borderRadius: 1,
        }}
      />

      {/* Tool items — slide in from left, numbers count up on entrance */}
      {TOOLS.map((tool, i) => {
        const beatFrame = TOOL_BEATS[i];
        const age = frame - beatFrame;
        if (age < 0) return null;

        const p = interpolate(age, [0, 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: APPLE,
        });

        // Count-up: number ticks from 00 → target during first 20 frames
        const displayNum =
          age < 20
            ? String(
                Math.round(
                  interpolate(age, [0, 20], [0, i + 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                )
              ).padStart(2, "0")
            : tool.num;

        return (
          <div
            key={tool.num}
            style={{
              position: "absolute",
              left: 60,
              top: Y_ITEMS[i],
              width: W - 120,
              opacity: p,
              transform: `translateX(${(1 - p) * -44}px)`,
              display: "flex",
              alignItems: "flex-start",
              gap: 28,
            }}
          >
            <span
              style={{
                fontFamily: inter,
                fontSize: 56,
                fontWeight: 800,
                color: COLOR.terracotta,
                lineHeight: 1,
                minWidth: 72,
              }}
            >
              {displayNum}
            </span>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: inter,
                  fontSize: 44,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 1.05,
                  letterSpacing: -0.5,
                }}
              >
                {tool.en}
              </span>
              <span
                style={{
                  fontFamily: tc,
                  fontSize: 22,
                  fontWeight: 600,
                  color: COLOR.terracotta,
                  lineHeight: 1,
                }}
              >
                {tool.zh}
              </span>
              <span
                style={{
                  fontFamily: inter,
                  fontSize: 16,
                  fontWeight: 400,
                  color: "rgba(255,255,255,0.35)",
                  letterSpacing: 0.5,
                  marginTop: 2,
                }}
              >
                {tool.sub}
              </span>
            </div>
          </div>
        );
      })}

      {/* Impact tagline — fills zone between tool 3 and BrandBar */}
      {local >= taglineStart && (
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 1260,
            right: 60,
            opacity: taglineOp,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: inter,
              fontSize: 22,
              color: "rgba(255,255,255,0.30)",
              letterSpacing: 3,
            }}
          >
            AI does the heavy lifting.
          </div>
          <div
            style={{
              fontFamily: tc,
              fontSize: 20,
              color: COLOR.terracotta,
              opacity: 0.50,
              marginTop: 8,
            }}
          >
            節省時間，創造更多。
          </div>
        </div>
      )}
    </div>
  );
};
