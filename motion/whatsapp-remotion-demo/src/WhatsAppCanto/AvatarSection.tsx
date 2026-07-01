import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { APPLE, COLOR, H, W, inter, tc } from "../theme";
import { AVATAR_END, AVATAR_START } from "../generated/timeline";

// Card pip during this section: bottom-CENTER (x=290, y=1250, w=500, h=540, bottom=1790)
// Content in upper zone (y=88 → 1230)

const CAPS = [
  { en: "LIP SYNC",    zh: "口型同步",  delay: 18 },
  { en: "VOICE CLONE", zh: "聲音克隆",  delay: 38 },
  { en: "EXPRESSION",  zh: "表情驅動",  delay: 58 },
];

const WAVEFORM_HEIGHTS = [20, 36, 56, 72, 56, 36, 20];
const BAR_W = 10;
const BAR_GAP = 10;
const WAVE_W = WAVEFORM_HEIGHTS.length * (BAR_W + BAR_GAP) - BAR_GAP;

export const AvatarSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - AVATAR_START;

  const exitStart = AVATAR_END - AVATAR_START - 16;
  const exitOpacity = interpolate(local, [exitStart, exitStart + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const labelIn = interpolate(local, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });

  // Spring scale entrance for main headline — bouncy arrival
  const headlineP = spring({ frame: local, fps, config: { damping: 14, stiffness: 220 } });
  const headlineScale = 0.8 + 0.2 * headlineP;
  const headlineY = (1 - headlineP) * 22;

  // Waveform appears after all caps visible (last cap at delay=58+22=80 frames)
  const sepOp = interpolate(local, [82, 100], [0, 0.10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const waveOp = interpolate(local, [86, 108], [0, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
      {/* Section label */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 110,
          width: W,
          textAlign: "center",
          opacity: labelIn,
          transform: `translateY(${(1 - labelIn) * 18}px)`,
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontSize: 13,
            letterSpacing: 7,
            fontWeight: 700,
            color: COLOR.terracotta,
          }}
        >
          TECHNOLOGY
        </span>
      </div>

      {/* Main headline — spring scale entrance */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 160,
          width: W,
          textAlign: "center",
          transform: `scale(${headlineScale}) translateY(${headlineY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: tc,
            fontSize: 90,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.0,
          }}
        >
          AI 虛擬人
        </div>
        <div
          style={{
            fontFamily: inter,
            fontSize: 26,
            fontWeight: 600,
            color: "rgba(242,235,224,0.45)",
            letterSpacing: 5,
            marginTop: 8,
          }}
        >
          AI AVATAR TECHNOLOGY
        </div>
      </div>

      {/* Sweeping accent line */}
      <SweepLine localFrame={local} />

      {/* Capability pills — stagger in from left */}
      {CAPS.map(({ en, zh, delay }, i) => {
        const p = interpolate(local, [delay, delay + 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: APPLE,
        });
        return (
          <div
            key={en}
            style={{
              position: "absolute",
              left: 60,
              top: 560 + i * 120,
              width: W - 120,
              opacity: p,
              transform: `translateX(${(1 - p) * -44}px)`,
              display: "flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: COLOR.terracotta,
                flexShrink: 0,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span
                style={{
                  fontFamily: inter,
                  fontSize: 52,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 1.05,
                  letterSpacing: -0.5,
                }}
              >
                {en}
              </span>
              <span
                style={{
                  fontFamily: tc,
                  fontSize: 20,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.38)",
                  letterSpacing: 2,
                }}
              >
                {zh}
              </span>
            </div>
          </div>
        );
      })}

      {/* Subtle separator — fills dead zone below capabilities */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 920,
          right: 60,
          height: 1,
          background: "rgba(255,255,255,1)",
          opacity: sepOp,
        }}
      />

      {/* Animated waveform bars — texture in dead zone (y:950) */}
      <div
        style={{
          position: "absolute",
          left: (W - WAVE_W) / 2,
          top: 950,
          display: "flex",
          gap: BAR_GAP,
          alignItems: "flex-end",
          opacity: waveOp,
        }}
      >
        {WAVEFORM_HEIGHTS.map((h, i) => {
          const animH = h + Math.sin(local / 8 + i * 0.9) * (h * 0.18);
          return (
            <div
              key={i}
              style={{
                width: BAR_W,
                height: animH,
                background: COLOR.terracotta,
                borderRadius: 3,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

const SweepLine: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const pct = interpolate(localFrame, [14, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: APPLE,
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 520,
        height: 3,
        width: `${pct * (W - 120)}px`,
        background: COLOR.terracotta,
        borderRadius: 2,
      }}
    />
  );
};
